"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onReveal } from "./Intro";

/**
 * Scroll motion. Everything stays inside its own section: opacity and transform only, no pinning.
 * Reveals play once; [data-pop] circles grow in; [data-parallax] photos drift inside their own clipped frame.
 * Reduced-motion visitors get the final state immediately.
 */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const offReveal: (() => void)[] = [];
      document.querySelectorAll<HTMLElement>("main > section").forEach((section) => {
        const items = section.querySelectorAll<HTMLElement>("[data-reveal]");
        const tiles = section.querySelectorAll<HTMLElement>("[data-tile]");
        const pops = section.querySelectorAll<HTMLElement>("[data-pop]");
        const words = section.querySelectorAll<HTMLElement>(".kin__w > span");
        const fans = section.querySelectorAll<HTMLElement>("[data-fan]");
        if (!items.length && !tiles.length && !words.length && !pops.length && !fans.length) return;
        // the hero waits for the intro cover to lift; every other section plays as it scrolls in
        const hero = section.classList.contains("hero");
        const tl = gsap.timeline(
          hero
            ? { paused: true, defaults: { ease: "power3.out" } }
            : { scrollTrigger: { trigger: section, start: "top 88%", once: true }, defaults: { ease: "power3.out" } },
        );
        if (hero) offReveal.push(onReveal(() => tl.play()));
        if (tiles.length) tl.from(tiles, { opacity: 0, y: 28, duration: 0.6, stagger: { amount: 0.3 }, clearProps: "transform,opacity" }, 0.1);
        if (pops.length) tl.from(pops, { opacity: 0, scale: 0.86, duration: 0.7, stagger: 0.1, clearProps: "transform,opacity" }, 0.05);
        if (words.length) tl.from(words, { yPercent: 110, duration: 0.6, stagger: { amount: 0.25 }, clearProps: "transform" }, 0);
        if (fans.length) tl.from(fans, { rotateY: -60, transformPerspective: 1000, transformOrigin: "0% 50%", opacity: 0, duration: 1, stagger: 0.14, ease: "power3.out", clearProps: "transform,opacity" }, 0.05);
        if (items.length) tl.from(items, { y: 18, opacity: 0, duration: 0.45, stagger: { amount: 0.2 }, clearProps: "transform,opacity" }, 0);
      });
      document.querySelectorAll<HTMLElement>("[data-parallax] .pic").forEach((pic, n) => {
        const d = 4 + (n % 3) * 2; // neighbouring capsules drift at slightly different speeds
        gsap.fromTo(
          pic,
          { yPercent: -d, scale: 1.14 },
          { yPercent: d, scale: 1.14, ease: "none", scrollTrigger: { trigger: pic.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
      });
      // photo frames open with six slats in the section's own colour, once
      document.querySelectorAll<HTMLElement>("[data-blinds]").forEach((el) => {
        const wrap = document.createElement("div");
        wrap.className = "blinds";
        wrap.setAttribute("aria-hidden", "true");
        for (let n = 0; n < 6; n++) wrap.appendChild(document.createElement("span"));
        el.appendChild(wrap);
        gsap.to(wrap.children, {
          scaleY: 0, duration: 0.75, ease: "power3.inOut", stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onComplete: () => wrap.remove(),
        });
      });
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      return () => {
        window.removeEventListener("load", refresh);
        offReveal.forEach((off) => off());
        document.querySelectorAll(".blinds").forEach((b) => b.remove());
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
