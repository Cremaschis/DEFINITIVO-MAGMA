"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface CtaStripProps {
  headline: string;
  cta?: string;
  href?: string;
}

export function CtaStrip({ headline, cta = "PEDIR MI PACK →", href = "#bundles" }: CtaStripProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-[#0A0A0A] border-y border-magma-border/40 py-10"
    >
      <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-5">
        <p className="text-[17px] font-semibold text-white/55 text-balance">{headline}</p>
        <Link href={href} className="btn-primary shrink-0 whitespace-nowrap">
          {cta}
        </Link>
      </div>
    </motion.div>
  );
}
