import Link from "next/link";
import { content } from "@/lib/content";

export function FooterLight() {
  const { footer, brand } = content;

  return (
    <footer id="site-footer" className="bg-[#0A0A0A]">
      <div className="container-max py-16 md:py-20">
        {/* Top: logo + tagline + nav */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12">
          {/* Brand */}
          <div>
            <Link
              href="/light"
              className="font-black text-2xl text-magma-yellow hover:opacity-80 transition-opacity"
            >
              MAGMA
            </Link>
            <p className="mt-3 text-[28px] md:text-[36px] font-black text-white/[0.07] leading-tight tracking-tight">
              {footer.tagline}
            </p>

            {/* Social */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @energymagma"
                className="size-10 rounded-lg border border-white/[0.12] flex items-center justify-center text-white/40 hover:text-white hover:border-white/25 transition-all text-[18px]"
              >
                IG
              </a>
              <a
                href={brand.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok @magma.energy"
                className="size-10 rounded-lg border border-white/[0.12] flex items-center justify-center text-white/40 hover:text-white hover:border-white/25 transition-all text-[13px] font-bold"
              >
                TK
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/30 mb-4">
                Producto
              </h4>
              <ul className="space-y-3">
                {footer.links.product.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/30 mb-4">
                Marca
              </h4>
              <ul className="space-y-3">
                {footer.links.company.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-[14px] text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.07] flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <p className="text-[12px] text-white/25">{footer.copyright}</p>
          <p className="text-[12px] text-white/20 max-w-[420px] text-right">
            {footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
