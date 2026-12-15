"use client";
import { useEffect } from "react";

/** Writes the real header and footer heights into CSS variables so the last section + footer fill one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const root = document.documentElement;
    const footer = document.querySelector(".ftr");
    const header = document.querySelector(".hdr");
    if (!footer || !header) return;
    const update = () => {
      root.style.setProperty("--footer-h", `${Math.ceil(footer.getBoundingClientRect().height)}px`);
      root.style.setProperty("--header-h", `${Math.ceil(header.getBoundingClientRect().height)}px`);
    };
    const ro = new ResizeObserver(update);
    ro.observe(footer);
    ro.observe(header);
    update();
    return () => ro.disconnect();
  }, []);
  return null;
}
