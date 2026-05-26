"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export function ProductHowToSection() {
  const { ritual } = content;

  return (
    <section className="section-py" style={{ background: "#EEEEEC" }}>
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Steps */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="eyebrow">CÓMO USAR</span>
            <h2 className="mt-4 text-h1 font-black text-[#0A0A0A]">
              {ritual.headline}{" "}
              <span className="text-magma-yellow">{ritual.headlineAccent}</span>
            </h2>
            {ritual.bottom && <p className="mt-2 text-[16px] text-[#0A0A0A]/40">{ritual.bottom}</p>}

            <div className="flex flex-col divide-y divide-black/[0.07] mt-8">
              {ritual.steps.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease }}
                  className="flex gap-5 py-6 first:pt-0"
                >
                  <span className="text-[48px] font-black text-magma-yellow/40 tabular-nums leading-none shrink-0 w-14">
                    {step.n}
                  </span>
                  <div className="flex flex-col justify-center">
                    <h3 className="text-[20px] font-black text-[#0A0A0A]">{step.title}</h3>
                    <p className="mt-1 text-[15px] text-[#0A0A0A]/55 leading-relaxed">{step.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Infographics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="flex flex-col gap-4"
          >
            <div className="rounded-card overflow-hidden border border-black/[0.05] shadow-[0_4px_24px_rgba(0,0,0,0.10)]">
              <Image
                src="/uso/cuantacafeinatienemagma.webp"
                alt="¿Cuánta cafeína tiene un MAGMA?"
                width={800}
                height={800}
                className="w-full h-auto"
              />
            </div>
            <div className="rounded-card overflow-hidden border border-black/[0.05] shadow-[0_4px_24px_rgba(0,0,0,0.10)]">
              <Image
                src="/uso/quetieneunpouch.webp"
                alt="¿Qué tiene un pouch?"
                width={800}
                height={800}
                className="w-full h-auto"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
