"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { 
  BarChart3, 
  Bot,
  Settings,
  TrendingUp,
  Key,
  ChevronDown, 
  ChevronUp,
  X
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface BusinessSidebarProps {
  onClose?: () => void;
  collapsible?: "offcanvas" | "icon" | "none";
}

export default function BusinessSidebar({ onClose, collapsible = "offcanvas" }: BusinessSidebarProps) {
  const pathname = usePathname();
  const params = useParams();
  const businessId = params?.b_id as string;

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    settings: true, // Default open for visibility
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
      title: "Usage & Billing",
      href: `/dashboard/${businessId}/usage`,
      icon: TrendingUp,
    },
    {
      title: "Settings",
      icon: Settings,
      isCollapsible: true,
      isExpanded: expandedSections.settings,
      onToggle: () => toggleSection('settings'),
      subItems: [
        {
          title: "API Keys",
          href: `/dashboard/${businessId}/settings/api-keys`,
          icon: Key,
        },
        // Add more settings sub-items here if needed (e.g., Team, General)
      ],
    },
  ];

  return (
    <Sidebar variant="inset" collapsible={collapsible} className="border-r border-slate-800 bg-slate-950">
      <SidebarHeader className="border-b border-slate-800 bg-slate-950 p-4">
        <div className="flex items-center justify-between">
          <AceKyaLogo showText={true} variant="dark" />
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-slate-950 custom-scrollbar p-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-500 text-xs font-mono uppercase tracking-wider mb-2 px-2">
            Business Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.isCollapsible ? (
                    <Collapsible open={item.isExpanded} onOpenChange={item.onToggle}>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          tooltip={item.title}
                          className={`w-full justify-between text-slate-400 hover:text-white hover:bg-slate-800/50 group rounded-lg mb-1 px-3 py-2 transition-all
                            ${item.isExpanded ? 'bg-slate-800/30 text-slate-200' : ''}
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <item.icon className="w-4 h-4" />
                            <span className="font-medium">{item.title}</span>
                          </div>
                          {item.isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-slate-500" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-500" />
                          )}
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="pl-4 pr-1 py-1 space-y-1">
                        <SidebarMenuSub>
                          {item.subItems?.map((subItem) => {
                            const isSubActive = isActive(subItem.href);
                            return (
                              <SidebarMenuSubItem key={subItem.href}>
                                <SidebarMenuSubButton
                                  asChild
                                  isActive={isSubActive}
                                  className={`w-full justify-start h-9 px-3 rounded-md transition-all
                                    ${isSubActive 
                                      ? 'bg-indigo-500/10 text-indigo-400 font-medium border border-indigo-500/20' 
                                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/30 border border-transparent'}
                                  `}
                                >
                                  <Link href={subItem.href} className="flex items-center gap-2">
                                    {subItem.icon && <subItem.icon className="w-3.5 h-3.5" />}
                                    <span>{subItem.title}</span>
                                  </Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            );
                          })}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item.href!)}
                      tooltip={item.title}
                      className={`w-full mb-1 px-3 py-2 rounded-lg transition-all border
                        ${isActive(item.href!) 
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20 border-indigo-500' 
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/50 border-transparent hover:border-slate-700/50'}
                      `}
                    >
                      <Link href={item.href!} className="flex items-center gap-3">
                        <item.icon className={`w-4 h-4 ${isActive(item.href!) ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                        <span className="font-medium">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-800 bg-slate-950 p-4">
        <User variant="dark" />
      </SidebarFooter>
    </Sidebar>
  );
}