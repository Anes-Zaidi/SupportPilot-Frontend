import Link from "next/link";
import { useRouter, useParams, usePathname } from "next/navigation";
import { FaChartBar, FaPlug, FaShoppingCart, FaCog, FaRobot, FaBox, FaBuilding, FaHome, FaCogs, FaTimes } from "react-icons/fa";
import AceKyaLogo from "./AceKyaLogo";

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps = {}) {
  const pathname = usePathname();
  const { id } = useParams();
  
  // Check if we're in a business-specific route
  const isBusinessRoute = id && (pathname.includes(`/dashboard/${id}`) || pathname.includes(`/my-businesses/dashboard/${id}`));
  
  const navLinks = [
    { href: "/my-businesses", label: "My Businesses", icon: <FaBuilding />, description: "Manage your businesses" },
    ...(isBusinessRoute ? [
      { href: `/my-businesses/dashboard/${id}`, label: "Dashboard", icon: <FaChartBar />, description: "Overview & analytics" },
      { href: `/my-businesses/dashboard/${id}/integrations`, label: "Integrations", icon: <FaPlug />, description: "Connect platforms" },
      { href: `/my-businesses/dashboard/${id}/agent-config`, label: "AI Configuration", icon: <FaRobot />, description: "Setup your AI agent" },
      { href: `/my-businesses/dashboard/${id}/products`, label: "Products", icon: <FaBox />, description: "Manage inventory" },
    ] : []),
  ];

  return (
    <aside className="h-full w-64 bg-gradient-to-b from-white via-blue-50 to-cyan-50 text-gray-900 flex flex-col shadow-xl border-r border-blue-100 overflow-y-auto scrollbar-hide">
      {/* Logo Section */}
      <div className="p-6 border-b border-blue-200">
        <div className="flex items-center justify-between">
          <AceKyaLogo size="md" showText={true} variant="default" />
          {/* Mobile Close Button */}
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-gray-400 hover:text-gray-600 hover:bg-blue-100 rounded-lg transition-colors"
              aria-label="Close sidebar"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname === link?.href;
            return (
              <li key={link?.href || ""}>
                <Link 
                  href={link?.href || ""} 
                  className={`group flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg transform scale-105' 
                      : 'text-gray-600 hover:bg-blue-100 hover:text-blue-700 hover:transform hover:scale-105'
                  }`}
                >
                  <span className={`mr-4 text-lg transition-colors ${
                    isActive ? 'text-white' : 'text-blue-500 group-hover:text-blue-600'
                  }`}>
                    {link?.icon}
                  </span>
                  <div className="flex-1">
                    <div className="font-medium">{link?.label}</div>
                    <div className={`text-xs transition-colors ${
                      isActive ? 'text-blue-100' : 'text-gray-500 group-hover:text-blue-600'
                    }`}>
                      {link?.description}
                    </div>
                  </div>
                  {/* Active indicator */}
                  {isActive && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-200">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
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