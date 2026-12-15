"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { IMG } from "@/lib/content";
import Pic from "./Pic";
import SecBg from "./SecBg";
import { Arrow, ArrowLeft } from "./Icons";

const CARDS = [
  { img: IMG.room, cap: "Couple rooms", alt: "Couple treatment room with a private bath", pos: "50% 62%" },
  { img: IMG.roomHearts, cap: "Honeymoon setting", alt: "Room laid with flower hearts for a honeymoon ritual", pos: "50% 58%" },
  { img: IMG.lobby, cap: "Bright lounge", alt: "Bright lounge with sofas", pos: "40% 50%" },
  { img: IMG.stairs, cap: "Prepared for you", alt: "Therapist carrying flowers and oils up the stairs", pos: "50% 50%" },
  { img: IMG.transfer, cap: "Free hotel pick up", alt: "The team with the private transfer vans", pos: "50% 60%" },
  { img: IMG.port, cap: "Benoa Port pick up", alt: "Cruise ship at Benoa Port", pos: "62% 50%" },
];

const WORDS = ["Truly", "Bali,", "quality", "&", "comfort"];

/** Heading row with arrows, then a swipeable row of tall rounded cards. Scrolls sideways inside the section only. */
export default function Rooms() {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const frame = useRef(0);
  const measure = useCallback(() => {
    const r = rail.current;
    if (!r) return;
    setEdge({ start: r.scrollLeft < 8, end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 });
    // curve the row: each card turns toward the centre of the rail and shrinks a little toward the edges
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rb = r.getBoundingClientRect();
      const cx = rb.left + rb.width / 2;
      r.querySelectorAll<HTMLElement>(".rooms__card figure").forEach((f) => {
        const b = f.getBoundingClientRect();
        const d = Math.max(-1, Math.min(1, (b.left + b.width / 2 - cx) / (rb.width / 2)));
        f.style.transform = `perspective(1400px) rotateY(${(-d * 12).toFixed(2)}deg) scale(${(1 - Math.abs(d) * 0.05).toFixed(3)})`;
      });
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame.current);
    };
  }, [measure]);

  const move = (dir: 1 | -1) => {
    const r = rail.current;
    const card = r?.querySelector("li");
    if (!r || !card) return;
    r.scrollBy({ left: dir * (card.getBoundingClientRect().width + 4), behavior: "smooth" });
  };

  return (
    <section id="rooms" className="sec rooms" aria-labelledby="rooms-h">
      <SecBg img={IMG.reception} pos="50% 55%" />
      <div className="rooms__head">
        <h2 id="rooms-h" className="kin rooms__title" aria-label="Truly Bali, quality & comfort">
          {WORDS.map((w, n) => (
            <span key={n} className="kin__w" aria-hidden><span>{w}</span></span>
          ))}
        </h2>
        <p className="lead" data-reveal>Private rooms with their own bath, and a free ride from your hotel or the port.</p>
        <div className="rooms__arrows" data-reveal>
          <button type="button" aria-label="Previous photos" onClick={() => move(-1)} disabled={edge.start}><ArrowLeft /></button>
          <button type="button" aria-label="Next photos" onClick={() => move(1)} disabled={edge.end}><Arrow /></button>
        </div>
      </div>
      <ul ref={rail} className="rooms__rail" onScroll={measure} aria-label="Rooms and transfer photos">
        {CARDS.map((c) => (
          <li key={c.cap} className="rooms__card" data-tile>
            <figure>
              <div className="rooms__img stone" data-blinds><Pic img={c.img} alt={c.alt} sizes="(min-width: 1024px) 50vw, 100vw" pos={c.pos} /></div>
              <figcaption>{c.cap}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
