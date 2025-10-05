"use client";

import { useParams, usePathname } from "next/navigation";
import { SidebarProvider, Sidebar } from "@/components/ui/sidebar";
import BusinessSidebar from "../sidebars/BusinessSidebar";
import CopilotSidebar from "../sidebars/CopilotSidebar";

interface SidebarLayoutProps {
  children: React.ReactNode;
}

export default function SidebarLayout({ children }: SidebarLayoutProps) {
  const pathname = usePathname();
  const params = useParams();
  const businessId = params?.b_id as string;
  const copilotId = params?.id as string;

  // Determine which sidebar to show based on the current route
  const isCopilotRoute = pathname?.includes('/copilots/') && copilotId;
  const isBusinessRoute = businessId && !isCopilotRoute;

  const renderSidebar = () => {
    if (isCopilotRoute) {
      return <CopilotSidebar />;
    } else if (isBusinessRoute) {
      return <BusinessSidebar />;
    }
    return null;
  };

  const sidebarContent = renderSidebar();

  return (
    <SidebarProvider defaultOpen={true}>
      {sidebarContent && (
        <Sidebar variant="floating" collapsible="icon">
          {sidebarContent}
        </Sidebar>
      )}
      <main className="flex flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-slate-700 bg-slate-950 px-4">
          <div className="flex-1" />
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
