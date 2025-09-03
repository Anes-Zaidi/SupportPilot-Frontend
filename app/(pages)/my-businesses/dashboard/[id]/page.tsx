"use client";

import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useMemo, useEffect, useState } from "react";
import { 
  FaUsers, 
  FaBusinessTime, 
  FaComments, 
  FaChartLine, 
  FaDollarSign,
  FaRobot,
  FaClock
} from "react-icons/fa";
import { Business, getBusinessById } from "@/app/lib/api";
import { 
  BusinessLayout, 
  Card, 
  LoadingSpinner,
  StatsGrid
} from "@/components/business";

// Mock data generation functions
function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number, decimals = 2) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

export default function BusinessDashboard() {
  const { t } = useTranslation();
  const { id } = useParams();
  const [business, setBusiness] = useState<Business | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    
    (async () => {
      const response = await getBusinessById(id as string);
      if (!isMounted) return;
      
      if (response.success && response.data) {
        setBusiness(response.data);
      }
      setIsLoading(false);
    })();
    
    return () => {
      isMounted = false;
    };
  }, [id]);

  // Mocked statistics
  const stats = useMemo(() => [
    {
      title: "Total Conversations",
      value: randomInt(1000, 5000).toLocaleString(),
      icon: <FaComments />,
      trend: { value: randomFloat(5, 25), isPositive: true },
      description: "This month"
    },
    {
      title: "Active Users",
      value: randomInt(100, 500).toLocaleString(),
      icon: <FaUsers />,
      trend: { value: randomFloat(2, 15), isPositive: true },
      description: "Last 30 days"
    },
    {
      title: "Response Time",
      value: `${randomFloat(1, 4)}s`,
      icon: <FaClock />,
      trend: { value: randomFloat(5, 20), isPositive: false },
      description: "Average"
    },
    {
      title: "AI Accuracy",
      value: `${randomFloat(85, 98)}%`,
      icon: <FaRobot />,
      trend: { value: randomFloat(2, 8), isPositive: true },
      description: "Success rate"
    }
  ], []);

  const conversationStats = useMemo(() => [
    {
      title: "New Today",
      value: randomInt(10, 50),
      icon: <FaComments />,
      description: "Conversations started today"
    },
    {
      title: "This Week",
      value: randomInt(100, 300),
      icon: <FaChartLine />,
      description: "7-day total"
    },
    {
      title: "This Month",
      value: randomInt(400, 1200),
      icon: <FaBusinessTime />,
      description: "30-day total"
    },
    {
      title: "Total Spend",
      value: `$${randomFloat(100, 500)}`,
      icon: <FaDollarSign />,
      description: "This billing period"
    }
  ], []);

  if (isLoading) {
    return (
      <BusinessLayout
        title="Dashboard"
        subtitle="Business analytics and insights"
        breadcrumbs={[
          { label: "My Business", href: "/my-businesses" },
          { label: "Dashboard" }
        ]}
        className="p-4 sm:p-6 lg:p-8"
      >
        <div className="max-w-7xl mx-auto">
          <Card className="text-center py-12">
            <LoadingSpinner size="lg" text="Loading dashboard..." />
          </Card>
        </div>
      </BusinessLayout>
    );
  }

  return (
    <BusinessLayout
      title={business?.name ? `${business.name} Dashboard` : "Business Dashboard"}
      subtitle="Monitor your AI assistant performance and customer interactions"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Overview Stats */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Performance Overview
          </h2>
          <StatsGrid stats={stats} />
        </div>

        {/* Conversation Metrics */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Conversation Metrics
          </h2>
          <StatsGrid stats={conversationStats} />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Conversation Trends */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Conversation Trends
            </h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center text-gray-500">
                <FaChartLine className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">Chart visualization coming soon</p>
              </div>
            </div>
          </Card>

          {/* Top Intents */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Popular Topics
            </h3>
            <div className="space-y-3">
              {[
                { label: "Pricing Questions", count: randomInt(50, 200), color: "bg-blue-500" },
                { label: "Order Status", count: randomInt(40, 180), color: "bg-green-500" },
                { label: "Product Info", count: randomInt(30, 120), color: "bg-purple-500" },
                { label: "Support", count: randomInt(20, 100), color: "bg-orange-500" },
                { label: "Returns", count: randomInt(10, 80), color: "bg-red-500" }
              ].map((intent, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${intent.color}`} />
                    <span className="text-sm text-gray-900">{intent.label}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-600">{intent.count}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-3">
            {[
              { 
                action: "New conversation started", 
                time: "2 minutes ago", 
                type: "conversation" 
              },
              { 
                action: "AI response generated", 
                time: "5 minutes ago", 
                type: "ai" 
              },
              { 
                action: "Customer inquiry resolved", 
                time: "12 minutes ago", 
                type: "success" 
              },
              { 
                action: "Integration sync completed", 
                time: "1 hour ago", 
                type: "system" 
              }
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'conversation' ? 'bg-blue-500' :
                  activity.type === 'ai' ? 'bg-purple-500' :
                  activity.type === 'success' ? 'bg-green-500' :
                  'bg-gray-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </BusinessLayout>
  );
}