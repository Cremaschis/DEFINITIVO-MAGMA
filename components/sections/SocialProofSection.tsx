"use client";

import { motion } from "framer-motion";
import { content } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

const TESTIMONIALS = [
  { text: "Lo probé antes de entrenar porque ya estaba cansado del café. Me gustó bastante más de lo que esperaba.", name: "Matías R.", location: "Buenos Aires" },
  { text: "Lo llevo en la mochila para las tardes largas de facu. No tengo que salir a buscar un café cada vez.", name: "Juli G.", location: "UBA" },
  { text: "Lo bueno es que no tengo que andar buscando un café cada vez que necesito activarme un poco.", name: "Caro V.", location: "Rosario" },
];

export function SocialProofSection() {
  const { testimonials } = content;

  return (
    <section id="testimonials" className="bg-[#F8F8F6] section-py">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-[560px] mx-auto"
        >
          <span className="eyebrow">{testimonials.eyebrow}</span>
          <h2 className="mt-4 text-h1 font-black text-[#0A0A0A] text-balance">
            {testimonials.headline}
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease }}
              className="bg-white border border-black/[0.07] rounded-card p-6 flex flex-col gap-4 hover:border-black/[0.14] transition-colors duration-200"
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.9)" }}
            >
              <span className="text-[40px] font-black text-magma-yellow/40 leading-none -mb-2">
                &ldquo;
              </span>
              <p className="text-[15px] text-[#0A0A0A]/65 leading-relaxed flex-1">
                {item.text}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-black/[0.06] mt-auto">
                <span className="text-[14px] font-bold text-[#0A0A0A]">{item.name}</span>
                <span className="text-[13px] text-[#0A0A0A]/35">{item.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
