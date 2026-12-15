"use client";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";
import { Close, Menu } from "./Icons";
import { scrollToId } from "./scroll";

export default function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = ["home", ...NAV.map((n) => n.id), "contact"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    // a thin band 40% down the viewport: whichever section crosses it is the current one
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    // let the menu close first, then land the section exactly under the header
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
  };

  return (
    <header className="hdr">
      <div className="hdr__in">
        <a href="#home" className="hdr__logo" onClick={(e) => go(e, "home")} aria-label="La Nusa Bali Spa, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.webp" width={464} height={129} fetchPriority="high" alt="La Nusa Bali Spa, TripAdvisor Travellers' Choice 2026" />
        </a>
        <nav className="hdr__nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)} className={active === n.id ? "is-active" : undefined} aria-current={active === n.id ? "true" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn--tan hdr__cta" onClick={(e) => go(e, "contact")}>
          Book now
        </a>
        <button type="button" className="hdr__burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? <Close width={26} height={26} /> : <Menu width={26} height={26} />}
        </button>
      </div>
      <nav id="mobile-nav" className={`mnav${open ? " is-open" : ""}`} aria-label="Mobile" hidden={!open}>
        {[{ id: "home", label: "Home" }, ...NAV, { id: "contact", label: "Book now" }].map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)} className={active === n.id ? "is-active" : undefined}>
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
