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
        <header className="sticky top-0 z-20 bg-slate-900 border-b border-slate-700 shadow-sm">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            {/* Mobile Menu Button and Title */}
            <div className="flex items-center gap-3 lg:gap-4 min-w-0 flex-1">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors flex-shrink-0"
                aria-label="Toggle sidebar"
              >
                <FaBars className="w-5 h-5" />
              </button>
              {title && (
                <div className="min-w-0 flex-1">
                  <h1 className="text-lg sm:text-xl font-semibold text-white truncate">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="hidden sm:block text-sm text-slate-400 truncate">
                      {subtitle}
                    </p>
                  )}
                </div>
              )}
            </div>
            
            {/* Header Action */}
            {headerAction && (
              <div className="flex-shrink-0 ml-4">
                {headerAction}
              </div>
            )}
            
            {/* Right side - TopNav */}
            <div className="flex-1 max-w-2xl">
              <TopNav />
            </div>
          </div>
          
          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <div className="px-4 sm:px-6 py-2 border-t border-slate-700">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}
        </header>
        
        {/* Main Content */}
        <main className={`flex-1 ${className}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
