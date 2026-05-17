import { useEffect, useState } from "react";
import { dict, t, type Lang } from "@/lib/i18n";
import balatonHero from "@/assets/balaton-hero.jpg";

export function HeroCardStack({ lang }: { lang: Lang }) {
  const cards = [
    {
      color: "rgba(255,255,255,0.9)",
      image: balatonHero,
      frontNumber: { hu: "", en: "" },
      frontTitle: { hu: "Tervezés folyamata", en: "Design process" },
      backLine1: { hu: "", en: "" },
      backLine2: { hu: "", en: "" },
      backLine3: { hu: "", en: "" },
      isCover: true as const,
    },
    ...dict.how.cards,
  ] as const;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % cards.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [cards.length]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0 rounded-[2.5rem] bg-sand" />

      {cards.map((card, index) => {
        const offset = (index - activeIndex + cards.length) % cards.length;
        const scale = offset === 0 ? 1 : 0.92 - offset * 0.02;
        const x = offset * 16;
        const y = offset * 14;
        const rotate = offset * -3;
        const opacity = offset === 0 ? 1 : 0.6;

        const isCoverCard = "isCover" in card && card.isCover;

        return (
          <article
            key={`${t(lang, card.frontTitle)}-${index}`}
            style={{
              transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`,
              opacity,
              zIndex: cards.length - offset,
              transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="absolute inset-0 mx-auto w-[92%] h-[92%] overflow-hidden rounded-[2.5rem] border border-border bg-card/80 shadow-soft"
          >
            {isCoverCard ? (
              <>
                <img
                  src={card.image}
                  alt="Balaton cover"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/35" />
              </>
            ) : (
              <>
                <div className="absolute inset-0" style={{ backgroundColor: card.color, opacity: 0.78 }} />
                <div className="absolute inset-0 bg-white/15" />
                <div className="absolute inset-x-4 top-4 z-10">
                  <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/15 px-4 py-4 shadow-soft backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/85" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/60" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-white/80">
                        {t(lang, card.frontNumber)}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
            <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-white text-center pt-24">
              {isCoverCard ? (
                <h3 className="text-4xl font-black leading-tight">{t(lang, card.frontTitle)}</h3>
              ) : (
                <>
                  <h3 className="text-3xl font-black leading-tight">{t(lang, card.frontTitle)}</h3>
                  <p className="mt-4 text-sm uppercase tracking-[0.28em] text-white/80">{t(lang, card.backLine1)}</p>
                  <p className="mt-4 max-w-xs text-base leading-relaxed text-white/80">{t(lang, card.backLine2)}</p>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                    {t(lang, card.backLine3)}
                  </p>
                </>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
