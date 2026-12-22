"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
  highlights?: string[];
  tags?: string[];
}

interface FaqProps {
  t?: {
    badge?: string;
    titleItalic?: string;
    titleRegular?: string;
    subtitle?: string;
    ctaText?: string;
    items?: FaqItem[];
  };
}

export function Faq({ t }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = t?.items ?? [];

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="px-6 py-28 max-w-[1200px] mx-auto border-t border-white/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column — Sticky Editorial Header */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col justify-between space-y-6">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3">
              {t?.badge}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-[1.15] tracking-tight mb-4">
              <span className="italic text-zinc-300">{t?.titleItalic}</span>{" "}
              <br className="hidden lg:block" />
              {t?.titleRegular}
            </h2>
            <p className="font-serif text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
              {t?.subtitle}
            </p>
          </div>

          <div className="pt-2">
            <a
              href="#contact"
              data-hover="true"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-serif font-medium text-white bg-white/[0.04] hover:bg-white hover:text-black border border-white/15 rounded-full px-5 py-2.5 transition-all duration-300"
            >
              <span>{t?.ctaText}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Right Column — Interactive Accordion List */}
        <div className="lg:col-span-8 space-y-3">
          {items.map((faq, i) => {
            const isOpen = openIndex === i;
            const itemNumber = String(i + 1).padStart(2, "0");

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#111111] border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.03)]"
                    : "bg-[#0a0a0a] border-white/5 hover:border-white/15 hover:bg-[#0e0e0e]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(i)}
                  aria-expanded={isOpen}
                  data-hover="true"
                  className="w-full text-left px-6 py-5 md:px-7 md:py-6 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 pr-2">
                    <span
                      className={`font-mono text-xs transition-colors duration-300 select-none ${
                        isOpen
                          ? "text-white font-semibold"
                          : "text-zinc-600 group-hover:text-zinc-400"
                      }`}
                    >
                      {itemNumber}
                    </span>
                    <span
                      className={`text-sm sm:text-base md:text-[17px] font-serif leading-snug tracking-wide transition-colors duration-300 ${
                        isOpen
                          ? "text-white font-medium"
                          : "text-zinc-200 font-normal group-hover:text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  {/* Circular Toggle Indicator */}
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-white text-black border-white"
                        : "bg-white/[0.02] text-zinc-400 border-white/10 group-hover:border-white/30 group-hover:text-white"
                    }`}
                  >
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Plus className="w-4 h-4" />
                    </motion.div>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 md:px-7 md:pb-7 pt-3 pl-14 md:pl-16 border-t border-white/5">
                        <p className="font-serif text-xs sm:text-[13.5px] text-zinc-300 leading-relaxed">
                          {faq.answer}
                        </p>

                        {/* Bullet Highlights */}
                        {faq.highlights && faq.highlights.length > 0 && (
                          <ul className="list-disc pl-4 mt-3.5 space-y-1.5 text-xs sm:text-[13px] text-zinc-400 marker:text-zinc-500">
                            {faq.highlights.map((point, idx) => (
                              <li key={idx} className="pl-1 font-serif">
                                {point}
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Tech / Focus Pills */}
                        {faq.tags && faq.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-4 pt-3.5 border-t border-white/5">
                            {faq.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[11px] text-zinc-300 bg-white/[0.03] border border-white/10 rounded-full px-2.5 py-0.5"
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
      </div>
    </section>
  );
}