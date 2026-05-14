export type Lang = "hu" | "en";

export const dict = {
  nav: {
    about: { hu: "Rólam", en: "About" },
    skills: { hu: "Képességek", en: "Skills" },
    projects: { hu: "Projektek", en: "Projects" },
    contact: { hu: "Kapcsolat", en: "Contact" },
  },
  hero: {
    hi: { hu: "Szia, én vagyok Marci 👋", en: "Hi, I'm Marci 👋" },
    title: { hu: "Weboldalakat építek a Balaton partján.", en: "I build websites on the shores of Balaton." },
    typed: {
      hu: ["balatoni apartmanoknak", "vendégházaknak", "nyaralóknak", "panzióknak"],
      en: ["Balaton apartments", "guesthouses", "vacation rentals", "lakeside villas"],
    },
    cta: { hu: "Nézd meg munkáim", en: "See my work" },
    ctaAlt: { hu: "Beszéljünk", en: "Let's chat" },
    badge: { hu: "Szabad foglalások 2026 nyarára", en: "Booking summer 2026 spots" },
  },
  about: {
    eyebrow: { hu: "Rólam", en: "About me" },
    title: { hu: "Egy fejlesztő, aki imádja a tavat.", en: "A developer who loves the lake." },
    body: {
      hu: "Nyaranta Balatonfüreden nőttem fel, és láttam, hány csodás apartman bujkál a neten egy elavult Facebook oldal mögött. Azért építek weboldalakat, hogy a vendégek megtalálják őket — és a tulajdonosok végre nyugodtan ihassák meg a fröccsüket.",
      en: "I grew up summering in Balatonfüred and watched countless beautiful apartments hide behind dusty Facebook pages. I build websites so guests can actually find them — and owners can finally enjoy their fröccs in peace.",
    },
    facts: [
      { hu: "30+ apartman online", en: "30+ apartments online" },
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
  footer: {
    rights: { hu: "Készült szeretettel a Balaton partján.", en: "Made with love on the shores of Balaton." },
  },
} as const;

export const t = (lang: Lang, value: { hu: string; en: string } | readonly string[] | string[]) => {
  if (Array.isArray(value)) return value as string[];
  return (value as { hu: string; en: string })[lang];
};
