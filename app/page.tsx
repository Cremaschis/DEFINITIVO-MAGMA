import { BundleProvider } from "@/lib/bundle-context";
import { CartProvider } from "@/lib/cart-context";
import { FloatingCart } from "@/components/ui/FloatingCart";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { HeaderLight } from "./light/_sections/HeaderLight";
import { FooterLight } from "./light/_sections/FooterLight";
import { HeroSectionLight } from "./light/_sections/HeroSectionLight";
import { ProductSectionLight } from "./light/_sections/ProductSectionLight";
import { UseCasesSectionLight } from "./light/_sections/UseCasesSectionLight";
import { ComparisonSectionLight } from "./light/_sections/ComparisonSectionLight";
import { FAQSectionLight } from "./light/_sections/FAQSectionLight";
import { FinalCTASectionLight } from "./light/_sections/FinalCTASectionLight";
import { InlineCTALight } from "./light/_sections/InlineCTALight";
import { VideoBreakSection } from "./light/_sections/VideoBreakSection";
import { ScrollHint } from "./light/_sections/ScrollHint";
import { MarqueeBannerLight } from "./light/_sections/MarqueeBannerLight";

export default function HomePage() {
  return (
    <CartProvider>
    <BundleProvider>
      <HeaderLight />
      <main className="bg-black">
        <HeroSectionLight />
        <div className="lg:hidden h-[8svh] bg-black" aria-hidden />
        <div className="relative z-10 lg:rounded-none rounded-t-[28px] overflow-hidden bg-white" style={{ boxShadow: "0 -8px 40px rgba(0,0,0,0.35)" }}>
          <ScrollHint />
          <ProductSectionLight />
          <VideoBreakSection />
          <InlineCTALight label="Pedí tu pack →" href="/products/magma#bundles" />
          <UseCasesSectionLight />
          <MarqueeBannerLight />
          <ComparisonSectionLight />
          <InlineCTALight label="Quiero MAGMA →" href="/products/magma#bundles" />
          <FAQSectionLight />
          <FinalCTASectionLight />
        </div>
      </main>
      <FooterLight />
      <FloatingCart />
      <CartDrawer />
    </BundleProvider>
    </CartProvider>
  );
}
