"use client";
import Link from "next/link";
import UserMenu from "./user_menu";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom"; 
import AceKyaLogo from "./AceKyaLogo";
import { X, Menu } from "lucide-react"; 
import { smoothScrollTo } from "../app/lib/utils/SmoothScrool";
import { useUserStore } from "../app/lib/states/UserState";
import routes from "@/app/lib/routes";

interface HeaderProps {
  variant?: 'light' | 'dark';
}

export default function Header({ variant = 'dark' }: HeaderProps) {
  const { t } = useTranslation("landing");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false); // mounted state for Portal
  
  const { isAuthenticated, businessId } = useUserStore();

  // Detect scroll to add extra glass effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ensure we are on the client before using Portal
  useEffect(() => {
    setMounted(true);
  }, []);

  // Base Header
  const headerBase = "w-full fixed top-0 z-50 transition-all duration-300 border-b";
  const headerTheme = variant === 'dark' 
    ? `bg-slate-950/80 backdrop-blur-md ${scrolled ? 'border-slate-800 shadow-lg shadow-indigo-500/5' : 'border-transparent'}`
    : `bg-white/90 backdrop-blur-md ${scrolled ? 'border-gray-200 shadow-sm' : 'border-transparent'}`;

  // Navigation Links
  const linkBase = "group relative text-sm font-medium transition-colors duration-300 cursor-pointer";
  const linkTheme = variant === 'dark'
    ? "text-slate-400 hover:text-white"
    : "text-gray-600 hover:text-indigo-600";

  // Underline Animation
  const underlineBase = "absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full";
  const underlineTheme = variant === 'dark'
    ? "bg-gradient-to-r from-indigo-500 to-cyan-500"
    : "bg-indigo-600";

  // Mobile Menu Button
  const mobileBtnTheme = variant === 'dark'
    ? "text-slate-300 hover:text-white hover:bg-slate-800"
    : "text-gray-700 hover:text-indigo-600 hover:bg-gray-100";

  return (
    <>
      <header className={`${headerBase} ${headerTheme}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <AceKyaLogo variant={variant}/>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => smoothScrollTo('features')} className={`${linkBase} ${linkTheme}`}>
              {t("navigation.features", "Features")}
              <span className={`${underlineBase} ${underlineTheme}`}></span>
            </button>
            
            <button onClick={() => smoothScrollTo('how-it-works')} className={`${linkBase} ${linkTheme}`}>
              {t("navigation.how_it_works", "How It Works")}
              <span className={`${underlineBase} ${underlineTheme}`}></span>
            </button>

            <Link href="/request-demo" className={`${linkBase} ${linkTheme}`}>
              {t("navigation.requestDemo", "Request Demo")}
              <span className={`${underlineBase} ${underlineTheme}`}></span>
            </Link>

            <Link href="/blog" className={`${linkBase} ${linkTheme}`}>
              {t("navigation.blog", "Blog")}
              <span className={`${underlineBase} ${underlineTheme}`}></span>
            </Link>
            
            <Link href="/about" className={`${linkBase} ${linkTheme}`}>
              {t("navigation.about", "About")}
              <span className={`${underlineBase} ${underlineTheme}`}></span>
            </Link>

          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
               <LanguageSwitcher />
            </div>
            
            <div className="hidden lg:block">
              <UserMenu variant={variant} />
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={`lg:hidden p-2 rounded-lg transition-colors ${mobileBtnTheme}`}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* --- MOBILE SLIDE-OVER MENU (PORTAL) --- */}
      {/*  Render logic using createPortal to break out of Header stacking context */}
      {mounted && menuOpen && createPortal(
        <div className="fixed inset-0 z-[100] lg:hidden">
          
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMenuOpen(false)}
          />

          {/* Drawer Panel */}
          <div className={`absolute right-0 top-0 h-full w-80 shadow-2xl flex flex-col z-10 animate-slide-in
            ${variant === 'dark' ? 'bg-slate-950 border-l border-slate-800' : 'bg-white border-l border-gray-200'}
          `}>
            
            {/* Drawer Header */}
            <div className={`flex items-center justify-between p-6 ${variant === 'dark' ? 'border-b border-slate-800' : 'border-b border-gray-100'}`}>
              <AceKyaLogo variant={variant}/>
              <button
                className={`p-2 rounded-lg transition-colors ${mobileBtnTheme}`}
                onClick={() => setMenuOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Links */}
            <nav className="flex flex-col p-6 space-y-2">
              {isAuthenticated && businessId && (
                <Link 
                  href={routes.DashboardId(businessId)}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center px-4 py-3.5 rounded-xl font-medium transition-all duration-200
                    ${variant === 'dark' 
                      ? 'text-indigo-400 hover:text-white hover:bg-white/5 bg-indigo-500/10' 
                      : 'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 bg-indigo-50'}
                  `}
                >
                  {t("navigation.dashboard", "Dashboard")}
                </Link>
              )}
              {[
                { label: t("navigation.features", "Features"), action: () => smoothScrollTo('features') },
                { label: t("navigation.how_it_works", "How It Works"), action: () => smoothScrollTo('how-it-works') },
              ].map((item, idx) => (
                <button 
                  key={idx}
                  onClick={() => { item.action(); setMenuOpen(false); }}
                  className={`flex items-center px-4 py-3.5 rounded-xl font-medium transition-all duration-200 text-left
                    ${variant === 'dark' 
                      ? 'text-slate-400 hover:text-white hover:bg-white/5' 
                      : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'}
                  `}
                >
                  {item.label}
                </button>
              ))}

              <Link 
                href="/blog" 
                onClick={() => setMenuOpen(false)}
                className={`flex items-center px-4 py-3.5 rounded-xl font-medium transition-all duration-200
                  ${variant === 'dark' 
                    ? 'text-slate-400 hover:text-white hover:bg-white/5' 
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'}
                `}
              >
                {t("navigation.blog", "Blog")}
              </Link>
            </nav>

            {/* Drawer Footer (User Actions) */}
            <div className={`mt-auto p-6 ${variant === 'dark' ? 'border-t border-slate-800' : 'border-t border-gray-100'}`}>
              <div className="flex items-center justify-between mb-4">
                 <span className={`text-sm ${variant === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>Language</span>
                 <LanguageSwitcher />
              </div>
              <UserMenu variant={variant}/>
            </div>

          </div>
        </div>,
        document.body
      )}
    </>
  );
}