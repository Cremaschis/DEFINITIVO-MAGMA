"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { content } from "@/lib/content";
import { SiteIcon } from "@/lib/icons";

const ease = [0.16, 1, 0.3, 1] as const;

export function FinalCTASectionLight() {
  const { finalCta } = content;

  return (
    <section
      id="final-cta"
      className="relative flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #FAF6EC 0%, #F5EDD8 55%, #F0E4C4 100%)" }}
    >
      {/* Dot grid — extremely subtle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(circle, #6B5000 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Warm center radiance */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 600px 400px at 50% 50%, rgba(255,209,0,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Brand pattern — mobile only */}
      <div
        aria-hidden
        className="lg:hidden pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "url('/estampado.png')",
          backgroundSize: "100% auto",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center 12px",
          opacity: 0.06,
          mixBlendMode: "multiply",
          maskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
        }}
      />

      <div className="container-max relative z-10 text-center py-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease }}
        >
          <span className="eyebrow mb-6 block">MAGMA ENERGY</span>
          <h2 className="font-black leading-[0.95] tracking-tight" style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}>
            <span className="text-[#0A0A0A] block">{finalCta.headline1}</span>
            <span className="text-magma-yellow block">{finalCta.headline2}</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-7 text-[19px] text-[#0A0A0A]/50 max-w-[480px] mx-auto text-pretty"
        >
          {finalCta.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="mt-10"
        >
          <Link
            href={finalCta.cta.href}
            className="btn-primary text-[16px] h-[64px] px-14 shadow-cta"
          >
            {finalCta.cta.label}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3"
        >
          {finalCta.trust.map((t) => (
            <span key={t.label} className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.1em] text-[#0A0A0A]/30">
              <SiteIcon name={t.icon} size={13} />
              <span>{t.label}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
