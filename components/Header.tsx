"use client";
import Link from "next/link";
import UserMenu from "./user_menu";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import AceKyaLogo from "./AceKyaLogo";
import { XIcon } from "lucide-react";
import { smoothScrollTo } from "../app/lib/utils/SmoothScrool";

export default function Header() {
  const { t } = useTranslation("landing");
  const [menuOpen, setMenuOpen] = useState(false);


  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left side - Logo */}
        <AceKyaLogo/>

        {/* Center - Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <button 
            onClick={() => smoothScrollTo('features')}
            className="group relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium py-2 hover:scale-102 transform cursor-pointer"
          >
            {t("navigation.features")}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => smoothScrollTo('how-it-works')}
            className="group relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium py-2 hover:scale-102 transform cursor-pointer"
          >
            {t("navigation.how_it_works")}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => smoothScrollTo('waitlist')}
            className="group relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium py-2 hover:scale-102 transform cursor-pointer"
          >
            {t("navigation.waitlist")}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => smoothScrollTo('beta-access')}
            className="group relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium py-2 hover:scale-102 transform cursor-pointer"
          >
            {t("navigation.beta_access")}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </button>
          <Link 
            href="/blog" 
            className="group relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium py-2 hover:scale-102 transform"
          >
            {t("navigation.blog")}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link 
            href="/about" 
            className="group relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium py-2 hover:scale-102 transform"
          >
            {t("navigation.about")}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Right side - Actions */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <div className="hidden lg:block">
            <UserMenu />
          </div>
          <button
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105 transform"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Slide Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden h-screen bg-black/40 backdrop-blur-sm">
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl flex flex-col animate-slide-in">
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <AceKyaLogo/>
              </div>
              <button
                className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105 transform"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <XIcon />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex flex-col p-6 space-y-1">
              <button 
                onClick={() => {
                  smoothScrollTo('features');
                  setMenuOpen(false);
                }}
                className="group flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm cursor-pointer" 
              >
                <span className="relative">
                  {t("navigation.features")}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </button>
              <button 
                onClick={() => {
                  smoothScrollTo('beta-access');
                  setMenuOpen(false);
                }}
                className="group flex items-center px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm cursor-pointer" 
              >
                <span className="relative">
                  {t("navigation.beta_access")}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </button>
              <button 
                onClick={() => {
                  smoothScrollTo('waitlist');
                  setMenuOpen(false);
                }}
                className="group flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm cursor-pointer" 
              >
                <span className="relative">
                  {t("navigation.waitlist")}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </button>
              <Link 
                href="/blog" 
                className="group flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm" 
                onClick={() => setMenuOpen(false)}
              >
                <span className="relative">
                  {t("navigation.blog")}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </Link>
              <Link 
                href="/about" 
                className="group flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm" 
                onClick={() => setMenuOpen(false)}
              >
                <span className="relative">
                  {t("navigation.about")}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </Link>
            </nav>

            {/* Mobile User Menu */}
            <div className="mt-auto p-6 border-t border-gray-200">
              <UserMenu />
            </div>
          </div>
          <style jsx global>{`
            @keyframes slide-in {
              from { transform: translateX(100%); }
              to { transform: translateX(0); }
            }
            .animate-slide-in {
              animation: slide-in 0.3s cubic-bezier(0.4,0,0.2,1);
            }
          `}</style>
        </div>
      )}
    </header>
  );
} 