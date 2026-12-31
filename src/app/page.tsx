"use client";

import { useSyncExternalStore } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stack } from "@/components/Stack";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { translations } from "./data/translations";

type Lang = "EN" | "ID";

const LANG_STORAGE_KEY = "preferredLang";
const LANG_CHANGE_EVENT = "preferred-lang-change";

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
}

function getClientLangSnapshot(): Lang {
  const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
  return savedLang === "EN" || savedLang === "ID" ? savedLang : "EN";
}

function getServerLangSnapshot(): Lang {
  return "EN";
}

export default function Home() {
  const lang = useSyncExternalStore(
    subscribeLang,
    getClientLangSnapshot,
    getServerLangSnapshot
  );

  // Ambil data terjemahan sesuai bahasa aktif (fallback ke EN jika data tidak ada)
  const t = translations[lang] || translations["EN"];

  const handleLanguageChange = (newLang: Lang) => {
    window.localStorage.setItem(LANG_STORAGE_KEY, newLang);
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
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
      <Contact t={t.contact} />
      <Footer t={t.footer} />
    </main>
  );
}