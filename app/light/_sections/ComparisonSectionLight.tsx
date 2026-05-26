"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function ComparisonSectionLight() {
  const { comparison } = content;

  return (
    <section id="comparison" className="relative section-py" style={{ background: "linear-gradient(to bottom, #EEECEA 0%, #F8F3EB 10%, #F8F3EB 90%, #EEECEA 100%)" }}>
      <div className="container-max relative z-[1]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-[560px] mx-auto"
        >
          <span className="eyebrow">{comparison.eyebrow}</span>
          <h2 className="mt-4 font-black text-[#0A0A0A] text-balance" style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}>
            {comparison.headline}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="mt-12 overflow-x-auto no-scrollbar rounded-[20px] border border-black/[0.07]"
          style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)" }}
        >
          <table className="w-full text-left min-w-[620px]">
            <thead>
              <tr>
                <th className="px-5 py-5 text-[11px] font-black uppercase tracking-[0.14em] text-[#0A0A0A]/35 w-[140px]"
                  style={{ background: "#F0EAE0" }}>
                  Criterio
                </th>
                <th className="border-x border-magma-yellow/25 px-5 py-5 text-[13px] font-black text-magma-yellow text-center"
                  style={{ background: "#FFFBEE" }}>
                  {comparison.brandCol}
                </th>
                {comparison.competitors.map((c) => (
                  <th
                    key={c}
                    className="px-5 py-5 text-[11px] font-black uppercase tracking-[0.12em] text-[#0A0A0A]/30 text-center"
                    style={{ background: "#F0EAE0" }}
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
                  className={cn("border-t border-black/[0.05]")}
                  style={{ background: ri % 2 === 0 ? "#FFFFFF" : "#FAF6EF" }}
                >
                  <td className="px-5 py-3.5 text-[13px] font-semibold text-[#0A0A0A]/55 whitespace-nowrap">
                    {row.attr}
                  </td>
                  <td className="border-x border-magma-yellow/15 px-5 py-3.5 text-center"
                    style={{ background: ri % 2 === 0 ? "#FFFBEE" : "#FFF8E6" }}>
                    <span className="inline-flex items-center justify-center gap-1 text-[13px] font-black text-[#8B6A00]">
                      {(row as any).brandGood && <Check size={13} className="text-[#8B6A00]" strokeWidth={2.5} />}
                      {row.brand}
                    </span>
                  </td>
                  {row.vals.map((val, vi) => (
                    <td key={vi} className="px-5 py-3.5 text-center">
                      <span className={cn(
                        "inline-flex items-center justify-center gap-1 text-[13px]",
                        row.pos[vi] === false
                          ? "text-red-400 font-medium"
                          : row.pos[vi] === true
                          ? "text-green-600 font-medium"
                          : "text-[#0A0A0A]/38"
                      )}>
                        {row.pos[vi] === false && <X size={13} strokeWidth={2.5} />}
                        {row.pos[vi] === true && <Check size={13} strokeWidth={2.5} />}
                        {val}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <p className="mt-5 text-[12px] text-[#0A0A0A]/28 text-center italic">
          {comparison.footnote}
        </p>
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
