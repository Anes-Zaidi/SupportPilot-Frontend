"use client";

import { ReactNode, useEffect, useState } from "react";
import { Menu, X } from "lucide-react"; // Using Lucide icons for consistency
import Sidebar from "./SideBar";
import TopNav from "./TopNav";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  // Prevent hydration mismatch
  useEffect(() => setIsClient(true), []);

  if (!isClient) return null;

  return (
    <div className="min-h-screen bg-slate-950 flex font-sans text-slate-400 selection:bg-indigo-500/30">
      
      {/* 1. MOBILE BACKDROP (Glassmorphism) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 2. SIDEBAR (Fixed on Mobile, Sticky/Relative on Desktop) */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-64 flex flex-col
          bg-slate-900 border-r border-slate-800
          transition-transform duration-300 ease-out
          ${sidebarOpen ? "translate-x-0 shadow-[10px_0_30px_-10px_rgba(0,0,0,0.5)]" : "-translate-x-full"}
          lg:translate-x-0 lg:relative lg:z-30
        `}
      >
        <Sidebar />
      </aside>

      {/* 3. MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-hidden">
        
        {/* Background Grid (Consistent with Landing Page) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

        {/* Header */}
        <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            
            {/* Mobile Toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 -ml-2 mr-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Top Navigation Component */}
            <div className="flex-1">
              <TopNav />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 relative z-10 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
  );
}