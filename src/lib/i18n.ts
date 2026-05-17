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
    title: { hu: "Weboldalakat tervezek", en: "I design websites" },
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
    title: { hu: "Munkáim", en: "A few favorite builds" },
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
  how: {
    eyebrow: { hu: "Munkafolyamat", en: "How I work" },
    title: { hu: "Hogyan dolgozom", en: "How I work" },
    hint: { hu: "Kattints vagy vidd rá az egeret a kártyákra", en: "Click or hover over the cards" },
    cards: [
      {
        color: "#3ab5a0",
        frontNumber: { hu: "01. lépés", en: "Step 01" },
        frontTitle: { hu: "Egyeztetünk", en: "We discuss" },
        backLine1: { hu: "Egy rövid hívás", en: "A quick call" },
        backLine2: {
          hu: "Megbeszéljük az elképzeléseidet — stílus, tartalom, határidő.",
          en: "We discuss your vision — style, content, deadline.",
        },
        backLine3: { hu: "~30 perc", en: "~30 min" },
      },
      {
        color: "#e07a40",
        frontNumber: { hu: "02. lépés", en: "Step 02" },
        frontTitle: { hu: "Megtervezem", en: "I design it" },
        backLine1: { hu: "Design & szövegek", en: "Design & copy" },
        backLine2: {
          hu: "Jóváhagyásra küldöm, módosítás ingyenesen benne van.",
          en: "I send it for approval; revisions are included.",
        },
        backLine3: { hu: "3–5 nap", en: "3–5 days" },
      },
      {
        color: "#ba7517",
        frontNumber: { hu: "03. lépés", en: "Step 03" },
        frontTitle: { hu: "Megépítem", en: "I build it" },
        backLine1: { hu: "Gyors & mobilbarát", en: "Fast & mobile-friendly" },
        backLine2: {
          hu: "Kétnyelvű weboldal, kész mire a szezon indul.",
          en: "Bilingual website ready before the season starts.",
        },
        backLine3: { hu: "1–2 hét", en: "1–2 weeks" },
      },
      {
        color: "#d4537e",
        frontNumber: { hu: "04. lépés", en: "Step 04" },
        frontTitle: { hu: "Élesítjük", en: "We launch it" },
        backLine1: { hu: "Domain & utókövetés", en: "Domain & follow-up" },
        backLine2: {
          hu: "Beállítás, tesztelés, és utólagos módosítás is elérhető.",
          en: "Setup, testing, and follow-up changes are available.",
        },
        backLine3: { hu: "Kész!", en: "Done!" },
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
