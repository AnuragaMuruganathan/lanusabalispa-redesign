import type Lenis from "lenis";

declare global {
  interface Window { __lenis?: Lenis }
}

const headerH = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;

/** Land a section exactly under the sticky header, smoothly. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = window.__lenis;
  // an exact pixel target, so neither scroll-padding nor Lenis offsets are counted twice
  const y = id === "home" ? 0 : Math.round(el.getBoundingClientRect().top + window.scrollY - headerH());
  if (lenis) lenis.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: "smooth" });
  history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);
}
