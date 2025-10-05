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
  FaClock,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";
import { Business, getBusinessById } from "@/app/lib/api";
import { 
  BusinessLayout, 
  Card, 
  LoadingSpinner,
  StatsGrid
} from "@/components/business";
import ConversationsChart from "@/components/ConversationsChart";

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
      value: "N/A",
      icon: <FaComments />,
      trend: { value: 0, isPositive: true },
      description: "No data currently"
    },
    {
      title: "Active Users",
      value: "N/A",
      icon: <FaUsers />,
      trend: { value: 0, isPositive: true },
      description: "No data currently"
    },
    {
      title: "Response Time",
      value: "N/A",
      icon: <FaClock />,
      trend: { value: 0, isPositive: true },
      description: "No data currently"
    },
    {
      title: "AI Accuracy",
      value: "N/A",
      icon: <FaRobot />,
      trend: { value: 0, isPositive: true },
      description: "No data currently"
    }
  ], []);

  const conversationStats = useMemo(() => [
    {
      title: "Total Revenue",
      value: "N/A",
      icon: <FaDollarSign />,
      trend: { value: 0, isPositive: true },
      description: "No data currently",
      subDescription: "No revenue data available"
    },
    {
      title: "New Customers",
      value: "N/A",
      icon: <FaUsers />,
      trend: { value: 0, isPositive: true },
      description: "No data currently",
      subDescription: "No customer data available"
    },
    {
      title: "Active Accounts",
      value: "N/A",
      icon: <FaBusinessTime />,
      trend: { value: 0, isPositive: true },
      description: "No data currently",
      subDescription: "No account data available"
    },
    {
      title: "Growth Rate",
      value: "N/A",
      icon: <FaChartLine />,
      trend: { value: 0, isPositive: true },
      description: "No data currently",
      subDescription: "No growth data available"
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
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Overview Stats */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-6">
            Performance Overview
          </h2>
          <StatsGrid stats={stats} />
        </div>

        {/* Conversation Metrics */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-6">
            Conversation Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {conversationStats.map((stat, index) => (
              <div key={index} className="bg-slate-800 border border-slate-700 rounded-2xl p-6 relative">
                {/* Trend Badge */}
                <div className={`absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  stat.trend.isPositive 
                    ? 'bg-green-600 text-white' 
                    : 'bg-red-600 text-white'
                }`}>
                  {stat.trend.isPositive ? (
                    <FaArrowUp className="w-2 h-2" />
                  ) : (
                    <FaArrowDown className="w-2 h-2" />
                  )}
                  {stat.trend.value.toFixed(1)}%
                </div>
                
                {/* Content */}
                <div className="mb-4">
                  <h3 className="text-white text-sm font-medium mb-1">{stat.title}</h3>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                </div>
                
                {/* Description */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    {stat.trend.isPositive ? (
                      <FaArrowUp className="w-3 h-3 text-green-400" />
                    ) : (
                      <FaArrowDown className="w-3 h-3 text-red-400" />
                    )}
                    <span className="text-slate-400">{stat.description}</span>
                  </div>
                  <div className="text-slate-400 text-sm">{stat.subDescription}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conversations Chart */}
        <div>
          <ConversationsChart />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Popular Topics */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">
              Popular Topics
            </h3>
            <div className="space-y-4">
              {[
                { label: "Pricing Questions", count: 0, color: "bg-blue-500" },
                { label: "Order Status", count: 0, color: "bg-green-500" },
                { label: "Product Info", count: 0, color: "bg-purple-500" },
                { label: "Support", count: 0, color: "bg-orange-500" },
                { label: "Returns", count: 0, color: "bg-red-500" }
              ].map((intent, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${intent.color}`} />
                    <span className="text-sm text-white font-medium">{intent.label}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-300">{intent.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Insights */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">
              Performance Insights
            </h3>
            <div className="space-y-4">
              {[
                { 
                  metric: "Response Time", 
                  value: "N/A", 
                  trend: "0%", 
                  isPositive: true,
                  description: "No data currently"
                },
                { 
                  metric: "Resolution Rate", 
                  value: "N/A", 
                  trend: "0%", 
                  isPositive: true,
                  description: "No data currently"
                },
                { 
                  metric: "Customer Satisfaction", 
                  value: "N/A", 
                  trend: "0%", 
                  isPositive: true,
                  description: "No data currently"
                },
                { 
                  metric: "Escalation Rate", 
                  value: "N/A", 
                  trend: "0%", 
                  isPositive: true,
                  description: "No data currently"
                }
              ].map((insight, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-white font-medium">{insight.metric}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        insight.isPositive ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                      }`}>
                        {insight.trend}
                      </span>
                    </div>
                    <div className="text-lg font-bold text-white">{insight.value}</div>
                    <div className="text-xs text-slate-400">{insight.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">
            Recent Activity
          </h3>
          <div className="space-y-3">
            <div className="text-center py-8">
              <p className="text-slate-400">No recent activity</p>
              <p className="text-sm text-slate-500 mt-1">Activity will appear here once your AI assistant starts receiving conversations</p>
            </div>
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
}