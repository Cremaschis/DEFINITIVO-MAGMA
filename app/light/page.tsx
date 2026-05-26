import { BundleProvider } from "@/lib/bundle-context";
import { CartProvider } from "@/lib/cart-context";
import { FloatingCart } from "@/components/ui/FloatingCart";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { HeaderLight } from "./_sections/HeaderLight";
import { FooterLight } from "./_sections/FooterLight";
import { HeroSectionLight } from "./_sections/HeroSectionLight";
import { ProductSectionLight } from "./_sections/ProductSectionLight";
import { UseCasesSectionLight } from "./_sections/UseCasesSectionLight";
import { ComparisonSectionLight } from "./_sections/ComparisonSectionLight";
import { FAQSectionLight } from "./_sections/FAQSectionLight";
import { FinalCTASectionLight } from "./_sections/FinalCTASectionLight";
import { InlineCTALight } from "./_sections/InlineCTALight";
import { VideoBreakSection } from "./_sections/VideoBreakSection";
import { ScrollHint } from "./_sections/ScrollHint";
import { MarqueeBannerLight } from "./_sections/MarqueeBannerLight";

export default function LightPage() {
  return (
    <CartProvider>
    <BundleProvider>
      <HeaderLight />
      <main className="bg-black">
        <HeroSectionLight />
        {/* Black spacer — keeps card mostly hidden below fold on load (mobile only) */}
        <div className="lg:hidden h-[8svh] bg-black" aria-hidden />
        {/* All content after hero slides over the sticky video */}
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
