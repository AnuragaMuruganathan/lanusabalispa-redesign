// All copy is taken from lanusabalispa.com and shortened. Prices and durations are unchanged.

export type Img = { src: string; w: number; h: number; small?: string; sw?: number };

const img = (name: string, w: number, h: number, sw?: number): Img => ({
  src: `/images/${name}.webp`,
  w,
  h,
  ...(sw ? { small: `/images/${name}-${sw}.webp`, sw } : {}),
});

export const IMG = {
  port: img("port", 1800, 1349, 900),
  signature: img("signature", 1254, 923, 800),
  honeymoon: img("honeymoon", 1086, 814, 760),
  room: img("room", 1680, 1260, 900),
  roomTall: img("room-tall", 1125, 1500, 700),
  roomHearts: img("room-hearts", 1200, 1540, 700),
  foot: img("foot", 1280, 853, 700),
  hair: img("hair", 1000, 667),
  stone: img("stone", 1000, 667),
  candle: img("candle", 720, 720),
  fruitBath: img("fruit-bath", 720, 900),
  balinese: img("balinese", 1280, 854, 700),
  lulur: img("lulur", 1280, 853, 700),
  aroma: img("aroma", 1280, 850, 700),
  facial: img("facial", 1280, 853, 700),
  transfer: img("transfer", 1400, 1050, 900),
  lobby: img("lobby", 1160, 600),
  stairs: img("stairs", 1160, 600),
  oils: img("oils", 1160, 600),
  reception: img("reception", 1400, 1400, 700),
  guests1: img("guests-1", 900, 900),
} satisfies Record<string, Img>;

export const CONTACT = {
  address: "Jl. Pratama No. 35A, Nusa Dua, Badung, Bali 80361",
  maps: "https://maps.app.goo.gl/kvPwkzh2fPa3EMY48",
  hours: "Daily, 09:00 – 22:00",
  phone1: { label: "+62 361 778877", href: "tel:+62361778877" },
  phone2: { label: "+62 361 773376", href: "tel:+62361773376" },
  whatsapp: { label: "+62 819 9926 5701", href: "https://wa.me/6281999265701" },
  line: { label: "Line: nusabalispa", href: "https://line.me/R/ti/p/~nusabalispa" },
  wechat: "WeChat & KakaoTalk: +62 819 9926 5701",
  email: { label: "nusaspa@gmail.com", href: "mailto:nusaspa@gmail.com" },
  instagram: { label: "@lanusabalispa", href: "https://instagram.com/lanusabalispa" },
  facebook: { label: "@nusabalispa", href: "https://www.facebook.com/nusabalispa" },
  tripadvisor:
    "https://www.tripadvisor.com/Attraction_Review-g297698-d10436197-Reviews-La_Nusa_Bali_Spa-Nusa_Dua_Benoa_South_Kuta_Badung_Regency_Bali.html",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "menu", label: "Spa menu" },
  { id: "specials", label: "Specials" },
  { id: "rooms", label: "Rooms" },
  { id: "reviews", label: "Reviews" },
];

export const SLIDES = [
  { img: IMG.lulur, alt: "Balinese lulur body scrub", pos: "50% 40%" },
  { img: IMG.signature, alt: "Signature aromatherapy massage with homemade oil", pos: "50% 45%" },
  { img: IMG.honeymoon, alt: "Honeymoon ritual room with flower hearts", pos: "50% 55%" },
  { img: IMG.facial, alt: "Fresh fruit facial", pos: "50% 45%" },
  { img: IMG.port, alt: "Cruise ship at Benoa Port, free pick up", pos: "50% 60%" },
];

export type MenuItem = { name: string; duration: string; price: string; img: Img };

export const TREATMENTS: MenuItem[] = [
  { name: "Hair Creambath", duration: "60 min", price: "IDR 460K", img: IMG.hair },
  { name: "Ear Candle", duration: "30 min", price: "IDR 200K", img: IMG.candle },
  { name: "Fruit Skin Rejuvenation", duration: "60 min", price: "IDR 490K", img: IMG.facial },
  { name: "Natural Skin Wellness", duration: "60 min", price: "IDR 460K", img: IMG.oils },
  { name: "Foot Reflexology", duration: "90 min", price: "IDR 390K", img: IMG.foot },
  { name: "Kids Aromatherapy Wellness", duration: "90 min", price: "IDR 390K", img: IMG.aroma },
  { name: "La Nusa Bali Signature Aromatherapy", duration: "90 min", price: "IDR 495K", img: IMG.signature },
  { name: "Acupressure Recovery (No Oil)", duration: "90 min", price: "IDR 495K", img: IMG.balinese },
  { name: "Acupressure & Herbal Recovery", duration: "90 min", price: "IDR 580K", img: IMG.stone },
  { name: "Hot Rattan Therapy", duration: "90 min", price: "IDR 580K", img: IMG.balinese },
  { name: "Aloe Vera Cooling Therapy", duration: "90 min", price: "IDR 580K", img: IMG.aroma },
  { name: "Babymoon Wellness (until 7 months)", duration: "90 min", price: "IDR 580K", img: IMG.room },
  { name: "Warm Stone Therapy", duration: "90 min", price: "IDR 580K", img: IMG.stone },
  { name: "Warm Oil Therapy", duration: "90 min", price: "IDR 580K", img: IMG.aroma },
  { name: "Ayurvedic Shirodhara Ritual", duration: "120 min", price: "IDR 890K", img: IMG.candle },
  { name: "Four Hands Harmony Ritual", duration: "90 min", price: "IDR 730K", img: IMG.signature },
  { name: "Botanical Fruit Ritual", duration: "90 min", price: "IDR 760K", img: IMG.fruitBath },
  { name: "Body Renewal Ritual", duration: "90 min", price: "IDR 690K", img: IMG.lulur },
];

export const PACKAGES: MenuItem[] = [
  { name: "Cozy Recharge", duration: "2 hours", price: "IDR 800K", img: IMG.stone },
  { name: "Tropical Fruit Bath Ritual", duration: "2 hours", price: "IDR 890K", img: IMG.fruitBath },
  { name: "Men's Wellness Retreat", duration: "2.5 hours", price: "IDR 890K", img: IMG.balinese },
  { name: "Timeless Rejuvenation", duration: "2.5 hours", price: "IDR 890K", img: IMG.foot },
  { name: "After Sun Recovery", duration: "2.5 hours", price: "IDR 890K", img: IMG.aroma },
  { name: "Twin Serenity Ritual", duration: "2.5 hours", price: "IDR 990K", img: IMG.signature },
  { name: "Honeymoon Escape Ritual", duration: "2.5 hours", price: "IDR 2.050K for 2", img: IMG.honeymoon },
  { name: "Ultimate Relaxation Journey", duration: "3 hours", price: "IDR 890K", img: IMG.room },
  { name: "Indonesian Wellness Heritage", duration: "3 hours", price: "IDR 990K", img: IMG.lulur },
  { name: "Ayurvedic Serenity Journey", duration: "3 hours", price: "IDR 1.190K", img: IMG.candle },
  { name: "Signature Wellness Retreat", duration: "5 hours", price: "IDR 1.850K", img: IMG.reception },
  { name: "Grand Wellness Retreat", duration: "5 hours", price: "IDR 2.050K", img: IMG.roomTall },
];

export const SPECIALS = [
  { name: "Kids massage", duration: "90 minutes", price: "IDR 390K", img: IMG.aroma, line: "A gentle oil massage made for children." },
  { name: "Cozy refresh", duration: "2 hours", price: "IDR 800K", img: IMG.stone, line: "Foot bath, warm stone massage and scrub." },
  { name: "Male spa", duration: "2.5 hours", price: "IDR 890K", img: IMG.balinese, line: "Massage, coffee scrub and a facial for men." },
];

// Excerpts of the guests' own words, cut down but not reworded.
export const REVIEWS = [
  { name: "Edison W", source: "Google review", text: "From hotel pick up and welcome tea to the treatment, everything was flawless. Highly recommended." },
  { name: "Anton D", source: "Review", text: "The staff was great and the massage can be adjusted to you. I advise everyone!" },
  { name: "Angie N", source: "Instagram", text: "First time trying the four hands massage, love it! Friendly service at a reasonable price." },
  { name: "Jasmin", source: "Instagram", text: "Best place for ultimate relaxation in Nusa Dua." },
];

export const BOOKABLE = [
  ...TREATMENTS.map((t) => t.name),
  ...PACKAGES.map((p) => p.name),
  ...SPECIALS.map((s) => `Special: ${s.name}`),
];
