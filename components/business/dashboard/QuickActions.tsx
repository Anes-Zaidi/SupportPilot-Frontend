"use client";

import { FaChartBar, FaBox, FaPlug, FaRobot, FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import { Card } from "../shared";

interface QuickActionsProps {
  businessId: string | number;
}

const actions = [
  {
    href: (id: string | number) => `/my-businesses/dashboard/${id}`,
    title: "Analytics",
    description: "View performance metrics",
    icon: FaChartBar,
    color: "blue",
    bgColor: "bg-blue-100",
    textColor: "text-blue-600",
    hoverBg: "group-hover:bg-blue-200"
  },
  {
    href: (id: string | number) => `/my-businesses/dashboard/${id}/products`,
    title: "Products",
    description: "Manage your catalog",
    icon: FaBox,
    color: "green",
    bgColor: "bg-green-100",
    textColor: "text-green-600",
    hoverBg: "group-hover:bg-green-200"
  },
  {
    href: (id: string | number) => `/my-businesses/dashboard/${id}/integrations`,
    title: "Integrations",
    description: "Connect platforms",
    icon: FaPlug,
    color: "purple",
    bgColor: "bg-purple-100",
    textColor: "text-purple-600",
    hoverBg: "group-hover:bg-purple-200"
  },
  {
    href: (id: string | number) => `/my-businesses/dashboard/${id}/agent-config`,
    title: "AI Agent",
    description: "Configure AI assistant",
    icon: FaRobot,
    color: "orange",
    bgColor: "bg-orange-100",
    textColor: "text-orange-600",
    hoverBg: "group-hover:bg-orange-200"
  }
];

export default function QuickActions({ businessId }: QuickActionsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {actions.map((action) => {
        const IconComponent = action.icon;
        return (
          <Link
            key={action.title}
            href={action.href(businessId)}
            className="group"
          >
            <Card hover className="h-full">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 ${action.bgColor} rounded-lg flex items-center justify-center transition-colors ${action.hoverBg}`}>
                    <IconComponent className={`${action.textColor} w-6 h-6`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                </div>
                <div className={`flex items-center ${action.textColor} text-sm font-medium mt-auto group-hover:gap-3 transition-all`}>
                  <span>Explore</span>
                  <FaArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
