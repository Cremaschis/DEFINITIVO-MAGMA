"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;
const VIDEO_MASK = "radial-gradient(ellipse 94% 90% at 50% 50%, black 50%, rgba(0,0,0,0.6) 68%, transparent 86%)";

export function ProductSectionLight() {
  const { category, ritual } = content;

  return (
    <section id="ritual" className="relative pt-6 pb-8 md:py-28 lg:py-36" style={{ background: "linear-gradient(to bottom, #EEECEA 0%, #EDF9F4 10%, #EDF9F4 90%, transparent 100%)" }}>
      <div className="container-max relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="eyebrow">CÓMO FUNCIONA</span>
            <h2 className="mt-4 font-black text-[#0A0A0A] leading-tight text-balance" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              {ritual.headline}{" "}
              <span className="text-magma-yellow">{ritual.headlineAccent}</span>
            </h2>

            <div className="mt-6 space-y-4">
              {category.body.map((para, i) => (
                <p key={i} className="text-[17px] leading-relaxed text-[#0A0A0A]/55 text-pretty">
                  {para}
                </p>
              ))}
            </div>

            {/* Steps — inline, no dividers */}
            <div className="mt-10 space-y-7">
              {ritual.steps.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                  className="flex gap-5 items-start"
                >
                  <span className="text-[42px] font-black text-magma-yellow/50 tabular-nums leading-none shrink-0 w-10 pt-0.5">
                    {step.n}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-black text-[#0A0A0A]">{step.title}</h3>
                    <p className="mt-1 text-[14px] text-[#0A0A0A]/50 leading-relaxed">{step.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </motion.div>

          {/* Right: video — floats, edge-masked, no container (hidden on mobile, shown via VideoBreakSection) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.0, ease }}
            className="hidden md:block"
          >
            <video
              autoPlay muted loop playsInline
              className="w-full h-auto block"
              style={{ maskImage: VIDEO_MASK, WebkitMaskImage: VIDEO_MASK }}
            >
              <source src="/cherry-pouches.mp4" type="video/mp4" />
            </video>
          </motion.div>

        </div>
      </div>
      <div
        aria-hidden
        className="lg:hidden absolute inset-0 pointer-events-none"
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
    </section>
  );
}
