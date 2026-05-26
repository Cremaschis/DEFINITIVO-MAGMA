"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";
import { SiteIcon } from "@/lib/icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Nav */}
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-black/[0.08] shadow-[0_1px_0_rgba(0,0,0,0.04)]"
            : "bg-white border-b border-black/[0.06]"
        )}
      >
        <div className="container-max">
          <div className="flex h-[64px] items-center justify-between">
            {/* Logo */}
            <Link href="/" className="hover:opacity-80 transition-opacity shrink-0">
              <Image src="/LOGO.png" alt="MAGMA" height={36} width={120} className="h-9 w-auto" priority />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {content.nav.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[14px] font-medium text-[#0A0A0A]/55 hover:text-[#0A0A0A] transition-colors duration-150"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA + mobile hamburger */}
            <div className="flex items-center gap-3">
              <Link
                href={content.nav.cta.href}
                className="hidden sm:inline-flex btn-primary h-[40px] px-5 text-[13px]"
              >
                {content.nav.cta.label}
              </Link>

              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden inline-flex items-center justify-center size-10 rounded-lg hover:bg-black/[0.05] transition-colors"
                aria-label="Abrir menú"
              >
                <Menu className="size-5 text-[#0A0A0A]" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-white md:hidden flex flex-col"
          >

            {/* Header bar */}
            <div className="flex h-[64px] items-center justify-between px-4 sm:px-6 border-b border-black/[0.08]">
              <Link href="/" onClick={() => setMobileOpen(false)} className="hover:opacity-80 transition-opacity">
                <Image src="/LOGO.png" alt="MAGMA" height={36} width={120} className="h-9 w-auto" />
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center size-10 rounded-lg hover:bg-black/[0.05]"
                aria-label="Cerrar menú"
              >
                <X className="size-5 text-[#0A0A0A]" />
              </button>
            </div>

            {/* Nav links */}
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
              className="flex flex-col px-4 sm:px-6 mt-6 gap-1 flex-1"
            >
              {content.nav.links.map((link) => (
                <motion.div
                  key={link.label}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-4 text-3xl font-black tracking-tight text-[#0A0A0A] hover:text-magma-yellow transition-colors border-b border-black/[0.06]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="mt-8"
              >
                <Link
                  href={content.nav.cta.href}
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center text-base h-[56px]"
                >
                  {content.nav.cta.label}
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
