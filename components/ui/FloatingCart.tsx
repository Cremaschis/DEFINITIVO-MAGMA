"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";

function fmt(n: number) {
  return n.toLocaleString("es-AR");
}

export function FloatingCart() {
  const { totalPacks, totalPrice, checkoutUrl } = useCart();

  return (
    <AnimatePresence>
      {totalPacks > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", damping: 22, stiffness: 320 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <a
            href={checkoutUrl}
            className="flex items-center gap-3 bg-magma-yellow text-black font-black px-6 py-3.5 rounded-full whitespace-nowrap transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ boxShadow: "0 8px 32px rgba(255,209,0,0.45), 0 2px 8px rgba(0,0,0,0.12)" }}
          >
            <div className="relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-black text-white text-[9px] font-black rounded-full size-[18px] flex items-center justify-center leading-none">
                {totalPacks}
              </span>
            </div>
            <span className="text-[14px] tracking-tight">
              Ir al carrito · ${fmt(totalPrice)}
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
