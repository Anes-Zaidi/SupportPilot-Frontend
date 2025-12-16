"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock, ArrowRightLeft, ServerCrash, Terminal } from "lucide-react";
import { formatExecutionTime, getStatusColor } from "./utils"; // Assuming utils are compatible, or we style locally
import { LoadingState } from "@/components/ui/loading-state";

interface TestResult {
  success: boolean;
  status_code?: number;
  response_data?: any;
  error_message?: string;
  execution_time_ms?: number;
  request_url?: string;
  request_method?: string;
  request_headers?: Record<string, string>;
  request_body?: Record<string, unknown>;
}

interface TestResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  actionName: string;
  actionState?: string;
  testResult?: TestResult;
  isLoading: boolean;
  onTestAgain?: () => void;
}

export function TestResultsModal({
  isOpen,
  onClose,
  actionName,
  actionState,
  testResult,
  isLoading,
  onTestAgain,
}: TestResultsModalProps) {
  
  // Custom badge styling to match the dark theme
  const getThemeBadge = (state: string) => {
    switch(state?.toLowerCase()) {
        case 'live': return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
        case 'draft': return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
        default: return "bg-slate-800 text-slate-400 border-slate-700";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[95vh] bg-slate-950 border-slate-800 text-slate-300 shadow-2xl">
        <DialogHeader className="border-b border-slate-800 pb-4">
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Terminal className="text-indigo-500" size={20} />
                <span className="text-white">Testing Action: <span className="text-indigo-300 font-mono">"{actionName}"</span></span>
            </div>
            {actionState && (
              <Badge className={`border ${getThemeBadge(actionState)}`}>
                {actionState}
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="max-h-[65vh] overflow-y-auto pr-2 custom-scrollbar">
          <div className="space-y-6 py-4">

            {isLoading && (
                <LoadingState message="Testing action..." />
            )}

            {/* Results */}
            {!isLoading && testResult && (
              <>
                {/* Status Header */}
                <div className={`p-4 rounded-xl border ${testResult.success ? "bg-emerald-950/10 border-emerald-500/20" : "bg-red-950/10 border-red-500/20"}`}>
                    <div className="flex items-center gap-3">
                    {testResult.success ? (
                        <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                    ) : (
                        <XCircle className="h-6 w-6 text-red-400" />
                    )}
                    <div>
                        <h4 className={`text-sm font-bold ${testResult.success ? "text-emerald-400" : "text-red-400"}`}>
                            {testResult.success ? "Test Passed" : "Test Failed"}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                            The endpoint responded {testResult.success ? "correctly" : "with an error"}.
                        </p>
                    </div>
                    </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {testResult.status_code && (
                    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Status Code</p>
                      <p className={`text-2xl font-mono font-bold ${
                          testResult.status_code >= 200 && testResult.status_code < 300 
                          ? "text-emerald-400" 
                          : "text-red-400"
                      }`}>
                        {testResult.status_code}
                      </p>
                    </div>
                  )}
                  {testResult.execution_time_ms !== undefined && (
                    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Latency</p>
                      <p className="text-2xl font-mono font-bold text-indigo-400 flex items-center gap-2">
                        {formatExecutionTime(testResult.execution_time_ms)}
                        <Clock className="h-4 w-4 text-indigo-500/50" />
                      </p>
                    </div>
                  )}
                </div>

                {/* Request Summary */}
                {testResult.request_method && testResult.request_url && (
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            <ArrowRightLeft size={12} /> Request Details
                        </div>
                        <div className="rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-slate-300 break-all flex gap-3 items-center">
                            <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded text-[10px] font-bold">
                                {testResult.request_method}
                            </span>
                            {testResult.request_url}
                        </div>
                    </div>
                )}

                {/* Error Message */}
                {!testResult.success && testResult.error_message && (
                  <div className="rounded-lg bg-red-950/20 border border-red-500/20 p-4">
                    <div className="flex items-center gap-2 mb-2 text-red-400">
                        <ServerCrash size={16} />
                        <p className="text-sm font-bold">Error Message</p>
                    </div>
                    <p className="text-xs text-red-300/80 font-mono whitespace-pre-wrap bg-red-950/30 p-2 rounded border border-red-500/10">
                      {testResult.error_message}
                    </p>
                  </div>
                )}

                {/* Response Data */}
                {testResult.response_data && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Response Body</p>
                    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Badge variant="outline" className="text-[10px] border-slate-700 text-slate-500">JSON</Badge>
                        </div>
                        <pre className="text-xs font-mono text-emerald-300/90 overflow-x-auto custom-scrollbar">
                        {JSON.stringify(testResult.response_data, null, 2)}
                        </pre>
                    </div>
                  </div>
                )}

                {/* Request Payload (Collapsible or Bottom) */}
                {testResult.request_body && Object.keys(testResult.request_body).length > 0 && (
                  <div className="space-y-2 pt-4 border-t border-slate-800/50">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Payload Sent</p>
                    <pre className="rounded-lg border border-slate-800 bg-slate-900/50 p-3 text-xs font-mono text-slate-400 overflow-x-auto">
                      {JSON.stringify(testResult.request_body, null, 2)}
                    </pre>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-4 border-t border-slate-800 mt-2">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            Close
          </Button>
          {onTestAgain && !isLoading && (
            <Button 
                onClick={onTestAgain} 
                className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)] border border-indigo-500/50"
            >
              <Terminal className="w-4 h-4 mr-2" />
              Test Again
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}