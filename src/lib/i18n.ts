export type Lang = "hu" | "en";

export const dict = {
  nav: {
    about: { hu: "Rólam", en: "About" },
    skills: { hu: "Képességek", en: "Skills" },
    projects: { hu: "Projektek", en: "Projects" },
    contact: { hu: "Kapcsolat", en: "Contact" },
  },
  hero: {
    hi: { hu: "Szia, én Tóth Máté vagyok 👋", en: "Hi, I'm Tóth Máté 👋" },
    title: { hu: "Kezdő weboldalakat készítek", en: "I create beginner websites" },
    typed: {
      hu: ["apartmanoknak", "vendégházaknak", "nyaralóknak", "panzióknak"],
      en: ["apartments", "guesthouses", "vacation rentals", "lakeside villas"],
    },
    cta: { hu: "Nézd meg munkáim", en: "See my work" },
    ctaAlt: { hu: "Beszéljünk", en: "Let's chat" },
  },
  about: {
    eyebrow: { hu: "Rólam", en: "About me" },
    title: { hu: "Egy fejlesztő, aki segítene szeretne másokon a nagy weboldalak világában.", en: "A developer who wants to help others in the world of big websites." },
    body: {
      hu: "Gyerekkorom nyarait a Balatonnál töltöttem, és örökre belém ivódott a hely hangulata. Azóta vonzanak a balatoni apartmanok és vendégházak — és látom, hány csodás hely bujkál egy elavult Facebook oldal mögött. Azért építek weboldalakat, hogy a vendégek megtalálják őket, a tulajdonosok pedig végre nyugodtan ihassák meg a fröccsüket.",
      en: "I spent my childhood summers at Lake Balaton, and the place left a lasting mark on me. Ever since, I've been drawn to Balaton apartments and guesthouses — and I keep seeing how many wonderful places hide behind an outdated Facebook page. I build websites so guests can actually find them, and owners can finally enjoy their well-earned fröccs in peace.",
    },
    facts: [
      { hu: "Apartman online", en: "Apartments online" },
      { hu: "100% mobilbarát", en: "100% mobile-friendly" },
      { hu: "Saját foglalási widget", en: "Custom booking widget" },
    ],
  },
  skills: {
    eyebrow: { hu: "Képességek", en: "Skills" },
    title: { hu: "Az eszköztáram", en: "My toolkit" },
    sub: { hu: "Modern, gyors és karbantartható.", en: "Modern, fast, maintainable." },
  },
  projects: {
    eyebrow: { hu: "Projektek", en: "Projects" },
    title: { hu: "Néhány kedvenc munkám", en: "A few favorite builds" },
    view: { hu: "Megnézem", en: "View project" },
    items: [
      {
        name: "Sirály Apartman",
        place: { hu: "Siófok", en: "Siófok" },
        desc: {
          hu: "Foglalási rendszer, galéria és kétnyelvű oldal egy családi apartmannak.",
          en: "Booking system, gallery and bilingual site for a family apartment.",
        },
      },
      {
        name: "Villa Levendula",
        place: { hu: "Tihany", en: "Tihany" },
        desc: {
          hu: "Elegáns one-pager hangulatos fotókkal és közvetlen email foglalással.",
          en: "Elegant one-pager with mood photography and direct email bookings.",
        },
      },
      {
        name: "Nádas Vendégház",
        place: { hu: "Balatonfüred", en: "Balatonfüred" },
        desc: {
          hu: "Szezonális árak, vendégvélemények és helyi tippek egy boutique panziónak.",
          en: "Seasonal rates, guest reviews and local tips for a boutique guesthouse.",
        },
      },
    ],
  },
  contact: {
    eyebrow: { hu: "Kapcsolat", en: "Contact" },
    title: { hu: "Építsünk valamit együtt!", en: "Let's build something together!" },
    sub: { hu: "Írj pár sort — 24 órán belül válaszolok.", en: "Drop a line — I reply within 24 hours." },
    name: { hu: "Neved", en: "Your name" },
    email: { hu: "Email", en: "Email" },
    message: { hu: "Üzenet", en: "Message" },
    send: { hu: "Küldés", en: "Send message" },
    sent: { hu: "Köszönöm! Hamarosan válaszolok 🌊", en: "Thanks! I'll get back to you soon 🌊" },
  },
  footer: {},
} as const;

export const t = (lang: Lang, value: { hu: string; en: string } | readonly string[] | string[]) => {
  if (Array.isArray(value)) return value as string[];
  return (value as { hu: string; en: string })[lang];
};
