"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, ShoppingBag, Check } from "lucide-react";
import { content } from "@/lib/content";
import { useBundle } from "@/lib/bundle-context";
import { useCart } from "@/lib/cart-context";

function fmt(n: number) {
  return n.toLocaleString("es-AR");
}

export function StickyCTAProduct() {
  const { selectedId, flavor } = useBundle();
  const { addItem, totalPacks, totalPrice, openCart } = useCart();
  const activeBundle = content.bundles.items.find((b) => b.id === selectedId)!;
  const [visible, setVisible] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const target = document.getElementById("main-add-to-cart");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.5 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  function handleAdd() {
    const flavorObj = content.bundles.flavors.find(f => f.id === flavor)!;
    addItem({
      id: `${activeBundle.id}-${flavor}`,
      bundleId: activeBundle.id,
      flavor,
      pricePerPack: activeBundle.price,
      cansPerPack: activeBundle.qty,
      flavorLabel: flavorObj.label,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  const hasItems = totalPacks > 0;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed bottom-0 inset-x-0 z-[50] md:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <AnimatePresence mode="wait">
            {hasItems ? (
              <motion.button
                key="checkout"
                onClick={openCart}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="w-full flex items-center justify-between bg-magma-yellow text-black px-5 h-[56px] font-black text-[15px]"
              >
                <span className="flex items-center gap-2">
                  <ShoppingBag size={18} />
                  Ver carrito
                  <span className="bg-black text-white text-[10px] rounded-full px-1.5 py-0.5 leading-none">
                    {totalPacks}
                  </span>
                </span>
                <span className="font-black text-[14px]">ARS {fmt(totalPrice)}</span>
              </motion.button>
            ) : (
              <motion.button
                key="add"
                onClick={handleAdd}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="w-full flex items-center justify-between bg-magma-yellow text-black px-5 h-[56px] font-black text-[15px] uppercase tracking-[0.05em]"
              >
                {added ? (
                  <>
                    <span className="flex items-center gap-2"><Check size={18} /> ¡Agregado!</span>
                    <span className="font-black text-[14px]">ARS {fmt(activeBundle.price)}</span>
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-2"><ShoppingCart size={18} /> Agregar al carrito</span>
                    <span className="font-black text-[14px]">ARS {fmt(activeBundle.price)}</span>
                  </>
                )}
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
