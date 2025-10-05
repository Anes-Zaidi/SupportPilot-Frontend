"use client";

import { ReactNode, useState, useEffect } from "react";
import { FaBars } from "react-icons/fa";
import Sidebar from "@/components/SideBar";
import TopNav from "@/components/TopNav";
import Breadcrumbs from "@/components/Breadcrumbs";

interface BusinessLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  headerAction?: ReactNode;
  className?: string;
}

export default function BusinessLayout({
  children,
  title,
  subtitle,
  breadcrumbs = [],
  headerAction,
  className = ""
}: BusinessLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="min-h-screen w-full bg-slate-950 flex">
      {/* Mobile Sidebar Overlay */}
      {isMounted && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen 
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
        w-64 flex flex-col
      `}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </aside>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-slate-800 shadow-sm">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            {/* Left side - Logo and Business Info */}
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors flex-shrink-0"
                aria-label="Toggle sidebar"
              >
                <FaBars className="w-5 h-5" />
              </button>
            </div>
            
            {/* Center - Title */}
            {title && (
              <div className="hidden md:block text-center flex-1">
                <h1 className="text-lg font-semibold text-white">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-sm text-slate-400">
                    {subtitle}
                  </p>
                )}
              </div>
            )}
            
            {/* Right side - Actions and TopNav */}
            <div className="flex items-center gap-4">
              {/* Header Action */}
              {headerAction && (
                <div className="flex-shrink-0">
                  {headerAction}
                </div>
              )}
              
              {/* Plan Badge */}
              <div className="flex items-center gap-2">
                <div className="px-3 py-1 bg-slate-800 rounded-full">
                  <span className="text-white text-sm font-medium">Free</span>
                </div>
                <button className="p-1 text-slate-400 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              
              {/* TopNav */}
              <div className="hidden lg:block">
                <TopNav />
              </div>
            </div>
          </div>
          
          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <div className="px-4 sm:px-6 py-2 border-t border-slate-800">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}
        </header>
        
        {/* Main Content */}
        <main className={`flex-1 ${className}`}>
          {children}
        </main>
        
        {/* Bottom border line */}
        <div className="h-px bg-slate-800"></div>
      </div>
    </div>
  );
}
