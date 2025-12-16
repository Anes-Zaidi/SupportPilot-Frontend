"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Key, 
  Globe, 
  ShieldAlert, 
  Copy, 
  Check, 
  Eye, 
  EyeOff, 
  Trash2, 
  Plus, 
  Terminal,
  AlertTriangle,
  RefreshCw
} from "lucide-react";
import { BusinessLayout } from "@/components/business";
import routes from "@/app/lib/routes";
import { getCurrentSupabaseUser } from "@/app/lib/session";
import { User } from "@/app/lib/types/types";
import { useApiKeys, useKeyVisibility } from "./hooks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// --- SUB-COMPONENT: ApiKeyCard ---
const ApiKeyCard = ({ 
  type, 
  apiKey, 
  onCopyKey, 
  onDeleteKey, 
  onCreateKey, 
  isCreating, 
  disabled 
}: any) => {
  // 1. Local state for independent visibility control
  const [showKey, setShowKey] = useState(false);
  const [localCopied, setLocalCopied] = useState(false);

  const isPrivate = type === 'private';
  const theme = isPrivate 
    ? { color: 'amber', icon: ShieldAlert, label: 'Secret Service Key', desc: 'Grants full admin access. Never expose this in client-side code.' }
    : { color: 'indigo', icon: Globe, label: 'Public Anon Key', desc: 'Safe for client-side use. Restricted by Row Level Security policies.' };

  const Icon = theme.icon;

  // Handle local copy feedback
  const handleCopy = () => {
    // Make sure we copy the actual key, not the preview
    onCopyKey(apiKey.key);
    setLocalCopied(true);
    setTimeout(() => setLocalCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-xl border bg-slate-900/50 backdrop-blur-sm transition-all duration-300
        ${isPrivate 
          ? 'border-amber-500/20 hover:border-amber-500/40' 
          : 'border-indigo-500/20 hover:border-indigo-500/40'
        }
      `}
    >
      {/* Decorative Glow */}
      <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-10 pointer-events-none
        ${isPrivate ? 'bg-amber-500' : 'bg-indigo-500'}
      `} />

      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
          <div className="flex gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border
              ${isPrivate 
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' 
                : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'}
            `}>
              <Icon size={24} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-white">{theme.label}</h3>
                <Badge variant="outline" className={`text-[10px] uppercase tracking-wider bg-transparent
                  ${isPrivate ? 'text-amber-500 border-amber-500/30' : 'text-indigo-400 border-indigo-500/30'}
                `}>
                  {isPrivate ? 'Server-Side' : 'Client-Side'}
                </Badge>
              </div>
              <p className="text-slate-400 mt-1 max-w-lg text-sm leading-relaxed">
                {theme.desc}
              </p>
            </div>
          </div>

          {!apiKey && (
            <Button 
              onClick={onCreateKey} 
              disabled={disabled || isCreating}
              className={`shrink-0 gap-2 font-semibold shadow-lg transition-all
                ${isPrivate 
                  ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-900/20' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/20'}
              `}
            >
              {isCreating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Generate {isPrivate ? 'Secret' : 'Public'} Key
            </Button>
          )}
        </div>

        {apiKey ? (
          <div className="bg-slate-950 rounded-xl border border-slate-800 p-1 flex items-center relative group focus-within:border-slate-600 transition-colors">
            <div className="pl-4 pr-3 text-slate-600">
              <Key size={16} />
            </div>
            
            <div className="flex-1 font-mono text-sm overflow-hidden">
              <input 
                // 2. Controlled by local state 'showKey'
                type={showKey ? "text" : "password"}
                
                // --- FIX IS HERE: changed apiKey.key_value to apiKey.key ---
                value={apiKey.key} 
                
                readOnly
                className="w-full bg-transparent border-none focus:ring-0 text-slate-300 placeholder-slate-600 h-10"
              />
            </div>

            <div className="flex items-center gap-1 pr-1">
              <Button
                variant="ghost"
                size="sm"
                // 3. Toggle local state
                onClick={() => setShowKey(!showKey)}
                className="text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                {localCopied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
              </Button>

              <div className="w-px h-6 bg-slate-800 mx-1" />

              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDeleteKey(apiKey.id)}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ) : (
          <div className="h-14 border border-dashed border-slate-800 rounded-xl flex items-center justify-center bg-slate-900/30 text-slate-500 text-sm font-mono">
            NO_ACTIVE_KEY_FOUND
          </div>
        )}
      </div>
    </motion.div>
  );
};

// --- SUB-COMPONENT: Header Card ---
const HeaderCard = () => (
  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-indigo-500/20 p-8 mb-8">
    <div className="relative z-10 flex items-start gap-4">
      <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400">
        <Terminal size={24} />
      </div>
      <div>
        <h2 className="text-lg font-bold text-white mb-2">Developer Credentials</h2>
        <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
          Use these keys to authenticate your application with our API. 
          Manage your access levels carefully. Rotating keys will immediately invalidate old ones.
        </p>
      </div>
    </div>
  </div>
);


export default function ApiKeysPage() {
  const { b_id } = useParams() as { b_id: string };
  const [user, setUser] = useState<User | null>(null);

  const { apiKeys, isLoading, isCreating, createKey, deleteKey, getKeyByType } = useApiKeys(b_id, user);
  // We still use copyKey from the hook, but we don't need its toggle visibility logic anymore
  const { copyKey } = useKeyVisibility();

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentSupabaseUser();
      setUser(user);
    };
    fetchUser();
  }, []);

  if (user === null) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 font-mono text-sm">AUTHENTICATING...</p>
        </div>
      </div>
    );
  }

  return (
    <BusinessLayout
      title="API Keys"
      subtitle="Manage your API keys and access tokens"
      breadcrumbs={[
        { label: "Dashboard", href: routes.DashboardId(b_id) },
        { label: "API Keys" }
      ]}
      className="p-4 sm:p-6 lg:p-8 bg-slate-950 min-h-screen font-sans text-slate-400"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none h-screen" />

        <HeaderCard />

        {isLoading ? (
          <div className="space-y-6">
            {[1, 2].map((i) => (
              <div key={i} className="h-48 rounded-xl bg-slate-900/50 border border-slate-800 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            <ApiKeyCard
              type="anon"
              apiKey={getKeyByType('anon')}
              // Cleaned up props
              onCopyKey={copyKey}
              onDeleteKey={deleteKey}
              onCreateKey={() => createKey('anon')}
              isCreating={isCreating}
              disabled={!user}
            />
            
            <ApiKeyCard
              type="private"
              apiKey={getKeyByType('private')}
              // Cleaned up props
              onCopyKey={copyKey}
              onDeleteKey={deleteKey}
              onCreateKey={() => createKey('private')}
              isCreating={isCreating}
              disabled={!user}
            />
          </div>
        )}
        
        <div className="mt-12 p-4 rounded-lg bg-amber-950/20 border border-amber-900/30 flex gap-4 items-start">
           <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
           <div>
             <h4 className="text-amber-400 font-semibold text-sm mb-1">Security Notice</h4>
             <p className="text-amber-300/70 text-xs leading-relaxed">
               Your Secret Key carries full administrative privileges. Do not commit it to version control (git) 
               or expose it in client-side code. If you suspect a key has been compromised, revoke it immediately 
               and generate a new one.
             </p>
           </div>
        </div>

      </div>
    </BusinessLayout>
  );
}