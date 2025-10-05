"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { 
  BarChart3, 
  Play,
  Bot,
  Settings,
  TrendingUp
} from "lucide-react";
import AceKyaLogo from "../AceKyaLogo";
import User from "../user_menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

interface BusinessSidebarProps {
  onClose?: () => void;
}

export default function BusinessSidebar({ onClose }: BusinessSidebarProps = {}) {
  const pathname = usePathname();
  const params = useParams();
  const businessId = params?.b_id as string;

  const isActive = (href: string) => pathname === href;

  const navigationItems = [
    {
      title: "Copilots",
      href: `/dashboard/${businessId}/copilots`,
      icon: Bot,
    },
    {
      title: "Usage",
      href: `/dashboard/${businessId}/usage`,
      icon: TrendingUp,
    },
    {
      title: "Settings",
      href: `/dashboard/${businessId}/settings`,
      icon: Settings,
    },
  ];

  return (
    <Sidebar variant="inset" className="border-r border-slate-700 bg-slate-950">
      <SidebarHeader className="border-b border-slate-700 bg-slate-950">
        <div className="flex items-center justify-between p-4">
          <AceKyaLogo size="md" showText={true} variant="dark" />
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Close sidebar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-slate-950">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white">Business Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.href)}
                    className="text-slate-400 hover:text-white hover:bg-slate-800 data-[active=true]:bg-slate-800 data-[active=true]:text-white transition-colors"
                  >
                    <Link href={item.href}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-700 bg-slate-950">
        <User variant="dark" />
      </SidebarFooter>
    </Sidebar>
  );
}
