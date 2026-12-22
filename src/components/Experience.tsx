"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface JobItem {
  role: string;
  period: string;
  description: string[];
  tech: string;
}

interface ExperienceProps {
  t?: {
    greeting?: string;
    badge?: string;
    title?: string;
    subtitle?: string;
    jobsdesc?: JobItem[];
  };
}

export function Experience({ t }: ExperienceProps) {
  const jobs = t?.jobsdesc ?? [];
  // Default item pertama terbuka (0), atau ubah menjadi null jika ingin semua tertutup di awal
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="experience"
      className="px-6 py-24 max-w-[1200px] mx-auto border-t border-white/5"
    >
      {/* Header Label */}
      <div className="flex items-center gap-4 mb-8">
        <span className="font-serif text-sm md:text-base font-bold italic uppercase tracking-[0.15em] text-white transition-colors duration-300 shrink-0">
          {t?.greeting ?? t?.badge}
        </span>
        <hr className="flex-1 border-0 border-t border-white/80 dark:border-white/75 transition-colors duration-300 mt-3" />
      </div>

      {/* Subtitle */}
      <div className="mb-12 max-w-2xl">
        <h3 className="font-serif text-xl md:text-2xl font-bold text-white tracking-tight mb-2.5">
          {t?.title}
        </h3>
        <p className="font-serif text-zinc-400 text-xs sm:text-sm leading-relaxed">
          {t?.subtitle}
        </p>
      </div>

      {/* Timeline Wrapper */}
      <div className="relative pl-6 md:pl-8 border-l border-white/15 space-y-4">
        {jobs.map((job, i) => {
          const isOpen = openIndex === i;
          const techTags = job.tech
            ? job.tech
                .split("·")
                .map((item) => item.trim())
                .filter(Boolean)
            : [];

          return (
            <motion.div
              key={`${job.role}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative bg-[#0a0a0a] rounded-2xl border transition-all duration-300 ${
                isOpen
                  ? "border-white/20"
                  : "border-white/5 hover:border-white/15"
              }`}
              data-hover="true"
            >
              {/* Timeline Node Dot */}
              <span
                aria-hidden="true"
                className={`-left-[30px] md:-left-[38px] top-7 absolute w-2.5 h-2.5 rounded-full ring-4 ring-black transition-all duration-300 ${
                  isOpen
                    ? "bg-white scale-125 ring-white/25"
                    : "bg-zinc-600 group-hover:bg-white group-hover:scale-125 group-hover:ring-white/25"
                }`}
              />

              {/* Accordion Trigger / Header */}
              <button
                type="button"
                onClick={() => toggleItem(i)}
                aria-expanded={isOpen}
                className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 px-6 py-5 md:px-7 md:py-6 text-left cursor-pointer"
              >
                {/* Role Title (Kiri) */}
                <h4 className="font-serif text-sm sm:text-base md:text-[17px] font-medium text-zinc-100 group-hover:text-white leading-snug transition-colors">
                  {job.role}
                </h4>

                {/* Period + Plus Icon (Ujung Paling Kanan) */}
                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                    {job.period}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`text-zinc-400 group-hover:text-white text-xl font-light leading-none select-none transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-white" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </div>
              </button>

              {/* Accordion Content (Dropdown Detail) */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 md:px-7 md:pb-7 pt-1 border-t border-white/5">
                      {/* Bullet Points */}
                      <ul className="list-disc pl-4 space-y-2 text-xs sm:text-[13px] text-zinc-300 leading-relaxed mb-5 marker:text-zinc-500">
                        {job.description.map((descItem, idx) => (
                          <li key={idx} className="pl-1 font-serif">
                            {descItem}
                          </li>
                        ))}
                      </ul>

                      {/* Tech Badges di bagian bawah */}
                      {techTags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                          {techTags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] text-zinc-300 bg-white/[0.03] border border-white/10 rounded-full px-2.5 py-0.5 hover:border-white/25 transition-colors"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}