"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONTACT, IMG, SLIDES } from "@/lib/content";
import Pic from "./Pic";
import { Arrow, Star } from "./Icons";
import { bookTreatment } from "./book";
import { useReveal } from "./Intro";

const BAND = ["Balinese massage", "Lulur body scrub", "Aromatherapy", "Fruit facials", "Tropical fruit bath", "Foot reflexology", "Warm stone therapy", "Four hands ritual", "Shirodhara", "Hair creambath"];
const LINES = [["Honest", "&"], ["affordable"], ["Bali", "spa"]];
const STRIPS = [0, 1, 2, 3, 4, 5];
const N = SLIDES.length;

/**
 * Pebble garden: headline column on the left; on the right a sage clay slab with one large stone photo and two
 * smaller pebbles showing the photos next in line. Every 6s the large stone takes the next photo in six strips
 * that slide up (an idea from The Ayur Hub), and the pebbles move along. No controls, no counters, no text on photos.
 */
export default function Hero() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const go = useReveal(); // the stones wait for the intro cover to lift

  // the three first photos load with the page; the others follow once it has loaded
  useEffect(() => {
    const load = () => setReady(true);
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  useEffect(() => {
    if (!ready || paused || reduce) return;
    const t = window.setTimeout(() => { setPrev(i); setI((i + 1) % N); }, 6000);
    return () => window.clearTimeout(t);
  }, [i, ready, paused, reduce]);

  return (
    <section id="home" className="sec hero" aria-label="Welcome">
      <div className="hero__bg" aria-hidden>
        <Pic img={IMG.room} alt="" sizes="(min-width: 1024px) 100vw, 400vw" eager pos="50% 60%" />
      </div>
      <div className="hero__text">
        <h1 className="hero__title kin" aria-label="Honest & affordable Bali spa">
          {LINES.map((line, l) => (
            <span key={l} className="hero__line" aria-hidden>
              {line.map((w) => (
                <span key={w} className="kin__w"><span>{w}</span></span>
              ))}
            </span>
          ))}
        </h1>
        <div className="hero__foot">
          <p className="lead" data-reveal>Balinese rituals in Nusa Dua since 2016, with free pick up from your hotel.</p>
          <div className="btns" data-reveal>
            <button type="button" className="btn btn--tan" onClick={() => bookTreatment()}>Book now <Arrow /></button>
            <a href="#menu" className="btn btn--line">Spa menu</a>
          </div>
          <a className="hero__award" href={CONTACT.tripadvisor} target="_blank" rel="noopener noreferrer" data-reveal>
            <span className="stars" role="img" aria-label="Rated 5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} width={18} height={18} />)}</span>
            <span>Travellers&rsquo; Choice 2026 on TripAdvisor</span>
          </a>
        </div>
      </div>

      <div className="hero__slab" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <motion.div
          className="hero__stone hero__stone--main stone"
          role="img"
          aria-label={SLIDES[i].alt}
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={go ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.1 }}
        >
          <Pic img={SLIDES[prev].img} alt="" sizes="(min-width: 1024px) 60vw, 130vw" eager={prev === 0} pos={SLIDES[prev].pos} />
          {i !== prev && (
            <div key={i} className="hero__strips" aria-hidden>
              {STRIPS.map((k) => (
                <motion.div
                  key={k}
                  className="hero__strip"
                  style={{ left: `calc(${k} * 100% / 6)` }}
                  initial={{ y: "101%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: k * 0.07, ease: [0.7, 0, 0.2, 1] }}
                >
                  <Pic img={SLIDES[i].img} alt="" sizes="(min-width: 1024px) 60vw, 130vw" pos={SLIDES[i].pos} style={{ left: `calc(${-k} * (100% - 1px))` }} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {[1, 2].map((k) => {
          const s = SLIDES[(i + k) % N];
          return (
            <motion.div
              key={k}
              className={`hero__stone hero__stone--${k === 1 ? "b" : "c"} stone`}
              initial={reduce ? false : { opacity: 0, y: -40, rotate: 0 }}
              animate={go ? { opacity: 1, y: 0, rotate: k === 1 ? 3 : -2 } : { opacity: 0, y: -40, rotate: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.2 + k * 0.16 }}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={s.alt}
                  className="hero__shot"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {(ready || i === 0) && <Pic img={s.img} alt="" sizes="(min-width: 1024px) 30vw, 60vw" eager={i === 0} pos={s.pos} />}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <div className="hero__band">
        <div className="hero__track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} aria-label={copy === 0 ? "Our treatments" : undefined}>
              {BAND.map((t) => (<li key={t}>{t}</li>))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
