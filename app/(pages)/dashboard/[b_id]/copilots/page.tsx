"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { BusinessLayout } from "@/components/business";
import { createCopilot, getAllCopilots, saveCopilotConfig, deleteCopilot, getWorkspaceUsage } from "@/app/lib/api";
import { AgentConfig } from "@/app/lib/types/businessConfig.types";
import { ApiResponseType } from "@/app/lib/api/response";
import { CopilotCard, CreateCopilotModal, EmptyState, UpgradeModal } from "./components";

interface CopilotData {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  lastUpdated: string;
  config: AgentConfig;
  stats: {
    messages: number; // Only message count
  };
}

interface UserUsage {
  copilots_number: number;
  copilots_limit: number;
  messages: number;
  messages_limit: number;
  plan_name: string;
}

export default function CopilotsPage() {
  const { b_id } = useParams() as { b_id: string };
  const router = useRouter();
  const [copilots, setCopilots] = useState<CopilotData[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [userUsage, setUserUsage] = useState<UserUsage | null>(null);
  const [deletingCopilot, setDeletingCopilot] = useState<string | null>(null);

  useEffect(() => {
    fetchCopilots();
    fetchUserUsage();
  }, [b_id]);

  const fetchCopilots = async () => {
    try {
      setLoading(true);
      
      // Fetch all copilots for this business
      const response: ApiResponseType<CopilotData[]> = await getAllCopilots(b_id);
      
      if (response.success && response.data) {
        setCopilots(response.data);
      } else {
        // No copilots found, show empty state
        setCopilots([]);
      }
    } catch (error) {
      console.error('Failed to fetch copilots:', error);
      setCopilots([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserUsage = async () => {
    try {
      // Get user ID from business
      const response = await fetch(`/api/business/user/${b_id}`);
      const data = await response.json();
      
      if (data.success && data.data) {
        const usageResponse = await getWorkspaceUsage(b_id);
        if (usageResponse.success && usageResponse.data) {
          setUserUsage(usageResponse.data);
        }
      }
    } catch (error) {
      console.error('Failed to fetch user usage:', error);
    }
  };

  const handleCreateCopilot = async (copilotData: any) => {
    try {
      setCreating(true);
      
      // Check if user has reached copilot limit
      if (userUsage && userUsage.copilots_number >= userUsage.copilots_limit) {
        setShowUpgradeModal(true);
        return;
      }
      
      const config: AgentConfig = {
        copilotName: copilotData.name,
        personality: copilotData.personality,
        languagePreference: copilotData.language_preference,
        taskDescription: copilotData.task_description,
        useEmojis: copilotData.useEmojis,
        isActive: true,
        rules: copilotData.rules
      };

      const response: ApiResponseType<any> = await createCopilot(b_id, config);
      
      if (response.success) {
        // Refresh the copilots list and user usage
        await fetchCopilots();
        await fetchUserUsage();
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

      const response = await saveCopilotConfig(copilotId, updatedConfig);
      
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
        await fetchUserUsage();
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

  const handleViewAnalytics = (copilotId: string) => {
    router.push(`/dashboard/${b_id}/copilots/${copilotId}/analytics`);
  };

  const handleCreateClick = () => {
    // Check if user has reached copilot limit
    if (userUsage && userUsage.copilots_number >= userUsage.copilots_limit) {
      setShowUpgradeModal(true);
    } else {
      setShowCreateForm(true);
    }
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
            {userUsage && (
              <p className="text-sm text-slate-500 mt-1">
                {userUsage.copilots_number}/{userUsage.copilots_limit} copilots used on {userUsage.plan_name} plan
              </p>
            )}
          </div>
          <Button
            onClick={handleCreateClick}
            className="bg-blue-600 hover:bg-blue-700 text-white"
            disabled={creating}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Copilot
          </Button>
        </div>

        {/* Copilots Grid */}
        {copilots.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {copilots.map((copilot) => (
              <CopilotCard
                key={copilot.id}
                copilot={copilot}
                onToggleStatus={handleToggleStatus}
                onEdit={handleEditCopilot}
                onDelete={handleDeleteCopilot}
                onViewAnalytics={handleViewAnalytics}
                isDeleting={deletingCopilot === copilot.id}
              />
            ))}
          </div>
        ) : (
          <EmptyState onCreateCopilot={handleCreateClick} />
        )}

        {/* Create Copilot Modal */}
        <CreateCopilotModal
          isOpen={showCreateForm}
          onClose={() => setShowCreateForm(false)}
          onCreate={handleCreateCopilot}
          loading={creating}
        />

        {/* Upgrade Modal */}
        {userUsage && (
          <UpgradeModal
            isOpen={showUpgradeModal}
            onClose={() => setShowUpgradeModal(false)}
            currentPlan={userUsage.plan_name}
            currentLimit={userUsage.copilots_limit}
            currentUsage={userUsage.copilots_number}
          />
        )}
      </div>
    </BusinessLayout>
  );
}
