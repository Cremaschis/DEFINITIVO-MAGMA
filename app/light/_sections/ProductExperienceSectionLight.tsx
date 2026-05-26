"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ShoppingCart, Check } from "lucide-react";
import { content } from "@/lib/content";
import { useBundle } from "@/lib/bundle-context";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";
import { SiteIcon } from "@/lib/icons";

const ease = [0.16, 1, 0.3, 1] as const;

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

const PRODUCT_IMGS: Record<string, string> = {
  mint:   "/mint/minteleccion.png",
  cherry: "/cherry/cherryeleccionliso.png",
  mixed:  "/packs/mixeleccion.png",
};

const SECTION_BG: Record<string, string> = {
  mint:   "linear-gradient(140deg, #C4E6DE 0%, #CCE8E8 40%, #D4EEF2 100%)",
  cherry: "linear-gradient(140deg, #C8E4DE 0%, #D2E8F0 45%, #CEBFE0 100%)",
  mixed:  "linear-gradient(140deg, #BEE8E0 0%, #CCE8EE 28%, #DDD0E8 60%, #E8C2D2 100%)",
};

const SPECS = [
  { value: "100mg", label: "cafeína" },
  { value: "0g",    label: "azúcar" },
  { value: "10",    label: "pouches / lata" },
  { value: "∅",     label: "nicotina" },
] as const;

const ROTATING_COPY = [
  "Elegí antes de entrenar",
  "Elegí antes de estudiar",
  "Elegí antes de trabajar",
] as const;

const IMG_MASK = "radial-gradient(ellipse 88% 85% at 50% 42%, black 48%, rgba(0,0,0,0.5) 66%, transparent 84%)";

function fmt(n: number) { return n.toLocaleString("es-AR"); }

export function ProductExperienceSectionLight() {
  const { bundles } = content;
  const { selectedId: selected, setSelectedId: setSelected, flavor, setFlavor } = useBundle();
  const { addItem } = useCart();
  const [copyIdx, setCopyIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const flavorLabelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const t = setInterval(() => setCopyIdx(i => (i + 1) % ROTATING_COPY.length), 2500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash !== "#bundles") return;
    if (window.innerWidth >= 1024) return;
    const timer = setTimeout(() => {
      flavorLabelRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
    }, 80);
    return () => clearTimeout(timer);
  }, []);

  const availableFlavors = bundles.flavors.filter(f => !(selected === "1" && f.id === "mixed"));
  const availableBundles = bundles.items.filter(b => !(flavor === "mixed" && b.id === "1"));
  const active = availableBundles.find(b => b.id === selected) ?? availableBundles[0]!;

  function handleAddToCart() {
    const flavorObj = bundles.flavors.find(f => f.id === flavor)!;
    addItem({
      id: `${active.id}-${flavor}`,
      bundleId: active.id,
      flavor,
      pricePerPack: active.price,
      cansPerPack: active.qty,
      flavorLabel: flavorObj.label,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleSelectBundle(id: string) {
    setSelected(id);
    if (id === "1" && flavor === "mixed") setFlavor("mint");
  }

  function handleSelectFlavor(id: string) {
    setFlavor(id);
    if (id === "mixed" && selected === "1") setSelected("2");
  }

  function getPackSrc(qty: number): string {
    const key = `${qty}-${flavor}`;
    return PACK_SRCS[key] ?? (flavor === "cherry" ? "/cherry/cherryeleccion.webp" : "/mint/frente mint.webp");
  }

  const productImg = PRODUCT_IMGS[flavor] ?? PRODUCT_IMGS.cherry;
  const sectionBg = SECTION_BG[flavor] ?? SECTION_BG.cherry;

  return (
    <section
      id="bundles"
      className="relative overflow-hidden pt-8 pb-14 md:pt-20 md:pb-28 transition-all duration-700 scroll-mt-16"
      style={{ background: sectionBg }}
    >
      {/* Readability overlay — left side brightened for text */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 65% 60% at 10% 50%, rgba(255,255,255,0.30) 0%, transparent 70%)" }}
      />

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-16 lg:items-start">

          {/* ── LEFT: All copy + selection UI ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="lg:max-w-none"
          >
            {/* Mobile product image */}
            <div className="lg:hidden mb-3 w-1/2 mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={productImg}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <Image
                    src={productImg}
                    alt="MAGMA Energy"
                    width={400}
                    height={400}
                    className="w-full h-auto block"
                    style={{ maskImage: IMG_MASK, WebkitMaskImage: IMG_MASK }}
                    priority
                    sizes="75vw"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Headline */}
            <span className="eyebrow">POUCHES DE CAFEÍNA</span>
            <h1
              className="mt-3 font-black text-[#0A0A0A] leading-[0.93] tracking-tight"
              style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)" }}
            >
              Elegí tu<br />
              <span className="text-magma-yellow">MAGMA.</span>
            </h1>

            <p className="mt-2 text-[14px] text-[#1A1A1A]/65 leading-snug max-w-[400px]">
              100mg de cafeína pura. Sin nicotina. Sin azúcar. Absorción directa. Sin preparación.
            </p>

            {/* Supplement facts */}
            <div
              className="mt-3 grid grid-cols-4 gap-0 rounded-[14px] overflow-hidden border border-white/50 max-w-[360px]"
              style={{
                background: "rgba(255,255,255,0.45)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 2px 16px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.8)",
              }}
            >
              {SPECS.map((s, i) => (
                <div
                  key={s.label}
                  className={cn("flex flex-col gap-0.5 px-3 py-2", i < SPECS.length - 1 && "border-r border-white/40")}
                >
                  <span className="text-[20px] font-black text-magma-yellow tabular-nums leading-none">
                    {s.value.endsWith("mg") ? (
                      <>{s.value.slice(0, -2)}<span className="text-[10px] align-super ml-px">mg</span></>
                    ) : s.value}
                  </span>
                  <span className="text-[8px] font-black text-[#0A0A0A]/50 uppercase tracking-[0.1em] leading-tight">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="mt-4 mb-3 h-px max-w-[400px]" style={{ background: "rgba(0,0,0,0.10)" }} />

            {/* Flavor selector */}
            <p ref={flavorLabelRef} className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]/45 mb-2">Sabor</p>
            <div className="flex flex-wrap gap-2">
              {availableFlavors.map(f => (
                <button
                  key={f.id}
                  onClick={() => handleSelectFlavor(f.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-btn border text-[12px] font-black uppercase tracking-[0.08em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magma-yellow",
                    flavor === f.id
                      ? "bg-white/85 border-magma-yellow/55 text-[#0A0A0A] shadow-[0_0_14px_rgba(255,209,0,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]"
                      : "bg-white/35 border-white/50 text-[#0A0A0A]/60 hover:bg-white/65 hover:text-[#0A0A0A]"
                  )}
                >
                  <span
                    className="size-2 rounded-full shrink-0"
                    style={{ backgroundColor: f.color, boxShadow: flavor === f.id ? `0 0 6px ${f.color}80` : "none" }}
                  />
                  {f.label}
                </button>
              ))}
            </div>

            {/* Bundle cards */}
            <div className="mt-3 flex flex-col gap-2">
              {availableBundles.map(bundle => {
                const isActive = bundle.id === selected;
                const src = getPackSrc(bundle.qty);

                return (
                  <div key={bundle.id} className={cn("relative", bundle.badge && "mt-2")}>
                    {bundle.badge && (
                      <span className="absolute -top-2.5 left-4 z-10 bg-magma-yellow text-black text-[9px] font-black uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full whitespace-nowrap pointer-events-none shadow-cta flex items-center gap-1">
                        <SiteIcon name={bundle.badge.icon} size={9} />
                        {bundle.badge.text}
                      </span>
                    )}
                    <button
                      onClick={() => handleSelectBundle(bundle.id)}
                      className={cn(
                        "relative w-full flex items-center gap-3 py-2.5 px-4 rounded-[16px] border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magma-yellow",
                        isActive ? "border-magma-yellow/55" : "border-white/45 hover:border-white/75"
                      )}
                      style={isActive ? {
                        background: "rgba(255,255,255,0.88)",
                        boxShadow: "0 0 0 1px rgba(255,209,0,0.22), 0 4px 24px rgba(255,209,0,0.13), inset 0 1px 0 rgba(255,255,255,0.95)",
                        backdropFilter: "blur(8px)",
                      } : {
                        background: "rgba(255,255,255,0.42)",
                        boxShadow: "0 1px 8px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.7)",
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-[16px] pointer-events-none"
                          animate={{ opacity: [0.4, 0.9, 0.4] }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                          style={{ boxShadow: "0 0 20px rgba(255,209,0,0.10)" }}
                        />
                      )}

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

                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[22px] font-black text-[#0A0A0A] tabular-nums leading-none">{bundle.qty}</span>
                          <span className="text-[11px] font-semibold text-[#0A0A0A]/40">{bundle.qty === 1 ? "lata" : "latas"}</span>
                          {bundle.originalPrice && (
                            <span className="ml-1 text-[9px] font-black text-white bg-green-600 px-1.5 py-0.5 rounded-full leading-none">
                              -{Math.round((1 - bundle.price / bundle.originalPrice) * 100)}%
                            </span>
                          )}
                        </div>
                        {bundle.savings && (
                          <p className="text-[11px] font-black text-green-600 mt-0.5">Ahorrás ${fmt(bundle.savings)}</p>
                        )}
                      </div>

                      <div className="shrink-0 text-right mr-2">
                        {bundle.originalPrice && (
                          <p className="text-[12px] font-semibold text-red-400/70 line-through tabular-nums">${fmt(bundle.originalPrice)}</p>
                        )}
                        <p className={cn("text-[22px] font-black tabular-nums leading-none", isActive ? "text-magma-yellow" : "text-[#0A0A0A]")}>
                          ${fmt(bundle.price)}
                        </p>
                      </div>

                      <div className={cn(
                        "shrink-0 size-[18px] rounded-full flex items-center justify-center transition-all duration-200",
                        isActive ? "bg-magma-yellow" : "border border-black/20 bg-white/50"
                      )}>
                        {isActive && (
                          <svg width="8" height="6" viewBox="0 0 8 6" fill="none" aria-hidden>
                            <path d="M1 3L3 5L7 1" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Price + CTA */}
            <div className="mt-4">
              <div className="flex items-end justify-between mb-3">
                <div>
                  <div className="flex items-baseline gap-3">
                    <p className="text-[10px] font-black text-[#0A0A0A]/35 uppercase tracking-[0.16em]">Total</p>
                    {active.originalPrice && (
                      <p className="text-[16px] font-semibold text-red-400/70 line-through tabular-nums">${fmt(active.originalPrice)}</p>
                    )}
                  </div>
                  <p className="text-[38px] font-black text-[#0A0A0A] tabular-nums leading-none">${fmt(active.price)}</p>
                  {active.savings && (
                    <p className="text-[14px] text-green-600 font-black mt-0.5">Ahorrás ${fmt(active.savings)}</p>
                  )}
                </div>
                <div className="h-5 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={copyIdx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="text-[12px] text-[#0A0A0A]/35 font-medium"
                    >
                      {ROTATING_COPY[copyIdx]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              <button
                id="main-add-to-cart"
                onClick={handleAddToCart}
                className="btn-primary w-full justify-center text-[15px] h-[58px] gap-2"
              >
                <AnimatePresence mode="wait">
                  {added ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Check size={16} /> ¡Agregado!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingCart size={16} /> Agregar al carrito
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <div className="mt-4 flex items-center gap-4 flex-wrap">
                <Image
                  src="/uso/ANMAT1.png"
                  alt="Registrado y aprobado por ANMAT"
                  width={120}
                  height={72}
                  className="h-[52px] w-auto object-contain rounded-[6px]"
                />
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {bundles.trust.map(t => (
                    <span key={t.label} className="flex items-center gap-1.5 text-[12px] text-[#0A0A0A]/45">
                      <SiteIcon name={t.icon} size={13} />
                      <span>{t.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT: Product visual (desktop, sticky) ── */}
          <div className="hidden lg:flex items-center justify-center" style={{ position: "sticky", top: "88px", alignSelf: "start" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={productImg}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.5, ease }}
                className="w-full max-w-[500px]"
              >
                <Image
                  src={productImg}
                  alt="MAGMA Energy"
                  width={500}
                  height={500}
                  className="w-full h-auto block"
                  style={{ maskImage: IMG_MASK, WebkitMaskImage: IMG_MASK }}
                  priority
                  sizes="500px"
                />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
