"use client";

import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export function ProductSection() {
  const { category, ritual } = content;

  return (
    <section id="ritual" className="relative bg-[#060606] py-16 md:py-24 lg:py-28 overflow-hidden">
      {/* Teal mint aura — product ritual section */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 w-[600px] h-[400px] opacity-[0.055]"
          style={{ background: "radial-gradient(ellipse at 0% 0%, #00E5CC 0%, transparent 70%)", filter: "blur(80px)" }} />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-[0.04]"
          style={{ background: "radial-gradient(circle at 100% 100%, #F87171 0%, transparent 70%)", filter: "blur(60px)" }} />
      </div>
      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="eyebrow">CÓMO FUNCIONA</span>
            <h2 className="mt-4 text-h1 font-black text-white leading-tight text-balance">
              {ritual.headline}{" "}
              <span className="text-magma-yellow">{ritual.headlineAccent}</span>
            </h2>

            <div className="mt-6 space-y-3">
              {category.body.map((para, i) => (
                <p key={i} className="text-[17px] leading-relaxed text-white/60 text-pretty">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right: video + steps + disclaimer */}
          <div className="flex flex-col gap-6">

            {/* Product video */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease }}
              className="relative rounded-card overflow-hidden aspect-video bg-[#080808] border border-white/[0.1] shadow-[0_0_40px_rgba(248,113,113,0.12),inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              {/* Ambient glow */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(248,113,113,0.18), transparent)",
                }}
              />
              <video
                autoPlay
                muted
                loop
                playsInline
                className="relative w-full h-full object-cover"
              >
                <source src="/cherry-pouches.mp4" type="video/mp4" />
              </video>
            </motion.div>

            {/* Steps — compact */}
            <div className="flex flex-col divide-y divide-white/[0.07]">
              {ritual.steps.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease }}
                  className="flex gap-4 py-4 first:pt-0"
                >
                  <span className="text-[36px] font-black text-magma-yellow/40 tabular-nums leading-none shrink-0 w-10">
                    {step.n}
                  </span>
                  <div className="flex flex-col justify-center">
                    <h3 className="text-[17px] font-black text-white">{step.title}</h3>
                    <p className="mt-0.5 text-[14px] text-white/50 leading-relaxed">{step.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Disclaimer — below steps */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease }}
              className="bg-magma-yellow/[0.06] border border-magma-yellow/30 rounded-card p-4 shadow-[inset_0_1px_0_rgba(255,209,0,0.12)]"
            >
              <p className="text-[13px] font-semibold text-magma-yellow/80 leading-relaxed">
                {category.disclaimer}
              </p>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
