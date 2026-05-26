"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { content } from "@/lib/content";
import { SiteIcon } from "@/lib/icons";

const ease = [0.16, 1, 0.3, 1] as const;

export function HeroSectionLight() {
  const { hero } = content;

  return (
    <section id="hero" className="relative h-[78svh] lg:h-auto sticky lg:static top-0 z-0">

      {/* ── VIDEO — full-screen on mobile, full-bleed on desktop ── */}
      <div className="absolute inset-0 overflow-hidden lg:absolute lg:inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Mobile scrim — heavy at bottom for content, lighter at top */}
        <div
          aria-hidden
          className="lg:hidden absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.08) 100%)" }}
        />

        {/* Desktop scrim */}
        <div
          aria-hidden
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(105deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.52) 45%, rgba(0,0,0,0.20) 100%)" }}
        />
        <div
          aria-hidden
          className="hidden lg:block absolute inset-x-0 bottom-0 h-40 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)" }}
        />
      </div>

      {/* ── CONTENT ──
          Mobile  : full-height flex, content anchored to bottom
          Desktop : min-h-screen centered                          */}
      <div className="relative h-full lg:min-h-[100svh] lg:flex lg:items-center">
        <div className="container-max relative z-10 h-full flex flex-col justify-end pb-6 lg:block lg:h-auto lg:py-36">
          <div className="max-w-[580px]">

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] lg:text-[12px] font-semibold uppercase tracking-[0.18em] text-white/45">
                {hero.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.1, ease }}
              className="mt-1.5 font-black tracking-tight text-balance leading-[0.94]"
              style={{ fontSize: "clamp(2.4rem, 10vw, 6.5rem)" }}
            >
              <span className="block text-white">{hero.headline1}</span>
              <span className="block text-white/50">{hero.headline2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.22, ease }}
              className="mt-2 text-[13px] lg:text-[20px] leading-snug text-white/60 max-w-[440px] text-pretty"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.34, ease }}
              className="mt-3.5 flex flex-col sm:flex-row gap-2.5"
            >
              <Link
                href={hero.primaryCta.href}
                className="btn-primary w-full sm:w-auto justify-center text-[14px] lg:text-[17px] h-[48px] lg:h-[60px] px-8 lg:px-14"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 font-semibold text-[13px] lg:text-[16px] h-[48px] lg:h-[60px] px-6 lg:px-10 rounded-btn border transition-all duration-150 w-full sm:w-auto whitespace-nowrap
                  bg-white/10 text-white border-white/25 hover:border-white/50 hover:bg-white/18 backdrop-blur-sm"
              >
                {hero.secondaryCta.label}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5"
            >
              {hero.stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <SiteIcon name={stat.icon} size={13} className="text-white/40" />
                  <span className="text-[10px] font-black text-white/35 uppercase tracking-[0.12em]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </div>

    </section>
  );
}
