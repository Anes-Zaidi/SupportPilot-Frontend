"use client";

import { ReactNode, useState, useEffect } from "react";
import { useParams, usePathname } from "next/navigation";
import { FaBars } from "react-icons/fa";
import { SidebarProvider } from "@/components/ui/sidebar";
import BusinessSidebar from "@/components/sidebars/BusinessSidebar";
import CopilotSidebar from "@/components/sidebars/CopilotSidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getStyles } from "@/app/core/constants";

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
      document.body.style.overflowX = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.body.style.overflowX = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.overflowX = '';
    };
  }, [sidebarOpen, isMounted]);

  // Close sidebar on Escape key press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    
    if (isMounted) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }
  }, [sidebarOpen, isMounted]);

  const {
    containerStyles,
    titleTextStyles,
    titleStyles,
    separatorStyles,
    subtitleStyles,
    backButtonStyles
  } = getStyles("dark", className) // TODO the variant must be dynamic
 
  return (
    <SidebarProvider defaultOpen={true} className="!flex !min-h-svh !w-full">
      <div className="min-h-screen w-full max-w-full bg-slate-950 flex relative overflow-x-hidden">
        {/* Mobile Sidebar Overlay */}
        {isMounted && sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
        
        {/* Sidebar - Fixed positioning, floats over content on mobile */}
        <aside 
          className={`
            fixed top-0 left-0 z-50 h-screen 
            transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0
            w-64 flex flex-col bg-slate-900 shadow-xl lg:shadow-none
            overflow-y-auto
            lg:z-auto
          `}
          aria-label="Sidebar"
          aria-hidden={!sidebarOpen && isMounted ? "true" : "false"}
        >
          <div className="h-full w-full">
            {renderSidebar()}
          </div>
        </aside>
        
        {/* Main Content - No margin on mobile (sidebar floats), margin on desktop */}
        <div className="flex-1 flex flex-col min-h-screen w-full max-w-full overflow-x-hidden lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-slate-800 shadow-sm">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            {/* Left side - Logo and Business Info */}
            <div className="flex items-center">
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
                <div className={titleStyles}>
                  <span className={titleTextStyles}>{title}</span>
                  {subtitle && (
                    <>
                      <div className={separatorStyles}></div>
                      <span className={subtitleStyles}>{subtitle}</span>
                    </>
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
              {/* <div className="flex items-center gap-2">
                <div className="px-3 py-1 bg-slate-800 rounded-full">
                  <span className="text-white text-sm font-medium">Free</span>
                </div>
                <button className="p-1 text-slate-400 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div> */}
        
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
    </SidebarProvider>
  );
}
