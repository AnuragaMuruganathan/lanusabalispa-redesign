import type { Metadata, Viewport } from "next";
import { Gelasio, Nunito } from "next/font/google";
import "./globals.css";
import { INTRO_SCRIPT } from "@/components/Intro";

// Two families only.
// Nunito: the closest match to the rounded geometric logo lettering, and the original site's text face.
// Gelasio: metric-compatible with Georgia, the original site's headline face.
const nunito = Nunito({ subsets: ["latin"], weight: "variable", display: "swap", variable: "--font" });
const gelasio = Gelasio({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-serif" });

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "La Nusa Bali Spa | Balinese Spa & Massage in Nusa Dua, Bali",
  description:
    "An honest & affordable Bali spa in Nusa Dua since 2016. Balinese massage, private rooms with bath, spa packages and free hotel transfer.",
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "La Nusa Bali Spa, Nusa Dua",
    description: "Balinese spa rituals, private rooms and free hotel transfer in Nusa Dua, Bali.",
    images: ["/images/room-900.webp"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#173a31", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${gelasio.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
