"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

const FALLBACK_IMG = "/mint/frente mint.webp";

export function HeroSection() {
  const { hero } = content;
  const [videoError, setVideoError] = useState(false);

  return (
    <section
      id="hero"
      className="relative bg-black overflow-hidden"
    >
      {/* Background energy field */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Teal mint aura — top-left */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #00E5CC 0%, transparent 70%)", filter: "blur(60px)" }} />
        {/* Yellow energy — bottom-right */}
        <div className="absolute -bottom-20 -right-20 w-[600px] h-[400px] opacity-[0.08]"
          style={{ background: "radial-gradient(ellipse, #FFD100 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>
      <div className="container-max lg:min-h-[100svh] flex flex-col lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center pt-6 pb-8 lg:pt-28 lg:pb-20">

        {/* ── Video (mobile: first / desktop: right) ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.15, ease }}
          className="order-1 lg:order-2 w-4/5 sm:w-full mx-auto lg:mx-0 lg:mt-0"
        >
          {/* Outer glow */}
          <div className="relative">
            {/* Outer pulse glow — stronger */}
            <motion.div
              animate={{ opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-6 rounded-[32px] pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(255,209,0,0.32) 0%, transparent 65%)",
                filter: "blur(20px)",
              }}
            />
            {/* Inner tight glow */}
            <div className="absolute -inset-1 rounded-2xl pointer-events-none"
              style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,209,0,0.12) 0%, transparent 100%)" }} />

            {/* Video container */}
            <div className="relative rounded-2xl overflow-hidden border border-magma-yellow/35 shadow-[0_0_60px_rgba(255,209,0,0.22),0_0_120px_rgba(255,209,0,0.08),inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="aspect-[4/5] w-full">
                {!videoError ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    onError={() => setVideoError(true)}
                    className="absolute inset-0 w-full h-full object-cover"
                    src="/hero.mp4"
                  />
                ) : (
                  <Image
                    src={FALLBACK_IMG}
                    alt="MAGMA — Volcanic Mint"
                    fill
                    className="object-cover"
                    priority
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Copy (mobile: second / desktop: left) ── */}
        <div className="order-2 lg:order-1 mt-8 lg:mt-0 relative">
          {/* Vertical accent line — desktop only */}
          <div aria-hidden className="hidden lg:block absolute -left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-magma-yellow/20 to-transparent" />
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="inline-flex items-center gap-2 bg-magma-yellow text-black text-[10px] font-black uppercase tracking-[0.18em] px-4 py-2 rounded-btn shadow-cta">
              {hero.badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="mt-5 text-display font-black tracking-tight text-balance leading-[1.0]"
          >
            <span className="text-white">{hero.headline1}</span>
            <br />
            <span className="text-white/55">{hero.headline2}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease }}
            className="mt-4 text-[16px] md:text-[18px] leading-relaxed text-white/55 max-w-[480px] text-pretty"
          >
            {hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34, ease }}
            className="mt-7 flex flex-col sm:flex-row gap-3"
          >
            <Link href={hero.primaryCta.href} className="btn-primary w-full sm:w-auto justify-center">
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className="btn-secondary w-full sm:w-auto justify-center">
              {hero.secondaryCta.href.startsWith("#") ? hero.secondaryCta.label : hero.secondaryCta.label}
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-7 flex flex-wrap gap-x-5 gap-y-2"
          >
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <span className="text-[13px]">{stat.icon}</span>
                <span className="text-[11px] font-black text-white/40 uppercase tracking-[0.1em]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
