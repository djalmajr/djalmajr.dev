// Renders `<pre class="mermaid">` blocks (emitted by the remarkMermaid plugin)
// on the client. Mermaid is imported lazily, so it only loads on pages that
// actually contain a diagram. Re-renders on view transitions and theme changes.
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
