import { Key, Eye, EyeOff, Copy, Trash2, CheckCircle } from "lucide-react";
import { Card } from "@/components/business";
import { ApiKey } from "../helpers";
import { CreateKeyButton } from "./CreateKeyButton";
import { 
  getTypeLabel, 
  getTypeColor, 
  getStatusColor, 
  getStatusIcon, 
  maskKey, 
  formatDate 
} from "../helpers";

interface KeyTypeSectionProps {
  type: 'anon' | 'private';
  apiKey: ApiKey | null;
  isVisible: (keyId: string) => boolean;
  isCopied: (keyId: string) => boolean;
  onToggleVisibility: (keyId: string) => void;
  onCopyKey: (key: string, keyId: string) => void;
  onDeleteKey: (keyId: string) => void;
  onCreateKey: () => void;
  isCreating: boolean;
  disabled: boolean;
}

export const KeyTypeSection = ({
  type,
  apiKey,
  isVisible,
  isCopied,
  onToggleVisibility,
  onCopyKey,
  onDeleteKey,
  onCreateKey,
  isCreating,
  disabled
}: KeyTypeSectionProps) => {
  const typeLabel = getTypeLabel(type);
  const canCreate = !apiKey; // Allow only one key per type

  return (
    <Card className="bg-slate-800 border-slate-700">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{typeLabel} API Key</h3>
            <p className="text-sm text-slate-400">
              {type === 'private'
                ? "Secure key for server-side applications only" 
                : "Safe for public use and client-side code"
              }
            </p>
          </div>
          {canCreate && (
            <CreateKeyButton
              onClick={onCreateKey}
              disabled={disabled || isCreating}
              isCreating={isCreating}
            />
          )}
        </div>

        {apiKey ? (
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-md font-semibold text-white">{apiKey.name}</h4>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(apiKey.type)}`}>
                    {getTypeLabel(apiKey.type)}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(apiKey.status)}`}>
                    {getStatusIcon(apiKey.status)}
                    {apiKey.status}
                  </span>
                </div>
                
                <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 mb-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <code className="block bg-slate-900 text-slate-200 px-3 py-2 rounded text-sm font-mono border border-slate-700 break-all">
                        {isVisible(apiKey.id) ? apiKey.key : maskKey(apiKey.key)}
                      </code>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onToggleVisibility(apiKey.id)}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
                        title={isVisible(apiKey.id) ? "Hide key" : "Show key"}
                      >
                        {isVisible(apiKey.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => onCopyKey(apiKey.key, apiKey.id)}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
                        title="Copy key"
                      >
                        {isCopied(apiKey.id) ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-slate-400 space-y-1">
                  <p>Created: {formatDate(apiKey.created_at)}</p>
                  {apiKey.last_used && (
                    <p>Last used: {formatDate(apiKey.last_used)}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDeleteKey(apiKey.id)}
                  disabled={disabled}
                  className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Delete key"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 bg-slate-700/50 border border-slate-600 rounded-lg">
            <Key className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-400 mb-4">
              No {typeLabel.toLowerCase()} key created yet
            </p>
            {canCreate && (
              <CreateKeyButton
                onClick={onCreateKey}
                disabled={disabled || isCreating}
                isCreating={isCreating}
                className="text-sm"
              />
            )}
          </div>
        )}
      </div>
    </Card>
  );
};
