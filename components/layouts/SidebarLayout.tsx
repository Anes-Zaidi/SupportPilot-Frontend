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
        <div className="flex flex-1 flex-col gap-4 p-4">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
