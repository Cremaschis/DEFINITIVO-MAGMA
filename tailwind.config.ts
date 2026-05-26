import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        magma: {
          yellow: "#FFD100",
          "yellow-dark": "#FFB800",
          "yellow-bg": "#1A1500",
          card: "#111111",
          elevated: "#0D0D0D",
          border: "#222222",
          muted: "#555555",
          gray: "#A0A0A0",
          green: "#4ADE80",
          red: "#F87171",
          teal: "#00E5CC",
          "teal-dim": "#00C4B0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem,10vw,11rem)",   { lineHeight: "1.0",  letterSpacing: "-0.02em", fontWeight: "900" }],
        "display":    ["clamp(2.5rem,7vw,8.5rem)",  { lineHeight: "1.0",  letterSpacing: "-0.02em", fontWeight: "900" }],
        "h1":         ["clamp(2rem,5.5vw,5.5rem)",  { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "900" }],
        "h2":         ["clamp(1.5rem,4vw,4rem)",    { lineHeight: "1.1",  letterSpacing: "-0.01em", fontWeight: "800" }],
        "h3":         ["clamp(1.125rem,2.5vw,2.25rem)",{ lineHeight: "1.2", fontWeight: "700" }],
      },
      borderRadius: {
        btn: "4px",
        card: "12px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.18" },
          "50%": { opacity: "0.38" },
        },
        "energy-sweep": {
          "0%": { transform: "translateX(-100%) skewX(-15deg)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "translateX(200%) skewX(-15deg)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "energy-sweep": "energy-sweep 4s ease-in-out infinite",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        "cta": "0 8px 32px rgba(255, 209, 0, 0.4)",
        "glow": "0 0 60px rgba(255, 209, 0, 0.15)",
        "glow-md": "0 0 40px rgba(255,209,0,0.28), 0 0 100px rgba(255,209,0,0.09)",
        "glow-lg": "0 0 60px rgba(255,209,0,0.45), 0 0 140px rgba(255,209,0,0.14)",
        "card": "0 4px 32px rgba(0, 0, 0, 0.6)",
        "glass": "0 4px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
        "bundle-idle": "0 2px 16px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
        "bundle-active": "0 0 0 1.5px rgba(255,209,0,0.45), 0 0 32px rgba(255,209,0,0.22), inset 0 1px 0 rgba(255,209,0,0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
