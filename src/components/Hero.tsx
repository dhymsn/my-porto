"use client";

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
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } },
};

interface HeroProps {
  t?: {
    greeting?: string;
    name?: string;
    description?: string;
  };
}

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dhymas-nanda-yusuf-52233318b/",
    target: "_blank",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:dhymasnandayusuf@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/6285925395074",
    target: "_blank",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/dhymsn",
    target: "_blank",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
];

export function Hero({ t }: HeroProps) {
  return (
    <section id="home" className="relative pt-40 pb-24 px-6 max-w-[1200px] mx-auto min-h-[90vh] flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div 
          className="lg:col-span-8 z-10"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <div className="mb-10 flex flex-wrap items-center gap-4 text-zinc-400 text-xs tracking-[0.2em] uppercase">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 tracking-[0.18em] text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>Available for Projects &amp; Roles</span>
            </span>
          </div>
          <h5 className="font-serif text-3xl md:text-8xl lg:text-[50px] leading-[0.95] tracking-[-0.025em] mb-12">
            <motion.span variants={item} className="block font-normal text-gray-200">{t?.greeting}</motion.span>
          </h5>
          <h3 className="font-serif text-5xl md:text-8xl lg:text-[70px] leading-[0.95] tracking-[-0.03em] mb-12">
            <motion.span variants={item} className="block italic font-normal text-white pr-8">{t?.name}</motion.span>
          </h3>
          
          <motion.div variants={item} className="flex flex-col gap-6 border-t border-white/14 pt-8 max-w-lg">
            <p className="text-white text-sm leading-relaxed">
              {t?.description}
            </p>

            {/* Social & Contact Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.name === "Email" ? undefined : ""}
                  rel={social.name === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={social.name}
                  title={social.name}
                  data-hover="true"
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-zinc-400 hover:text-black hover:bg-white hover:border-white hover:-translate-y-0.5 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="lg:col-span-4 relative h-[380px] lg:h-[420px] w-full rounded-2xl overflow-hidden group cursor-pointer"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          data-hover="true"
        >
          <div className="relative h-[320px] sm:h-[380px] md:h-[420px] w-full overflow-hidden">
            <div className="h-full w-full bg-[url('/img/profile-1.png')] bg-cover bg-center brightness-105 contrast-105 group-hover:scale-105 group-hover:brightness-110 transition-all duration-1000 ease-out opacity-100" />
          </div>
        </motion.div>
      </div>
      <hr className="mt-20 border-0 border-t border-white/10 w-full" />
    </section>
  );
}