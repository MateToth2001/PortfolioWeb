import { useEffect, useState } from "react";
import { dict, t, type Lang } from "@/lib/i18n";

export function HeroCardStack({ lang }: { lang: Lang }) {
  const cards = dict.how.cards;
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

        return (
          <article
            key={t(lang, card.frontNumber)}
            style={{
              transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`,
              opacity,
              zIndex: cards.length - offset,
              transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="absolute inset-0 mx-auto w-[92%] h-[92%] overflow-hidden rounded-[2.5rem] border border-border shadow-soft"
          >
            <div className="absolute inset-0" style={{ backgroundColor: card.color }} />
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/80">{t(lang, card.frontNumber)}</p>
                <h3 className="mt-4 text-3xl font-black leading-tight">{t(lang, card.frontTitle)}</h3>
              </div>
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.28em] text-white/80">{t(lang, card.backLine1)}</p>
                <p className="text-base leading-relaxed">{t(lang, card.backLine2)}</p>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                  {t(lang, card.backLine3)}
                </p>
              </div>
            </div>
          </article>
        );
      })}

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {cards.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all ${
              index === activeIndex ? "bg-primary w-10" : "bg-border w-2 hover:bg-foreground/60"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
