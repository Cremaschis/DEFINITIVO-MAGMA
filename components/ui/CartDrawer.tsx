"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import type { CartItem } from "@/lib/cart-context";

function fmt(n: number) {
  return n.toLocaleString("es-AR");
}

const FLAVOR_LABELS: Record<string, string> = {
  mint: "Volcanic Mint",
  cherry: "Lava Cherry",
  mixed: "Mix",
};

function getPackImage(bundleId: string, flavor: string): string {
  const flavorKey = flavor === "mixed" ? "mix" : flavor;
  if (bundleId === "1") return `/packs/x1${flavorKey}.webp`;
  if (bundleId === "6" && flavor === "cherry") return "/packs/x6 cherry.png";
  return `/packs/x${bundleId}${flavorKey}.png`;
}

function CartItemRow({
  item,
  onRemove,
  onQty,
}: {
  item: CartItem;
  onRemove: () => void;
  onQty: (qty: number) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88, y: -6, transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
      transition={{ type: "spring", damping: 26, stiffness: 280 }}
      className="flex items-center gap-3 bg-white rounded-[16px] px-3 py-3 border border-black/[0.07]"
    >
      {/* Product image */}
      <div className="shrink-0 w-[60px] h-[60px] rounded-xl overflow-hidden bg-[#F5F3EE] flex items-center justify-center">
        <Image
          src={getPackImage(item.bundleId, item.flavor)}
          alt={FLAVOR_LABELS[item.flavor] ?? item.flavor}
          width={60}
          height={60}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-black text-[13px] text-[#0A0A0A] leading-tight">
          x{item.cansPerPack} {FLAVOR_LABELS[item.flavor] ?? item.flavor}
        </p>
        <p className="text-[11px] text-[#0A0A0A]/45 mt-0.5">
          ${fmt(item.pricePerPack)} / pack
        </p>

        {/* Qty controls */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => onQty(item.qty - 1)}
            className="size-6 rounded-full border border-black/15 flex items-center justify-center hover:bg-black/[0.05] active:scale-90 transition-all"
          >
            <Minus size={10} />
          </button>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={item.qty}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.15 }}
              className="text-[13px] font-black w-5 text-center tabular-nums"
            >
              {item.qty}
            </motion.span>
          </AnimatePresence>
          <button
            onClick={() => onQty(item.qty + 1)}
            className="size-6 rounded-full border border-black/15 flex items-center justify-center hover:bg-black/[0.05] active:scale-90 transition-all"
          >
            <Plus size={10} />
          </button>
        </div>
      </div>

      {/* Price + remove */}
      <div className="text-right shrink-0 flex flex-col items-end gap-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={item.pricePerPack * item.qty}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="font-black text-[14px] text-[#0A0A0A] tabular-nums"
          >
            ${fmt(item.pricePerPack * item.qty)}
          </motion.p>
        </AnimatePresence>
        <button
          onClick={onRemove}
          className="text-red-400/60 hover:text-red-500 active:scale-90 transition-all"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </motion.div>
  );
}

function CartContents({
  onClose,
  checkoutUrl,
  items,
  totalPacks,
  totalPrice,
  removeItem,
  updateQty,
}: {
  onClose: () => void;
  checkoutUrl: string;
  items: CartItem[];
  totalPacks: number;
  totalPrice: number;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
}) {
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-black/[0.07] shrink-0">
        <div className="flex items-center gap-2">
          <ShoppingBag size={18} className="text-[#0A0A0A]" />
          <span className="font-black text-[16px] text-[#0A0A0A]">Tu carrito</span>
          {totalPacks > 0 && (
            <motion.span
              key={totalPacks}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="bg-magma-yellow text-black text-[10px] font-black rounded-full px-2 py-0.5 tabular-nums"
            >
              {totalPacks}
            </motion.span>
          )}
        </div>
        <button
          onClick={onClose}
          className="size-8 flex items-center justify-center rounded-lg hover:bg-black/[0.06] transition-colors"
        >
          <X size={16} className="text-[#0A0A0A]" />
        </button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-full gap-3 text-center py-12"
          >
            <ShoppingBag size={40} className="text-black/20" />
            <p className="text-[14px] font-semibold text-[#0A0A0A]/40">Tu carrito está vacío</p>
            <p className="text-[12px] text-[#0A0A0A]/30">Agregá un pack para empezar</p>
          </motion.div>
        ) : (
          <motion.div layout className="flex flex-col gap-2">
            <AnimatePresence initial={false}>
              {items.map(item => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onRemove={() => removeItem(item.id)}
                  onQty={(qty) => updateQty(item.id, qty)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <AnimatePresence>
        {items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="px-6 py-5 border-t border-black/[0.07] shrink-0"
            style={{ paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[13px] font-semibold text-[#0A0A0A]/55">Total</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={totalPrice}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  className="text-[24px] font-black text-magma-yellow tabular-nums"
                >
                  ${fmt(totalPrice)}
                </motion.span>
              </AnimatePresence>
            </div>
            <a
              href={checkoutUrl}
              className="btn-primary w-full justify-center text-[15px] h-[52px]"
            >
              Ir al checkout →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function CartDrawer() {
  const { items, removeItem, updateQty, totalPacks, totalPrice, isOpen, closeCart, checkoutUrl } = useCart();
  const prevCount = useRef(items.length);
  const closeCartRef = useRef(closeCart);
  useEffect(() => { closeCartRef.current = closeCart; }, [closeCart]);

  useEffect(() => {
    if (prevCount.current > 0 && items.length === 0 && isOpen) {
      const t = setTimeout(() => closeCartRef.current(), 320);
      return () => clearTimeout(t);
    }
    prevCount.current = items.length;
  }, [items.length, isOpen]);

  const sharedProps = {
    items, totalPacks, totalPrice, removeItem, updateQty,
    onClose: closeCart, checkoutUrl,
  };

  return (
    <>
      {/* Backdrop — own AnimatePresence so exit fires independently */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm"
            onClick={closeCart}
          />
        )}
      </AnimatePresence>

      {/* Mobile: bottom sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="sheet-mobile"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="fixed bottom-0 inset-x-0 z-[70] flex md:hidden flex-col rounded-t-[24px] max-h-[85svh]"
            style={{ background: "#FAFAF8", boxShadow: "0 -8px 40px rgba(0,0,0,0.15)" }}
          >
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-black/15" />
            </div>
            <CartContents {...sharedProps} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop: right drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="drawer-desktop"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-[400px] hidden md:flex flex-col"
            style={{ background: "#FAFAF8", boxShadow: "-8px 0 40px rgba(0,0,0,0.12)" }}
          >
            <CartContents {...sharedProps} />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
