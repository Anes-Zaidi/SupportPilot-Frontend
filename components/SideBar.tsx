import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";
import { 
  BarChart3, 
  Plug, 
  Package, 
  Building2, 
  X,
  Play,
  Database,
  ChevronDown,
  ChevronUp,
  Zap,
  Rocket,
  Settings,
  MessageCircle,
  Key,
  Unplug,
  Globe
} from "lucide-react";
import AceKyaLogo from "./AceKyaLogo";
import routes from "@/app/lib/routes";
import User from "./user_menu";

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps = {}) {
  const pathname = usePathname();
  const params = useParams();
  const id = params?.id as string;
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    knowledgeBase: false,
    activity: false,
    analytics: false,
    actions: false,
    deploy: false,
    contacts: false,
    agentSettings: false
  });
  
  // Check if we're in a business-specific route
  // const isBusinessRoute = id && pathname && (pathname.includes(`/dashboard/${id}`) || pathname.includes(`/my-businesses/dashboard/${id}`));
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const isActive = (href: string) => pathname === href;

  return (
    <aside className="h-full w-64 bg-slate-950 text-white flex flex-col shadow-xl border-r border-slate-700 overflow-y-auto scrollbar-hide">
      {/* Logo Section */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <AceKyaLogo size="md" showText={true} variant="dark" />
          {/* Mobile Close Button */}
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
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-1">
          {/* 1. Playground */}
          <li>
            <Link 
              href={`/my-businesses/dashboard/${id}/playground`} 
              className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(`/my-businesses/dashboard/${id}/playground`)
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="mr-3 text-lg">
                <Play className="w-4 h-4" />
              </span>
              <span className="font-medium">Playground</span>
            </Link>
          </li>

          {/* 2. Dashboard */}
          <li>
            <Link 
              href={`/my-businesses/dashboard/${id}`}
              className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(`/my-businesses/dashboard/${id}`)
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="mr-3 text-lg">
                <BarChart3 className="w-4 h-4" />
              </span>
              <span className="font-medium">Dashboard</span>
            </Link>
          </li>

          {/* 3. Knowledge Base */}
          <li>
            <button
              onClick={() => toggleSection('knowledgeBase')}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <Database className="w-4 h-4" />
                </span>
                <span className="font-medium">Knowledge Base</span>
              </div>
              {expandedSections.knowledgeBase ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            
            {/* Knowledge Base Sub-menu */}
            {expandedSections.knowledgeBase && (
              <div className="ml-8 mt-2 space-y-1">
                <div className="relative">
                  {/* Vertical line connecting to parent */}
                  <div className="absolute left-3 top-0 bottom-0 w-px bg-slate-600"></div>
                  
                  <Link
                    href={routes.KnowledgeBaseFiles(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseFiles(id))
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <span className="ml-4">Files</span>
                  </Link>
                  
                  <Link
                    href={routes.KnowledgeBaseText(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseText(id))
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <span className="ml-4">Text</span>
                  </Link>
                  
                  <Link
                    href={routes.KnowledgeBaseFAQ(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseFAQ(id))
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <span className="ml-4">FAQs</span>
                  </Link>
                </div>
              </div>
            )}
          </li>

          {/* 4. Agent Settings */}
          <li>
            <Link
              href={routes.AgentSettings(id)}
              onClick={() => toggleSection('agentSettings')}
              className={`w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(routes.AgentSettings(id))
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <Settings className="w-4 h-4" />
                </span>
                <span className="font-medium">Agent settings</span>
              </div>
            </Link>
          </li>

          {/* 5. API Keys */}
          <li>
            <Link
              href={routes.ApiKeys(id)}
              className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(routes.ApiKeys(id))
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="mr-3 text-lg">
                <Key className="w-4 h-4" />
              </span>
              <span className="font-medium">API Keys</span>
            </Link>
          </li>

          {/* 6. Domains */}
          <li>
            <Link
              href={routes.Domains(id)}
              className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(routes.Domains(id))
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="mr-3 text-lg">
                <Globe className="w-4 h-4" />
              </span>
              <span className="font-medium">Domains</span>
            </Link>
          </li>

          {/* 7. Integrations */}
          <li>
            <Link
              onClick={() => toggleSection('integrations')}
              href={routes.Integrations(id)}
              className={`w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(routes.Integrations(id))
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <Unplug className="w-4 h-4" />
                </span>
                <span className="font-medium">Integrations</span>
              </div>
            </Link>
          </li>

          {/* 7. Deploy */}
          {/* <li>
            <Link
              href={routes.Deploy(id)}
              onClick={() => toggleSection('deploy')}
              className={`w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(routes.Deploy(id))
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <Rocket className="w-4 h-4" />
                </span>
                <span className="font-medium">Deploy</span>
              </div>
            </Link>
          </li> */}
        </ul>
      </nav>

      {/* Footer */}
      <div className="sticky bottom-4 border-t border-slate-700">
        <User  variant="dark"/>
      </div>
    </aside>
  );
}