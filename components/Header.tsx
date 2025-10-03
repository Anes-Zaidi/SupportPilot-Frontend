"use client";
import Link from "next/link";
import UserMenu from "./user_menu";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import AceKyaLogo from "./AceKyaLogo";
import { XIcon } from "lucide-react";
import { smoothScrollTo } from "../app/lib/utils/SmoothScrool";

interface HeaderProps {
  variant?: 'light' | 'dark';
}

export default function Header({ variant = 'light' }: HeaderProps) {
  const { t } = useTranslation("landing");
  const [menuOpen, setMenuOpen] = useState(false);


  // Define styles based on variant
  const headerStyles = variant === 'dark' 
    ? "w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50"
    : "w-full bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50";

  const navLinkStyles = variant === 'dark'
    ? "group relative text-slate-300 hover:text-blue-400 transition-all duration-300 font-medium py-2 hover:scale-102 transform cursor-pointer"
    : "group relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium py-2 hover:scale-102 transform cursor-pointer";

  const navLinkStylesLink = variant === 'dark'
    ? "group relative text-slate-300 hover:text-blue-400 transition-all duration-300 font-medium py-2 hover:scale-102 transform"
    : "group relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium py-2 hover:scale-102 transform";

  const underlineStyles = variant === 'dark'
    ? "absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"
    : "absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full";

  const mobileButtonStyles = variant === 'dark'
    ? "lg:hidden p-2 hover:bg-slate-800 rounded-lg transition-all duration-200 hover:scale-105 transform"
    : "lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105 transform";

  const mobileIconStyles = variant === 'dark'
    ? "w-6 h-6 text-slate-300"
    : "w-6 h-6 text-gray-700";

  return (
    <header className={headerStyles}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left side - Logo */}
        <AceKyaLogo/>

        {/* Center - Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <button 
            onClick={() => smoothScrollTo('features')}
            className={navLinkStyles}
          >
            {t("navigation.features", "Features")}
            <span className={underlineStyles}></span>
          </button>
          <button 
            onClick={() => smoothScrollTo('how-it-works')}
            className={navLinkStyles}
          >
            {t("navigation.how_it_works" ,"How It Works")}
            <span className={underlineStyles}></span>
          </button>
          <Link 
            href="/blog" 
            className={navLinkStylesLink}
          >
            {t("navigation.blog", "Blog")}
            <span className={underlineStyles}></span>
          </Link>
          <Link 
            href="/about" 
            className={navLinkStylesLink}
          >
            {t("navigation.about", "About")}
            <span className={underlineStyles}></span>
          </Link>
        </nav>

        {/* Right side - Actions */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
            <div className="hidden lg:block">
              <UserMenu variant={variant} />
            </div>
          <button
            className={mobileButtonStyles}
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg className={mobileIconStyles} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Slide Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden h-screen bg-black/60 backdrop-blur-sm">
          <div className={`absolute right-0 top-0 h-full w-80 shadow-2xl flex flex-col animate-slide-in ${
            variant === 'dark' 
              ? 'bg-slate-900 border-l border-slate-700' 
              : 'bg-white border-l border-gray-200'
          }`}>
            {/* Mobile Header */}
            <div className={`flex items-center justify-between p-6 ${
              variant === 'dark' ? 'border-b border-slate-700' : 'border-b border-gray-200'
            }`}>
              <div className="flex items-center gap-3">
                <AceKyaLogo/>
              </div>
              <button
                className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 transform ${
                  variant === 'dark' 
                    ? 'hover:bg-slate-800 text-slate-300 hover:text-white'
                    : 'hover:bg-gray-100 text-gray-700 hover:text-gray-900'
                }`}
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
                className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm cursor-pointer ${
                  variant === 'dark'
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-blue-400'
                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                <span className="relative">
                  {t("navigation.features")}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    variant === 'dark' ? 'bg-blue-400' : 'bg-blue-600'
                  }`}></span>
                </span>
              </button>
              <button 
                onClick={() => {
                  smoothScrollTo('beta-access');
                  setMenuOpen(false);
                }}
                className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm cursor-pointer ${
                  variant === 'dark'
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-purple-400'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                <span className="relative">
                  {t("navigation.beta_access", "Beta Access")}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    variant === 'dark' ? 'bg-purple-400' : 'bg-purple-600'
                  }`}></span>
                </span>
              </button>
              <button 
                onClick={() => {
                  smoothScrollTo('waitlist');
                  setMenuOpen(false);
                }}
                className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm cursor-pointer ${
                  variant === 'dark'
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-blue-400'
                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                <span className="relative">
                  {t("navigation.waitlist", "Waitlist")}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    variant === 'dark' ? 'bg-blue-400' : 'bg-blue-600'
                  }`}></span>
                </span>
              </button>
              <Link 
                href="/blog" 
                className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm ${
                  variant === 'dark'
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-blue-400'
                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="relative">
                  {t("navigation.blog", "Blog")}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    variant === 'dark' ? 'bg-blue-400' : 'bg-blue-600'
                  }`}></span>
                </span>
              </Link>
              <Link 
                href="/about" 
                className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-300 font-medium hover:scale-[1.02] transform hover:shadow-sm ${
                  variant === 'dark'
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-blue-400'
                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="relative">
                  {t("navigation.about", "About")}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    variant === 'dark' ? 'bg-blue-400' : 'bg-blue-600'
                  }`}></span>
                </span>
              </Link>
            </nav>

                {/* Mobile User Menu */}
                <div className={`mt-auto p-6 ${
                  variant === 'dark' ? 'border-t border-slate-700' : 'border-t border-gray-200'
                }`}>
                  <UserMenu variant={variant} />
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