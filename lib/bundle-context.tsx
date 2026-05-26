"use client";

import { createContext, useContext, useState } from "react";
import { content } from "./content";

interface BundleContextValue {
  selectedId: string;
  setSelectedId: (id: string) => void;
  flavor: string;
  setFlavor: (f: string) => void;
}

const BundleContext = createContext<BundleContextValue | null>(null);

export function BundleProvider({ children }: { children: React.ReactNode }) {
  const [selectedId, setSelectedId] = useState<string>(content.bundles.defaultSelected);
  const [flavor, setFlavor] = useState<string>(content.bundles.defaultFlavor);
  return (
    <BundleContext.Provider value={{ selectedId, setSelectedId, flavor, setFlavor }}>
      {children}
    </BundleContext.Provider>
  );
}

export function useBundle() {
  const ctx = useContext(BundleContext);
  if (!ctx) throw new Error("useBundle must be used within BundleProvider");
  return ctx;
}
