// Renders `<pre class="mermaid">` blocks (emitted by the remarkMermaid plugin)
// on the client. Mermaid is imported lazily, so it only loads on pages that
// actually contain a diagram. Re-renders on view transitions and theme changes.
// Rendered diagrams are clickable: they open a fullscreen lightbox with
// zoom (wheel / buttons / double-click) and pan (drag) for easier reading.
import type { Mermaid } from "mermaid";

let lib: Mermaid | null = null;
let counter = 0;

async function getMermaid(): Promise<Mermaid> {
  if (!lib) {
    lib = (await import("mermaid")).default;
  }
  return lib;
}

function currentTheme(): "dark" | "default" {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "default";
}

function t(pt: string, en: string): string {
  return document.documentElement.lang?.startsWith("pt") ? pt : en;
}

// --- Lightbox (zoom + pan) -------------------------------------------------

const MIN_SCALE = 0.5;
const MAX_SCALE = 8;

const view = { scale: 1, x: 0, y: 0 };
let baseW = 0;
let baseH = 0;
let modal: HTMLDialogElement | null = null;
let content: HTMLElement | null = null;
let stage: HTMLElement | null = null;

let dragging = false;
let moved = false;
let startX = 0;
let startY = 0;
let originX = 0;
let originY = 0;

function clampScale(value: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
}

function applyView() {
  if (!content) return;
  // Zoom by resizing the SVG itself (vector reflow) so it stays crisp at any
  // scale; the wrapper only translates for panning.
  const svg = content.querySelector("svg");
  if (svg && baseW && baseH) {
    svg.style.width = `${baseW * view.scale}px`;
    svg.style.height = `${baseH * view.scale}px`;
  }
  content.style.transform = `translate(${view.x}px, ${view.y}px)`;
}

function zoomBy(factor: number, clientX?: number, clientY?: number) {
  if (!stage) return;
  const rect = stage.getBoundingClientRect();
  const px = (clientX ?? rect.left + rect.width / 2) - rect.left;
  const py = (clientY ?? rect.top + rect.height / 2) - rect.top;
  const next = clampScale(view.scale * factor);
  const ratio = next / view.scale;
  // Keep the point under the cursor anchored while zooming.
  view.x = px - (px - view.x) * ratio;
  view.y = py - (py - view.y) * ratio;
  view.scale = next;
  applyView();
}

function fitAndCenter() {
  if (!stage || !content) return;
  const svg = content.querySelector("svg");
  if (!svg) return;
  // Measure the diagram's natural size at 1:1, then fit it to the stage.
  svg.style.width = "";
  svg.style.height = "";
  const natural = svg.getBoundingClientRect();
  baseW = natural.width;
  baseH = natural.height;
  if (!baseW || !baseH) return;
  const s = stage.getBoundingClientRect();
  const fit = Math.min((s.width * 0.92) / baseW, (s.height * 0.92) / baseH);
  view.scale = clampScale(fit);
  view.x = (s.width - baseW * view.scale) / 2;
  view.y = (s.height - baseH * view.scale) / 2;
  applyView();
}

function onWheel(event: WheelEvent) {
  event.preventDefault();
  zoomBy(event.deltaY < 0 ? 1.1 : 0.9, event.clientX, event.clientY);
}

function onPointerMove(event: PointerEvent) {
  if (!dragging) return;
  const dx = event.clientX - startX;
  const dy = event.clientY - startY;
  if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
  view.x = originX + dx;
  view.y = originY + dy;
  applyView();
}

function onPointerUp(event: PointerEvent) {
  dragging = false;
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerup", onPointerUp);
  // A clean click on the empty backdrop (no drag, not on the diagram or a
  // control) closes the lightbox.
  const target = event.target as HTMLElement;
  if (
    !moved &&
    !target.closest(".mermaid-modal__content") &&
    !target.closest("[data-act]")
  ) {
    closeModal();
  }
}

function onPointerDown(event: PointerEvent) {
  dragging = true;
  moved = false;
  startX = event.clientX;
  startY = event.clientY;
  originX = view.x;
  originY = view.y;
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
}

// Critical layout styles are applied inline (not via a stylesheet) because
// Astro's dev view transitions can drop our global.css rule after a swap,
// leaving the dialog with the tiny default <dialog> sizing. Inline styles
// travel with the element and always win, in dev and in production.
const BTN_STYLE =
  "display:flex;align-items:center;justify-content:center;height:2.25rem;min-width:2.25rem;padding:0 0.5rem;border:1px solid var(--border);border-radius:0.375rem;background:var(--background);color:var(--foreground);font-size:0.875rem;font-weight:500;line-height:1;cursor:pointer;box-shadow:0 1px 2px rgb(0 0 0 / 0.1);";

function styleModal() {
  if (!modal || !content || !stage) return;
  modal.style.cssText =
    "position:fixed;inset:0;margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent;color:var(--foreground);overflow:hidden;";
  stage.style.cssText =
    "position:absolute;inset:0;overflow:hidden;touch-action:none;background:rgb(0 0 0 / 0.72);";
  content.style.position = "absolute";
  content.style.top = "0";
  content.style.left = "0";
  content.style.background = "var(--background)";
  content.style.borderRadius = "0.5rem";
  content.style.boxShadow = "0 25px 50px -12px rgb(0 0 0 / 0.55)";
  content.style.cursor = "grab";
  const controls = modal.querySelector<HTMLElement>(".mermaid-modal__controls");
  if (controls) {
    controls.style.cssText =
      "position:absolute;top:0.75rem;right:0.75rem;z-index:10;display:flex;gap:0.375rem;";
  }
  modal
    .querySelectorAll<HTMLElement>("button")
    .forEach(button => (button.style.cssText = BTN_STYLE));
}

function ensureModal(): HTMLDialogElement {
  // Astro view transitions swap <body>, detaching the dialog. Rebuild it from
  // scratch so it's attached to the current document, then (re)apply the inline
  // styles below.
  if (modal && !modal.isConnected) {
    modal.remove();
    modal = null;
    content = null;
    stage = null;
  }
  if (modal) return modal;
  modal = document.createElement("dialog");
  modal.className = "mermaid-modal";
  modal.innerHTML = `
    <div class="mermaid-modal__controls">
      <button type="button" data-act="zoom-out" aria-label="${t("Diminuir zoom", "Zoom out")}">&minus;</button>
      <button type="button" data-act="zoom-in" aria-label="${t("Aumentar zoom", "Zoom in")}">+</button>
      <button type="button" data-act="reset" aria-label="${t("Ajustar à tela", "Fit to screen")}">${t("Ajustar", "Fit")}</button>
      <button type="button" data-act="close" aria-label="${t("Fechar", "Close")}">&times;</button>
    </div>
    <div class="mermaid-modal__stage"><div class="mermaid-modal__content"></div></div>`;
  document.body.appendChild(modal);
  content = modal.querySelector(".mermaid-modal__content");
  stage = modal.querySelector(".mermaid-modal__stage");
  styleModal();

  modal.addEventListener("cancel", event => {
    event.preventDefault();
    closeModal();
  });
  modal.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    if (content) content.innerHTML = "";
  });
  modal.addEventListener("click", event => {
    const act = (event.target as HTMLElement).closest<HTMLElement>("[data-act]")
      ?.dataset.act;
    if (act === "close") closeModal();
    else if (act === "zoom-in") zoomBy(1.25);
    else if (act === "zoom-out") zoomBy(0.8);
    else if (act === "reset") fitAndCenter();
  });

  stage?.addEventListener("pointerdown", onPointerDown);
  stage?.addEventListener("wheel", onWheel, { passive: false });
  stage?.addEventListener("dblclick", event =>
    zoomBy(view.scale < 2 ? 2 : 0.5, event.clientX, event.clientY)
  );

  return modal;
}

function openModal(svg: SVGElement) {
  const dialog = ensureModal();
  if (content) {
    content.innerHTML = svg.outerHTML;
    const injected = content.querySelector("svg");
    // Mermaid sets an inline max-width that would cap zooming; clear it.
    if (injected) {
      injected.style.maxWidth = "none";
      injected.style.display = "block";
    }
  }
  // Lock background scroll only after the dialog actually opens, so a failed
  // showModal() can never leave the page stuck with overflow: hidden.
  dialog.showModal();
  document.documentElement.style.overflow = "hidden";
  requestAnimationFrame(fitAndCenter);
}

function closeModal() {
  modal?.close();
}

function makeZoomable(node: HTMLElement) {
  if (node.dataset.zoomable === "true") return;
  node.dataset.zoomable = "true";
  node.setAttribute("role", "button");
  node.setAttribute("tabindex", "0");
  node.setAttribute("aria-label", t("Ampliar diagrama", "Enlarge diagram"));
  const open = () => {
    const svg = node.querySelector("svg");
    if (svg) openModal(svg);
  };
  node.addEventListener("click", open);
  node.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
}

// --- Rendering -------------------------------------------------------------

async function renderAll() {
  const nodes = document.querySelectorAll<HTMLElement>("pre.mermaid");
  if (nodes.length === 0) return;

  const mermaid = await getMermaid();
  mermaid.initialize({
    startOnLoad: false,
    theme: currentTheme(),
    securityLevel: "strict",
  });

  for (const node of nodes) {
    // Preserve the original source so we can re-render on theme changes.
    const source = node.dataset.source ?? node.textContent ?? "";
    node.dataset.source = source;
    try {
      const { svg } = await mermaid.render(`mermaid-${counter++}`, source);
      node.innerHTML = svg;
      makeZoomable(node);
    } catch {
      // Leave the original source visible if rendering fails.
    }
    node.dataset.rendered = "true";
  }
}

document.addEventListener("astro:page-load", renderAll);

// Re-render when the theme toggles (theme.ts flips data-theme on <html>).
const themeObserver = new MutationObserver(mutations => {
  if (mutations.some(m => m.attributeName === "data-theme")) {
    void renderAll();
  }
});
themeObserver.observe(document.documentElement, { attributes: true });
