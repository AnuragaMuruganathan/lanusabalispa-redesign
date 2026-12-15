import { IMG } from "@/lib/content";
import Pic from "./Pic";
import SecBg from "./SecBg";
import { Bath, Gift, Van } from "./Icons";

const POINTS = [
  { icon: Gift, text: "30 minutes free on your 2nd & 3rd visit" },
  { icon: Van, text: "Free hotel pick up & drop off" },
  { icon: Bath, text: "Private rooms with shower & bath" },
];

const PILLS = [
  { img: IMG.roomTall, alt: "Twin treatment beds in a private room", pos: "50% 60%" },
  { img: IMG.reception, alt: "Reception with rattan chairs and lanterns", pos: "50% 60%" },
  { img: IMG.fruitBath, alt: "Tropical fruit and flower bath", pos: "50% 50%" },
];

/** Statement column on the left; three full-height capsule photos on the right that soften to cards on hover. */
export default function About() {
  return (
    <section id="about" className="sec about" aria-labelledby="about-h">
      <SecBg img={IMG.foot} pos="50% 55%" />
      <div className="about__text">
        <h2 id="about-h" className="about__title" data-reveal>Revitalise your mind, body and spirit</h2>
        <div className="about__foot">
          <ul className="about__points">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} data-reveal>
                <span className="about__ico"><Icon /></span>
                {text}
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn--ink" data-reveal>Book your visit</a>
        </div>
      </div>
      <div className="about__pills">
        {PILLS.map((p) => (
          <figure key={p.alt} className="pill stone" data-fan data-parallax>
            <Pic img={p.img} alt={p.alt} sizes="100vw" pos={p.pos} />
          </figure>
        ))}
      </div>
    </section>
  );
}
