"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { RefreshCw, MessageSquare, Bot, TrendingUp, Calendar, Zap, Database, Users, Crown } from 'lucide-react';
import { BusinessLayout } from '@/components/business';
import { getWorkspaceUsage } from '@/app/lib/api';
import ConversationsChart from "@/components/ConversationsChart";

interface WorkspaceUsageData {
  id: string;
  messages: number;
  messages_limit: number;
  copilots_number: number;
  copilots_limit: number;
  knowledge_base_size: number;
  knowledge_base_size_limit: number;
  channels: string[];
  plan_expiration: string;
  plan_id: number;
  profile: {
    name: string;
    email: string;
    plan_id: number;
  };
  plan: {
    name: string;
    messages_limit: number;
    copilots_limit: number;
    knowledge_base_size: number;
    channels: string[];
  };
}

export default function UsagePage() {
  const { b_id } = useParams() as { b_id: string };
  const [workspaceUsage, setWorkspaceUsage] = useState<WorkspaceUsageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchWorkspaceUsage();
  }, [b_id]);

  const fetchWorkspaceUsage = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch workspace usage data
      const response = await getWorkspaceUsage(b_id);
      
      if (response.success && response.data) {
        setWorkspaceUsage(response.data);
      } else {
        throw new Error(response.error || 'Failed to fetch usage data');
      }
    } catch (err: any) {
      console.error('Error fetching usage data:', err);
      setError(err.message || 'Failed to fetch usage data');
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getUsagePercentage = (used: number, limit: number) => {
    if (limit === 0) return 0;
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-500';
    if (percentage >= 75) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const isPlanExpiring = (expirationDate: string) => {
    const expiration = new Date(expirationDate);
    const now = new Date();
    const daysUntilExpiration = Math.ceil((expiration.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiration <= 7 && daysUntilExpiration > 0;
  };

  const getDaysUntilExpiration = (expirationDate: string) => {
    const expiration = new Date(expirationDate);
    const now = new Date();
    return Math.ceil((expiration.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return (
      <BusinessLayout
        title="Usage"
        subtitle="Monitor your plan usage and limits"
        className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
      >
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex items-center space-x-2">
            <RefreshCw className="h-4 w-4 animate-spin text-blue-500" />
            <span className="text-slate-400">Loading usage data...</span>
          </div>
        </div>
      </BusinessLayout>
    );
  }

  if (error) {
    return (
      <BusinessLayout
        title="Usage"
        subtitle="Monitor your plan usage and limits"
        className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
      >
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-800">Error Loading Usage Data</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={fetchWorkspaceUsage} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </BusinessLayout>
    );
  }

  if (!workspaceUsage) {
    return (
      <BusinessLayout
        title="Usage"
        subtitle="Monitor your plan usage and limits"
        className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
      >
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-slate-600">No usage data available</p>
          </CardContent>
        </Card>
      </BusinessLayout>
    );
  }

  const messagesPercentage = getUsagePercentage(workspaceUsage.messages, workspaceUsage.messages_limit);
  const copilotsPercentage = getUsagePercentage(workspaceUsage.copilots_number, workspaceUsage.copilots_limit);
  const knowledgeBasePercentage = getUsagePercentage(workspaceUsage.knowledge_base_size, workspaceUsage.knowledge_base_size_limit);
  const daysUntilExpiration = getDaysUntilExpiration(workspaceUsage.plan_expiration);

  return (
    <BusinessLayout
      title="Usage"
      subtitle="Monitor your plan usage and limits"
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Usage & Limits</h1>
            <p className="text-slate-400">Monitor your current plan usage and limits</p>
          </div>
          <Button onClick={fetchWorkspaceUsage} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Plan Info Card */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Crown className="h-6 w-6 text-yellow-500" />
                <div>
                  {/* <CardTitle className="text-white">{workspaceUsage.plan.name} Plan</CardTitle> */}
                  <CardDescription className="text-slate-400">
                    {workspaceUsage.profile.name} • {workspaceUsage.profile.email}
                  </CardDescription>
                </div>
              </div>
              <Badge 
                variant={isPlanExpiring(workspaceUsage.plan_expiration) ? "destructive" : "secondary"}
                className={isPlanExpiring(workspaceUsage.plan_expiration) ? "bg-red-600" : "bg-slate-600"}
              >
                {daysUntilExpiration > 0 
                  ? `${daysUntilExpiration} days left` 
                  : daysUntilExpiration === 0 
                    ? "Expires today" 
                    : "Expired"
                }
              </Badge>
            </div>
          </CardHeader>
        </Card>

        {/* Usage Overview Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Messages Usage */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-blue-500" />
                  <CardTitle className="text-white text-sm">Messages</CardTitle>
                </div>
                <span className={`text-sm font-medium ${getUsageColor(messagesPercentage)}`}>
                  {formatNumber(workspaceUsage.messages)} / {formatNumber(workspaceUsage.messages_limit)}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress 
                value={messagesPercentage} 
                className="h-2 mb-2"
              />
              <p className="text-xs text-slate-400">
                {messagesPercentage.toFixed(1)}% of your monthly limit
              </p>
            </CardContent>
          </Card>

          {/* Copilots Usage */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bot className="h-5 w-5 text-green-500" />
                  <CardTitle className="text-white text-sm">Copilots</CardTitle>
                </div>
                <span className={`text-sm font-medium ${getUsageColor(copilotsPercentage)}`}>
                  {workspaceUsage.copilots_number} / {workspaceUsage.copilots_limit}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress 
                value={copilotsPercentage} 
                className="h-2 mb-2"
              />
              <p className="text-xs text-slate-400">
                {copilotsPercentage.toFixed(1)}% of your plan limit
              </p>
            </CardContent>
          </Card>

          {/* Knowledge Base Usage */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Database className="h-5 w-5 text-purple-500" />
                  <CardTitle className="text-white text-sm">Knowledge Base</CardTitle>
                </div>
                <span className={`text-sm font-medium ${getUsageColor(knowledgeBasePercentage)}`}>
                  {formatNumber(workspaceUsage.knowledge_base_size)} / {formatNumber(workspaceUsage.knowledge_base_size_limit)}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress 
                value={knowledgeBasePercentage} 
                className="h-2 mb-2"
              />
              <p className="text-xs text-slate-400">
                {knowledgeBasePercentage.toFixed(1)}% of your storage limit
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Channels & Features */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Available Channels</CardTitle>
            <CardDescription className="text-slate-400">
              Channels available in your current plan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {workspaceUsage.channels.map((channel) => (
                <Badge key={channel} variant="secondary" className="bg-slate-700 text-slate-300">
                  {channel}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Analytics Chart */}
        <ConversationsChart />
      </div>
    </BusinessLayout>
  );
}