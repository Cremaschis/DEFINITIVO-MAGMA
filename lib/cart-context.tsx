"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type CartItem = {
  id: string;           // e.g. "4-mint"
  bundleId: string;     // "1" | "2" | "4" | "6"
  flavor: string;
  qty: number;          // number of packs of this type
  pricePerPack: number;
  cansPerPack: number;
  flavorLabel: string;
  // variantId?: string; // Shopify variant ID — add when available
};

type CartCtx = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  totalPacks: number;
  totalPrice: number;
  clearCart: () => void;
  checkoutUrl: string;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const Ctx = createContext<CartCtx | null>(null);

// When Shopify variant IDs are available, build:
// https://magmaenergy.org/cart/{variantId}:{qty},{variantId2}:{qty2}
const SHOPIFY_CART = "https://magmaenergy.shop/cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  function openCart() { setIsOpen(true); }
  function closeCart() { setIsOpen(false); }

  function addItem(item: Omit<CartItem, "qty">) {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setIsOpen(true);
  }

  function removeItem(id: string) {
    setItems(prev => prev.filter(i => i.id !== id));
  }

  function updateQty(id: string, qty: number) {
    if (qty <= 0) { removeItem(id); return; }
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  }

  function clearCart() { setItems([]); }

  const totalPacks = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.pricePerPack * i.qty, 0);

  // Future: build URL from variant IDs
  const checkoutUrl = SHOPIFY_CART;

  return (
    <Ctx.Provider value={{ items, addItem, removeItem, updateQty, totalPacks, totalPrice, clearCart, checkoutUrl, isOpen, openCart, closeCart }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
