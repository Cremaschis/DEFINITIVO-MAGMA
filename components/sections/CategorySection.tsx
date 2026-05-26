"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export function CategorySection() {
  const { category } = content;

  return (
    <section id="category" className="bg-[#111111] section-py">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-[640px] mx-auto"
        >
          <span className="eyebrow">{category.eyebrow}</span>
          <h2 className="mt-4 text-h1 font-black text-white text-balance leading-tight">
            {category.headline}
          </h2>
        </motion.div>

        {/* Body + Steps */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease }}
          >
            {category.body.map((para, i) => (
              <p
                key={i}
                className={`text-[17px] leading-relaxed text-white/65 text-pretty ${i > 0 ? "mt-4" : ""}`}
              >
                {para}
              </p>
            ))}

            {/* Disclaimer callout */}
            <div className="mt-8 bg-magma-yellow/10 border border-magma-yellow/30 rounded-card p-5">
              <p className="text-[14px] font-semibold text-magma-yellow leading-relaxed">
                {category.disclaimer}
              </p>
            </div>

            <Link href={category.cta.href} className="btn-secondary mt-8 inline-flex">
              {category.cta.label}
            </Link>
          </motion.div>

          {/* Right: 3 steps */}
          <div className="flex flex-col gap-0">
            {category.steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease }}
                className="flex gap-5 py-6 border-b border-magma-border last:border-0"
              >
                <span className="text-[36px] font-black text-magma-yellow/25 tabular-nums leading-none shrink-0 w-14">
                  {step.n}
                </span>
                <div className="flex flex-col justify-center">
                  <h3 className="text-[20px] font-black text-white">{step.title}</h3>
                  <p className="mt-1 text-[15px] text-white/55 leading-relaxed">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
