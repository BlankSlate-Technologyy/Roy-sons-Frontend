"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { getMWWhatsAppLink, UI_TRANSLATIONS } from "../data/site-config";

const LanguageContext = createContext({
  lang: "en",
  isUrdu: false,
  setLang: () => {},
  toggleLang: () => {},
  t: UI_TRANSLATIONS.en,
});

export function useMWLanguage() {
  return useContext(LanguageContext);
}

export default function MontewestThemeShell({ children, fontClassName = "" }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    document.body.classList.add("montewest-theme");
    try {
      const saved = window.localStorage.getItem("mw_lang");
      if (saved === "en" || saved === "ur") {
        setLang(saved);
      }
    } catch {
      // ignore storage access issues
    }
    return () => {
      document.body.classList.remove("montewest-theme");
    };
  }, []);

  const updateLang = (next) => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("mw_lang", next);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => updateLang(lang === "en" ? "ur" : "en");

  const value = {
    lang,
    isUrdu: lang === "ur",
    setLang: updateLang,
    toggleLang,
    t: UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en,
  };

  return (
    <LanguageContext.Provider value={value}>
      <div
        className={`montewest-theme ${fontClassName} min-h-screen bg-white text-[#103B65] antialiased selection:bg-[#008D80]/20 selection:text-[#103B65]`}
      >
        {children}

        {/* Dedicated MONTEWEST Veterinary Technical WhatsApp Support Button */}
        <a
          href={getMWWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Technical Veterinary Support — MONTEWEST DAIRY PHARMA"
          className="mw-no-print fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-gradient-to-r from-[#008D80] to-[#70B544] text-white shadow-[0_12px_30px_-6px_rgba(0,141,128,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(16,59,101,0.55)] hover:-translate-y-0.5 transition-all"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
          </span>
          <MessageCircle size={19} className="shrink-0" />
          <span className="hidden sm:inline text-xs font-bold tracking-wide">
            {lang === "ur" ? "واٹس ایپ ویٹرنری سپورٹ" : "WhatsApp Vet Desk"}
          </span>
        </a>
      </div>
    </LanguageContext.Provider>
  );
}
