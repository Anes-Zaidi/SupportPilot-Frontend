"use client";
import Link from "next/link";
import UserMenu from "./user_menu";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { i18n } = useTranslation();
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Acekya AI Logo" className="h-8 w-8" />
          <span className="font-bold text-xl text-blue-600">Acekya AI</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-gray-700 hover:text-blue-600 transition">{i18n.t("features")}</Link>
          <Link href="#pricing" className="text-gray-700 hover:text-blue-600 transition">{i18n.t("pricing")}</Link>
          <Link href="#contact" className="text-gray-700 hover:text-blue-600 transition">{i18n.t("contact")}</Link>
        </nav>
        <div className="ml-4 flex items-center gap-2">
          <LanguageSwitcher />
          <UserMenu />
        </div>
        <button className="md:hidden ml-4 p-2" aria-label="Open menu">
          {/* Hamburger icon */}
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
} 