import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://magmaenergy.shop"),
  title: {
    default: "MAGMA — Focus Anywhere.",
    template: "%s · MAGMA",
  },
  description:
    "100mg de cafeína en un pouch de bolsillo. Sin azúcar. Sin nicotina. Sin preparación. El primer pouch de cafeína de Argentina.",
  keywords: ["cafeína", "focus", "performance", "energía", "pouches", "MAGMA", "Argentina"],
  authors: [{ name: "MAGMA Energy" }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://magmaenergy.shop",
    siteName: "MAGMA",
    title: "MAGMA — Focus Anywhere.",
    description:
      "100mg de cafeína en un pouch de bolsillo. Sin azúcar. Sin nicotina.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "MAGMA — Focus Anywhere." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MAGMA — Focus Anywhere.",
    description: "100mg de cafeína en un pouch de bolsillo.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans bg-white text-[#111111] antialiased">
        {children}
        <Analytics />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-86WF216YJ5" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-86WF216YJ5');
        `}</Script>
      </body>
    </html>
  );
}
