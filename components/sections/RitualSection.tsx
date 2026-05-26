"use client";

import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export function RitualSection() {
  const { ritual } = content;

  return (
    <section id="ritual" className="bg-[#0A0A0A] section-py">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center"
        >
          <span className="eyebrow">{ritual.eyebrow}</span>
          <h2 className="mt-4 text-h1 font-black text-white">
            {ritual.headline}{" "}
            <span className="text-magma-yellow">{ritual.headlineAccent}</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-magma-border rounded-card overflow-hidden">
          {ritual.steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className="bg-[#0A0A0A] p-8 md:p-10 flex flex-col gap-6"
            >
              {/* Large number */}
              <span className="text-[72px] md:text-[88px] font-black text-magma-yellow/20 tabular-nums leading-none">
                {step.n}
              </span>

              <div>
                <h3 className="text-[28px] font-black text-white">{step.title}</h3>
                <p className="mt-2 text-[16px] text-white/55 leading-relaxed">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 text-center text-[15px] font-bold text-white/35 uppercase tracking-[0.12em]"
        >
          {ritual.bottom}
        </motion.p>
      </div>
    </section>
  );
}
