import { content } from "@/lib/content";
import { SiteIcon } from "@/lib/icons";

const items = [...content.marquee, ...content.marquee];

export function MarqueeSection() {
  return (
    <section className="bg-[#111111] border-y border-magma-border overflow-hidden py-5">
      <div className="mask-fade-x">
        <div
          className="flex gap-10 animate-marquee whitespace-nowrap"
          aria-hidden="true"
        >
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-white/70 shrink-0"
            >
              <SiteIcon name={item.icon} size={12} className="text-magma-yellow/70" />
              {item.text}
              <span className="text-magma-yellow/40">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
