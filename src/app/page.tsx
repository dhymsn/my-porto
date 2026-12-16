"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stack } from "@/components/Stack";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { translations } from "./data/translations";

type Lang = "EN" | "ID";

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "EN";
  const savedLang = window.localStorage.getItem("preferredLang");
  return savedLang === "EN" || savedLang === "ID" ? savedLang : "EN";
}

export default function Home() {
  // State bahasa dengan default 'EN' (atau nilai tersimpan di localStorage)
  const [lang, setLang] = useState<Lang>(getInitialLang);

  // Ambil data terjemahan sesuai bahasa aktif (fallback ke EN jika data tidak ada)
  const t = translations[lang] || translations["EN"];

  const handleLanguageChange = (newLang: Lang) => {
    setLang(newLang);
    window.localStorage.setItem("preferredLang", newLang);
  };

  return (
    <main className="relative bg-black w-full min-h-screen">
      <Navbar
        currentLang={lang}
        onLanguageChange={handleLanguageChange}
        t={t.nav}
      />
      <Hero t={t.hero} />
      <Stack t={t.stack} />
      <About t={t.about} />
      <Work t={t.work} />
      <Experience t={t.experience} />
      <Faq t={t.faq} />
      <Footer t={t.footer} />
    </main>
  );
}