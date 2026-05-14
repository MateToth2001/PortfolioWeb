import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Code2,
  Github,
  Instagram,
  Mail,
  MapPin,
  Palette,
  Rocket,
  Send,
  Sparkles,
  Smartphone,
  Linkedin,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { dict, t } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { WaveDivider } from "@/components/WaveDivider";
import { Typewriter } from "@/components/Typewriter";
import heroIllustration from "@/assets/balaton-hero.jpg";
import portrait from "@/assets/about-portrait.png";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Marci Balaton — Webfejlesztő balatoni apartmanoknak" },
      {
        name: "description",
        content:
          "Playful, modern websites for Lake Balaton apartments and vacation rentals. Bilingual HU/EN portfolio of Marci, a friendly Balaton-based web developer.",
      },
      { property: "og:title", content: "Marci Balaton — Web developer for lakeside rentals" },
      {
        property: "og:description",
        content: "Bilingual HU/EN portfolio for a web developer specializing in Lake Balaton vacation rentals.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [lang, setLang] = useState<Lang>("hu");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const skills = [
    { name: "React", icon: Code2 },
    { name: "TypeScript", icon: Code2 },
    { name: "Next.js", icon: Rocket },
    { name: "Tailwind", icon: Palette },
    { name: "Figma", icon: Palette },
    { name: "Astro", icon: Sparkles },
    { name: "Stripe", icon: Sparkles },
    { name: "Mobile-first", icon: Smartphone },
    { name: "SEO", icon: Sparkles },
  ];

  const projects = dict.projects.items.map((p, i) => ({
    ...p,
    image: [project1, project2, project3][i],
  }));

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navbar lang={lang} setLang={setLang} />

      {/* HERO */}
      <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
        {/* floating blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="pointer-events-none absolute -top-10 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-float-delayed" />
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-40" />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-accent" />
              </span>
              {t(lang, dict.hero.badge)}
            </span>
            <p className="mt-6 font-display text-2xl text-foreground/70 md:text-3xl">
              {t(lang, dict.hero.hi)}
            </p>
            <h1 className="mt-3 font-display text-5xl font-black leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
              <span className="text-gradient-lake">{lang === "hu" ? "Weboldalakat" : "Websites"}</span>
              <br />
              {lang === "hu" ? "építek " : "for "}
              <span className="relative inline-block">
                <Typewriter words={dict.hero.typed[lang] as unknown as string[]} className="text-accent" />
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground/70 md:text-xl">
              {lang === "hu"
                ? "Friss, gyors és kétnyelvű weboldalak — hogy a balatoni vendégeid azonnal beleszeressenek a helybe, még mielőtt megérkeznek."
                : "Fresh, fast, bilingual websites — so your Balaton guests fall in love with the place before they even arrive."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-soft transition hover:scale-[1.03] hover:shadow-lg"
              >
                {t(lang, dict.hero.cta)}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-base font-bold text-foreground transition hover:bg-secondary"
              >
                {t(lang, dict.hero.ctaAlt)}
              </a>
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-sand" />
              <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-secondary" />
              <img
                src={heroIllustration}
                alt="Lake Balaton illustration with sailboat"
                width={1536}
                height={1024}
                className="relative z-10 h-full w-full rounded-[2.5rem] object-cover shadow-soft"
              />
              {/* floating chips */}
              <div className="absolute -left-6 top-8 z-20 rounded-2xl bg-card px-3 py-2 text-xs font-bold shadow-soft animate-float">
                <span className="mr-1">⛵</span> {lang === "hu" ? "Balatonfüred" : "Balatonfüred"}
              </div>
              <div className="absolute -right-4 bottom-10 z-20 rounded-2xl bg-accent px-3 py-2 text-xs font-bold text-accent-foreground shadow-soft animate-float-delayed">
                <span className="mr-1">🌅</span> {lang === "hu" ? "naplemente garantálva" : "sunsets included"}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider color="var(--color-secondary)" />

      {/* ABOUT */}
      <section id="about" className="bg-secondary py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-12 md:items-center">
          <div className="relative md:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-sm">
              <div className="absolute inset-0 rounded-full bg-sand ring-wave" />
              <img
                src={portrait}
                alt="Marci portrait"
                width={768}
                height={768}
                loading="lazy"
                className="relative z-10 h-full w-full rounded-full object-cover"
              />
              <div className="absolute -bottom-2 -right-2 z-20 rounded-2xl bg-card px-3 py-2 text-xs font-bold shadow-soft">
                <MapPin className="mr-1 inline h-3 w-3 text-accent" />
                Balatonfüred, HU
              </div>
            </div>
          </div>
          <div className="md:col-span-7">
            <span className="text-xs font-black uppercase tracking-[0.25em] text-accent">
              {t(lang, dict.about.eyebrow)}
            </span>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight md:text-5xl">
              {t(lang, dict.about.title)}
            </h2>
            <p className="mt-5 text-lg text-secondary-foreground/80">{t(lang, dict.about.body)}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {dict.about.facts.map((f, i) => (
                <li
                  key={i}
                  className="rounded-2xl border border-border bg-card p-4 text-sm font-bold text-foreground shadow-soft"
                >
                  <span className="mb-1 block text-2xl">{["🏖️", "📱", "📅"][i]}</span>
                  {t(lang, f)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <WaveDivider flip color="var(--color-secondary)" />

      {/* SKILLS */}
      <section id="skills" className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-[0.25em] text-accent">
              {t(lang, dict.skills.eyebrow)}
            </span>
            <h2 className="mt-3 font-display text-4xl font-black md:text-5xl">{t(lang, dict.skills.title)}</h2>
            <p className="mt-4 text-foreground/70">{t(lang, dict.skills.sub)}</p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {skills.map((s, i) => {
              const Icon = s.icon;
              const palette = [
                "bg-primary text-primary-foreground",
                "bg-sand text-sand-foreground",
                "bg-accent text-accent-foreground",
                "bg-card border border-border text-foreground",
              ];
              const cls = palette[i % palette.length];
              return (
                <span
                  key={s.name}
                  style={{ animationDelay: `${i * 60}ms` }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-soft transition hover:-translate-y-1 hover:rotate-[-2deg] animate-pop ${cls}`}
                >
                  <Icon className="h-4 w-4" />
                  {s.name}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider color="var(--color-sand)" />

      {/* PROJECTS */}
      <section id="projects" className="bg-sand py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.25em] text-accent">
                {t(lang, dict.projects.eyebrow)}
              </span>
              <h2 className="mt-3 font-display text-4xl font-black md:text-5xl">
                {t(lang, dict.projects.title)}
              </h2>
            </div>
            <a href="#contact" className="text-sm font-bold text-accent hover:underline">
              {lang === "hu" ? "A te apartmanod itt lehetne →" : "Your rental could be here →"}
            </a>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <article
                key={p.name}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:-translate-y-2 hover:shadow-lg"
                style={{ rotate: `${i % 2 === 0 ? "-1deg" : "1deg"}` }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={p.image}
                    alt={p.name}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold">{p.name}</h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-secondary-foreground">
                      <MapPin className="h-3 w-3" />
                      {t(lang, p.place)}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/70">{t(lang, p.desc)}</p>
                  <a
                    href="#"
                    className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-bold text-accent hover:gap-3 transition-all"
                  >
                    {t(lang, dict.projects.view)}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider flip color="var(--color-sand)" />

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden py-24 md:py-32">
        <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="pointer-events-none absolute bottom-0 -left-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl animate-float-delayed" />

        <div className="relative mx-auto grid max-w-5xl gap-12 px-4 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-accent">
              {t(lang, dict.contact.eyebrow)}
            </span>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight md:text-5xl">
              {t(lang, dict.contact.title)}
            </h2>
            <p className="mt-4 text-lg text-foreground/70">{t(lang, dict.contact.sub)}</p>

            <div className="mt-6 space-y-2 text-sm font-semibold text-foreground/80">
              <a href="mailto:hello@marci.balaton" className="flex items-center gap-2 hover:text-accent">
                <Mail className="h-4 w-4 text-accent" /> hello@marci.balaton
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> Balatonfüred, Hungary
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              {[
                { Icon: Github, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Instagram, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground/70 shadow-soft transition hover:-translate-y-1 hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="relative rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8"
          >
            <div className="absolute -top-4 -right-4 rounded-full bg-accent px-3 py-1.5 text-xs font-black uppercase text-accent-foreground shadow-soft">
              {lang === "hu" ? "ingyen kávé ☕" : "free coffee ☕"}
            </div>
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-foreground/60">
                  {t(lang, dict.contact.name)}
                </span>
                <input
                  required
                  type="text"
                  className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-foreground/60">
                  {t(lang, dict.contact.email)}
                </span>
                <input
                  required
                  type="email"
                  className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-foreground/60">
                  {t(lang, dict.contact.message)}
                </span>
                <textarea
                  required
                  rows={4}
                  className="w-full resize-none rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
              </label>
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-soft transition hover:scale-[1.02]"
              >
                {sent ? t(lang, dict.contact.sent) : t(lang, dict.contact.send)}
                {!sent && <Send className="h-4 w-4 transition group-hover:translate-x-1" />}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-secondary py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-secondary-foreground/70 md:flex-row">
          <p>© {new Date().getFullYear()} marci.balaton</p>
          <p className="flex items-center gap-1.5">
            {t(lang, dict.footer.rights)} <span className="text-accent">🌊</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
