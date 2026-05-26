"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export function FAQSection() {
  const { faq } = content;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#111111] section-py">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-12"
        >
          <span className="eyebrow">{faq.eyebrow}</span>
          <h2 className="mt-4 text-h1 font-black text-white">{faq.headline}</h2>
        </motion.div>

        <div className="flex flex-col divide-y divide-magma-border">
          {faq.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magma-yellow rounded"
                aria-expanded={open === i}
              >
                <span className={`text-[16px] md:text-[17px] font-bold leading-snug transition-colors ${open === i ? "text-magma-yellow" : "text-white group-hover:text-magma-yellow"}`}>
                  {item.q}
                </span>
                <span className="shrink-0 text-magma-yellow">
                  {open === i ? <X className="size-5" /> : <Plus className="size-5" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    <p className="pb-6 text-[15px] text-white/60 leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
