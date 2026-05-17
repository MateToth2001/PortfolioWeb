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
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Open menu"
              className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft"
            >
              <Waves className="h-4 w-4" />
            </button>

            <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="text-sm sm:text-base">TóthMáté-Digital</span>
            </a>
          </div>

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

          {/* right-side controls removed — moved into overlay */}
        </nav>

        {open && (
          <div className="fixed inset-0 z-50 overflow-hidden bg-black/30 backdrop-blur-sm md:hidden">
            <div className="flex h-full items-center justify-center px-6 py-20">
              <div className="w-full max-w-xs rounded-[2rem] border border-border bg-background/95 p-8 text-center shadow-soft">
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground/80 shadow-sm transition hover:bg-secondary"
                >
                  ✕
                </button>
                <div className="mb-4 flex items-center justify-center gap-4">
                  <div className="flex items-center rounded-full border border-border bg-background/60 p-0.5 text-xs font-bold">
                    {(["hu", "en"] as Lang[]).map((l) => (
                      <button
                        key={l}
                        onClick={() => setLang(l)}
                        className={`rounded-full px-2.5 py-1 uppercase transition ${
                          lang === l ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground/60 hover:text-foreground"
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
                </div>
                <p className="mb-8 text-sm uppercase tracking-[0.35em] text-accent">Menu</p>
                <ul className="space-y-4">
                  {items.map((it) => (
                    <li key={it.id}>
                      <a
                        href={`#${it.id}`}
                        onClick={() => setOpen(false)}
                        className="block rounded-[1.75rem] bg-card px-5 py-4 text-left text-lg font-semibold text-foreground transition hover:bg-secondary"
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
