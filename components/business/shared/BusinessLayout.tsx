"use client";

import { ReactNode, useState, useEffect } from "react";
import { useParams, usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";
import { SidebarProvider } from "@/components/ui/sidebar";
import BusinessSidebar from "@/components/sidebars/BusinessSidebar";
import CopilotSidebar from "@/components/sidebars/CopilotSidebar";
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
  const pathname = usePathname();
  const params = useParams();
  const businessId = params?.b_id as string;
  const copilotId = params?.id as string;

  // Determine which sidebar to show based on the current route
  const isCopilotRoute = pathname?.includes('/copilots/') && copilotId;
  const isBusinessRoute = businessId && !isCopilotRoute;

  const renderSidebar = () => {
    if (isCopilotRoute) {
      return <CopilotSidebar onClose={() => setSidebarOpen(false)} collapsible="none" />;
    } else if (isBusinessRoute) {
      return <BusinessSidebar onClose={() => setSidebarOpen(false)} collapsible="none" />;
    }
    return null;
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen && isMounted) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen, isMounted]);

  return (
    <SidebarProvider defaultOpen={true} className="!flex !min-h-svh !w-full bg-slate-950 font-sans text-slate-400">
      <div className="flex w-full min-h-screen relative overflow-hidden lg:overflow-visible">
        
        {/* --- GLOBAL BACKGROUNDS --- */}
        {/* Grid Pattern */}
        <div className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
        
        {/* Ambient Glows */}
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none z-0" />
        <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none z-0" />


        {/* --- MOBILE OVERLAY --- */}
        {isMounted && sidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
        
        {/* --- SIDEBAR --- */}
        <aside 
          className={`
            fixed top-0 left-0 z-50 h-screen w-64 flex flex-col 
            bg-slate-900/95 backdrop-blur-md border-r border-slate-800
            transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0 shadow-[10px_0_30px_-10px_rgba(0,0,0,0.5)]' : '-translate-x-full'}
            lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:z-auto
          `}
        >
          <div className="h-full w-full overflow-y-auto custom-scrollbar">
            {renderSidebar()}
          </div>
        </aside>
        
        {/* --- MAIN CONTENT AREA --- */}
        <div className="flex-1 flex flex-col min-h-screen w-full relative z-10 overflow-x-hidden">
          
          {/* HEADER */}
          <header className="sticky top-0 z-20 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
            <div className="flex items-center justify-between h-16 px-4 sm:px-6">
              
              {/* Left: Mobile Toggle & Title */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                  aria-label="Toggle sidebar"
                >
                  {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                </button>

                {title && (
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <h1 className="text-sm md:text-base font-bold text-white tracking-tight">{title}</h1>
                      {subtitle && (
                        <span className="hidden md:inline-flex items-center text-slate-600 text-xs font-mono px-2 py-0.5 rounded border border-slate-800 bg-slate-900/50">
                          {subtitle}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Right: Actions */}
              <div className="flex items-center gap-4">
                {headerAction && (
                  <div className="flex-shrink-0">
                    {headerAction}
                  </div>
                )}
              </div>
            </div>
            
            {/* Breadcrumbs Bar */}
            {breadcrumbs.length > 0 && (
              <div className="px-4 sm:px-6 py-2 border-t border-slate-800/50 bg-slate-900/20 flex items-center text-xs text-slate-500">
                <Breadcrumbs items={breadcrumbs} />
              </div>
            )}
          </header>
          
          {/* CONTENT */}
          <main className={`flex-1 w-full ${className}`}>
            {children}
          </main>
          
        </div>
      </div>
    </SidebarProvider>
  );
}