"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IMG, PACKAGES, TREATMENTS } from "@/lib/content";
import Pic from "./Pic";
import SecBg from "./SecBg";
import { Arrow } from "./Icons";
import { bookTreatment } from "./book";

const TABS = [
  { key: "t", label: "Treatments", items: TREATMENTS },
  { key: "p", label: "Packages", items: PACKAGES },
] as const;

/** Typeset price board with dotted leaders. Hovering a row swaps the photo; choosing it books it. */
export default function SpaMenu() {
  const [tab, setTab] = useState<0 | 1>(0);
  const [a, setA] = useState(6);
  const items = TABS[tab].items;
  const item = items[Math.min(a, items.length - 1)];
  const pick = (n: 0 | 1) => { setTab(n); setA(0); };
  const onTabKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const n = (e.key === "Home" ? 0 : e.key === "End" ? 1 : tab === 0 ? 1 : 0) as 0 | 1;
    pick(n);
    document.getElementById(`tab-${TABS[n].key}`)?.focus();
  };

  return (
    <section id="menu" className="sec menu" aria-labelledby="menu-h">
      <SecBg img={IMG.aroma} pos="50% 50%" />
      <div className="menu__photo stone" data-blinds>
        <AnimatePresence initial={false}>
          <motion.div
            key={item.img.src}
            className="menu__shot"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Pic img={item.img} alt="" sizes="(min-width: 1024px) 90vw, 100vw" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="menu__board">
        <div className="menu__top">
          <h2 id="menu-h" className="h2" data-reveal>Our spa menu</h2>
          <div className="tabs" role="tablist" aria-label="Menu type" data-reveal onKeyDown={onTabKey}>
            {TABS.map((t, n) => (
              <button
                key={t.key}
                id={`tab-${t.key}`}
                type="button"
                role="tab"
                aria-selected={tab === n}
                aria-controls="menu-panel"
                tabIndex={tab === n ? 0 : -1}
                className={`tabs__btn${tab === n ? " is-active" : ""}`}
                onClick={() => pick(n as 0 | 1)}
              >
                {tab === n && <motion.span layoutId="tab-pill" className="tabs__pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className="tabs__txt">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${TABS[tab].key}`} className="menu__panel">
          <ul className={`menu__list menu__list--${TABS[tab].key}`}>
            {items.map((m, n) => (
              <li key={m.name}>
                <button
                  type="button"
                  className={`menu__row${m === item ? " is-active" : ""}`}
                  onMouseEnter={() => setA(n)}
                  onFocus={() => setA(n)}
                  onClick={() => bookTreatment(m.name)}
                  aria-label={`Book ${m.name}, ${m.duration}, ${m.price}`}
                >
                  <span className="menu__name">{m.name}</span>
                  <span className="menu__dots" aria-hidden />
                  <span className="menu__dur">{m.duration}</span>
                  <span className="menu__price">{m.price.replace("IDR ", "")}</span>
                  <Arrow className="menu__go" width={18} height={18} />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="menu__note" data-reveal>Prices in IDR. Choose a treatment to book it.</p>
      </div>
    </section>
  );
}
