import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaChartBar, FaPlug, FaShoppingCart, FaCog } from "react-icons/fa";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: <FaChartBar /> },
  { href: "/integrations", label: "Integrations", icon: <FaPlug /> },
  { href: "/orders", label: "Orders", icon: <FaShoppingCart /> },
  { href: "/settings", label: "Settings", icon: <FaCog /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <aside className="h-screen w-60 bg-white border-r flex flex-col py-6 px-4">
      <div className="mb-8 text-2xl font-bold text-blue-600">Acekya AI</div>
      <nav className="flex-1">
        <ul className="space-y-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} 
              className="flex items-center px-3 py-2 rounded-md
               text-gray-700 hover:bg-blue-50 transition">
                <span className="mr-3 text-lg">{link.icon}</span>
                {link.label}    
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
