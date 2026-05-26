"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const SPECS = [
  { value: "100mg", label: "cafeína" },
  { value: "0g", label: "azúcar" },
  { value: "10", label: "pouches / lata" },
  { value: "∅", label: "nicotina" },
] as const;

export function ProductPageHero() {
  return (
    <section
      className="relative pt-16 pb-8 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #CAE6E0 0%, #D6EAF2 50%, #D0C8E2 100%)" }}
    >
      {/* Subtle depth overlay — center brightens slightly to ease text readability */}
      <div aria-hidden className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(255,255,255,0.22) 0%, transparent 70%)" }} />
      <div className="container-max">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            {/* Mobile: headline + compact image side by side */}
            <div className="flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <span className="eyebrow">POUCHES DE CAFEÍNA</span>
                <h1 className="mt-4 text-display font-black text-[#0A0A0A] leading-[0.95] tracking-tight">
                  Elegí tu<br />
                  <span className="text-magma-yellow">MAGMA.</span>
                </h1>
              </div>

              {/* Mobile accent image */}
              <div className="lg:hidden shrink-0 self-start mt-6 w-[120px] sm:w-[140px]">
                <div className="relative w-full aspect-square">
                  <Image
                    src="/cherry/cherryeleccionliso.png"
                    alt="MAGMA Lava Cherry"
                    fill
                    className="object-contain drop-shadow-xl"
                    priority
                    sizes="140px"
                  />
                </div>
              </div>
            </div>

            <p className="mt-5 text-[17px] text-[#1A1A1A]/65 leading-relaxed max-w-[440px]">
              100mg de cafeína pura. Sin nicotina. Sin azúcar.
              Absorción directa. Sin preparación.
            </p>

            {/* Supplement-facts style stats */}
            <div className="mt-8 grid grid-cols-4 gap-0 rounded-card overflow-hidden border border-white/50 shadow-[0_2px_16px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.8)]" style={{ background: "rgba(255,255,255,0.45)", backdropFilter: "blur(8px)" }}>
              {SPECS.map((s, i) => (
                <div key={s.label}
                  className={cn(
                    "flex flex-col gap-1 px-3 py-3.5",
                    i < SPECS.length - 1 && "border-r border-white/40"
                  )}
                >
                  <span className="text-[26px] font-black text-magma-yellow tabular-nums leading-none">
                    {s.value.endsWith("mg") ? (
                      <>
                        {s.value.slice(0, -2)}
                        <span className="text-[12px] align-super ml-px font-black">mg</span>
                      </>
                    ) : s.value}
                  </span>
                  <span className="text-[9px] font-black text-[#0A0A0A]/50 uppercase tracking-[0.1em] leading-tight">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            <a href="#bundles" className="mt-8 btn-primary inline-flex">
              Elegí tu pack ↓
            </a>
          </motion.div>

          {/* Desktop product visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.15, ease }}
            className="hidden lg:block"
          ><Image
              src="/cherry/cherryeleccionliso.png"
              alt="MAGMA Lava Cherry"
              width={540}
              height={540}
              className="w-full h-auto block"
              style={{
                maskImage: "radial-gradient(ellipse 90% 88% at 50% 42%, black 50%, rgba(0,0,0,0.55) 68%, transparent 84%)",
                WebkitMaskImage: "radial-gradient(ellipse 90% 88% at 50% 42%, black 50%, rgba(0,0,0,0.55) 68%, transparent 84%)",
              }}
              sizes="540px"
              priority
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
