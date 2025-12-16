"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";
import { 
  Database,
  ChevronDown,
  ChevronUp,
  Settings,
  Unplug,
  Globe,
  ArrowLeft,
  Zap,
  Play,
  Inbox,
  LayoutDashboard,
  FileText,
  Building2,
  HelpCircle,
  X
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
    knowledgeBase: true, // Default open for better discoverability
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
          icon: FileText
        },
        {
          title: "Business Details",
          href: `/dashboard/${businessId}/copilots/${copilotId}/knowledge-base/business-details`,
          icon: Building2
        },
        {
          title: "FAQs",
          href: `/dashboard/${businessId}/copilots/${copilotId}/knowledge-base/faq`,
          icon: HelpCircle
        },
      ],
    },
    {
      title: "Configuration",
      href: `/dashboard/${businessId}/copilots/${copilotId}/agent-settings`,
      icon: Settings,
    },
    {
      title: "Actions",
      href: `/dashboard/${businessId}/copilots/${copilotId}/actions`,
      icon: Zap,
      badge: "Beta"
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
    <Sidebar variant="inset" collapsible={collapsible} className="border-r border-slate-800 bg-slate-950">
      <SidebarHeader className="border-b border-slate-800 bg-slate-950 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 w-full">
            <Link 
              href={`/dashboard/${businessId}/copilots`}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors shrink-0"
              aria-label="Back to copilots"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-white truncate">Agent Settings</h2>
              <p className="text-xs text-slate-500 truncate">ID: {copilotId?.substring(0, 8)}...</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors shrink-0 ml-2"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-slate-950 custom-scrollbar p-2 scrollbar-hide">
        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-500 text-xs font-mono uppercase tracking-wider mb-2 px-2">
            Control Panel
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
                        {item.subItems?.map((subItem) => {
                          const isSubActive = isActive(subItem.href);
                          const SubIcon = subItem.icon || FileText; // Default icon if none provided
                          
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
                                  {/* Optional: Add icons to sub-items if available in data structure, otherwise just text */}
                                  <span>{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          );
                        })}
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
                      <Link href={item.href!} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <item.icon className={`w-4 h-4 ${isActive(item.href!) ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                          <span className="font-medium">{item.title}</span>
                        </div>
                        {item.badge && (
                          <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">
                            {item.badge}
                          </span>
                        )}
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
        <Link
          href={`/dashboard/${businessId}/copilots`}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-all group"
        >
          <LayoutDashboard className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
          <span>All Copilots</span>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}