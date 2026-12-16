"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

type Lang = "EN" | "ID";

interface NavbarProps {
  currentLang?: Lang;
  onLanguageChange?: (lang: Lang) => void;
  t?: {
    about?: string;
    stack?: string;
    work?: string;
    experience?: string;
  };
}

export function Navbar({ currentLang, onLanguageChange, t }: NavbarProps) {
  const [internalLang, setInternalLang] = useState<Lang>("EN");
  const lang = currentLang ?? internalLang;

  const navItems = [
    { name: t?.about || "About", href: "#about-me" },
    { name: t?.stack || "Stack", href: "#stack" },
    { name: t?.work || "Work", href: "#work" },
    { name: t?.experience || "Experience", href: "#experience" },
  ];

  const handleSelectLang = (nextLang: Lang) => {
    if (!currentLang) {
      setInternalLang(nextLang);
    }
    onLanguageChange?.(nextLang);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-black/40 border-b border-white/5"
    >
      {/* Kiri: Brand / Logo */}
      <Link href="#home" className="flex items-center gap-3 group" data-hover="true">
        <div className="relative w-5 h-5 flex items-center justify-center">
          <div className="absolute inset-0 border-[1.5px] border-white rounded-[4px] rotate-45 group-hover:rotate-90 group-hover:scale-110 transition-all duration-500 ease-out" />
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
        </div>
        <span className="font-serif text-lg tracking-tight leading-none font-bold hidden sm:block text-white">
          Dhymas Nanda
        </span>
      </Link>

      {/* Tengah-Kanan: Menu Navigasi + Toggle EN / ID */}
      <div className="flex-1 flex items-center justify-end md:justify-center gap-6 md:gap-8">
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative group hover:text-white transition-colors py-2 tracking-wide whitespace-nowrap"
              data-hover="true"
            >
              {item.name}
              <span className="absolute bottom-1 left-0 w-full h-[1px] bg-white scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
            </Link>
          ))}
        </nav>

        <div
          role="group"
          aria-label="Language switcher"
          className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.04] p-0.5 text-xs font-semibold tracking-wider"
        >
          <button
            type="button"
            onClick={() => handleSelectLang("EN")}
            data-hover="true"
            className={`px-2.5 py-1 rounded-[6px] transition-all duration-200 cursor-pointer ${
              lang === "EN"
                ? "bg-white text-black shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => handleSelectLang("ID")}
            data-hover="true"
            className={`px-2.5 py-1 rounded-[6px] transition-all duration-200 cursor-pointer ${
              lang === "ID"
                ? "bg-white text-black shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            ID
          </button>
        </div>
      </div>
    </motion.header>
  );
}