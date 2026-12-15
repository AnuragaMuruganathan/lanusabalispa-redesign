"use client";
import { Fragment, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONTACT, IMG, REVIEWS } from "@/lib/content";
import Pic from "./Pic";
import SecBg from "./SecBg";
import { Arrow, Star } from "./Icons";

/** Edge-to-edge guest photo on the left; one large quote with name pills on the right. */
export default function Reviews() {
  const [i, setI] = useState(0);
  const [touched, setTouched] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const r = REVIEWS[i];

  useEffect(() => {
    if (paused || touched || reduce) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % REVIEWS.length), 7000);
    return () => window.clearTimeout(t);
  }, [i, paused, touched, reduce]);

  return (
    <section id="reviews" className="sec reviews" aria-labelledby="rev-h">
      <SecBg img={IMG.roomHearts} pos="50% 45%" />
      <figure className="reviews__photo stone" data-parallax data-blinds>
        <Pic img={IMG.guests1} alt="Happy guests in the La Nusa Bali Spa lounge" sizes="(min-width: 1024px) 60vw, 100vw" pos="50% 60%" />
      </figure>

      <div className="reviews__body" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <h2 id="rev-h" className="h2" data-reveal>What our guests say</h2>
        <div className="reviews__stage" aria-live={touched ? "polite" : "off"}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote key={r.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}>
              <span className="stars" role="img" aria-label="Rated 5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} width={20} height={20} />)}</span>
              <p className="reviews__q">
                {`\u201C${r.text}\u201D`.split(" ").map((w, n) => (
                  <Fragment key={n}>
                    <motion.span className="reviews__w" initial={{ opacity: 0, y: "0.35em" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 + n * 0.035, ease: [0.2, 0.7, 0.2, 1] }}>
                      {w}
                    </motion.span>{" "}
                  </Fragment>
                ))}
              </p>
              <p className="reviews__cite"><strong>{r.name}</strong>, {r.source}</p>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="reviews__foot" data-reveal>
          <div className="reviews__names" role="group" aria-label="Choose a review">
            {REVIEWS.map((x, n) => (
              <button key={x.name} type="button" className={n === i ? "is-active" : undefined} aria-pressed={n === i} onClick={() => { setTouched(true); setI(n); }}>
                {x.name}
              </button>
            ))}
          </div>
          <a className="link" href={CONTACT.tripadvisor} target="_blank" rel="noopener noreferrer">
            TripAdvisor reviews <Arrow width={18} height={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
