"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export function FinalCTASection() {
  const { finalCta } = content;

  return (
    <section
      id="final-cta"
      className="relative min-h-[100svh] bg-black flex items-center justify-center overflow-hidden"
    >
      {/* Background glow layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Core yellow pulse */}
        <div
          className="absolute inset-0 animate-glow-pulse"
          style={{
            background:
              "radial-gradient(ellipse 900px 700px at 50% 50%, rgba(255,209,0,0.14) 0%, transparent 65%)",
          }}
        />
        {/* Teal accent — top-left */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] opacity-[0.07]"
          style={{ background: "radial-gradient(circle at 0% 0%, #00E5CC 0%, transparent 70%)", filter: "blur(80px)" }} />
        {/* Cherry accent — bottom-right */}
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-[0.07]"
          style={{ background: "radial-gradient(circle at 100% 100%, #F87171 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>
      {/* Performance grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #FFD100 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container-max relative z-10 text-center py-20">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease }}
        >
          <h2 className="text-display-xl font-black leading-[1.0] tracking-tight">
            <span className="text-white block">{finalCta.headline1}</span>
            <span className="text-magma-yellow block">{finalCta.headline2}</span>
          </h2>
        </motion.div>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-6 text-[20px] text-white/50"
        >
          {finalCta.sub}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="mt-10"
        >
          <Link
            href={finalCta.cta.href}
            className="btn-primary text-[16px] h-[64px] px-14 shadow-glow-lg"
          >
            {finalCta.cta.label}
          </Link>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3"
        >
          {finalCta.trust.map((t) => (
            <span key={t.label} className="flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.08em] text-white/30">
              <span className="text-[14px]">{t.icon}</span>
              <span>{t.label}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
