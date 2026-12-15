"use client";
import { useEffect, useState } from "react";
import { BOOKABLE, CONTACT, IMG } from "@/lib/content";
import Pic from "./Pic";
import SecBg from "./SecBg";
import { Arrow, Chat, Clock, Mail, Phone, Pin } from "./Icons";

/** Charcoal finale that runs into the footer: contact column on the left, a short form card on the right. */
export default function Booking() {
  const [treatment, setTreatment] = useState("");
  const [sent, setSent] = useState(false);
  const [today, setToday] = useState<string>();
  useEffect(() => {
    const d = new Date();
    setToday(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }, []);

  useEffect(() => {
    const on = (e: Event) => setTreatment((e as CustomEvent<string>).detail);
    window.addEventListener("lanusa:book", on);
    return () => window.removeEventListener("lanusa:book", on);
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const lines = [
      "Hello La Nusa Bali Spa, I would like to book:",
      `Treatment: ${v("treatment")}`,
      `Date & time: ${v("date")} at ${v("time")}`,
      `Guests: ${v("guests")}`,
      `Name: ${v("name")}`,
      `Mobile: ${v("mobile")}`,
      v("hotel") && `Free pick up from: ${v("hotel")}`,
    ].filter(Boolean);
    window.open(`${CONTACT.whatsapp.href}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="contact" className="sec book" aria-labelledby="book-h">
      <SecBg img={IMG.port} pos="60% 50%" />
      <div className="book__info">
        <div className="book__intro">
          <h2 id="book-h" className="h2" data-reveal>Book your spa</h2>
          <p className="lead" data-reveal>Send it on WhatsApp and we confirm your time.</p>
        </div>
        <figure className="book__photo stone" data-parallax data-blinds>
          <Pic img={IMG.candle} alt="Aroma candle and frangipani" sizes="(min-width: 1024px) 50vw, 100vw" pos="50% 60%" />
        </figure>
        <ul className="book__quick" data-reveal>
          <li><a href={CONTACT.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${CONTACT.whatsapp.label}`}><Chat />{CONTACT.whatsapp.label}</a></li>
          <li><a href={CONTACT.phone1.href}><Phone />{CONTACT.phone1.label}</a></li>
          <li><a href={CONTACT.email.href}><Mail />{CONTACT.email.label}</a></li>
          <li><a href={CONTACT.maps} target="_blank" rel="noopener noreferrer"><Pin />Jl. Pratama No. 35A, Nusa Dua</a></li>
          <li><span><Clock />{CONTACT.hours}</span></li>
        </ul>
      </div>

      <form className="book__form" onSubmit={submit} data-reveal>
        <label className="f">
          <span>Full name *</span>
          <input name="name" required autoComplete="name" placeholder="Your name…" />
        </label>
        <label className="f">
          <span>Mobile / WhatsApp *</span>
          <input name="mobile" required type="tel" autoComplete="tel" inputMode="tel" placeholder="+62 812 3456 7890" />
        </label>
        <label className="f">
          <span>Date *</span>
          <input name="date" type="date" required min={today} />
        </label>
        <label className="f">
          <span>Time *</span>
          <input name="time" type="time" required min="09:00" max="21:00" />
        </label>
        <label className="f">
          <span>Guests *</span>
          <select name="guests" required defaultValue="2">
            {Array.from({ length: 10 }, (_, n) => n + 1).map((n) => (<option key={n} value={n}>{n === 1 ? "1 guest" : `${n} guests`}</option>))}
          </select>
        </label>
        <label className="f">
          <span>Hotel for free pick up</span>
          <input name="hotel" autoComplete="off" placeholder="Hotel & room…" />
        </label>
        <label className="f f--3">
          <span>Treatment *</span>
          <select name="treatment" required value={treatment} onChange={(e) => setTreatment(e.target.value)}>
            <option value="" disabled>Choose a treatment or package</option>
            {BOOKABLE.map((b) => (<option key={b} value={b}>{b}</option>))}
          </select>
        </label>
        <div className="book__submit">
          <button type="submit" className="btn btn--tan">Send on WhatsApp <Arrow /></button>
          <p className="book__fine" aria-live="polite">
            {sent ? "WhatsApp opened with your request. Press send to finish." : "Free cancellation up to 6 hours before. Please arrive 15 minutes early."}
          </p>
        </div>
      </form>
    </section>
  );
}
