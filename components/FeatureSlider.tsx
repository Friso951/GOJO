"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const items = [
  {
    src: "/injerra-1.png",
    alt: "Authentieke Injera",
    title: "Authentieke Injera",
    desc: "Dagelijks vers bereid van zuiver teffmeel — de basis van elke Ethiopische maaltijd.",
  },
  {
    src: "/injerra-2.png",
    alt: "Vakkundig Bereid",
    title: "Vakkundig Bereid",
    desc: "Onze koks brengen generaties kennis mee om elk gerecht op het juiste vuur te bereiden.",
  },
  {
    src: "/injerra-3.png",
    alt: "Jaren Ervaring",
    title: "Jaren Ervaring",
    desc: "Meer dan een decennium Ethiopische gastvrijheid in het hart van Leeuwarden.",
  },
];

export default function FeatureSlider() {
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prev = () => setActive((a) => (a - 1 + items.length) % items.length);
  const next = () => setActive((a) => (a + 1) % items.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    touchStartX.current = null;
  };

  return (
    <section className="bg-[#e8e3db]">
      {/* ── Headline ── */}
      <div className="px-6 pt-16 pb-12 text-center relative">
        <div className="flex items-center justify-center gap-6 md:gap-16 mb-2">
          <span className="hidden md:block font-body text-[10px] uppercase tracking-[0.25em] text-[#2D2D2D]/50 whitespace-nowrap">
            ETHIOPISCHE KEUKEN
          </span>
          <h2 className="font-headline text-[clamp(2.2rem,7vw,5.5rem)] leading-[1] tracking-[-0.01em] text-[#2D2D2D]">
            VERWENNERIJ<br />DE GOJO WAY
          </h2>
          <span className="hidden md:block font-body text-[10px] uppercase tracking-[0.25em] text-[#2D2D2D]/50 whitespace-nowrap">
            LEEUWARDEN
          </span>
        </div>
        <p className="font-body text-sm text-[#2D2D2D]/70 leading-relaxed max-w-xl mx-auto mt-6">
          Van verse injera tot langzaam gestoofde wots — wij brengen de warmte van de Ethiopische keuken elke dag naar uw tafel.
        </p>
      </div>
      {/* ── Desktop: 3-col grid ── */}
      <div className="hidden md:grid md:grid-cols-3 gap-2">
        {items.map((item) => (
          <div key={item.title} className="flex flex-col">
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <Image src={item.src} alt={item.alt} fill className="object-cover" />
            </div>
            <div className="px-8 py-8 text-center">
              <h3 className="font-headline text-xl text-deep-red mb-3">{item.title}</h3>
              <p className="font-body text-sm text-text/70 leading-relaxed max-w-xs mx-auto">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Mobile: swipe slider ── */}
      <div className="md:hidden">
        {/* Slide */}
        <div
          className="relative w-full aspect-[4/3] overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {items.map((item, i) => (
            <div
              key={item.title}
              className="absolute inset-0 transition-opacity duration-500"
              style={{ opacity: i === active ? 1 : 0, pointerEvents: i === active ? "auto" : "none" }}
            >
              <Image src={item.src} alt={item.alt} fill className="object-cover" />
            </div>
          ))}

          {/* Prev / Next arrows */}
          <button
            onClick={prev}
            aria-label="Vorige"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white w-9 h-9 flex items-center justify-center rounded-full transition"
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label="Volgende"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white w-9 h-9 flex items-center justify-center rounded-full transition"
          >
            ›
          </button>
        </div>

        {/* Caption */}
        <div className="px-8 py-8 text-center">
          <h3 className="font-headline text-xl text-deep-red mb-3">{items[active].title}</h3>
          <p className="font-body text-sm text-text/70 leading-relaxed max-w-xs mx-auto">
            {items[active].desc}
          </p>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 pb-6">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === active ? "bg-deep-red scale-125" : "bg-deep-red/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
