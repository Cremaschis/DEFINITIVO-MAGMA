"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { content } from "@/lib/content";
import { useBundle } from "@/lib/bundle-context";
import { cn } from "@/lib/utils";
import { SiteIcon } from "@/lib/icons";

const PACK_SRCS: Record<string, string> = {
  "1-mint":   "/packs/x1mint.webp",
  "1-cherry": "/packs/x1cherry.webp",
  "2-mint":   "/packs/x2mint.png",
  "2-cherry": "/packs/x2cherry.png",
  "2-mixed":  "/packs/x2mix.png",
  "4-mint":   "/packs/x4mint.png",
  "4-cherry": "/packs/x4cherry.png",
  "4-mixed":  "/packs/x4mix.png",
  "6-mint":   "/packs/x6mint.png",
  "6-cherry": "/packs/x6%20cherry.png",
  "6-mixed":  "/packs/x6mix.png",
};

const ease = [0.16, 1, 0.3, 1] as const;

const ROTATING_COPY = [
  "Elegí antes de entrenar",
  "Elegí antes de estudiar",
  "Elegí antes de trabajar",
] as const;

function fmt(n: number) {
  return n.toLocaleString("es-AR");
}

export function OfferSection() {
  const { bundles } = content;
  const { selectedId: selected, setSelectedId: setSelected } = useBundle();
  const [flavor, setFlavor] = useState<string>(bundles.defaultFlavor);
  const [copyIdx, setCopyIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCopyIdx((i) => (i + 1) % ROTATING_COPY.length), 2500);
    return () => clearInterval(t);
  }, []);

  const active = bundles.items.find((b) => b.id === selected)!;

  // Flavors available for the current quantity selection
  const availableFlavors = bundles.flavors.filter(
    (f) => !(selected === "1" && f.id === "mixed")
  );

  function handleSelectBundle(id: string) {
    setSelected(id);
    // qty=1 has no mixed pack render
    if (id === "1" && flavor === "mixed") {
      setFlavor("mint");
    }
  }

  function getPackSrc(qty: number): string {
    const key = `${qty}-${flavor}`;
    if (PACK_SRCS[key]) return PACK_SRCS[key];
    // qty=1 fallback: frente images
    return flavor === "cherry" ? "/cherry/frente cherry.webp" : "/mint/frente mint.webp";
  }

  return (
    <section id="bundles" className="relative bg-[#040404] section-py overflow-hidden">
      {/* Yellow energy aura */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-[0.06]"
          style={{ background: "radial-gradient(circle at 100% 0%, #FFD100 0%, transparent 70%)", filter: "blur(100px)" }} />
      </div>
      <div className="container-max">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="relative text-center max-w-[540px] mx-auto z-10"
        >
          <span className="eyebrow">{bundles.eyebrow}</span>
          <h2 className="mt-4 text-h1 font-black text-white">{bundles.headline}</h2>
          <p className="mt-3 text-[17px] text-white/55 text-pretty">{bundles.subheadline}</p>
        </motion.div>

        {/* ── FLAVOR SELECTOR ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="mt-10"
        >
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-white/35 mb-3">
            Sabor
          </p>
          <div className="flex flex-wrap gap-2.5">
            {availableFlavors.map((f) => (
              <button
                key={f.id}
                onClick={() => setFlavor(f.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-btn border text-[12px] font-black uppercase tracking-[0.08em] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magma-yellow",
                  flavor === f.id
                    ? "border-magma-yellow/70 text-white bg-[#1A1400] shadow-[0_0_16px_rgba(255,209,0,0.15),inset_0_1px_0_rgba(255,209,0,0.1)]"
                    : "border-white/[0.1] text-white/45 bg-white/[0.02] hover:border-white/30 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <span
                  className="size-2 rounded-full shrink-0"
                  style={{ backgroundColor: f.color, boxShadow: flavor === f.id ? `0 0 6px ${f.color}` : "none" }}
                />
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── BUNDLE CARDS ── compact horizontal rows */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="mt-5 flex flex-col gap-2.5"
        >
          {bundles.items.map((bundle) => {
            const isActive = bundle.id === selected;
            const src = getPackSrc(bundle.qty);

            return (
              <div key={bundle.id} className={cn("relative", bundle.badge && "mt-2")}>
                {/* Floating badge */}
                {bundle.badge && (
                  <span className="absolute -top-2.5 left-4 z-10 bg-magma-yellow text-black text-[9px] font-black uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full whitespace-nowrap pointer-events-none flex items-center gap-1">
                    <SiteIcon name={bundle.badge.icon} size={9} />
                    {bundle.badge.text}
                  </span>
                )}

                <button
                  onClick={() => handleSelectBundle(bundle.id)}
                  className={cn(
                    "relative w-full flex items-center gap-3 sm:gap-4 py-3 px-4 rounded-card border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magma-yellow",
                    isActive
                      ? "bg-[#1A1400] border-magma-yellow/60"
                      : "bg-[#0A0A0A] border-white/[0.09] hover:border-white/20 hover:bg-white/[0.03]"
                  )}
                  style={isActive ? {
                    boxShadow: "0 0 0 1px rgba(255,209,0,0.2), 0 0 28px rgba(255,209,0,0.18), inset 0 1px 0 rgba(255,209,0,0.1)"
                  } : {
                    boxShadow: "0 2px 16px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)"
                  }}
                >
                  {/* Active pulse glow */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-card pointer-events-none"
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      style={{
                        boxShadow: "0 0 32px rgba(255,209,0,0.18), inset 0 0 20px rgba(255,209,0,0.04)",
                      }}
                    />
                  )}

                  {/* Pack render — small */}
                  <div className="relative shrink-0 w-[52px] h-[52px]">
                    <Image
                      key={`${bundle.qty}-${flavor}`}
                      src={src}
                      alt={`MAGMA Pack x${bundle.qty}`}
                      fill
                      className="object-contain"
                      sizes="52px"
                    />
                  </div>

                  {/* Quantity + label + savings */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[22px] font-black text-white tabular-nums leading-none">
                        {bundle.qty}
                      </span>
                      <span className="text-[11px] font-semibold text-white/40">
                        {bundle.qty === 1 ? "lata" : "latas"}
                      </span>
                    </div>
                    <p className="text-[10px] font-black text-white/25 uppercase tracking-[0.1em] mt-0.5">
                      {bundle.label}
                    </p>
                    {bundle.savings && (
                      <p className="text-[10px] font-black text-magma-green mt-0.5 tracking-[0.04em]">
                        Ahorrás ${fmt(bundle.savings)}
                      </p>
                    )}
                  </div>

                  {/* Price */}
                  <div className="shrink-0 text-right mr-2">
                    {bundle.originalPrice && (
                      <p className="text-[11px] text-white/25 line-through tabular-nums">
                        ${fmt(bundle.originalPrice)}
                      </p>
                    )}
                    <p
                      className={cn(
                        "text-[20px] font-black tabular-nums leading-none",
                        isActive ? "text-magma-yellow" : "text-white"
                      )}
                    >
                      ${fmt(bundle.price)}
                    </p>
                  </div>

                  {/* Radio indicator */}
                  <div
                    className={cn(
                      "shrink-0 size-[18px] rounded-full flex items-center justify-center transition-all duration-200",
                      isActive ? "bg-magma-yellow" : "border border-white/20"
                    )}
                  >
                    {isActive && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none" aria-hidden>
                        <path
                          d="M1 3L3 5L7 1"
                          stroke="black"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </motion.div>

        {/* Price summary + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="mt-7 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
        >
          <div>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.16em]">Total</p>
            <p className="text-[38px] font-black text-magma-yellow tabular-nums leading-tight">
              ${fmt(active.price)}
            </p>
            {active.savings && (
              <p className="text-[13px] text-magma-green font-semibold mt-0.5">
                Ahorrás ${fmt(active.savings)} vs. precio individual
              </p>
            )}
          </div>

          <Link
            href={bundles.ctaHref}
            className="btn-primary sm:ml-auto w-full sm:w-auto justify-center text-[15px] h-[56px] px-10"
          >
            {bundles.cta}
          </Link>
        </motion.div>

        {/* Rotating microcopy */}
        <div className="mt-3 h-5 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={copyIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-[12px] text-white/30 font-medium"
            >
              {ROTATING_COPY[copyIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4 flex flex-wrap gap-x-6 gap-y-2"
        >
          {bundles.trust.map((t) => (
            <span key={t.label} className="flex items-center gap-2 text-[13px] text-white/35">
              <span>{t.icon}</span>
              <span>{t.label}</span>
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
