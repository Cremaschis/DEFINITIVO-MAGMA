"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "@/lib/content";

export function StickyCTA() {
  const { sticky } = content;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      if (!hero) return;
      setVisible(hero.getBoundingClientRect().bottom < 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 inset-x-0 z-[50] md:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <Link
            href={sticky.href}
            className="flex items-center justify-between bg-magma-yellow text-black px-5 h-[56px] font-black text-[15px] uppercase tracking-[0.05em] hover:bg-magma-yellow-dark transition-colors"
          >
            <span>{sticky.label}</span>
            <span className="font-black text-[14px]">{sticky.price}</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
