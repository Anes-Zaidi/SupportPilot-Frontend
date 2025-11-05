import { Eye, EyeOff, Copy, Trash2, CheckCircle } from "lucide-react";
import { Card } from "@/components/business";
import { ApiKey } from "../helpers";
import { 
  maskKey, 
  formatDate, 
  getStatusColor, 
  getStatusIcon, 
  getTypeColor, 
  getTypeLabel 
} from "../helpers";

interface ApiKeyCardProps {
  apiKey: ApiKey;
  isVisible: boolean;
  isCopied: boolean;
  onToggleVisibility: () => void;
  onCopyKey: () => void;
  onDeleteKey: () => void;
  disabled?: boolean;
}

export const ApiKeyCard = ({
  apiKey,
  isVisible,
  isCopied,
  onToggleVisibility,
  onCopyKey,
  onDeleteKey,
  disabled = false
}: ApiKeyCardProps) => {
  return (
    <Card className="p-6 bg-slate-800 border-slate-700">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-white">{apiKey.name}</h3>
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(apiKey.type)}`}>
              {getTypeLabel(apiKey.type)}
            </span>
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(apiKey.status)}`}>
              {getStatusIcon(apiKey.status)}
              {apiKey.status}
            </span>
          </div>
          
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4 mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex-1 min-w-0">
                <code className="block bg-slate-800 text-slate-200 px-3 py-2 rounded text-sm font-mono border border-slate-600 break-all">
                  {isVisible ? apiKey.key : maskKey(apiKey.key)}
                </code>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={onToggleVisibility}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
                  title={isVisible ? "Hide key" : "Show key"}
                >
                  {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button
                  onClick={onCopyKey}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
                  title="Copy key"
                >
                  {isCopied ? (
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
            onClick={onDeleteKey}
            disabled={disabled}
            className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Delete key"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Card>
  );
};

