"use client";
import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

const LANG_LABELS: Record<string, string> = {
  en: "English",
  ar: "العربية",
  fr: "Français",
};

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language || "en");
  const [label, setLabel] = useState(LANG_LABELS[lang] || "English");

  useEffect(() => {
    setLabel(LANG_LABELS[lang] || "English");
    i18n.changeLanguage(lang);
  }, [lang, i18n]);

  return (
    <div className="relative group">
      <div className="relative flex items-center w-[120px] h-10 px-3 rounded-3xl border border-gray-300 bg-transparent shadow-sm focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
        <Globe className="text-gray-500 w-4 h-4 mr-2" />
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        >
          <option value="en">English</option>
          <option value="ar">العربية</option>
          <option value="fr">Français</option>
        </select>
        <div className="flex items-center justify-between w-full">
          <span className="text-sm font-semibold text-gray-700 text-center w-full truncate">
            {label}
          </span>
          <svg
            className="w-4 h-4 ml-2 text-gray-500 transition-transform group-hover:rotate-180"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
} 