"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";
import { 
  Database,
  ChevronDown,
  ChevronUp,
  Settings,
  Key,
  Unplug,
  Globe,
  ArrowLeft,
  Zap,
  Play,
  Inbox
} from "lucide-react";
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface CopilotSidebarProps {
  onClose?: () => void;
  collapsible?: "offcanvas" | "icon" | "none";
}

export default function CopilotSidebar({ onClose, collapsible = "offcanvas" }: CopilotSidebarProps) {
  const pathname = usePathname();
  const params = useParams();
  const businessId = params?.b_id as string;
  const copilotId = params?.id as string;
  
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    knowledgeBase: false,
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
      title: "Playground",
      href: `/dashboard/${businessId}/copilots/${copilotId}/playground`,
      icon: Play,
    },
    {
      title: "Inbox",
      href: `/dashboard/${businessId}/copilots/${copilotId}/inbox`,
      icon: Inbox,
    },
    {
      title: "Knowledge Base",
      icon: Database,
      isCollapsible: true,
      isExpanded: expandedSections.knowledgeBase,
      onToggle: () => toggleSection('knowledgeBase'),
      subItems: [
        {
          title: "Files",
          href: `/dashboard/${businessId}/copilots/${copilotId}/knowledge-base/files`,
        },
        {
          title: "Business Details",
          href: `/dashboard/${businessId}/copilots/${copilotId}/knowledge-base/business-details`,
        },
        {
          title: "FAQs",
          href: `/dashboard/${businessId}/copilots/${copilotId}/knowledge-base/faq`,
        },
      ],
    },
    {
      title: "Copilot	 Settings",
      href: `/dashboard/${businessId}/copilots/${copilotId}/agent-settings`,
      icon: Settings,
    },
    {
      title: "Copilot Actions (Coming Soon)",
      href: "#",
      icon: Zap,
    },
    {
      title: "Domains",
      href: `/dashboard/${businessId}/copilots/${copilotId}/domains`,
      icon: Globe,
    },
    {
      title: "Integrations",
      href: `/dashboard/${businessId}/copilots/${copilotId}/integrations`,
      icon: Unplug,
    },
  ];

  return (
    <Sidebar variant="inset" collapsible={collapsible} className="border-r border-slate-700 bg-slate-950">
      <SidebarHeader className="border-b border-slate-700 bg-slate-950">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Link 
              href={`/dashboard/${businessId}/copilots`}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Back to copilots"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h2 className="text-sm font-semibold text-white">Copilot Settings</h2>
              <p className="text-xs text-slate-400">Configure your AI assistant</p>
            </div>
          </div>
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
          <SidebarGroupLabel className="text-white">Configuration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.isCollapsible ? (
                    <Collapsible open={item.isExpanded} onOpenChange={item.onToggle}>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          className={`text-slate-400 hover:text-white hover:bg-slate-800 data-[active=true]:bg-slate-800 data-[active=true]:text-white transition-colors hover:[&_span]:text-white hover:[&_svg]:text-white`}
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
                                className="text-slate-400 hover:text-white hover:bg-slate-800 data-[active=true]:bg-slate-800 data-[active=true]:text-white transition-colors"
                              >
                                <Link href={subItem.href}>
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
        <div className="p-4">
          <Link
            href={`/dashboard/${businessId}/copilots`}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Copilots
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
