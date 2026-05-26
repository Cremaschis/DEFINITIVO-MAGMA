"use client";

import { motion } from "framer-motion";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function ComparisonSection() {
  const { comparison } = content;

  return (
    <section id="comparison" className="relative bg-[#030303] section-py overflow-hidden">
      {/* Background yellow aura */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-[0.05]"
          style={{ background: "radial-gradient(ellipse, #FFD100 0%, transparent 70%)", filter: "blur(100px)" }} />
      </div>
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-[560px] mx-auto"
        >
          <span className="eyebrow">{comparison.eyebrow}</span>
          <h2 className="mt-4 text-h1 font-black text-white text-balance">{comparison.headline}</h2>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="relative mt-12 overflow-x-auto no-scrollbar rounded-card border border-white/[0.1] shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_8px_40px_rgba(0,0,0,0.6)]"
        >
          <table className="w-full text-left min-w-[640px]">
            {/* Col header */}
            <thead>
              <tr>
                <th className="bg-[#0A0A0A] px-5 py-4 text-[11px] font-black uppercase tracking-[0.14em] text-white/35 w-[140px]">
                  Criterio
                </th>
                {/* MAGMA col — highlighted */}
                <th className="bg-[#1A1400] border-x border-magma-yellow/40 px-5 py-4 text-[13px] font-black text-magma-yellow text-center shadow-[inset_0_1px_0_rgba(255,209,0,0.15)]">
                  {comparison.brandCol}
                </th>
                {comparison.competitors.map((c) => (
                  <th
                    key={c}
                    className="bg-[#0A0A0A] px-5 py-4 text-[11px] font-black uppercase tracking-[0.12em] text-white/30 text-center"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {comparison.rows.map((row, ri) => (
                <tr
                  key={row.attr}
                  className={cn(
                    "border-t border-white/[0.06]",
                    ri % 2 === 0 ? "bg-[#070707]" : "bg-[#0D0D0D]"
                  )}
                >
                  {/* Attribute */}
                  <td className="px-5 py-3.5 text-[13px] font-semibold text-white/60 whitespace-nowrap">
                    {row.attr}
                  </td>

                  {/* MAGMA value */}
                  <td className="border-x border-magma-yellow/30 bg-[#1A1400] px-5 py-3.5 text-center">
                    <span className="text-[13px] font-black text-magma-yellow">
                      {row.brand}
                    </span>
                  </td>

                  {/* Competitor values */}
                  {row.vals.map((val, vi) => (
                    <td key={vi} className="px-5 py-3.5 text-center">
                      <span className={cn(
                        "text-[13px]",
                        row.pos[vi] === false
                          ? "text-magma-red font-medium"
                          : row.pos[vi] === true
                          ? "text-magma-green font-medium"
                          : "text-white/45"
                      )}>
                        {val}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Footnote */}
        <p className="mt-4 text-[12px] text-white/25 text-center italic">
          {comparison.footnote}
        </p>

      </div>
    </section>
  );
}
