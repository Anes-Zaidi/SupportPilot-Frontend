"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { 
  Zap, 
  Plus, 
  Server,
  ShieldCheck,
  Lock,
  ArrowRight,
  ArrowLeftRight,
  Webhook,
  FileJson,
  Globe
} from "lucide-react";
import { BusinessLayout } from "@/components/business";
import { Button } from "@/components/ui/button";
import { getActions, createAction, updateAction, deleteAction, executeAction } from "./actions"; 
import { CopilotActionRow  } from "./local_types";
import { ActionCard , CreateActionModal  } from "./components";
import { cn } from "@/app/lib/utils"; 
import { useUserStore } from "@/app/lib/states/UserState";
import { TestResultsModal } from "./TestResultsModal";
import { generateDummyPayload } from "./utils";


const generateMockPayload = (name: string, inputs: any[], method: string = 'POST') => {
  const args: Record<string, any> = {};
  
  if (Array.isArray(inputs)) {
    inputs.forEach(input => {
      // Generate mock data based on input type
      if (input.type === 'number') args[input.name] = 101;
      else if (input.type === 'boolean') args[input.name] = true;
      else if (input.name.toLowerCase().includes('email')) args[input.name] = "example@acme.com";
      else if (input.name.toLowerCase().includes('id')) args[input.name] = "8823";
      else args[input.name] = "sample_text";
    });
  }

  // Handle GET requests: Return a URL Query String
  if (method.toUpperCase() === 'GET') {
    const params = new URLSearchParams(args as any).toString();
    return `GET /api/your-route?${params}`;
  }

  // Handle POST/PUT/PATCH: Return JSON Body
  return JSON.stringify({
    action: name || "action_name",
    args: args
  }, null, 2);
};

export default function ActionsPage() {
  const { b_id, id } = useParams() as { b_id: string; id: string };
  const [actions, setActions] = useState<CopilotActionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUsage, setCurrentUsage] = useState(0);
  
  // State for modals & Docs
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingAction, setEditingAction] = useState<CopilotActionRow | null>(null);
  const [saving, setSaving] = useState(false);
  const [docTab, setDocTab] = useState<'GET' | 'POST'>('POST'); // For the documentation example
  
  // Test modal state
  const [testModalOpen, setTestModalOpen] = useState(false);
  const [testingActionId, setTestingActionId] = useState<number | null>(null);
  const [testingActionName, setTestingActionName] = useState("");
  const [testingActionState, setTestingActionState] = useState<string | undefined>();
  const [testResult, setTestResult] = useState<any>(null);
  const [isTesting, setIsTesting] = useState(false);
  
  // Rate limiting for tests (5 second cooldown)
  const testCooldowns = useRef<Map<number, number>>(new Map());
  const COOLDOWN_MS = 5000; // 5 seconds
  
  const { workspaceUsage, refreshUsage } = useUserStore();
  const usageLimit = workspaceUsage?.actions_limit || 10;

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const actionsData = await getActions(Number(id));
        setActions(actionsData);
        setCurrentUsage(actionsData.length);
      } catch (err) {
        console.error("Failed to load actions data", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [b_id, id]);

  const canTestAction = (actionId: number): boolean => {
    const lastTest = testCooldowns.current.get(actionId) || 0;
    const now = Date.now();
    return now - lastTest > COOLDOWN_MS;
  };

  const handleTestAction = async (action: CopilotActionRow) => {
    if (!canTestAction(action.id)) {
      const remainingSeconds = Math.ceil((COOLDOWN_MS - (Date.now() - (testCooldowns.current.get(action.id) || 0))) / 1000);
      alert(`Please wait ${remainingSeconds} seconds before testing again.`);
      return;
    }

    // Generate dummy test inputs
    const testInputs = generateDummyPayload(action.inputs || []);

    setTestingActionId(action.id);
    setTestingActionName(action.name);
    setTestingActionState(undefined);
    setTestResult(null);
    setIsTesting(true);
    setTestModalOpen(true);

    try {
      const result = await executeAction({
        action_id: action.id,
        action_type: action.action_type,
        configuration: action.configuration as any,
        test_inputs: testInputs,
        inputs: testInputs,
      });

      testCooldowns.current.set(action.id, Date.now());

      if (result.success && result.data) {
        setTestResult(result.data);
        setTestingActionState(result.data.success ? "Active" : "Error");
      } else {
        setTestResult({ success: false, error_message: result.error || "Test failed" });
        setTestingActionState("Error");
      }
    } catch (err) {
      console.error("Test execution failed", err);
      setTestResult({ success: false, error_message: String(err) });
      setTestingActionState("Error");
    } finally {
      setIsTesting(false);
    }
  };

  const handleCreateAction = async (draft: Partial<CopilotActionRow>) => {
    setSaving(true);
    try {
      const created = await createAction({
        workspaceId: Number(b_id),
        copilotId: Number(id),
        name: draft.name!,
        description: draft.description!,
        action_type: draft.action_type!,
        // Ensure configuration stores the method if your schema supports it
        configuration: draft.configuration, 
        inputs: draft.inputs as any,
      });
      setActions((prev) => [created, ...prev]);
      setCurrentUsage((prev) => prev + 1);
      
      await refreshUsage();
      setIsCreateModalOpen(false);
      
      // Auto-test the newly created action
      setTimeout(() => {
        handleTestAction(created);
      }, 500);
    } catch (err) {
      console.error("Failed to create action", err);
      alert("Failed to create action. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateAction = async (draft: Partial<CopilotActionRow>) => {
    if (!editingAction) return;
    setSaving(true);
    try {
      const updated = await updateAction(editingAction.id, {
        workspaceId: Number(b_id),
        copilotId: Number(id),
        name: draft.name!,
        description: draft.description!,
        action_type: draft.action_type!,
        configuration: draft.configuration,
        inputs: draft.inputs as any,
      });
      
      setActions((prev) => prev.map(a => a.id === updated.id ? updated : a));
      setEditingAction(null);
      
      // Auto-test the updated action
      setTimeout(() => {
        handleTestAction(updated);
      }, 500);
    } catch (err) {
      console.error("Failed to update action", err);
      alert("Failed to update action. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAction = async (actionId: number) => {
    if(confirm("Are you sure? This will break any workflows dependent on this action.")) {
       try {
           await deleteAction(actionId);
           setActions(actions.filter(a => a.id !== actionId));
           setCurrentUsage(prev => prev - 1);
           await refreshUsage();
       } catch (err) {
           console.error("Failed to delete action", err);
           alert("Failed to delete action.");
       }
    }
  };

  if (loading) {
    return (
      <BusinessLayout title="Actions" subtitle="Loading registry..." className="bg-slate-950 min-h-screen">
         <div className="flex flex-col items-center justify-center h-96">
            <div className="w-10 h-10 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4" />
            <p className="text-slate-500 font-mono text-xs">SYNCING_REGISTRY...</p>
         </div>
      </BusinessLayout>
    );
  }

  return (
    <BusinessLayout
      title="Copilot Actions"
      subtitle="External Capability Definitions"
      breadcrumbs={[{ label: "Dashboard", href: `/dashboard/${b_id}` }, { label: "Actions" }]}
      className="bg-slate-950 min-h-screen font-sans text-slate-400 p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none h-screen" />

        {/* --- HEADER & USAGE --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
             <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
               <Zap className="text-yellow-400 fill-yellow-400/20" size={24} />
               Action Registry
             </h1>
             <p className="text-slate-400 mt-1 max-w-lg">
               Extend your Copilot's capabilities by connecting it to external tools and APIs.
             </p>
          </div>

          <div className="flex items-center gap-6 w-full md:w-auto">
             <div className="hidden md:flex flex-col items-end">
                <div className="flex items-center gap-2 text-xs font-mono mb-1.5">
                   <span className="text-slate-500">SLOTS_USED</span>
                   <span className={currentUsage >= usageLimit ? "text-red-400" : "text-indigo-400"}>
                      {currentUsage} / {usageLimit}
                   </span>
                </div>
                <div className="w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                   <div 
                     className={`h-full rounded-full ${currentUsage >= usageLimit ? "bg-red-500" : "bg-indigo-500"}`}
                     style={{ width: `${(currentUsage / usageLimit) * 100}%` }}
                   />
                </div>
             </div>

             <Button 
               onClick={() => setIsCreateModalOpen(true)}
               disabled={currentUsage >= usageLimit}
               className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] border border-indigo-500/50 transition-all"
             >
               <Plus className="w-4 h-4 mr-2" /> New Action
             </Button>
          </div>
        </div>

        {/* --- ACTION GRID --- */}
        {actions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 px-4 bg-slate-900/20 border border-dashed border-slate-800 rounded-2xl">
             <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-slate-800">
                <Server size={32} className="text-slate-600" />
             </div>
             <h3 className="text-xl font-bold text-white mb-2">No Capabilities Defined</h3>
             <p className="text-slate-500 text-center max-w-md mb-8 text-sm">
               Your Copilot is currently isolated. Connect it to your backend Webhooks to enable real-world capabilities.
             </p>
             <Button onClick={() => setIsCreateModalOpen(true)} className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700">
               Initialize First Action
             </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             {actions.map((action) => (
                <ActionCard 
                  key={action.id} 
                  action={action} 
                  onTest={() => handleTestAction(action)}
                  // Pass the method from configuration (defaulting to POST if not found)
                  mockPayload={generateMockPayload(
                    action.name, 
                    action.inputs as any[],
                    // @ts-ignore - Assuming configuration stores 'method'
                    action.configuration?.method || 'POST'
                  )}
                  onDelete={handleDeleteAction}
                  onEdit={(a) => setEditingAction(a)} 
                />
             ))}
          </div>
        )}

        {/* --- DOCUMENTATION & SECURITY --- */}
        <div className="pt-8 mt-8 border-t border-slate-800/50 grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Implementation Guide */}
          <div className="xl:col-span-2 space-y-6">
             <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Webhook size={18} />
                </div>
                <h3 className="text-white font-semibold">Route Implementation Guide</h3>
             </div>
             
             <p className="text-sm text-slate-400 leading-relaxed">
               Your API endpoints must handle requests differently based on the method. 
               <br/>Select a method below to see how arguments are passed.
             </p>

            {/* REQUEST EXAMPLE CARD (New Feature) */}
             <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden flex flex-col shadow-lg">
                <div className="flex items-center px-2 py-2 border-b border-slate-800 bg-slate-900/50 gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setDocTab('POST')}
                    className={cn(
                      "text-xs font-mono h-7", 
                      docTab === 'POST' ? "bg-indigo-500/20 text-indigo-300" : "text-slate-500 hover:text-slate-300"
                    )}
                  >
                    POST / PUT / DELETE
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setDocTab('GET')}
                    className={cn(
                      "text-xs font-mono h-7", 
                      docTab === 'GET' ? "bg-emerald-500/20 text-emerald-300" : "text-slate-500 hover:text-slate-300"
                    )}
                  >
                    GET REQUESTS
                  </Button>
                </div>

                <div className="p-4 font-mono text-xs text-slate-300 overflow-x-auto flex-1 bg-slate-950">
                  {docTab === 'POST' ? (
                    // POST EXAMPLE
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-indigo-400 mb-2">
                        <FileJson size={14} /> 
                        <span>Arguments passed in <strong className="text-white">JSON Body</strong></span>
                      </div>
                      <pre className="text-slate-400">{`// Request Body (POST)
{
  "action": "create_ticket",
  "args": {
    "user_email": "user@example.com",
    "priority": "high"
  }
}`}</pre>
                    </div>
                  ) : (
                    // GET EXAMPLE
                    <div className="space-y-2">
                       <div className="flex items-center gap-2 text-emerald-400 mb-2">
                        <Globe size={14} /> 
                        <span>Arguments passed in <strong className="text-white">URL Query Params</strong></span>
                      </div>
                      <pre className="text-slate-400">{`// Request URL (GET)
https://api.site.com/tickets?user_email=user@example.com&priority=high

// No body is sent. Parse query parameters in your backend.`}</pre>
                    </div>
                  )}
                </div>
             </div>

             {/* RESPONSE REQUIREMENT CARD (Primary) */}
             <div className="rounded-xl border border-emerald-500/20 bg-slate-950 overflow-hidden flex flex-col shadow-lg shadow-emerald-900/10">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-emerald-950/10">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-2">
                     <ArrowLeftRight size={12} /> EXPECTED RESPONSE SCHEMA
                  </span>
                  <span className="text-[10px] text-emerald-500/70 font-mono">You &rarr; Copilot</span>
                </div>
                <div className="p-4 font-mono text-xs text-slate-300 overflow-x-auto flex-1 bg-slate-950/50">
                  <pre>{`{
  "success": true,
  "message": "Ticket #882 created successfully.",
  "data": { ... }
}`}</pre>
                </div>
             </div>
          </div>

          {/* Security Notice */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <ShieldCheck size={18} />
                </div>
                <h3 className="text-white font-semibold">Security & Encryption</h3>
             </div>

             <div className="rounded-xl border border-emerald-500/10 bg-gradient-to-br from-emerald-950/20 to-slate-900/50 p-6 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Lock size={64} className="text-emerald-500" />
               </div>

               <div className="relative z-10">
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    All custom headers and tokens are <span className="text-emerald-200/80">encrypted at rest (AES-256)</span> and never exposed.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-500">
                    <li className="flex items-start gap-2">
                      <ArrowRight size={12} className="mt-0.5 text-emerald-500" />
                      Headers are decrypted only during request execution.
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight size={12} className="mt-0.5 text-emerald-500" />
                      Keys are never sent to the client-side browser.
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight size={12} className="mt-0.5 text-emerald-500" />
                      We do not log auth header values.
                    </li>
                  </ul>
               </div>
             </div>
          </div>

        </div>

        {/* --- CREATE / EDIT MODAL --- */}
        <CreateActionModal 
          isOpen={isCreateModalOpen || !!editingAction} 
          initialData={editingAction || undefined}
          // Pass the generator so the modal can show a live preview based on method selection
          payloadGenerator={generateMockPayload}
          onClose={() => {
            setIsCreateModalOpen(false);
            setEditingAction(null);
          }} 
          onSave={editingAction ? handleUpdateAction : handleCreateAction}
        />

        {/* --- TEST RESULTS MODAL --- */}
        <TestResultsModal
          isOpen={testModalOpen}
          onClose={() => setTestModalOpen(false)}
          actionName={testingActionName}
          actionState={testingActionState}
          testResult={testResult}
          isLoading={isTesting}
          onTestAgain={() => {
            if (testingActionId) {
              const action = actions.find((a) => a.id === testingActionId);
              if (action) handleTestAction(action);
            }
          }}
        />

      </div>
    </BusinessLayout>
  );
}