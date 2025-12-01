"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { 
  BarChart3, 
  Play,
  Bot,
  Settings,
  TrendingUp,
  Globe,
  Key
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
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

interface BusinessSidebarProps {
  onClose?: () => void;
  collapsible?: "offcanvas" | "icon" | "none";
}

export default function BusinessSidebar({ onClose, collapsible = "offcanvas" }: BusinessSidebarProps) {
  const pathname = usePathname();
  const params = useParams();
  const businessId = params?.b_id as string;

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    settings: false,
  });

  const isActive = (href: string) => pathname === href;

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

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
      isCollapsible: true,
      isExpanded: expandedSections.settings,
      onToggle: () => toggleSection('settings'),
      icon: Settings,
      subItems: [
        {
          title: "API Keys",
          href: `/dashboard/${businessId}/settings/api-keys`,
          icon: Key,
        }
      ],
    },
  ];

  return (
    <Sidebar variant="inset" collapsible={collapsible} className="border-r border-slate-700 bg-slate-950">
      <SidebarHeader className="border-b border-slate-700 bg-slate-950">
        <div className="flex items-center justify-between p-4">
          <AceKyaLogo showText={true} variant="dark" />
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
                <SidebarMenuItem key={item.title}>
                  {item.isCollapsible ? (
                    <Collapsible open={item.isExpanded} onOpenChange={item.onToggle}>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          className="text-slate-400 hover:text-white hover:bg-slate-800 data-[active=true]:bg-slate-800 data-[active=true]:text-white transition-colors group hover:[&_span]:text-white hover:[&_svg]:text-white"
                        >
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                          {item.isExpanded ? (
                            <ChevronUp className="w-4 h-4 ml-auto" />
                          ) : (
                            <ChevronDown className="w-4 h-4 ml-auto" />
                          )}
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.subItems?.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.href}>
                              <SidebarMenuSubButton
                                asChild
                                isActive={isActive(subItem.href)}
                                className="text-slate-400 hover:text-white hover:bg-slate-800 data-[active=true]:bg-slate-800 data-[active=true]:text-white transition-colors group hover:[&_span]:text-white hover:[&_svg]:text-white"
                              >
                                <Link href={subItem.href}>
                                  {subItem.icon && <subItem.icon className="w-4 h-4" />}
                                  <span>{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item.href!)}
                      className="text-slate-400 hover:text-white hover:bg-slate-800 data-[active=true]:bg-slate-800 data-[active=true]:text-white transition-colors"
                    >
                      <Link href={item.href!}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  )}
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
