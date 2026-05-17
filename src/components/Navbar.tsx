import { useEffect, useState } from "react";
import { Moon, Sun, Waves } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { dict, t } from "@/lib/i18n";

interface Props {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export function Navbar({ lang, setLang }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const items = [
    { id: "about", label: t(lang, dict.nav.about) },
    { id: "skills", label: t(lang, dict.nav.skills) },
    { id: "projects", label: t(lang, dict.nav.projects) },
    { id: "contact", label: t(lang, dict.nav.contact) },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <nav
          className={`flex items-center justify-between rounded-full border border-border/60 px-4 py-2.5 backdrop-blur-xl transition-all ${
            scrolled ? "bg-background/80 shadow-soft" : "bg-background/40"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft">
              <Waves className="h-4 w-4" />
            </span>
            <span className="hidden sm:inline">tothmate<span className="text-accent">.</span>portfolio</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {items.map((it) => (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  className="rounded-full px-3 py-1.5 text-sm font-semibold text-foreground/80 transition hover:bg-secondary hover:text-foreground"
                >
                  {it.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-border bg-background/60 p-0.5 text-xs font-bold">
              {(["hu", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`rounded-full px-2.5 py-1 uppercase transition ${
                    lang === l
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              onClick={() => setDark((v) => !v)}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background/60 text-foreground/80 transition hover:rotate-12 hover:text-accent"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className="md:hidden grid h-9 w-9 place-items-center rounded-full border border-border bg-background/60"
            >
              <span className="sr-only">menu</span>
              <span className="block h-0.5 w-4 bg-foreground" />
            </button>
          </div>
        </nav>

        {open && (
          <ul className="mt-2 flex flex-col gap-1 rounded-3xl border border-border bg-background/95 p-3 shadow-soft backdrop-blur md:hidden">
            {items.map((it) => (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-full px-3 py-2 text-sm font-semibold hover:bg-secondary"
                >
                  {it.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
