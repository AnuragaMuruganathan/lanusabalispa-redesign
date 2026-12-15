import { CONTACT, NAV } from "@/lib/content";
import { Facebook, Instagram, Phone, Pin } from "./Icons";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr__row">
        <a href="#home" className="ftr__logo" aria-label="La Nusa Bali Spa, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.webp" width={464} height={129} alt="La Nusa Bali Spa" loading="lazy" translate="no" />
        </a>
        <nav className="ftr__nav" aria-label="Footer">
          {NAV.map((n) => (<a key={n.id} href={`#${n.id}`}>{n.label}</a>))}
        </nav>
        <ul className="ftr__links">
          <li><a href={CONTACT.maps} target="_blank" rel="noopener noreferrer"><Pin />Nusa Dua, Bali</a></li>
          <li><a href={CONTACT.phone2.href}><Phone />{CONTACT.phone2.label}</a></li>
          <li><a href={CONTACT.instagram.href} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a></li>
          <li><a href={CONTACT.facebook.href} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a></li>
        </ul>
      </div>
      <p className="ftr__copy">© 2026 La Nusa Bali Spa. All rights reserved.</p>
    </footer>
  );
}
