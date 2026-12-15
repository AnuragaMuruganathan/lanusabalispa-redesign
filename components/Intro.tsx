"use client";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window { __introRevealed?: boolean }
}

/** Runs before first paint (see layout): turns the intro on unless the visitor prefers reduced motion; the timer is a safety net in case the page script never loads, and the listeners let a visitor skip before it has loaded. */
export const INTRO_SCRIPT =
  "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var h=document.documentElement;h.classList.add('is-intro');setTimeout(function(){h.classList.add('is-revealed')},2500);['wheel','touchstart','keydown'].forEach(function(e){addEventListener(e,function(){h.classList.add('intro-skip','is-revealed')},{passive:true,once:true})})}}catch(e){}";

const REVEAL = "lanusa:reveal";
// ms on the cover's own CSS clock, which starts at first paint (later than navigation on a real network)
const REVEAL_AT = 640; // the logo is lifting off and the slats start to open
const DONE_AT = 1330; // the last slat has left the screen

/** True while the intro cover is still up, so the hero should hold its entrance. */
export const introPending = () =>
  document.documentElement.classList.contains("is-intro") && !window.__introRevealed;

/** Calls `fn` once the cover starts to lift (straight away when there is no intro). */
export function onReveal(fn: () => void) {
  if (!introPending()) { fn(); return () => {}; }
  window.addEventListener(REVEAL, fn, { once: true });
  return () => window.removeEventListener(REVEAL, fn);
}

/** For components: false until the hero may make its entrance. */
export function useReveal() {
  const [go, setGo] = useState(false);
  useEffect(() => onReveal(() => setGo(true)), []);
  return go;
}

const reveal = () => {
  if (window.__introRevealed) return;
  window.__introRevealed = true;
  document.documentElement.classList.add("is-revealed");
  window.dispatchEvent(new Event(REVEAL));
};

const SLATS = [0, 1, 2, 3, 4, 5];

/**
 * Opening cover: the logo rises in on deep forest with a tan line drawn beneath, then the cover lifts away in six
 * slats (the slat motif of the hero slideshow and the photo frames) as the hero makes its entrance. The cover is
 * pure CSS, so it clears even before hydration; it never takes clicks, any scroll, key or touch skips it, and it
 * leaves the page once done.
 */
export default function Intro() {
  const [done, setDone] = useState(false);
  const cover = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("is-intro")) { setDone(true); return; }
    const finish = () => { reveal(); setDone(true); };
    if (html.classList.contains("intro-skip")) { finish(); return; } // skipped before this script loaded
    const now = Number(cover.current?.getAnimations()[0]?.currentTime ?? 0);
    const t1 = window.setTimeout(reveal, Math.max(0, REVEAL_AT - now));
    const t2 = window.setTimeout(finish, Math.max(0, DONE_AT - now));
    const opts = { passive: true, once: true } as const;
    const evs = ["wheel", "touchstart", "keydown"] as const;
    evs.forEach((e) => window.addEventListener(e, finish, opts));
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      evs.forEach((e) => window.removeEventListener(e, finish));
    };
  }, []);
  if (done) return null;
  return (
    <div className="intro" ref={cover} aria-hidden>
      <div className="intro__slats">
        {SLATS.map((k) => <span key={k} style={{ "--k": k } as React.CSSProperties} />)}
      </div>
      <div className="intro__mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="intro__logo" src="/images/logo.webp" width={464} height={129} alt="" />
        <span className="intro__line" />
      </div>
    </div>
  );
}
