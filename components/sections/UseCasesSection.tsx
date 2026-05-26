"use client";

import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

const bgColors: Record<string, string> = {
  GYM: "#0D1F0D",
  ESTUDIO: "#0D0D1F",
  GAMING: "#1F0D1A",
  TRABAJO: "#1A1A0D",
};

const accentColors: Record<string, string> = {
  GYM: "#4ADE80",
  ESTUDIO: "#818CF8",
  GAMING: "#F472B6",
  TRABAJO: "#FFD100",
};

// Shorter copy for compact mobile cards — desktop uses content.ts versions
const MOBILE_COPY: Record<string, { title: string; body: string }> = {
  GYM:     { title: "Para el primer set.",  body: "Sin shaker. Sin espera." },
  ESTUDIO: { title: "Para el parcial.",      body: "El cuarto café ya no rinde." },
  GAMING:  { title: "Para el ranked.",       body: "Sin temblequera. Focus limpio." },
  TRABAJO: { title: "Para la reunión.",      body: "Discreto. Profesional." },
};

export function UseCasesSection() {
  const { useCases } = content;

  return (
    <section id="use-cases" className="bg-[#050505] py-14 md:py-24 lg:py-32">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-7 sm:mb-12"
        >
          <span className="eyebrow">{useCases.eyebrow}</span>
          <h2 className="mt-3 text-h1 font-black text-white">
            {useCases.headline}{" "}
            <span className="text-magma-yellow">{useCases.headlineAccent}</span>
          </h2>
        </motion.div>

        {/* Cards — 2×2 grid on all sizes */}
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {useCases.items.map((item, i) => {
            const bg = bgColors[item.tag] ?? "#111";
            const accent = accentColors[item.tag] ?? "#FFD100";
            const mob = MOBILE_COPY[item.tag];

            return (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease }}
                className="group relative rounded-card overflow-hidden ring-1 ring-white/[0.07]"
                style={{
                  background: bg,
                  boxShadow: `0 4px 24px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.07), inset 0 0 0 1px rgba(255,255,255,0.04)`,
                }}
              >
                {/* Accent glow — more intense */}
                <div
                  className="absolute inset-0 opacity-40 group-hover:opacity-70 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(ellipse 60% 60% at 25% 60%, ${accent}35, transparent)`,
                  }}
                />
                {/* Inner top highlight */}
                <div className="absolute inset-x-0 top-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${accent}40, transparent)` }} />

                <div className="relative p-3.5 sm:p-7 md:p-9 flex flex-col justify-between min-h-[150px] sm:min-h-[190px] md:min-h-[220px]">
                  {/* Tag */}
                  <span
                    className="self-start text-[9px] sm:text-[11px] font-black uppercase tracking-[0.16em] px-2 sm:px-3 py-1 rounded-full"
                    style={{ background: accent + "20", color: accent, boxShadow: `0 0 12px ${accent}30, inset 0 1px 0 ${accent}25` }}
                  >
                    {item.tag}
                  </span>

                  <div>
                    {/* Mobile title — short, 1 line */}
                    <h3 className="sm:hidden text-[13px] font-black text-white leading-tight">
                      {mob?.title ?? item.title}
                    </h3>
                    {/* Desktop title — full */}
                    <h3 className="hidden sm:block text-[20px] md:text-[22px] font-black text-white leading-tight">
                      {item.title}
                    </h3>

                    {/* Mobile body — 1 short line */}
                    <p className="sm:hidden mt-1 text-[11px] text-white/55 leading-snug">
                      {mob?.body ?? item.body}
                    </p>
                    {/* Desktop body — full with line breaks */}
                    <p className="hidden sm:block mt-1.5 text-[14px] md:text-[15px] text-white/55 leading-relaxed whitespace-pre-line">
                      {item.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
