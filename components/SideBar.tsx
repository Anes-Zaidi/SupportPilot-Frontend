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
  Key
} from "lucide-react";
import AceKyaLogo from "./AceKyaLogo";
import routes from "@/app/lib/routes";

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
  const isBusinessRoute = id && pathname && (pathname.includes(`/dashboard/${id}`) || pathname.includes(`/my-businesses/dashboard/${id}`));
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const isActive = (href: string) => pathname === href;

  return (
    <aside className="h-full w-64 bg-white text-gray-900 flex flex-col shadow-xl border-r border-gray-200 overflow-y-auto scrollbar-hide">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <AceKyaLogo size="md" showText={true} variant="default" />
          {/* Mobile Close Button */}
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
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
          {/* Playground - Top section */}
          <li>
                <Link 
              href={`/my-businesses/dashboard/${id}/playground`} 
              className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(`/my-businesses/dashboard/${id}/playground`)
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <span className="mr-3 text-lg">
                <Play className="w-4 h-4" />
              </span>
              <span className="font-medium">Playground</span>
            </Link>
          </li>

          {/* Activity Section */}
          <li>
            <button
              onClick={() => toggleSection('activity')}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <BarChart3 className="w-4 h-4" />
                </span>
                <span className="font-medium">Activity</span>
              </div>
              {expandedSections.activity ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </li>

          {/* Analytics Section */}
          <li>
            <button
              onClick={() => toggleSection('analytics')}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <BarChart3 className="w-4 h-4" />
                </span>
                <span className="font-medium">Analytics</span>
              </div>
              {expandedSections.analytics ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </li>

          {/* Sources Section (Knowledge Base) - Expanded by default */}
          <li>
            <button
              onClick={() => toggleSection('knowledgeBase')}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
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
            
            {/* Sources Sub-menu */}
            {expandedSections.knowledgeBase && (
              <div className="ml-8 mt-2 space-y-1">
                <div className="relative">
                  {/* Vertical line connecting to parent */}
                  <div className="absolute left-3 top-0 bottom-0 w-px bg-gray-200"></div>
                  
                  {/* Files - Active selection as shown in image */}
                  <Link
                    href={routes.KnowledgeBaseFiles(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseFiles(id))
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="ml-4">Files</span>
                  </Link>
                  
                  <Link
                    href={routes.KnowledgeBaseText(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseText(id))
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="ml-4">Text</span>
                  </Link>
                  
                  <Link
                    href={routes.KnowledgeBaseWebsite(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseWebsite(id))
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="ml-4">Website</span>
                  </Link>
                  
                  <Link
                    href={routes.KnowledgeBaseQa(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseQa(id))
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="ml-4">Q&A</span>
                  </Link>
                  
                  <Link
                    href={routes.KnowledgeBaseNotion(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseNotion(id))
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="ml-4">Notion</span>
                  </Link>
                  
                  <Link
                    href={routes.KnowledgeBaseDiscrepancies(id)}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(routes.KnowledgeBaseDiscrepancies(id))
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="ml-4">Discrepancies</span>
                  </Link>
                    </div>
                  </div>
            )}
          </li>

          {/* Actions Section */}
          <li>
            <button
              onClick={() => toggleSection('actions')}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <Zap className="w-4 h-4" />
                </span>
                <span className="font-medium">Actions</span>
              </div>
              {expandedSections.actions ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {expandedSections.actions && (
              <div className="ml-8 mt-2 space-y-1">
                <Link
                  href={routes.ActionsWebhooks(id)}
                  className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive(routes.ActionsWebhooks(id))
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <span className="ml-2">Custom Webhooks</span>
                </Link>
                <Link
                  href={routes.ActionsApi(id)}
                  className={`block px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive(routes.ActionsApi(id))
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <span className="ml-2">API Actions</span>
                </Link>
              </div>
            )}
          </li>

          {/* API Keys Section */}
          <li>
            <Link
              href={routes.ApiKeys(id)}
              className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(routes.ApiKeys(id))
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <span className="mr-3 text-lg">
                <Key className="w-4 h-4" />
              </span>
              <span className="font-medium">API Keys</span>
            </Link>
          </li>

          {/* Deploy Section */}
          <li>
            <Link
              href={routes.Deploy(id)}
              onClick={() => toggleSection('deploy')}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <Rocket className="w-4 h-4" />
                </span>
                <span className="font-medium">Deploy</span>
              </div>
            </Link>
          </li>

          {/* Contacts Section */}
          <li>
            <Link
              onClick={() => toggleSection('platforms')}
              href={routes.IntegrationsSocial(id)}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <span className="font-medium">Platforms</span>
              </div>
            </Link>

          </li>

          {/* Agent Settings Section */}
          <li>
            <Link
              href={routes.AgentSettings(id)}
              onClick={() => toggleSection('agentSettings')}
              className="w-full group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              <div className="flex items-center">
                <span className="mr-3 text-lg">
                  <Settings className="w-4 h-4" />
                </span>
                <span className="font-medium">Agent settings</span>
              </div>
            </Link>
          </li>

          {/* Business-specific navigation (only show when in business route) */}
          {isBusinessRoute && (
            <>
              <li className="pt-4">
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Business Tools
                </div>
              </li>
              
              <li>
                <Link 
                  href={`/my-businesses/dashboard/${id}`}
                  className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive(`/my-businesses/dashboard/${id}`)
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span className="mr-3 text-lg">
                    <BarChart3 className="w-4 h-4" />
                  </span>
                  <span className="font-medium">Dashboard</span>
                </Link>
              </li>

              <li>
                <Link 
                  href={`/my-businesses/dashboard/${id}/integrations`}
                  className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive(`/my-businesses/dashboard/${id}/integrations`)
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span className="mr-3 text-lg">
                    <Plug className="w-4 h-4" />
                  </span>
                  <span className="font-medium">Integrations</span>
                </Link>
              </li>

              <li>
                <Link 
                  href={`/my-businesses/dashboard/${id}/products`}
                  className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive(`/my-businesses/dashboard/${id}/products`)
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span className="mr-3 text-lg">
                    <Package className="w-4 h-4" />
                  </span>
                  <span className="font-medium">Products</span>
                </Link>
              </li>
            </>
          )}

          {/* My Businesses - Always visible */}
          <li className="pt-4">
                          <Link 
                href="/my-businesses"
                className={`group flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive('/my-businesses')
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <span className="mr-3 text-lg">
                  <Building2 className="w-4 h-4" />
                </span>
                <span className="font-medium">My Businesses</span>
                  </Link>
              </li>
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">System Status</span>
          </div>
          <p className="text-xs text-gray-500">All systems operational</p>
        </div>
      </div>
    </aside>
  );
}