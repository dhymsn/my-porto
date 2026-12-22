"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

export interface InfoCardItem {
  id: string;
  label: string;
  value: string;
  icon: React.ReactNode;
}

interface AboutProps {
  t?: {
    greeting?: string;
    title?: string;
    description?: string;
    infoCards?: InfoCardItem[];
  };
}

export function About({ t }: AboutProps) {
  const paragraphs = t?.description ? t.description.split("\n\n") : [];
  const cards = t?.infoCards ?? [];

  return (
    <section id="about-me" className="px-6 py-32 max-w-[1200px] mx-auto">
      {/* Header Label */}
      <div className="flex items-center gap-4 mb-8">
        <span className="font-serif text-sm md:text-base font-bold uppercase italic tracking-[0.15em] text-white transition-colors duration-300 shrink-0">
          {t?.greeting}
        </span>
        <hr className="flex-1 border-0 border-t border-white/80 dark:border-white/75 transition-colors duration-300 mt-3" />
      </div>

      {/* Centered Top Heading */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <motion.h5
          variants={item}
          className="font-serif text-1xl sm:text-2xl md:text-3xl text-white font-bold tracking-tight leading-tight"
        >
          {t?.title}
        </motion.h5>
      </motion.div>

      {/* Two-Column Content: Left Narrative, Right Stacked Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-6 flex flex-col gap-6 font-serif text-zinc-300 text-sm md:text-base leading-relaxed"
        >
          {paragraphs.map((paragraph, index) => (
            <motion.p key={index} variants={item}>
              {paragraph}
            </motion.p>
          ))}
        </motion.div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              data-hover="true"
              className="group flex items-center gap-4 rounded-2xl bg-[#0a0a0a] border border-white/10 px-5 py-4 hover:bg-[#111111] hover:border-white/20 transition-colors duration-300"
            >
              <div className="w-11 h-11 shrink-0 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                {card.icon}
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-serif font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  {card.label}
                </p>
                <p className="text-sm sm:text-base font-serif font-bold text-white mt-0.5">
                  {card.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <hr className="mt-20 border-0 border-t border-white/10 w-full" />
    </section>
  );
}