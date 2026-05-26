import { HeaderLight } from "@/app/light/_sections/HeaderLight";
import { FooterLight } from "@/app/light/_sections/FooterLight";
import { ProductExperienceSectionLight } from "@/app/light/_sections/ProductExperienceSectionLight";
import { ProductHowToSection } from "@/components/sections/ProductHowToSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { StickyCTAProduct } from "@/components/ui/StickyCTAProduct";
import { BundleProvider } from "@/lib/bundle-context";
import { CartProvider } from "@/lib/cart-context";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { FAQSectionLight } from "@/app/light/_sections/FAQSectionLight";

export default function ProductPage() {
  return (
    <CartProvider>
    <BundleProvider>
      <HeaderLight />
      <main>
        <ProductExperienceSectionLight />
        <ProductHowToSection />
        <SocialProofSection />
        <FAQSectionLight />
      </main>
      <FooterLight />
      <StickyCTAProduct />
      <CartDrawer />
    </BundleProvider>
    </CartProvider>
  );
}
