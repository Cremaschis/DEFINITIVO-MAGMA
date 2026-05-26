"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { content } from "@/lib/content";
import { useCart } from "@/lib/cart-context";

export function HeaderLight() {
  const { totalPacks, openCart } = useCart();
  const [scrollY, setScrollY] = useState(0);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // 0–20px: fully transparent · 20–120px: dark glass · 120px+: white glass · footer visible: dark glass
  const atTop = scrollY < 20;
  const dark = footerVisible || (scrollY >= 20 && scrollY < 120);

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-40 overflow-hidden transition-all duration-500"
      style={{
        background: atTop ? "transparent" : dark ? "rgba(10,10,10,0.38)" : "rgba(255,255,255,.45)",
        backdropFilter: atTop ? "none" : "blur(28px)",
        WebkitBackdropFilter: atTop ? "none" : "blur(28px)",
        borderBottom: atTop ? "none" : dark ? "1px solid rgba(255,255,255,.07)" : "1px solid rgba(0,0,0,.06)",
      }}
    >
      {/* Aurora behind logo */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle at 15% 50%, rgba(255,212,0,.15), transparent 45%)",
          opacity: dark ? 0.7 : 1,
        }}
      />

      <div className="container-max">
        <div className="flex h-[64px] items-center justify-between">

          {/* Logo */}
          <Link href="/light" className="hover:opacity-80 transition-opacity shrink-0 relative z-10">
            <Image
              src="/LOGO.png"
              alt="MAGMA"
              height={36}
              width={120}
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-4 md:gap-8">
            {content.nav.links.map((link) => (
              <Link
                key={link.label}
                href={link.href === "/" ? "/light" : link.href}
                className="text-[12px] md:text-[14px] font-medium transition-colors duration-150"
                style={{ color: dark ? "rgba(255,255,255,0.65)" : "rgba(10,10,10,0.55)" }}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={openCart}
              className="relative flex items-center justify-center size-9 rounded-lg transition-opacity hover:opacity-75"
              style={{ color: "#FFD100" }}
              aria-label="Abrir carrito"
            >
              <ShoppingBag size={20} />
              {totalPacks > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-magma-yellow text-black text-[9px] font-black rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 leading-none">
                  {totalPacks}
                </span>
              )}
            </button>
          </nav>

        </div>
      </div>
    </motion.header>
  );
}
