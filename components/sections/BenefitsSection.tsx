"use client";

import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export function BenefitsSection() {
  const { benefits } = content;

  return (
    <section id="benefits" className="bg-[#111111] section-py">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-[520px] mx-auto"
        >
          <span className="eyebrow">{benefits.eyebrow}</span>
          <h2 className="mt-4 text-h1 font-black text-white text-balance">{benefits.headline}</h2>
        </motion.div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease }}
              className="group bg-magma-card border border-magma-border rounded-card p-6 transition-all duration-200 hover:border-magma-yellow/30 hover:-translate-y-0.5 hover:shadow-glow"
            >
              <span className="text-[32px] leading-none" role="img" aria-hidden>
                {item.icon}
              </span>
              <h3 className="mt-4 text-[17px] font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-[14px] text-magma-gray leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
