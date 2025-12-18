"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Bot, 
  MoreVertical, 
  MessageSquare, 
  Activity, 
  ShieldAlert, 
  Settings, 
  Trash2,
  BarChart3,
  Cpu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BusinessLayout } from "@/components/business";
import { createCopilot } from "@/app/lib/api";
import { deleteCopilot, getAllCopilots, saveCopilotConfig } from "@/app/(pages)/dashboard/[b_id]/copilots/[id]/agent-settings/actions";
import { AgentConfig, WorkspaceUsageType } from "@/app/lib/types/businessConfig.types";
import { ApiResponseType } from "@/app/lib/api/response";
import { CreateCopilotModal, UpgradeModal } from "./components";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUserStore } from "@/app/lib/states/UserState";
import { createCopilotConfigToDB } from "@/app/lib/business/createAgentConfig";

interface CopilotData {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  lastUpdated: string;
  config: AgentConfig;
  stats: {
    messages: number;
  };
}

export default function CopilotsPage() {
  const { b_id } = useParams() as { b_id: string };
  const router = useRouter();
  const [copilots, setCopilots] = useState<CopilotData[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [deletingCopilot, setDeletingCopilot] = useState<string | null>(null);
  
  const { workspaceUsage, refreshUsage } = useUserStore();

  useEffect(() => {
    fetchCopilots();
  }, [b_id]);

  const fetchCopilots = async () => {
    try {
      setLoading(true);
      const response: ApiResponseType<CopilotData[]> = await getAllCopilots(b_id);
      if (response.success && response.data) {
        setCopilots(response.data);
      } else {
        setCopilots([]);
      }
    } catch (error) {
      console.error('Failed fetch copilots:', error);
      setCopilots([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCopilot = async (copilotId: string) => {
    if (!confirm('Are you sure you want to delete this copilot? This action cannot be undone.')) {
      return;
    }

    try {
      setDeletingCopilot(copilotId);
      
      const response = await deleteCopilot(copilotId);
      
      if (response.success) {
        // Refresh the copilots list and user usage
        await fetchCopilots();
        await refreshUsage();
      } else {
        alert('Failed to delete copilot: ' + response.error);
      }
    } catch (error) {
      console.error('Failed to delete copilot:', error);
      alert('Failed to delete copilot. Please try again.');
    } finally {
      setDeletingCopilot(null);
    }
  };

  const handleCreateCopilot = async (copilotData: any): Promise<string | null> => {
    try {
      setCreating(true);
      if (workspaceUsage && workspaceUsage.copilots_number >= workspaceUsage.copilots_limit) {
        setShowUpgradeModal(true);
        throw new Error('Copilot limit reached');
      }
      
      const config: AgentConfig = {
        copilotName: copilotData.name,
        languagePreference: copilotData.language_preference,
        useEmojis: copilotData.useEmojis,
        isActive: true
      };

      const response = await createCopilotConfigToDB(b_id, config);
      
      if (response.success && response.copilotId) {
        await refreshUsage(); // Update usage after creation
        router.push(`/dashboard/${b_id}/copilots/${response.copilotId}/agent-settings`);
        return response.copilotId;
      }
      throw new Error(response.error || 'Failed to create copilot');
    } catch (error) {
      console.error('Failed to create copilot:', error);
      throw error;
    } finally {
      setCreating(false);
    }
  };

  const handleCreateClick = () => {
    if (workspaceUsage && workspaceUsage.copilots_number >= workspaceUsage.copilots_limit) {
      setShowUpgradeModal(true);
    } else {
      setShowCreateForm(true);
    }
  };



  if (loading) {
    return (
      <BusinessLayout title="Copilots" subtitle="Loading Agent Registry..." className="bg-slate-950 min-h-screen">
        <div className="flex flex-col items-center justify-center h-96">
          <div className="relative">
             <div className="w-12 h-12 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
             </div>
          </div>
          <p className="mt-4 text-slate-500 font-mono text-sm animate-pulse">INITIALIZING_DATA_STREAM...</p>
        </div>
      </BusinessLayout>
    );
  }

  return (
    <BusinessLayout
      title="Copilots"
      subtitle="Manage your autonomous agents"
      className="bg-slate-950 min-h-screen font-sans text-slate-400"
    >
      <div className="max-w-7xl mx-auto space-y-8 p-8 relative z-10">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* --- HEADER ACTIONS & USAGE --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-1">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Bot className="text-indigo-500" size={24} />
              Copilot Registry
            </h1>
            <p className="text-slate-400 mt-1">Configure and monitor your AI workforce.</p>
          </div>

          <div className="flex items-center gap-6 w-full md:w-auto">
            {/* Usage Meter */}
            {workspaceUsage && (
              <div className="hidden md:flex flex-col items-end mr-4">
                <div className="flex items-center gap-2 text-xs font-mono mb-1.5">
                  <span className="text-slate-500">RESOURCE_USAGE</span>
                  <span className={`${workspaceUsage.copilots_number >= workspaceUsage.copilots_limit ? 'text-red-400' : 'text-emerald-400'}`}>
                    {workspaceUsage.copilots_number} / {workspaceUsage.copilots_limit}
                  </span>
                </div>
                <div className="w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${workspaceUsage.copilots_number >= workspaceUsage.copilots_limit ? 'bg-red-500' : 'bg-indigo-500'}`}
                    style={{ width: `${Math.min((workspaceUsage.copilots_number / workspaceUsage.copilots_limit) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}

            <Button
              onClick={handleCreateClick}
              disabled={creating}
              className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all border border-indigo-500/50"
            >
              <Plus className="w-4 h-4 mr-2" />
              Deploy Agent
            </Button>
          </div>
        </div>

        {/* --- COPILOTS GRID --- */}
        {copilots.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {copilots.map((copilot) => (
              <motion.div
                key={copilot.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300"
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${copilot.config.isActive ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
                      <Bot size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg leading-tight group-hover:text-indigo-200 transition-colors">
                        {copilot.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${copilot.config.isActive ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-600'}`} />
                        <span className="text-xs font-mono text-slate-500 uppercase">
                          {copilot.config.isActive ? 'ONLINE' : 'OFFLINE'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="text-slate-500 hover:text-white transition-colors p-1">
                        <MoreVertical size={18} />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-slate-900 border-slate-800 text-slate-300">
                      <DropdownMenuItem onClick={() => router.push(`/dashboard/${b_id}/copilots/${copilot.id}/agent-settings`)}>
                        <Settings className="w-4 h-4 mr-2" /> Configure
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => router.push(`/dashboard/${b_id}/copilots/${copilot.id}/analytics`)}>
                        <BarChart3 className="w-4 h-4 mr-2" /> Analytics
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleDeleteCopilot(copilot.id)}
                        className="text-red-400 focus:text-red-300 focus:bg-red-900/20"
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6 p-3 bg-slate-950/50 rounded-lg border border-slate-800/50">
                   <div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Messages</div>
                      <div className="text-white font-mono text-lg">{copilot.stats?.messages || 0}</div>
                   </div>
                   <div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Language</div>
                      <div className="text-white text-sm truncate">{copilot.config.languagePreference || 'Auto'}</div>
                   </div>
                </div>

                {/* Footer / Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                   <div className="text-xs text-slate-600 font-mono">ID: {copilot.id.substring(0, 8)}...</div>
                   
                   <button 
                     onClick={() => router.push(`/dashboard/${b_id}/copilots/${copilot.id}/agent-settings`)}
                     className="text-sm font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                   >
                     Manage <Settings size={14} />
                   </button>
                </div>

                {/* Loading Overlay for Deletion */}
                {deletingCopilot === copilot.id && (
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[2px] z-10 flex items-center justify-center rounded-xl">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-6 h-6 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
                      <span className="text-xs text-red-400 font-mono">DELETING...</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          /* --- EMPTY STATE --- */
          <div className="flex flex-col items-center justify-center py-24 px-4 bg-slate-900/20 border border-dashed border-slate-800 rounded-2xl">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-slate-800">
              <Cpu size={32} className="text-slate-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No Agents Deployed</h3>
            <p className="text-slate-500 text-center max-w-md mb-8">
              Initialize your first AI Copilot to start automating customer interactions.
            </p>
            <Button
              onClick={handleCreateClick}
              className="bg-indigo-600 hover:bg-indigo-500 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Initialize System
            </Button>
          </div>
        )}

        {/* --- MODALS --- */}
        <CreateCopilotModal
          isOpen={showCreateForm}
          onClose={() => setShowCreateForm(false)}
          onCreate={handleCreateCopilot}
          loading={creating}
        />

        {workspaceUsage && (
          <UpgradeModal
            isOpen={showUpgradeModal}
            onClose={() => setShowUpgradeModal(false)}
            currentUsage={workspaceUsage}
          />
        )}
      </div>
    </BusinessLayout>
  );
}