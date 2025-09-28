"use client";

import { ReactNode } from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import NewSidebar from "@/components/NewSidebar";
import TopNav from "@/components/TopNav";
import Breadcrumbs from "@/components/Breadcrumbs";

interface NewBusinessLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  headerAction?: ReactNode;
  className?: string;
}

export default function NewBusinessLayout({
  children,
  title,
  subtitle,
  breadcrumbs = [],
  headerAction,
  className = ""
}: NewBusinessLayoutProps) {
  return (
    <SidebarProvider>
      <NewSidebar />
      <SidebarInset>
        {/* Header */}
        <header className="sticky top-0 z-20 bg-background border-b border-border shadow-sm">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            {/* Mobile Menu Button and Title */}
            <div className="flex items-center gap-3 lg:gap-4 min-w-0 flex-1">
              <SidebarTrigger className="lg:hidden" />
              {title && (
                <div className="min-w-0 flex-1">
                  <h1 className="text-lg sm:text-xl font-semibold text-foreground truncate">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="hidden sm:block text-sm text-muted-foreground truncate">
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
            <div className="px-4 sm:px-6 py-2 border-t border-border">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}
        </header>
        
        {/* Main Content */}
        <main className={`flex-1 ${className}`}>
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
