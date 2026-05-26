"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export function FAQSectionLight() {
  const { faq } = content;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative pt-20 pb-8 md:pt-28 md:pb-10 lg:pt-36 lg:pb-12" style={{ background: "linear-gradient(to bottom, #EEECEA 0%, #FFFFFF 10%, #FFFFFF 90%, #FAF6EC 100%)" }}>
      <div className="container-narrow relative z-[1]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-14"
        >
          <span className="eyebrow">{faq.eyebrow}</span>
          <h2 className="mt-4 font-black text-[#0A0A0A]" style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}>
            {faq.headline}
          </h2>
        </motion.div>

        <div className="flex flex-col gap-2">
          {faq.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease }}
              className="rounded-[16px] overflow-hidden border border-black/[0.07] transition-colors duration-200"
              style={{ background: open === i ? "#FDFBF0" : "#FAFAF8" }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magma-yellow rounded-[16px]"
                aria-expanded={open === i}
              >
                <span className={`text-[16px] font-bold leading-snug transition-colors duration-200 ${open === i ? "text-[#0A0A0A]" : "text-[#0A0A0A]/75"}`}>
                  {item.q}
                </span>
                <span className={`shrink-0 size-7 rounded-full flex items-center justify-center transition-all duration-200 ${open === i ? "bg-magma-yellow text-black" : "bg-black/[0.06] text-[#0A0A0A]/50"}`}>
                  {open === i ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease }}
                  >
                    <p className="px-6 pb-6 text-[15px] text-[#0A0A0A]/55 leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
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
