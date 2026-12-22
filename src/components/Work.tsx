"use client";

import { motion } from "framer-motion";

export interface CardPortoItem {
  href: string;
  image: string;
  judul: string;
  tech: string;
  desc: string;
}

interface WorkProps {
  t?: {
    greeting?: string;
    title?: string;
    subtitle?: string;
    cardporto?: CardPortoItem[];
  };
}

export function Work({ t }: WorkProps) {
  const cards = t?.cardporto ?? [];

  return (
    <section id="work" className="px-6 py-24 max-w-[1200px] mx-auto">
      {/* Header Label */}
      <div className="flex items-center gap-4 mb-8">
        <span className="font-serif text-sm md:text-base font-bold uppercase italic tracking-[0.15em] text-white transition-colors duration-300 shrink-0">
          {t?.greeting}
        </span>
        <hr className="flex-1 border-0 border-t border-white/80 dark:border-white/75 transition-colors duration-300 mt-3" />
      </div>

      {/* Section Heading */}
      {(t?.title || t?.subtitle) && (
        <div className="max-w-3xl mb-12">
          {t?.title && (
            <h2 className="font-serif text-3xl md:text-4xl text-white font-bold tracking-tight mb-3">
              {t.title}
            </h2>
          )}
          {t?.subtitle && (
            <p className="font-serif text-sm md:text-base text-zinc-400 leading-relaxed">
              {t.subtitle}
            </p>
          )}
        </div>
      )}

      {/* Cards Grid (col-md-3 equivalent -> md:col-span-3) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {cards.map((card, index) => (
          <motion.a
            key={`${card.judul}-${index}`}
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.65,
              delay: (index % 4) * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative md:col-span-3 h-[210px] rounded-[20px] overflow-hidden bg-[#111111] border border-white/10 hover:border-white/30 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer block"
            data-hover="true"
          >
            {/* Background Image */}
            <div
              style={{ backgroundImage: `url('${card.image}')` }}
              className="absolute inset-0 bg-cover bg-center opacity-85 group-hover:opacity-25 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent group-hover:from-[#050d16]/95 group-hover:via-[#06101a]/85 group-hover:to-[#06101a]/75 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

            {/* Card Content */}
            <div className="relative z-10 h-full px-5 pb-8 pt-5 flex flex-col justify-end">
              <div>
                <h3 className="font-serif text-lg md:text-xl font-bold tracking-tight text-white leading-snug">
                  {card.judul}
                </h3>

                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <div className="overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] delay-75">
                    <p className="text-[11px] font-medium text-[#4da3ff] leading-snug mt-1.5 line-clamp-2">
                      {card.tech}
                    </p>
                    <p className="text-[11px] text-[#e5e7eb]/90 leading-relaxed mt-1.5 pr-1.5 max-h-[68px] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:white_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white hover:[&::-webkit-scrollbar-thumb]:bg-zinc-200">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}