// Turns project-page markdown images into a cover + thumbnail gallery.
// Clicking a photo opens a Pinar-style lightbox with zoom and pan.
const MIN_SCALE = 0.5;
const MAX_SCALE = 8;
const ZOOM_FACTOR = 1.25;
const INITIAL = { scale: 1, x: 0, y: 0 };

const view = { ...INITIAL };
let dragging = false;
let moved = false;
let startX = 0;
let startY = 0;
let originX = 0;
let originY = 0;

type Slide = { src: string; alt: string };

let album: Slide[] = [];
let currentIndex = 0;

let modal: HTMLDialogElement | null = null;
let stage: HTMLElement | null = null;
let photo: HTMLImageElement | null = null;
let percentEl: HTMLElement | null = null;
let descEl: HTMLElement | null = null;
let countEl: HTMLElement | null = null;
let prevBtn: HTMLButtonElement | null = null;
let nextBtn: HTMLButtonElement | null = null;

function t(pt: string, en: string): string {
  return document.documentElement.lang?.startsWith("pt") ? pt : en;
}

function clampScale(scale: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
}

function applyView() {
  if (!photo) return;
  photo.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
  if (percentEl) percentEl.textContent = `${Math.round(view.scale * 100)}%`;
}

function resetView() {
  view.scale = INITIAL.scale;
  view.x = INITIAL.x;
  view.y = INITIAL.y;
  applyView();
}

function zoomBy(factor: number, clientX?: number, clientY?: number) {
  if (!stage) return;
  const bounds = stage.getBoundingClientRect();
  const next = clampScale(view.scale * factor);
  if (next === view.scale) return;
  const centerX = bounds.width / 2;
  const centerY = bounds.height / 2;
  const anchorX = clientX === undefined ? centerX : clientX - bounds.left;
  const anchorY = clientY === undefined ? centerY : clientY - bounds.top;
  const ratio = next / view.scale;
  view.x = anchorX - centerX - ratio * (anchorX - centerX - view.x);
  view.y = anchorY - centerY - ratio * (anchorY - centerY - view.y);
  view.scale = next;
  applyView();
}

function onWheel(event: WheelEvent) {
  event.preventDefault();
  zoomBy(Math.exp(-event.deltaY * 0.0015), event.clientX, event.clientY);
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

function onPointerUp() {
  dragging = false;
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerup", onPointerUp);
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return;
  if ((event.target as HTMLElement).closest("[data-act]")) return;
  dragging = true;
  moved = false;
  startX = event.clientX;
  startY = event.clientY;
  originX = view.x;
  originY = view.y;
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
}

const BTN_STYLE =
  "display:flex;align-items:center;justify-content:center;height:2.25rem;min-width:2.25rem;padding:0 0.5rem;border:1px solid var(--border);border-radius:0.375rem;background:var(--background);color:var(--foreground);font-size:0.875rem;font-weight:500;line-height:1;cursor:pointer;box-shadow:0 1px 2px rgb(0 0 0 / 0.1);";

function styleModal() {
  if (!modal || !stage) return;
  modal.style.cssText =
    "position:fixed;inset:0;margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent;color:var(--foreground);overflow:hidden;";
  const sheet = modal.querySelector<HTMLElement>(".screenshot-modal__sheet");
  if (sheet) {
    sheet.style.cssText =
      "position:absolute;inset:1rem;display:flex;flex-direction:column;overflow:hidden;border-radius:0.75rem;background:var(--background);box-shadow:0 25px 50px -12px rgb(0 0 0 / 0.45);";
  }
  const header = modal.querySelector<HTMLElement>(".screenshot-modal__header");
  if (header) {
    header.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.75rem;border-bottom:1px solid var(--border);";
  }
  const controls = modal.querySelector<HTMLElement>(
    ".screenshot-modal__controls"
  );
  if (controls) {
    controls.style.cssText =
      "display:flex;align-items:center;gap:0.25rem;flex-shrink:0;";
  }
  stage.style.cssText =
    "position:relative;flex:1;min-height:0;overflow:hidden;touch-action:none;cursor:grab;display:flex;align-items:center;justify-content:center;background:color-mix(in oklab, var(--muted) 40%, transparent);";
  modal
    .querySelectorAll<HTMLElement>(".screenshot-modal__controls button")
    .forEach(button => (button.style.cssText = BTN_STYLE));
  const navStyle =
    "position:absolute;top:50%;z-index:2;display:flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;margin-top:-1.375rem;border:1px solid var(--border);border-radius:9999px;background:var(--background);color:var(--foreground);font-size:1.25rem;line-height:1;cursor:pointer;box-shadow:0 1px 2px rgb(0 0 0 / 0.1);";
  if (prevBtn) prevBtn.style.cssText = `${navStyle}left:0.75rem;`;
  if (nextBtn) nextBtn.style.cssText = `${navStyle}right:0.75rem;`;
  if (percentEl) {
    percentEl.style.cssText =
      "min-width:3rem;text-align:center;font-size:0.75rem;font-variant-numeric:tabular-nums;opacity:0.7;";
  }
  if (countEl) {
    countEl.style.cssText =
      "margin-left:0.5rem;font-size:0.75rem;font-variant-numeric:tabular-nums;opacity:0.7;";
  }
}

function ensureModal(): HTMLDialogElement {
  if (modal && !modal.isConnected) {
    modal.remove();
    modal = null;
    stage = null;
    photo = null;
    percentEl = null;
    descEl = null;
    countEl = null;
    prevBtn = null;
    nextBtn = null;
  }
  if (modal) return modal;

  modal = document.createElement("dialog");
  modal.className = "screenshot-modal";
  modal.innerHTML = `
    <div class="screenshot-modal__sheet">
      <div class="screenshot-modal__header">
        <div style="min-width:0">
          <p class="screenshot-modal__title" style="margin:0;font-weight:600">${t("Screenshot", "Screenshot")}</p>
          <p class="screenshot-modal__desc" style="margin:0.15rem 0 0;font-size:0.875rem;opacity:0.7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></p>
        </div>
        <div class="screenshot-modal__controls">
          <span data-count></span>
          <span data-percent>100%</span>
          <button type="button" data-act="zoom-out" aria-label="${t("Diminuir zoom", "Zoom out")}">&minus;</button>
          <button type="button" data-act="zoom-in" aria-label="${t("Aumentar zoom", "Zoom in")}">+</button>
          <button type="button" data-act="reset" aria-label="${t("Redefinir zoom", "Reset zoom")}">${t("Reset", "Reset")}</button>
          <button type="button" data-act="close" aria-label="${t("Fechar", "Close")}">&times;</button>
        </div>
      </div>
      <div class="screenshot-modal__stage">
        <button type="button" data-act="prev" aria-label="${t("Foto anterior", "Previous photo")}">←</button>
        <button type="button" data-act="next" aria-label="${t("Próxima foto", "Next photo")}">→</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  stage = modal.querySelector(".screenshot-modal__stage");
  percentEl = modal.querySelector("[data-percent]");
  countEl = modal.querySelector("[data-count]");
  descEl = modal.querySelector(".screenshot-modal__desc");
  prevBtn = modal.querySelector("[data-act=prev]");
  nextBtn = modal.querySelector("[data-act=next]");
  styleModal();

  modal.addEventListener("cancel", event => {
    event.preventDefault();
    closeModal();
  });
  modal.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    if (photo) photo.remove();
    photo = null;
  });
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
      return;
    }
    const act = (event.target as HTMLElement).closest<HTMLElement>("[data-act]")
      ?.dataset.act;
    if (act === "close") closeModal();
    else if (act === "zoom-in") zoomBy(ZOOM_FACTOR);
    else if (act === "zoom-out") zoomBy(1 / ZOOM_FACTOR);
    else if (act === "reset") resetView();
    else if (act === "prev") step(-1);
    else if (act === "next") step(1);
  });
  modal.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  });

  stage?.addEventListener("pointerdown", onPointerDown);
  stage?.addEventListener("wheel", onWheel, { passive: false });
  stage?.addEventListener("dblclick", event => {
    if (view.scale <= 1) zoomBy(2, event.clientX, event.clientY);
    else resetView();
  });

  return modal;
}

function updateNav() {
  const many = album.length > 1;
  if (prevBtn) prevBtn.hidden = !many;
  if (nextBtn) nextBtn.hidden = !many;
  if (countEl) {
    countEl.hidden = !many;
    countEl.textContent = many ? `${currentIndex + 1} / ${album.length}` : "";
  }
}

function showSlide(index: number) {
  if (album.length === 0 || !stage) return;
  currentIndex = ((index % album.length) + album.length) % album.length;
  const slide = album[currentIndex];
  if (!photo) {
    photo = document.createElement("img");
    photo.className = "screenshot-modal__photo";
    photo.draggable = false;
    photo.style.cssText =
      "pointer-events:none;max-height:100%;max-width:100%;object-contain;transform-origin:center center;user-select:none;";
    stage.append(photo);
  }
  photo.alt = slide.alt;
  photo.src = slide.src;
  if (descEl) descEl.textContent = slide.alt;
  updateNav();
  resetView();
}

function step(delta: number) {
  if (album.length < 2) return;
  showSlide(currentIndex + delta);
}

function openModal(index: number) {
  const dialog = ensureModal();
  if (!stage) return;
  showSlide(index);
  if (!dialog.open) {
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
  }
}

function closeModal() {
  modal?.close();
}

function detachImage(img: HTMLImageElement): HTMLImageElement {
  const wrap = img.closest("p, figure");
  img.remove();
  if (
    wrap &&
    !wrap.textContent?.trim() &&
    wrap.querySelectorAll("img").length === 0
  ) {
    wrap.remove();
  }
  return img;
}

function makeButton(
  img: HTMLImageElement,
  kind: "cover" | "thumb"
): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className =
    kind === "cover" ? "project-cover-btn" : "project-gallery-btn";
  button.setAttribute(
    "aria-label",
    t("Ampliar screenshot", "Open screenshot zoom")
  );
  button.title = t("Ampliar screenshot", "Open screenshot zoom");
  img.loading = kind === "cover" ? "eager" : "lazy";
  button.append(img);
  button.addEventListener("click", () => {
    const src = img.currentSrc || img.src;
    const index = album.findIndex(slide => slide.src === src);
    openModal(index >= 0 ? index : 0);
  });
  return button;
}

function pruneEmptyMediaHeadings(article: HTMLElement) {
  for (const heading of [...article.querySelectorAll("h2, h3")]) {
    const label = heading.textContent?.trim().toLowerCase() ?? "";
    if (!/^(screenshots|prints|capturas)\b/.test(label)) continue;
    const next = heading.nextElementSibling;
    if (!next || /^h[1-6]$/i.test(next.tagName)) heading.remove();
  }
}

function enhanceProjectScreenshots() {
  const article = document.querySelector<HTMLElement>("article.app-prose");
  if (!article || article.dataset.screenshotGallery === "true") return;

  const images = [...article.querySelectorAll("img")];
  if (images.length === 0) return;
  article.dataset.screenshotGallery = "true";

  const [first, ...rest] = images;
  const cover = document.createElement("figure");
  cover.className = "project-cover";
  cover.append(makeButton(detachImage(first), "cover"));
  article.prepend(cover);

  if (rest.length > 0) {
    const section = document.createElement("section");
    section.className = "project-gallery-section";
    const heading = document.createElement("h2");
    heading.textContent = t("Prints", "Screenshots");
    const gallery = document.createElement("div");
    gallery.className = "project-gallery";
    gallery.setAttribute("role", "list");
    for (const img of rest) {
      const item = document.createElement("div");
      item.setAttribute("role", "listitem");
      item.append(makeButton(detachImage(img), "thumb"));
      gallery.append(item);
    }
    section.append(heading, gallery);
    article.append(section);
  }

  pruneEmptyMediaHeadings(article);

  album = [
    ...article.querySelectorAll<HTMLImageElement>(
      ".project-cover-btn img, .project-gallery-btn img"
    ),
  ].map(img => ({ src: img.currentSrc || img.src, alt: img.alt }));
}

document.addEventListener("astro:page-load", enhanceProjectScreenshots);
document.addEventListener("astro:before-swap", closeModal);
