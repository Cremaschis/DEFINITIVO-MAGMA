"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

const CARD_CONFIG: Record<string, { dot: string }> = {
  GYM:     { dot: "#22C55E" },
  ESTUDIO: { dot: "#6366F1" },
  GAMING:  { dot: "#EC4899" },
  TRABAJO: { dot: "#EAB308" },
};

const IMAGE_MAP: Record<string, string> = {
  GYM:     "/paneles/gym.png",
  ESTUDIO: "/paneles/estudio.png",
  GAMING:  "/paneles/gamer.png",
  TRABAJO: "/paneles/reunion.png",
};

const MOBILE_COPY: Record<string, { title: string; body: string }> = {
  GYM:     { title: "Para el primer set.",  body: "Sin shaker. Sin espera." },
  ESTUDIO: { title: "Para el parcial.",      body: "El cuarto café ya no rinde." },
  GAMING:  { title: "Para el ranked.",       body: "Sin temblequera. Focus limpio." },
  TRABAJO: { title: "Para la reunión.",      body: "Discreto. Profesional." },
};

export function UseCasesSectionLight() {
  const { useCases } = content;

  return (
    <section id="use-cases" className="relative py-20 md:py-28 lg:py-36" style={{ background: "linear-gradient(to bottom, #EEECEA 0%, #FAFAFA 10%, #FAFAFA 90%, #EEECEA 100%)" }}>
      <div className="container-max relative z-[1]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="eyebrow">{useCases.eyebrow}</span>
          <h2 className="mt-4 font-black text-[#0A0A0A] text-balance" style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}>
            {useCases.headline}{" "}
            <span className="text-magma-yellow">{useCases.headlineAccent}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {useCases.items.map((item, i) => {
            const cfg = CARD_CONFIG[item.tag] ?? CARD_CONFIG.TRABAJO;
            const mob = MOBILE_COPY[item.tag];
            const img = IMAGE_MAP[item.tag];

            return (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease }}
                className="group relative rounded-[20px] overflow-hidden"
                style={{
                  border: "1px solid rgba(255,255,255,0.10)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.14), 0 1px 4px rgba(0,0,0,0.08)",
                }}
              >
                {/* Background image */}
                {img && (
                  <Image
                    src={img}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    aria-hidden
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 600px"
                  />
                )}

                {/* Dark gradient from bottom */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.42) 45%, rgba(0,0,0,0.08) 100%)" }}
                />

                {/* Top accent bar */}
                <div
                  className="absolute inset-x-0 top-0 h-[3px] z-[1]"
                  style={{ background: `linear-gradient(90deg, transparent 0%, ${cfg.dot}90 30%, ${cfg.dot} 50%, ${cfg.dot}90 70%, transparent 100%)` }}
                />

                <div className="relative z-[1] p-4 sm:p-8 md:p-10 flex flex-col justify-between min-h-[160px] sm:min-h-[210px] md:min-h-[240px]">
                  {/* Tag */}
                  <span
                    className="self-start text-[9px] sm:text-[11px] font-black uppercase tracking-[0.18em] px-2.5 sm:px-3 py-1 rounded-full backdrop-blur-sm"
                    style={{ background: "rgba(255,255,255,0.12)", color: "white" }}
                  >
                    {item.tag}
                  </span>

                  {/* Copy */}
                  <div className="mt-4">
                    <h3 className="sm:hidden text-[13px] font-black text-white leading-tight">
                      {mob?.title ?? item.title}
                    </h3>
                    <h3 className="hidden sm:block font-black text-white leading-tight" style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)" }}>
                      {item.title}
                    </h3>
                    <p className="sm:hidden mt-1.5 text-[11px] text-white/65 leading-snug">
                      {mob?.body ?? item.body}
                    </p>
                    <p className="hidden sm:block mt-2 text-[14px] md:text-[15px] text-white/65 leading-relaxed whitespace-pre-line">
                      {item.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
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
