"use client";
import { IMG, SPECIALS } from "@/lib/content";
import Pic from "./Pic";
import SecBg from "./SecBg";
import { bookTreatment } from "./book";

/** Centred green stage: three circular offers side by side. */
export default function Specials() {
  return (
    <section id="specials" className="sec specials" aria-labelledby="spec-h">
      <SecBg img={IMG.signature} pos="50% 45%" />
      <div className="specials__head">
        <h2 id="spec-h" className="h2" data-reveal>Special this month</h2>
        <p className="lead" data-reveal>Three rituals at this month&rsquo;s best price.</p>
      </div>
      <ul className="specials__list">
        {SPECIALS.map((s) => (
          <li key={s.name} className="spec">
            <div className="spec__frame">
              <div className="spec__circle stone" data-pop>
                <Pic img={s.img} alt={s.name} sizes="(min-width: 1024px) 50vw, 100vw" />
              </div>
            </div>
            <div className="spec__text" data-reveal>
              <h3 className="h3">{s.name}</h3>
              <p className="spec__line">{s.line}</p>
              <p className="spec__meta"><span>{s.duration}</span><span className="spec__price">{s.price}</span></p>
            </div>
            <button type="button" className="btn btn--tan" onClick={() => bookTreatment(`Special: ${s.name}`)} data-reveal>
              Book this offer
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
