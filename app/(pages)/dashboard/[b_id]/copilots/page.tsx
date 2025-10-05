"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { BusinessLayout } from "@/components/business";
import { getCopilotConfig, saveCopilotConfig } from "@/app/lib/api";
import { AgentConfig } from "@/app/lib/types/businessConfig.types";
import { ApiResponseType } from "@/app/lib/api/response";
import { CopilotCard, CreateCopilotModal, EmptyState } from "./components";

interface CopilotData {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  lastUpdated: string;
  config: AgentConfig;
  stats: {
    conversations: number;
    users: number;
    satisfaction: number;
  };
}

export default function CopilotsPage() {
  const { b_id } = useParams() as { b_id: string };
  const router = useRouter();
  const [copilots, setCopilots] = useState<CopilotData[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);


  useEffect(() => {
    fetchCopilots();
  }, [b_id]);

  const fetchCopilots = async () => {
    try {
      setLoading(true);
      
      // Fetch existing copilot configuration
      const response: ApiResponseType<AgentConfig> = await getCopilotConfig(b_id);
      
      if (response.success && response.data) {
        // Convert existing config to copilot data
        const existingCopilot: CopilotData = {
          id: b_id,
          name: response.data.copilotName || 'My Copilot',
          description: 'AI-powered customer service assistant',
          status: response.data.isActive ? 'active' : 'inactive',
          lastUpdated: new Date().toISOString(),
          config: response.data,
          stats: {
            conversations: Math.floor(Math.random() * 1000),
            users: Math.floor(Math.random() * 500),
            satisfaction: Math.floor(Math.random() * 20) + 80
          }
        };
        
        setCopilots([existingCopilot]);
      } else {
        // No existing copilot, show empty state
        setCopilots([]);
      }
    } catch (error) {
      console.error('Failed to fetch copilots:', error);
      setCopilots([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCopilot = async (copilotData: any) => {
    try {
      setCreating(true);
      
      const config: AgentConfig = {
        copilotName: copilotData.name,
        personality: copilotData.personality,
        languagePreference: copilotData.language_preference,
        taskDescription: copilotData.task_description,
        useEmojis: copilotData.useEmojis,
        isActive: true,
        rules: copilotData.rules
      };

      const response: ApiResponseType<any> = await saveCopilotConfig(b_id, config);
      
      if (response.success) {
        // Refresh the copilots list
        await fetchCopilots();
        setShowCreateForm(false);
      }
    } catch (error) {
      console.error('Failed to create copilot:', error);
    } finally {
      setCreating(false);
    }
  };

  const handleToggleStatus = async (copilotId: string, currentStatus: string) => {
    try {
      const copilot = copilots.find(c => c.id === copilotId);
      if (!copilot) return;

      const updatedConfig = {
        ...copilot.config,
        isActive: currentStatus === 'inactive'
      };

      const response = await saveCopilotConfig(b_id, updatedConfig);
      
      if (response.success) {
        await fetchCopilots();
      }
    } catch (error) {
      console.error('Failed to toggle copilot status:', error);
    }
  };

  const handleEditCopilot = (copilotId: string) => {
    router.push(`/dashboard/${b_id}/copilots/${copilotId}/agent-settings`);
  };

  const handleDeleteCopilot = (copilotId: string) => {
    // TODO: Implement delete functionality
    console.log('Delete copilot:', copilotId);
  };

  const handleViewAnalytics = (copilotId: string) => {
    router.push(`/dashboard/${b_id}/copilots/${copilotId}/analytics`);
  };


  if (loading) {
    return (
      <BusinessLayout
        title="Copilots"
        subtitle="Manage your AI assistants"
        className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-400">Loading copilots...</p>
            </div>
          </div>
        </div>
      </BusinessLayout>
    );
  }

  return (
    <BusinessLayout
      title="Copilots"
      subtitle="Manage your AI assistants"
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Actions */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">AI Copilots</h1>
            <p className="text-slate-400">Create and manage your AI customer service assistants</p>
          </div>
          <Button
            onClick={() => setShowCreateForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Copilot
          </Button>
        </div>

        {/* Copilots Grid */}
        {copilots.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {copilots.map((copilot) => (
              <CopilotCard
                key={copilot.id}
                copilot={copilot}
                onToggleStatus={handleToggleStatus}
                onEdit={handleEditCopilot}
                onDelete={handleDeleteCopilot}
                onViewAnalytics={handleViewAnalytics}
              />
            ))}
          </div>
        ) : (
          <EmptyState onCreateCopilot={() => setShowCreateForm(true)} />
        )}

        {/* Create Copilot Modal */}
        <CreateCopilotModal
          isOpen={showCreateForm}
          onClose={() => setShowCreateForm(false)}
          onCreate={handleCreateCopilot}
          loading={creating}
        />
      </div>
    </BusinessLayout>
  );
}
