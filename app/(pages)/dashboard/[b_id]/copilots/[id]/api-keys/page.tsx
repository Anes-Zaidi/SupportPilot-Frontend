"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { 
  Key, 
  Plus, 
  Eye, 
  EyeOff, 
  Copy, 
  Trash2, 
  Shield, 
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { BusinessLayout, Card } from "@/components/business";
import routes from "@/app/lib/routes";
import { ApiKey } from "./helpers";
import { fetchApiKeys, toggleKeyVisibility, handleCreateKey, handleDeleteKey, copyToClipboard, maskKey, formatDate, getStatusColor, getStatusIcon } from "./helpers";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { User } from "@/app/lib/types/types";

export default function ApiKeysPage() {
  const { id } = useParams() as { id: string };
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [user , setUser] = useState<User | null>(null)
  
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentSupabaseUser();
      setUser(user);
    };
    fetchUser();
  }, [])
  
  
    // Fetch API keys from the backend
  useEffect(() => {
    if (!user) return;
    fetchApiKeys(id, user.id, setApiKeys, setIsLoading);
  }, [id, user]);

  // Show login prompt if no user
  if (user === null) {
    return (  
      <BusinessLayout
        title="API Keys"
        subtitle="Manage your API keys and access tokens"
        breadcrumbs={[
          { label: "My Business", href: routes.myBusinesses },
          { label: "Dashboard", href: routes.DashboardId(id) },
          { label: "API Keys" }
        ]}
        className="p-3 sm:p-4 lg:p-6 bg-slate-950 min-h-screen"
      >
        <div className="max-w-6xl mx-auto">
          <Card className="text-center py-12 bg-slate-800 border-slate-700">
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Authentication Required</h3>
                <p className="text-slate-400 mb-6 max-w-md">
                  You need to be logged in to manage API keys. Please log in to continue.
                </p>
                <button
                  onClick={() => window.location.href = routes.login}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Log In
                </button>
              </div>
            </div>
          </Card>
        </div>
      </BusinessLayout>
    );
  }

  return (
    <BusinessLayout
      title="API Keys"
      subtitle="Manage your API keys and access tokens"
      breadcrumbs={[
        { label: "My Business", href: routes.myBusinesses },
        { label: "Dashboard", href: routes.DashboardId(id) },
        { label: "API Keys" }
      ]}
      headerAction={
        <button
          onClick={() => user && handleCreateKey(id, user.id, setApiKeys, setIsLoading, setIsCreating, isCreating)}
          disabled={isCreating || !user}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
        >
          {isCreating ? (
            <>
              <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Creating...
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              Create API Key
            </>
          )}
        </button>
      }
      className="p-3 sm:p-4 lg:p-6 bg-slate-950 min-h-screen"
    >
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header Card */}
        <Card className="bg-gradient-to-r from-slate-800 to-slate-700 border-slate-600">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">API Keys Management</h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Create and manage API keys to securely access your business data and integrate with external services.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Shield className="w-5 h-5" />
              <span>Secure & Encrypted</span>
            </div>
          </div>
        </Card>

        {/* Security Notice */}
        <Card className="border-amber-600 bg-amber-900/20">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
            <div> 
              <h3 className="font-semibold text-amber-200 mb-1">Security Best Practices</h3>
              <ul className="text-sm text-amber-300 space-y-1">
                <li>• <strong className="text-amber-200">API keys are safe to use in client-side code</strong> but do not show them to anyone</li>  
                <li>• Rotate your keys regularly and revoke unused keys</li>
                <li>• Use environment variables to store keys in your applications when possible</li>
                <li>• Monitor key usage and set up alerts for unusual activity</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <Card className="text-center py-12 bg-slate-800 border-slate-700">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 border-4 border-slate-600 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="text-slate-400 font-medium">Loading API keys...</p>
            </div>
          </Card>
        )}

        {/* API Keys List */}
        {!isLoading && (
          <div className="space-y-4">
            {apiKeys.length === 0 ? (
              <Card className="text-center py-12 bg-slate-800 border-slate-700">
                <Key className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">No API Keys</h3>
                <p className="text-slate-400 mb-6">Create your first API key to start integrating with external services.</p>
                <button
                  onClick={() => user && handleCreateKey(id, user.id, setApiKeys, setIsLoading, setIsCreating, isCreating)}
                  disabled={isCreating || !user}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
                >
                  {isCreating ? (
                    <>
                      <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Create API Key
                    </>
                  )}
                </button>
              </Card>
            ) : (
              apiKeys.map((apiKey) => (
                <Card key={apiKey.id} className="p-6 bg-slate-800 border-slate-700">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-white">{apiKey.name}</h3>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(apiKey.status)}`}>
                          {getStatusIcon(apiKey.status)}
                          {apiKey.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-2">
                          <code className="bg-slate-700 text-slate-200 px-3 py-1 rounded text-sm font-mono border border-slate-600">
                            {visibleKeys.has(apiKey.id) ? apiKey.key : maskKey(apiKey.key)}
                          </code>
                          <button
                            onClick={() => toggleKeyVisibility(apiKey.id, setVisibleKeys)}
                            className="p-1 text-slate-400 hover:text-white transition-colors"
                            title={visibleKeys.has(apiKey.id) ? "Hide key" : "Show key"}
                          >
                            {visibleKeys.has(apiKey.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => copyToClipboard(apiKey.key, apiKey.id, setCopiedKey)}
                            className="p-1 text-slate-400 hover:text-white transition-colors"
                            title="Copy key"
                          >
                            {copiedKey === apiKey.id ? (
                              <CheckCircle className="w-4 h-4 text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="text-sm text-slate-400 space-y-1">
                        <p>Created: {formatDate(apiKey.createdAt)}</p>
                        {apiKey.lastUsed && (
                          <p>Last used: {formatDate(apiKey.lastUsed)}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => user && handleDeleteKey(id, user.id, setApiKeys, setIsLoading, setIsCreating, apiKey.id)}
                        disabled={!user}
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Delete key"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </div>

    </BusinessLayout>
  );
}
