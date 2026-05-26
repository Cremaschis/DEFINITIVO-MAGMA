"use client";

import { useRef, useEffect } from "react";

const ITEMS: { label: string; color: string; glow: string }[] = [
  { label: "CAFEÍNA NATURAL",    color: "#FFFFFF",  glow: "rgba(255,255,255,0.3)" },
  { label: "SIN CALORÍAS",       color: "#00909D", glow: "rgba(0,144,157,0.6)" },
  { label: "SIN AZÚCAR",         color: "#FFFFFF",  glow: "rgba(255,255,255,0.3)" },
  { label: "SIN NICOTINA",       color: "#EA2246", glow: "rgba(234,34,70,0.6)" },
  { label: "VITAMINA B",         color: "#FFFFFF",  glow: "rgba(255,255,255,0.3)" },
  { label: "HECHO EN ARGENTINA", color: "#FFD100", glow: "rgba(255,209,0,0.6)" },
];

function ItemList() {
  return (
    <>
      {ITEMS.map((item, i) => {
        const next = ITEMS[(i + 1) % ITEMS.length];
        return (
          <span key={i} className="inline-flex items-center shrink-0">
            <span
              className="font-black text-[18px] uppercase tracking-[0.18em]"
              style={{ color: item.color, textShadow: `0 0 18px ${item.glow}` }}
            >
              {item.label}
            </span>
            <span
              className="mx-6 text-[13px] shrink-0"
              style={{ color: next.color, textShadow: `0 0 10px ${next.glow}` }}
              aria-hidden
            >
              ✦
            </span>
          </span>
        );
      })}
    </>
  );
}

export function MarqueeBannerLight() {
  const firstRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!firstRef.current || !trackRef.current) return;

    // Double rAF: measure after fonts are painted
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!firstRef.current || !trackRef.current) return;

      const w = firstRef.current.getBoundingClientRect().width;
      const isMobile = window.innerWidth < 640;
      // 30% slower than before: mobile 4s→5.2s, desktop 5s→6.5s
      const duration = isMobile ? 6240 : 6500;
      const speed = w / duration; // px per ms

      let pos = 0;
      let lastTime: number | null = null;
      let raf: number;

      trackRef.current.style.willChange = "transform";
      trackRef.current.style.opacity = "1";

      const tick = (time: number) => {
        if (lastTime !== null) {
          pos += speed * (time - lastTime);
          // Seamless modulo wrap — no jump, no flash
          if (pos >= w) pos -= w;
          if (trackRef.current) {
            trackRef.current.style.transform = `translateX(-${pos}px)`;
          }
        }
        lastTime = time;
        raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);

      return () => cancelAnimationFrame(raf);
    }));
  }, []);

  return (
    <div className="bg-[#0A0A0A] py-5 overflow-hidden border-y border-white/[0.06]">
      {/* 4 copies: pos wraps at 1 copy width, other 3 always fill the viewport */}
      <div
        ref={trackRef}
        className="flex whitespace-nowrap"
        style={{ opacity: 0 }}
      >
        <span ref={firstRef} className="inline-flex shrink-0"><ItemList /></span>
        <span className="inline-flex shrink-0" aria-hidden><ItemList /></span>
        <span className="inline-flex shrink-0" aria-hidden><ItemList /></span>
        <span className="inline-flex shrink-0" aria-hidden><ItemList /></span>
      </div>
    </div>
  );
}
