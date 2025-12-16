"use client";

import { useTranslation } from "react-i18next";
import { useState, useEffect, useRef } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { cn } from "@/app/lib/utils"; 

const LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(i18n.language || "en");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = LANGUAGES.find((lang) => lang.code === currentLang) || LANGUAGES[0];

  useEffect(() => {
    // Ensure state syncs if i18n changes externally
    if (i18n.language && i18n.language !== currentLang) {
        setCurrentLang(i18n.language);
    }
  }, [i18n.language]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleLanguageChange = (langCode: string) => {
    setCurrentLang(langCode);
    setIsOpen(false);

    // Set cookie for persistence
    document.cookie = `locale=${langCode}; path=/; max-age=${60 * 60 * 24 * 365}`;

    // Change language immediately
    i18n.changeLanguage(langCode);
  };

  return (
    <div className="relative z-50" ref={dropdownRef}>
      {/* Language Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 group",
            isOpen 
                ? "bg-slate-800 border-indigo-500/50 ring-2 ring-indigo-500/10 text-white" 
                : "bg-slate-900/50 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-700"
        )}
      >
        <Globe className={cn("w-4 h-4 transition-colors", isOpen ? "text-indigo-400" : "text-slate-500 group-hover:text-indigo-400")} />
        
        <span className="hidden sm:flex items-center gap-2 text-sm font-medium">
          <span className="text-base leading-none grayscale-[0.3] group-hover:grayscale-0 transition-all">{currentLanguage.flag}</span>
          <span>{currentLanguage.code.toUpperCase()}</span>
        </span>
        
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 text-slate-500 transition-transform duration-200",
            isOpen ? "rotate-180 text-indigo-400" : "group-hover:text-slate-300"
          )}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-slate-950 rounded-xl shadow-xl shadow-black/50 border border-slate-800 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="py-1">
            {LANGUAGES.map((language) => (
                <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={cn(
                    "w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors",
                    currentLang === language.code
                        ? "bg-indigo-500/10 text-indigo-400"
                        : "text-slate-300 hover:bg-slate-900 hover:text-white"
                )}
                >
                <span className="text-lg leading-none">{language.flag}</span>
                <span className="flex-1 font-medium">{language.name}</span>
                {currentLang === language.code && (
                    <Check className="w-4 h-4 text-indigo-500" />
                )}
                </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}