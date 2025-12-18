"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  RefreshCw, 
  MessageSquare, 
  Bot, 
  Database, 
  Crown, 
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BusinessLayout } from '@/components/business';
import { useUserStore } from "@/app/lib/states/UserState";
import ConversationsChart from "@/components/ConversationsChart";

export default function UsagePage() {
  const { b_id } = useParams() as { b_id: string };
  const { workspaceUsage, isInitialized, refreshUsage } = useUserStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
     if (isInitialized && !workspaceUsage) {
        refreshUsage();
     }
  }, [b_id, isInitialized]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshUsage();
    setRefreshing(false);
  };

  // Helper Utils
  const formatNumber = (num: number) => new Intl.NumberFormat().format(num);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getUsagePercentage = (used: number, limit: number) => {
    if (limit === 0) return 0;
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-400';
    if (percentage >= 75) return 'text-yellow-400';
    return 'text-emerald-400';
  };
  
  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-indigo-500';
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

  // Loading State
  if (!isInitialized) {
    return (
      <BusinessLayout title="Usage Telemetry" subtitle="Loading metrics..." className="bg-slate-950 min-h-screen">
        <div className="flex flex-col items-center justify-center h-96">
           <div className="w-10 h-10 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4" />
           <p className="text-slate-500 font-mono text-xs animate-pulse">SYNCING_USAGE_DATA...</p>
        </div>
      </BusinessLayout>
    );
  }

  // Error State
  if (isInitialized && !workspaceUsage) {
    return (
      <BusinessLayout title="System Error" subtitle="Failed to load telemetry" className="bg-slate-950 min-h-screen">
        <Card className="bg-red-950/20 border-red-900/50 max-w-2xl mx-auto mt-10">
          <CardHeader>
            <CardTitle className="text-red-400 flex items-center gap-2">
              <AlertTriangle size={20} /> Error Loading Usage Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-300/80 mb-6">Could not retrieve workspace metrics.</p>
            <Button onClick={handleRefresh} variant="outline" className="border-red-800 text-red-400 hover:bg-red-950">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry Connection
            </Button>
          </CardContent>
        </Card>
      </BusinessLayout>
    );
  }

  if (!workspaceUsage) return null;

  const messagesPct = getUsagePercentage(workspaceUsage.messages, workspaceUsage.messages_limit);
  const copilotsPct = getUsagePercentage(workspaceUsage.copilots_number, workspaceUsage.copilots_limit);
  const knowledgePct = getUsagePercentage(workspaceUsage.knowledge_base_size, workspaceUsage.knowledge_base_size_limit);
  const daysLeft = getDaysUntilExpiration(workspaceUsage.plan_expiration);

  return (
    <BusinessLayout
      title="Usage & Limits"
      subtitle="Resource monitoring and plan management"
      className="bg-slate-950 min-h-screen font-sans text-slate-400"
    >
      <div className="max-w-7xl mx-auto p-8 space-y-8 relative z-10">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* 1. PLAN STATUS CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-slate-900/50 border border-slate-800 backdrop-blur-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />
             
             <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider">Current Subscription</div>
                      <div className="text-2xl font-bold text-white flex items-center gap-2">
                         {workspaceUsage.plan_name} <Crown size={18} className="text-indigo-500" />
                      </div>
                   </div>
                   
                   {/* Status Badge */}
                   <div className={`px-3 py-1 rounded-full border text-xs font-medium flex items-center gap-2
                      ${isPlanExpiring(workspaceUsage.plan_expiration) 
                        ? "bg-red-500/10 border-red-500/20 text-red-400" 
                        : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"}
                   `}>
                      <div className={`w-1.5 h-1.5 rounded-full ${isPlanExpiring(workspaceUsage.plan_expiration) ? "bg-red-500 animate-pulse" : "bg-emerald-500"}`} />
                      {daysLeft > 0 ? `${daysLeft} Days Remaining` : "Plan Expired"}
                   </div>
                </div>
             </CardHeader>
             
             <CardContent>
                <div className="flex items-center gap-4 text-sm mt-2 p-3 bg-slate-950/50 rounded-lg border border-slate-800/50 w-fit">
                   <CreditCard size={14} className="text-slate-500" />
                   <span>Renews on <span className="text-white font-mono">{formatDate(workspaceUsage.plan_expiration)}</span></span>
                </div>
             </CardContent>
          </Card>

          {/* Quick Upgrade CTA */}
          {/* <Card className="bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-indigo-500/20 flex flex-col justify-center items-center text-center p-6">
             <Zap size={32} className="text-indigo-400 mb-3" />
             <h3 className="text-white font-bold mb-1">Need more power?</h3>
             <p className="text-sm text-slate-400 mb-4">Scale your resource limits instantly.</p>
             <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white">Upgrade Plan</Button>
          </Card> */}
        </div>

        {/* 2. RESOURCE MONITORS */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Messages */}
          <ResourceCard 
            title="Message Throughput"
            icon={MessageSquare}
            color="blue"
            used={workspaceUsage.messages}
            limit={workspaceUsage.messages_limit}
            percentage={messagesPct}
            unit="msgs"
          />

          {/* Copilots */}
          <ResourceCard 
            title="Active Copilots"
            icon={Bot}
            color="green"
            used={workspaceUsage.copilots_number}
            limit={workspaceUsage.copilots_limit}
            percentage={copilotsPct}
            unit="agents"
          />

          {/* Storage */}
          <ResourceCard 
            title="Knowledge Base"
            icon={Database}
            color="purple"
            used={workspaceUsage.knowledge_base_size}
            limit={workspaceUsage.knowledge_base_size_limit}
            percentage={knowledgePct}
            unit="MB"
          />
        </div>

        {/* 3. CHANNEL MATRIX & CHART */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           
           {/* Enabled Channels */}
           {/* <Card className="bg-slate-900/50 border border-slate-800 backdrop-blur-sm lg:col-span-1">
              <CardHeader>
                 <CardTitle className="text-sm text-slate-400 uppercase tracking-wider font-mono">Active Channels</CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="space-y-3">
                    {workspaceUsage.channels.map((channel) => (
                       <div key={channel} className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                          <span className="text-white text-sm capitalize">{channel}</span>
                          <CheckCircle2 size={16} className="text-emerald-500" />
                       </div>
                    ))}
                    {workspaceUsage.channels.length === 0 && (
                       <div className="text-sm text-slate-500 italic">No channels connected.</div>
                    )}
                 </div>
              </CardContent>
           </Card> */}

           {/* Analytics Chart */}
           {/* <div className="lg:col-span-2">
              <ConversationsChart />
           </div> */}
        </div>

      </div>
    </BusinessLayout>
  );
}

// --- SUB-COMPONENT: Resource Card ---
function ResourceCard({ title, icon: Icon, color, used, limit, percentage, unit }: any) {
  // Determine color classes based on usage load
  const isCritical = percentage >= 90;
  const isWarning = percentage >= 75;
  
  const barColor = isCritical ? 'bg-red-500' : isWarning ? 'bg-amber-500' : 'bg-indigo-500';
  const textColor = isCritical ? 'text-red-400' : isWarning ? 'text-amber-400' : 'text-white';
  const glowColor = isCritical ? 'shadow-red-900/20' : 'shadow-indigo-900/20';

  return (
    <Card className={`bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:border-slate-700 transition-colors shadow-lg ${glowColor}`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-md bg-slate-800 text-slate-400`}>
               <Icon size={16} />
            </div>
            <span className="text-sm font-medium text-slate-300">{title}</span>
          </div>
          <span className={`text-xs font-mono ${textColor}`}>
            {percentage.toFixed(1)}%
          </span>
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Usage Numbers */}
        <div className="flex items-baseline gap-1 mb-3">
           <span className={`text-2xl font-bold font-mono ${textColor}`}>
             {new Intl.NumberFormat().format(used)}
           </span>
           <span className="text-sm text-slate-500">
             / {new Intl.NumberFormat().format(limit)} {unit}
           </span>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
           <motion.div 
             initial={{ width: 0 }}
             animate={{ width: `${percentage}%` }}
             transition={{ duration: 1, ease: "circOut" }}
             className={`h-full rounded-full ${barColor}`}
           />
        </div>
      </CardContent>
    </Card>
  );
}