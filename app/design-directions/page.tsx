"use client";

import Image from "next/image";
import { ReactNode } from "react";

// ─── Shared helpers ──────────────────────────────────────────────────────────

function MockupLabel({ children }: { children: ReactNode }) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.22)",
      letterSpacing: "0.18em", textTransform: "uppercase",
      marginBottom: 10, display: "flex", alignItems: "center", gap: 7,
    }}>
      <span style={{ width: 16, height: 1, background: "rgba(255,255,255,0.12)", display: "inline-block", flexShrink: 0 }} />
      {children}
    </div>
  );
}

function SectionDivider() {
  return (
    <div style={{
      borderTop: "1px solid rgba(255,255,255,0.05)",
      margin: "0 32px",
      position: "relative",
    }}>
      <div style={{
        position: "absolute", top: -1, left: "50%", transform: "translateX(-50%)",
        width: 60, height: 1, background: "rgba(255,255,255,0.15)",
      }} />
    </div>
  );
}

// ─── DIRECTION A — Performance Supplement ───────────────────────────────────

function DirectionA() {
  return (
    <section id="dir-A" style={{ padding: "88px 0 108px", background: "#000" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 32px" }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 28 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 4, background: "#FFD100", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: 22, color: "#000", letterSpacing: "-0.02em",
            }}>A</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "#fff", lineHeight: 1.0, letterSpacing: "-0.02em", textTransform: "uppercase" }}>
                Performance Supplement
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, fontWeight: 500, marginTop: 6, letterSpacing: "0.02em" }}>
                Referencias: Ghost · Ryse · Raw Nutrition
              </div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.7, marginTop: 10, maxWidth: 580 }}>
                Agresivo. Eléctrico. Militante. Tipografía en caps, bordes con glow, fondo negro con textura diagonal.
                Red como acento de agresión. El suplemento que no pide permiso.
              </div>
            </div>
          </div>

          {/* Color palette */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[
              { hex: "#000000", label: "Base" },
              { hex: "#0C0C0C", label: "Surface" },
              { hex: "#1A1A1A", label: "Card" },
              { hex: "#FFD100", label: "Energy" },
              { hex: "#FF2B2B", label: "Aggression" },
              { hex: "#FFFFFF", label: "White" },
            ].map(s => (
              <div key={s.hex} style={{ textAlign: "center" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 3, background: s.hex,
                  border: "1px solid rgba(255,255,255,0.09)", marginBottom: 5,
                  boxShadow: s.hex === "#FFD100" ? "0 0 16px rgba(255,209,0,0.4)" : s.hex === "#FF2B2B" ? "0 0 16px rgba(255,43,43,0.4)" : "none",
                }} />
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Hero Mockup ── */}
        <MockupLabel>Hero Section</MockupLabel>
        <div style={{
          position: "relative", borderRadius: 10, overflow: "hidden",
          background: "#000", border: "1px solid rgba(255,209,0,0.18)",
          marginBottom: 20,
        }}>
          {/* Diagonal texture */}
          <div style={{
            position: "absolute", inset: 0, opacity: 0.028, pointerEvents: "none",
            backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.8) 0px, rgba(255,255,255,0.8) 1px, transparent 1px, transparent 9px)",
          }} />
          {/* Red slash accent */}
          <div style={{
            position: "absolute", top: 0, right: 160, width: 3, height: "100%",
            background: "linear-gradient(to bottom, transparent, #FF2B2B 30%, #FF2B2B 70%, transparent)",
            opacity: 0.5,
          }} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 420, padding: "56px 52px", position: "relative", zIndex: 2 }}>
            {/* Copy */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingRight: 40 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                background: "#FF2B2B", color: "#fff", fontWeight: 900, fontSize: 9,
                letterSpacing: "0.22em", textTransform: "uppercase",
                padding: "5px 10px", borderRadius: 2, marginBottom: 22, width: "fit-content",
              }}>⚡ PERFORMANCE EDITION 2025</div>

              <div style={{
                fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.01em",
                fontSize: "clamp(2.4rem,5vw,4.5rem)", lineHeight: 0.88, color: "#fff", marginBottom: 22,
              }}>
                ENERGÍA<br />
                <span style={{ color: "#FFD100" }}>SIN</span><br />
                LÍMITES.
              </div>

              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.7, maxWidth: 380, marginBottom: 30 }}>
                100mg de cafeína pura. Sin nicotina. Sin azúcar.<br />El pouch bajo el labio. Sin preparación.
              </div>

              <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
                <div style={{ background: "#FFD100", color: "#000", fontWeight: 900, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", padding: "13px 28px", borderRadius: 2, boxShadow: "0 8px 28px rgba(255,209,0,0.35)" }}>
                  COMPRAR AHORA
                </div>
                <div style={{ background: "transparent", color: "#fff", fontWeight: 700, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", padding: "13px 24px", borderRadius: 2, border: "1px solid rgba(255,255,255,0.22)" }}>
                  VER PRODUCTOS
                </div>
              </div>

              <div style={{ display: "flex", gap: 28 }}>
                {[["100MG", "CAFEÍNA"], ["0G", "AZÚCAR"], ["0", "NICOTINA"]].map(([v, l]) => (
                  <div key={l}>
                    <div style={{ fontWeight: 900, fontSize: 22, color: "#FFD100", lineHeight: 1 }}>{v}</div>
                    <div style={{ fontWeight: 800, fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 3 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product visual */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <div style={{
                position: "absolute", inset: 0,
                background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,209,0,0.28) 0%, transparent 70%)",
                filter: "blur(24px)",
              }} />
              <div style={{
                position: "relative", width: 270, height: 270, borderRadius: 6, overflow: "hidden",
                border: "1px solid rgba(255,209,0,0.5)",
                boxShadow: "0 0 60px rgba(255,209,0,0.25), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}>
                <Image src="/mint/frente mint.webp" alt="MAGMA Volcanic Mint" fill style={{ objectFit: "cover" }} />
                {/* Glow overlay */}
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 40% at 50% 90%, rgba(255,209,0,0.12), transparent)" }} />
              </div>
            </div>
          </div>
        </div>

        {/* ── Bundle + Type grid ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 0 }}>

          {/* Bundle selector — A */}
          <div>
            <MockupLabel>Bundle Selector</MockupLabel>
            <div style={{ background: "#0C0C0C", borderRadius: 8, padding: 18, border: "1px solid #1C1C1C" }}>
              {/* Flavors */}
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                {[{ l: "VOLCANIC MINT", a: true }, { l: "LAVA CHERRY", a: false }].map(f => (
                  <div key={f.l} style={{
                    padding: "6px 12px", borderRadius: 2, fontSize: 9, fontWeight: 900,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    background: f.a ? "#FFD100" : "transparent",
                    color: f.a ? "#000" : "rgba(255,255,255,0.35)",
                    border: f.a ? "none" : "1px solid rgba(255,255,255,0.1)",
                  }}>{f.l}</div>
                ))}
              </div>

              {[
                { qty: 1, price: "23.900", label: "STARTER", badge: null, active: false },
                { qty: 2, price: "45.200", label: "DOUBLE", badge: "MÁS POPULAR", active: true },
                { qty: 4, price: "86.090", label: "POWER PACK", badge: "−$9.710", active: false },
                { qty: 6, price: "114.120", label: "ELITE STACK", badge: "MEJOR VALOR", active: false },
              ].map(b => (
                <div key={b.qty} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 12px", borderRadius: 3, marginBottom: 6, cursor: "pointer",
                  background: b.active ? "rgba(255,209,0,0.07)" : "rgba(255,255,255,0.02)",
                  border: b.active ? "1px solid #FFD100" : "1px solid rgba(255,255,255,0.06)",
                  boxShadow: b.active ? "0 0 24px rgba(255,209,0,0.15), inset 0 1px 0 rgba(255,209,0,0.1)" : "none",
                }}>
                  <div style={{ fontWeight: 900, fontSize: 24, color: b.active ? "#FFD100" : "#fff", lineHeight: 1, minWidth: 22 }}>{b.qty}</div>
                  <div style={{ fontSize: 9, fontWeight: 800, color: "rgba(255,255,255,0.25)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{b.qty === 1 ? "LATA" : "LATAS"}</div>
                  {b.badge && (
                    <div style={{
                      background: b.badge === "MÁS POPULAR" ? "#FF2B2B" : "#4ADE80",
                      color: b.badge === "MÁS POPULAR" ? "#fff" : "#000",
                      fontSize: 8, fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase",
                      padding: "2px 6px", borderRadius: 2,
                    }}>{b.badge}</div>
                  )}
                  <div style={{ fontSize: 8, fontWeight: 800, color: "rgba(255,255,255,0.2)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{b.label}</div>
                  <div style={{ marginLeft: "auto", fontWeight: 900, fontSize: 17, color: b.active ? "#FFD100" : "#fff" }}>${b.price}</div>
                  <div style={{
                    width: 18, height: 18, borderRadius: 2, flexShrink: 0,
                    background: b.active ? "#FFD100" : "transparent",
                    border: b.active ? "none" : "1px solid rgba(255,255,255,0.18)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {b.active && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  </div>
                </div>
              ))}

              <div style={{
                background: "#FFD100", color: "#000", fontWeight: 900, fontSize: 12,
                letterSpacing: "0.14em", textTransform: "uppercase",
                padding: "14px 0", borderRadius: 2, textAlign: "center", marginTop: 6,
                boxShadow: "0 8px 28px rgba(255,209,0,0.35)",
              }}>AGREGAR AL CARRITO — $45.200</div>
            </div>
          </div>

          {/* Typography + CTA — A */}
          <div>
            <MockupLabel>Typography · Background · CTA</MockupLabel>
            <div style={{ background: "#000", borderRadius: 8, padding: 20, border: "1px solid #1C1C1C", height: "calc(100% - 30px)", display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Type specimen */}
              <div style={{ background: "#0C0C0C", borderRadius: 6, padding: 22, border: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden", flex: 1 }}>
                <div style={{
                  position: "absolute", inset: 0, opacity: 0.022,
                  backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.7) 0px, rgba(255,255,255,0.7) 1px, transparent 1px, transparent 10px)",
                }} />
                <div style={{ position: "relative" }}>
                  <div style={{ fontSize: 9, fontWeight: 900, color: "#FF2B2B", letterSpacing: "0.24em", textTransform: "uppercase", marginBottom: 12 }}>
                    ⚡ PERFORMANCE SERIES 2025
                  </div>
                  <div style={{ fontWeight: 900, fontSize: "2.6rem", color: "#fff", textTransform: "uppercase", lineHeight: 0.88, letterSpacing: "-0.01em", marginBottom: 14 }}>
                    TRAIN<br />
                    <span style={{ WebkitTextStroke: "2px #FFD100", color: "transparent" }}>HARDER.</span>
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>
                    100MG CAFEÍNA · 0G AZÚCAR · 0 NICOTINA
                  </div>
                  <div style={{ width: 36, height: 3, background: "#FFD100", borderRadius: 1, marginBottom: 14 }} />
                  <div style={{ display: "flex", gap: 8 }}>
                    <div style={{ background: "#FFD100", color: "#000", fontWeight: 900, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", padding: "10px 18px", borderRadius: 2 }}>COMPRAR</div>
                    <div style={{ background: "#FF2B2B", color: "#fff", fontWeight: 900, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", padding: "10px 18px", borderRadius: 2 }}>LANZAMIENTO</div>
                    <div style={{ background: "transparent", color: "rgba(255,255,255,0.5)", fontWeight: 700, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", padding: "10px 16px", borderRadius: 2, border: "1px solid rgba(255,255,255,0.18)" }}>VER MÁS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// ─── DIRECTION B — Premium Tech Energy ──────────────────────────────────────

function DirectionB() {
  return (
    <section id="dir-B" style={{ padding: "88px 0 108px", background: "#060608" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 32px" }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 28 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 26, background: "transparent", flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 700, fontSize: 22, color: "#F0F0F0", letterSpacing: "-0.02em",
              border: "2px solid rgba(255,255,255,0.25)",
            }}>B</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "#F0F0F0", lineHeight: 1.0, letterSpacing: "-0.04em" }}>
                Premium Tech Energy
              </div>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, fontWeight: 400, marginTop: 6 }}>
                Referencias: Nothing · Apple · Arc Browser
              </div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.7, marginTop: 10, maxWidth: 580 }}>
                Austero. Preciso. Ultra-limpio. Tipografía refinada, espacio negativo como lenguaje, yellow como único acento.
                El suplemento que confía en la precisión, no en el ruido.
              </div>
            </div>
          </div>

          {/* Color palette */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[
              { hex: "#060608", label: "Base" },
              { hex: "#101012", label: "Surface" },
              { hex: "#1A1A1D", label: "Elevated" },
              { hex: "#FFD100", label: "Accent" },
              { hex: "#F0F0F0", label: "Primary" },
              { hex: "rgba(255,255,255,0.22)", label: "Muted" },
            ].map(s => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 6, background: s.hex,
                  border: "1px solid rgba(255,255,255,0.08)", marginBottom: 5,
                  boxShadow: s.hex === "#FFD100" ? "0 0 16px rgba(255,209,0,0.35)" : "none",
                }} />
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Hero Mockup ── */}
        <MockupLabel>Hero Section</MockupLabel>
        <div style={{
          position: "relative", borderRadius: 12, overflow: "hidden",
          background: "#0A0A0D", border: "1px solid rgba(255,255,255,0.07)",
          marginBottom: 20,
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 420, padding: "64px 60px" }}>
            {/* Copy — B */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingRight: 60 }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 10, marginBottom: 28,
                color: "rgba(255,255,255,0.35)", fontSize: 12, fontWeight: 400, letterSpacing: "0.02em",
              }}>
                <span style={{ width: 20, height: 1, background: "rgba(255,209,0,0.6)", display: "inline-block" }} />
                Pouches de cafeína sin nicotina
              </div>

              <div style={{ fontWeight: 600, fontSize: "clamp(2rem,4vw,3.6rem)", lineHeight: 1.08, color: "#F0F0F0", marginBottom: 24, letterSpacing: "-0.04em" }}>
                Energía que<br />ves venir.
              </div>

              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 15, lineHeight: 1.75, maxWidth: 360, marginBottom: 36, fontWeight: 400 }}>
                100 mg de cafeína pura. Sin nicotina,<br />sin azúcar. Absorción directa.
              </div>

              <div style={{ display: "flex", gap: 10, marginBottom: 36 }}>
                <div style={{ background: "#FFD100", color: "#000", fontWeight: 600, fontSize: 14, padding: "13px 26px", borderRadius: 7, letterSpacing: "0.01em" }}>
                  Comprar ahora
                </div>
                <div style={{ background: "transparent", color: "rgba(255,255,255,0.45)", fontWeight: 500, fontSize: 14, padding: "13px 22px", borderRadius: 7, border: "1px solid rgba(255,255,255,0.1)", letterSpacing: "0.01em" }}>
                  Ver productos
                </div>
              </div>

              <div style={{ display: "flex", gap: 0, borderRadius: 8, overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)", width: "fit-content" }}>
                {[["100mg", "cafeína"], ["0g", "azúcar"], ["0", "nicotina"]].map(([v, l], i) => (
                  <div key={l} style={{
                    padding: "10px 18px",
                    background: "rgba(255,255,255,0.02)",
                    borderRight: i < 2 ? "1px solid rgba(255,255,255,0.07)" : "none",
                  }}>
                    <div style={{ fontWeight: 600, fontSize: 18, color: "#FFD100", lineHeight: 1 }}>{v}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontWeight: 500, marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product visual — B */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{
                width: 250, height: 250, borderRadius: 8,
                background: "#101012",
                border: "1px solid rgba(255,255,255,0.08)",
                overflow: "hidden",
                boxShadow: "0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)",
                position: "relative",
              }}>
                <Image src="/cherry/cherryeleccion.webp" alt="MAGMA" fill style={{ objectFit: "contain", padding: 20 }} />
              </div>
            </div>
          </div>
        </div>

        {/* ── Bundle + Type grid ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

          {/* Bundle selector — B */}
          <div>
            <MockupLabel>Bundle Selector</MockupLabel>
            <div style={{ background: "#0A0A0D", borderRadius: 10, padding: 20, border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>
                {["Volcanic Mint", "Lava Cherry"].map((f, i) => (
                  <div key={f} style={{
                    padding: "7px 15px", borderRadius: 5, fontSize: 12, fontWeight: 500,
                    background: i === 0 ? "rgba(255,255,255,0.05)" : "transparent",
                    color: i === 0 ? "#F0F0F0" : "rgba(255,255,255,0.28)",
                    border: i === 0 ? "1px solid rgba(255,255,255,0.12)" : "1px solid transparent",
                    letterSpacing: "0.01em",
                  }}>{f}</div>
                ))}
              </div>

              {[
                { qty: 1, price: "23.900", sub: "Starter", active: false },
                { qty: 2, price: "45.200", sub: "Más popular", active: true },
                { qty: 4, price: "86.090", sub: "Ahorrás $9.710", active: false },
                { qty: 6, price: "114.120", sub: "Mejor valor", active: false },
              ].map(b => (
                <div key={b.qty} style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "13px 14px", borderRadius: 7, marginBottom: 5, cursor: "pointer",
                  background: b.active ? "rgba(255,255,255,0.04)" : "transparent",
                  border: b.active ? "1px solid rgba(255,255,255,0.13)" : "1px solid rgba(255,255,255,0.05)",
                }}>
                  <div style={{ fontWeight: 600, fontSize: 22, color: "#F0F0F0", lineHeight: 1, minWidth: 18 }}>{b.qty}</div>
                  <div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 400 }}>{b.qty === 1 ? "lata" : "latas"}</div>
                    <div style={{ fontSize: 10, color: b.active ? "#FFD100" : "rgba(255,255,255,0.22)", fontWeight: 500, marginTop: 1 }}>{b.sub}</div>
                  </div>
                  <div style={{ marginLeft: "auto", fontWeight: 600, fontSize: 17, color: b.active ? "#FFD100" : "rgba(255,255,255,0.7)" }}>
                    ${b.price}
                  </div>
                  <div style={{
                    width: 18, height: 18, borderRadius: 9, flexShrink: 0,
                    background: b.active ? "#FFD100" : "transparent",
                    border: b.active ? "none" : "1px solid rgba(255,255,255,0.14)",
                  }} />
                </div>
              ))}

              <div style={{
                background: "#FFD100", color: "#000", fontWeight: 600, fontSize: 14,
                padding: "14px 0", borderRadius: 7, textAlign: "center", marginTop: 8,
                letterSpacing: "0.01em",
              }}>Comprar — $45.200</div>
            </div>
          </div>

          {/* Typography + CTA — B */}
          <div>
            <MockupLabel>Typography · Background · CTA</MockupLabel>
            <div style={{ background: "#0A0A0D", borderRadius: 10, padding: 20, border: "1px solid rgba(255,255,255,0.07)", height: "calc(100% - 30px)", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ background: "#101012", borderRadius: 8, padding: 24, border: "1px solid rgba(255,255,255,0.06)", flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, color: "rgba(255,255,255,0.25)", fontSize: 11, fontWeight: 400 }}>
                  <span style={{ width: 18, height: 1, background: "rgba(255,209,0,0.55)", display: "inline-block" }} />
                  Pouches de cafeína
                </div>
                <div style={{ fontWeight: 600, fontSize: "2.2rem", color: "#F0F0F0", letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: 14 }}>
                  Elegí tu<br /><span style={{ color: "#FFD100" }}>MAGMA.</span>
                </div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", fontWeight: 400, lineHeight: 1.7, marginBottom: 18 }}>
                  100mg de cafeína pura. Sin nicotina.<br />Sin azúcar. Absorción directa.
                </div>
                <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 18 }} />
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ background: "#FFD100", color: "#000", fontWeight: 600, fontSize: 13, padding: "10px 20px", borderRadius: 6, letterSpacing: "0.01em" }}>Comprar ahora</div>
                  <div style={{ background: "transparent", color: "rgba(255,255,255,0.4)", fontWeight: 500, fontSize: 13, padding: "10px 16px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.09)" }}>Ver más</div>
                </div>
              </div>
              <div style={{ padding: "12px 0 0" }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Regla visual</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.6 }}>
                  Yellow only for price, CTA, and key data.<br />Everything else: white/gray hierarchy. No red. No decoration.
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// ─── DIRECTION C — Future Energy ─────────────────────────────────────────────

function DirectionC() {
  return (
    <section id="dir-C" style={{ padding: "88px 0 120px", background: "#03030E" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 32px" }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 28 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 4, flexShrink: 0,
              background: "rgba(99,102,241,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: 22, color: "#A78BFA", letterSpacing: "-0.02em",
              border: "1px solid rgba(167,139,250,0.35)",
              boxShadow: "0 0 20px rgba(99,102,241,0.15)",
            }}>C</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "#fff", lineHeight: 1.0, letterSpacing: "-0.03em" }}>
                Future Energy
              </div>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, fontWeight: 400, marginTop: 6 }}>
                Referencias: Take Ultra · Levels · WHOOP
              </div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.7, marginTop: 10, maxWidth: 580 }}>
                HUD. Biohacking. Data-forward. Gradiente eléctrico azul-violeta, cuadrícula de circuito,
                tipografía técnica. El suplemento del futuro que mide todo.
              </div>
            </div>
          </div>

          {/* Color palette */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[
              { hex: "#03030E", label: "Void" },
              { hex: "#08081E", label: "Surface" },
              { hex: "#3B82F6", label: "Electric" },
              { hex: "#A78BFA", label: "Violet" },
              { hex: "#FFD100", label: "Brand" },
              { hex: "#34D399", label: "Signal" },
            ].map(s => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 4, background: s.hex,
                  border: "1px solid rgba(255,255,255,0.08)", marginBottom: 5,
                  boxShadow: ["#3B82F6", "#A78BFA", "#FFD100", "#34D399"].includes(s.hex) ? `0 0 16px ${s.hex}55` : "none",
                }} />
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Hero Mockup ── */}
        <MockupLabel>Hero Section</MockupLabel>
        <div style={{
          position: "relative", borderRadius: 12, overflow: "hidden",
          background: "#03030E", border: "1px solid rgba(99,102,241,0.28)",
          boxShadow: "0 0 80px rgba(99,102,241,0.07)",
          marginBottom: 20,
        }}>
          {/* Circuit grid */}
          <div style={{
            position: "absolute", inset: 0, opacity: 0.055, pointerEvents: "none",
            backgroundImage: "linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }} />
          {/* Purple aura */}
          <div style={{
            position: "absolute", top: -120, right: -120, width: 500, height: 500,
            background: "radial-gradient(circle, rgba(167,139,250,0.14) 0%, transparent 70%)",
            filter: "blur(60px)", pointerEvents: "none",
          }} />
          {/* Blue aura */}
          <div style={{
            position: "absolute", bottom: -80, left: -60, width: 400, height: 350,
            background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
            filter: "blur(60px)", pointerEvents: "none",
          }} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 440, padding: "60px 52px", position: "relative", zIndex: 2 }}>
            {/* Copy — C */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingRight: 40 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(59,130,246,0.09)", color: "#60A5FA",
                fontWeight: 700, fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase",
                padding: "5px 10px", borderRadius: 3, marginBottom: 24, width: "fit-content",
                border: "1px solid rgba(59,130,246,0.25)",
                fontFamily: "'Courier New', monospace",
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34D399", boxShadow: "0 0 8px #34D399" }} />
                CAFFEINE SYSTEM · v1.0 · ONLINE
              </div>

              <div style={{ fontWeight: 800, fontSize: "clamp(2rem,4.5vw,4rem)", lineHeight: 0.92, color: "#fff", marginBottom: 22, letterSpacing: "-0.025em" }}>
                Activate<br />
                <span style={{
                  background: "linear-gradient(135deg, #3B82F6 0%, #A78BFA 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>Your System.</span>
              </div>

              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.7, maxWidth: 380, marginBottom: 28 }}>
                100mg cafeína pura. Sin nicotina. Absorción directa.<br />Rendimiento exacto. Sin variables.
              </div>

              {/* Data metrics bar */}
              <div style={{ display: "flex", gap: 0, marginBottom: 28, borderRadius: 6, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)" }}>
                {[
                  { val: "100", unit: "mg", label: "Cafeína", col: "#3B82F6" },
                  { val: "0g", unit: "", label: "Azúcar", col: "#FFD100" },
                  { val: "~15", unit: "min", label: "Onset", col: "#34D399" },
                ].map((m, i) => (
                  <div key={m.label} style={{
                    flex: 1, padding: "10px 14px",
                    background: i === 0 ? "rgba(59,130,246,0.07)" : "rgba(255,255,255,0.02)",
                    borderRight: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  }}>
                    <div style={{ fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 20, color: m.col, lineHeight: 1 }}>
                      {m.val}<span style={{ fontSize: 11 }}>{m.unit}</span>
                    </div>
                    <div style={{ fontSize: 9, color: "rgba(255,255,255,0.28)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 3 }}>{m.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <div style={{
                  background: "linear-gradient(135deg, #3B82F6, #A78BFA)",
                  color: "#fff", fontWeight: 700, fontSize: 13, letterSpacing: "0.02em",
                  padding: "13px 26px", borderRadius: 4, boxShadow: "0 8px 28px rgba(99,102,241,0.35)",
                }}>Activar ahora</div>
                <div style={{
                  background: "rgba(59,130,246,0.08)", color: "#60A5FA",
                  fontWeight: 600, fontSize: 12, letterSpacing: "0.04em",
                  padding: "13px 20px", borderRadius: 4,
                  border: "1px solid rgba(59,130,246,0.25)",
                  fontFamily: "'Courier New', monospace",
                }}>VER DATOS →</div>
              </div>
            </div>

            {/* Product visual — C */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ position: "relative" }}>
                {/* Corner brackets HUD */}
                {[
                  { top: -14, left: -14, borderTop: "2px solid #3B82F6", borderLeft: "2px solid #3B82F6" },
                  { top: -14, right: -14, borderTop: "2px solid #3B82F6", borderRight: "2px solid #3B82F6" },
                  { bottom: -14, left: -14, borderBottom: "2px solid #3B82F6", borderLeft: "2px solid #3B82F6" },
                  { bottom: -14, right: -14, borderBottom: "2px solid #3B82F6", borderRight: "2px solid #3B82F6" },
                ].map((pos, i) => (
                  <div key={i} style={{ position: "absolute", width: 22, height: 22, ...pos }} />
                ))}

                <div style={{
                  position: "relative", width: 230, height: 230,
                  background: "rgba(8,8,30,0.9)", overflow: "hidden",
                  border: "1px solid rgba(59,130,246,0.25)",
                  boxShadow: "0 0 50px rgba(59,130,246,0.15), inset 0 0 40px rgba(59,130,246,0.04)",
                }}>
                  <Image src="/mint/frente mint.webp" alt="MAGMA" fill style={{ objectFit: "contain", padding: 20 }} />
                  {/* Scan line */}
                  <div style={{
                    position: "absolute", left: 0, right: 0, height: 1,
                    background: "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.7) 50%, transparent 100%)",
                    top: "38%",
                  }} />
                  {/* Bottom data */}
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    padding: "6px 10px",
                    background: "rgba(59,130,246,0.08)",
                    borderTop: "1px solid rgba(59,130,246,0.15)",
                    fontFamily: "'Courier New', monospace",
                    fontSize: 8, color: "#60A5FA", letterSpacing: "0.08em",
                  }}>VOLCANIC MINT · 100MG · 10 POUCHES</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bundle + Type grid ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

          {/* Bundle selector — C */}
          <div>
            <MockupLabel>Bundle Selector</MockupLabel>
            <div style={{ background: "#05051A", borderRadius: 10, padding: 16, border: "1px solid rgba(99,102,241,0.22)", boxShadow: "0 0 40px rgba(99,102,241,0.05)" }}>
              {/* Status bar */}
              <div style={{
                display: "flex", alignItems: "center", gap: 8, marginBottom: 14,
                padding: "7px 12px", background: "rgba(59,130,246,0.05)",
                border: "1px solid rgba(59,130,246,0.12)", borderRadius: 4,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34D399", boxShadow: "0 0 8px #34D399" }} />
                <span style={{ fontFamily: "'Courier New', monospace", fontSize: 9, color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                  SELECTION MODE · ACTIVE
                </span>
              </div>

              {/* Flavor selector */}
              <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                {[
                  { l: "MINT", c: "#34D399", a: true },
                  { l: "CHERRY", c: "#F87171", a: false },
                ].map(f => (
                  <div key={f.l} style={{
                    padding: "5px 12px", borderRadius: 3, fontSize: 9, fontWeight: 700,
                    letterSpacing: "0.16em", textTransform: "uppercase", cursor: "pointer",
                    fontFamily: "'Courier New', monospace",
                    background: f.a ? `rgba(${f.c === "#34D399" ? "52,211,153" : "248,113,113"},0.08)` : "transparent",
                    color: f.a ? f.c : "rgba(255,255,255,0.25)",
                    border: `1px solid ${f.a ? f.c + "40" : "rgba(255,255,255,0.07)"}`,
                    display: "flex", alignItems: "center", gap: 6,
                  }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: f.a ? f.c : "rgba(255,255,255,0.2)", boxShadow: f.a ? `0 0 6px ${f.c}` : "none" }} />
                    {f.l}
                  </div>
                ))}
              </div>

              {[
                { qty: "01", label: "UNIT", signal: "BASE", price: "23.900", active: false },
                { qty: "02", label: "DUAL", signal: "OPTIMAL", price: "45.200", active: true },
                { qty: "04", label: "QUAD", signal: "MAX EFFICIENCY", price: "86.090", active: false },
                { qty: "06", label: "HEX", signal: "ELITE STACK", price: "114.120", active: false },
              ].map(b => (
                <div key={b.qty} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 12px", borderRadius: 4, marginBottom: 5, cursor: "pointer",
                  background: b.active ? "rgba(59,130,246,0.07)" : "rgba(255,255,255,0.01)",
                  border: b.active ? "1px solid rgba(59,130,246,0.4)" : "1px solid rgba(255,255,255,0.05)",
                  boxShadow: b.active ? "0 0 24px rgba(59,130,246,0.1), inset 0 1px 0 rgba(59,130,246,0.1)" : "none",
                }}>
                  <div style={{ fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 22, color: b.active ? "#3B82F6" : "rgba(255,255,255,0.6)", lineHeight: 1, minWidth: 26 }}>{b.qty}</div>
                  <div>
                    <div style={{ fontFamily: "'Courier New', monospace", fontSize: 9, color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em" }}>{b.label} PACK</div>
                    <div style={{ fontSize: 8, color: b.active ? "#3B82F6" : "rgba(255,255,255,0.18)", fontWeight: 700, letterSpacing: "0.08em" }}>{b.signal}</div>
                  </div>
                  <div style={{ marginLeft: "auto", fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 16, color: b.active ? "#FFD100" : "rgba(255,255,255,0.55)" }}>
                    ${b.price}
                  </div>
                  <div style={{
                    width: 16, height: 16, borderRadius: 2, flexShrink: 0,
                    background: b.active ? "rgba(59,130,246,0.15)" : "transparent",
                    border: b.active ? "1px solid #3B82F6" : "1px solid rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {b.active && <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#3B82F6" }} />}
                  </div>
                </div>
              ))}

              <div style={{
                background: "linear-gradient(135deg, #3B82F6 0%, #A78BFA 100%)",
                color: "#fff", fontWeight: 700, fontSize: 13,
                padding: "13px 0", borderRadius: 4, textAlign: "center", marginTop: 8,
                boxShadow: "0 8px 28px rgba(99,102,241,0.35)",
              }}>Activar sistema — $45.200</div>
            </div>
          </div>

          {/* Typography + CTA — C */}
          <div>
            <MockupLabel>Typography · Background · CTA</MockupLabel>
            <div style={{ background: "#05051A", borderRadius: 10, padding: 20, border: "1px solid rgba(99,102,241,0.18)", height: "calc(100% - 30px)", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ background: "#07071F", borderRadius: 8, padding: 22, border: "1px solid rgba(59,130,246,0.12)", flex: 1, position: "relative", overflow: "hidden" }}>
                {/* Grid */}
                <div style={{
                  position: "absolute", inset: 0, opacity: 0.04,
                  backgroundImage: "linear-gradient(rgba(59,130,246,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.6) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }} />
                <div style={{ position: "relative" }}>
                  <div style={{ fontFamily: "'Courier New', monospace", fontSize: 9, color: "#3B82F6", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 14 }}>
                    SYSTEM → MAGMA_ENERGY_v1 · READY
                  </div>
                  <div style={{ fontWeight: 800, fontSize: "2.2rem", color: "#fff", letterSpacing: "-0.025em", lineHeight: 0.95, marginBottom: 12 }}>
                    Activate<br />
                    <span style={{
                      background: "linear-gradient(135deg, #3B82F6, #A78BFA)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                      fontStyle: "italic",
                    }}>Your System.</span>
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.7, marginBottom: 16 }}>
                    100mg · Absorción directa · Sin nicotina
                  </div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
                    {["MINT", "CHERRY"].map((f, i) => (
                      <span key={f} style={{
                        fontFamily: "'Courier New', monospace", fontSize: 8, fontWeight: 700,
                        padding: "3px 9px", borderRadius: 2,
                        background: i === 0 ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                        color: i === 0 ? "#34D399" : "#F87171",
                        border: `1px solid ${i === 0 ? "rgba(52,211,153,0.3)" : "rgba(248,113,113,0.3)"}`,
                        letterSpacing: "0.12em",
                      }}>{f}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <div style={{ background: "linear-gradient(135deg, #3B82F6, #A78BFA)", color: "#fff", fontWeight: 700, fontSize: 12, padding: "10px 20px", borderRadius: 4 }}>
                      Activar ahora
                    </div>
                    <div style={{
                      background: "rgba(59,130,246,0.08)", color: "#60A5FA",
                      fontWeight: 600, fontSize: 11, padding: "10px 14px", borderRadius: 4,
                      border: "1px solid rgba(59,130,246,0.22)", fontFamily: "'Courier New', monospace",
                      letterSpacing: "0.08em",
                    }}>VER DATOS →</div>
                  </div>
                </div>
              </div>
              <div style={{ padding: "4px 0 0" }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Regla visual</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.32)", lineHeight: 1.6 }}>
                  Blue/violet gradient replaces all yellow accents except brand price.<br />Monospace for data points. Circuit grid as texture.
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function DesignDirections() {
  return (
    <div style={{ background: "#020202", color: "#fff", fontFamily: "system-ui, -apple-system, 'Inter', sans-serif", overflowX: "hidden" }}>

      {/* Sticky nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(2,2,2,0.97)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "0 32px", height: 52,
        display: "flex", alignItems: "center", gap: 20,
      }}>
        <span style={{ color: "#FFD100", fontWeight: 900, fontSize: 15, letterSpacing: "0.08em" }}>MAGMA</span>
        <span style={{ width: 1, height: 18, background: "rgba(255,255,255,0.1)", flexShrink: 0 }} />
        <span style={{ color: "rgba(255,255,255,0.28)", fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }}>3 Visual Directions</span>
        <div style={{ display: "flex", gap: 28, marginLeft: "auto" }}>
          {[
            { href: "#dir-A", label: "A — Performance" },
            { href: "#dir-B", label: "B — Premium Tech" },
            { href: "#dir-C", label: "C — Future Energy" },
          ].map(l => (
            <a key={l.href} href={l.href} style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, fontWeight: 700, textDecoration: "none", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {l.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Intro */}
      <div style={{ padding: "56px 32px 0", maxWidth: 1140, margin: "0 auto" }}>
        <div style={{ fontWeight: 900, fontSize: "clamp(1.5rem,3vw,2rem)", color: "#fff", letterSpacing: "-0.03em", marginBottom: 10 }}>
          Visual Directions — MAGMA Energy
        </div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.35)", lineHeight: 1.7, maxWidth: 600 }}>
          Tres direcciones radicalmente distintas. Cada una muestra Hero · Bundle Selector · Tipografía · Colores · Tratamiento de fondo.
          Mismos assets, distintas identidades.
        </div>
      </div>

      <DirectionA />
      <SectionDivider />
      <DirectionB />
      <SectionDivider />
      <DirectionC />

      {/* Footer note */}
      <div style={{ padding: "40px 32px 60px", maxWidth: 1140, margin: "0 auto", borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: 0 }}>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Mockup de concepto — No implementado — Solo dirección visual
        </div>
      </div>
    </div>
  );
}
