"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { 
  Globe, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Server, 
  Lock,
  RefreshCw
} from "lucide-react";
import { BusinessLayout } from "@/components/business";
import routes from "@/app/lib/routes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { fetchDomain } from "./actions";
import { useUserStore } from "@/app/lib/states/UserState";
import { getLogger } from "@/app/core/logger";

const logger = getLogger("Domains page");

export default function DomainsPage() {
  const { id, b_id } = useParams() as { id: string; b_id: string };
  const [domain, setDomain] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [domainInput, setDomainInput] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const initializeAuth = useUserStore(state => state.initializeAuth);

  const fetchDomainData = async () => {
    try {
      setIsLoading(true);
      const f_domain = await fetchDomain(parseInt(id));
      if (f_domain) {
        setDomain(f_domain);
        setDomainInput(f_domain);
        setError(null);
      } else {
        setDomain(null);
        setDomainInput("");
        setError(null);
      }
    } catch (error) {
      logger.error("Error fetching domain:", error);
      setError('Failed to fetch domain');
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    (async () => {
      await initializeAuth();
      const isAuthenticated = useUserStore.getState().isAuthenticated;
      logger.info("is auth ", { isAuthenticated });
      setIsAuthenticated(isAuthenticated);
      if (isAuthenticated) {
        await fetchDomainData();
      }
    })();
  }, []);

  const handleSaveDomain = async () => {
    if (!domainInput.trim() || !isAuthenticated) return;

    // Basic domain validation
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.([a-zA-Z]{2,}|[a-zA-Z]{2,}\.[a-zA-Z]{2,})$/;
    if (!domainRegex.test(domainInput.trim())) {
      setError("Please enter a valid domain name (e.g., example.com)");
      return;
    }

    try {
      setIsSaving(true);
      setError(null);
      setSuccess(null);

      const domainData = {
        domain: domainInput.trim(),
        copilot_id: id
      };

      const response = await fetch('/api/domains', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(domainData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.error || "Failed to save domain");
        return;
      }

      setSuccess(result.message || "Domain saved successfully!");
      await fetchDomainData();
    } catch (error) {
      setError("An error occurred while saving the domain");
      console.error('Error saving domain:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Auth Guard
  if (!isAuthenticated) {
    return (
      <BusinessLayout
        title="Domain Config"
        subtitle="Access Restricted"
        breadcrumbs={[
          { label: "Dashboard", href: routes.DashboardId(b_id) },
          { label: "Domain" }
        ]}
        className="bg-slate-950 min-h-screen p-4 sm:p-6 lg:p-8"
      >
        <div className="max-w-xl mx-auto mt-20">
          <Card className="bg-slate-900 border-slate-800 text-center py-12 shadow-2xl">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                <Lock className="w-10 h-10 text-slate-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Authentication Required</h3>
                <p className="text-slate-400 mb-8 max-w-sm mx-auto text-sm">
                  Security protocols require an active session to modify domain configurations.
                </p>
                <Button
                  onClick={() => window.location.href = routes.login}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-8"
                >
                  Authenticate
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </BusinessLayout>
    );
  }

  return (
    <BusinessLayout
      title="Domain Configuration"
      subtitle="DNS & Origin Settings"
      breadcrumbs={[
        { label: "Dashboard", href: routes.DashboardId(b_id) },
        { label: "Copilots", href: `/dashboard/${b_id}/copilots` },
        { label: "Domain" }
      ]}
      className="bg-slate-950 min-h-screen font-sans text-slate-400 p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-3xl mx-auto space-y-8 relative z-10">
        
        {/* Background Grid */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none h-screen" />

        {/* Header Card */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 backdrop-blur-sm shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400">
              <Globe size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Primary Domain Assignment</h2>
              <p className="text-sm text-slate-400">Define the authoritative domain for this Copilot. This setting enforces CORS policies and origin verification.</p>
            </div>
          </div>
        </div>

        {/* Main Configuration Card */}
        <Card className="bg-slate-900 border-slate-800 shadow-xl overflow-hidden">
          <CardHeader className="border-b border-slate-800 pb-4 bg-slate-950/30">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                <Server size={16} className="text-indigo-500" />
                Domain Record
              </CardTitle>
              {domain && (
                <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-2 font-mono text-xs">
                  ACTIVE
                </Badge>
              )}
            </div>
          </CardHeader>
          
          <CardContent className="pt-6 space-y-6">
            
            {/* Feedback Alerts */}
            {success && (
              <Alert className="bg-emerald-500/10 border-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}
            {error && (
              <Alert className="bg-red-500/10 border-red-500/20 text-red-400">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Input Field */}
            <div className="space-y-3">
              <Label htmlFor="domain" className="text-xs font-mono text-slate-500 uppercase">
                Fully Qualified Domain Name (FQDN)
              </Label>
              <div className="relative">
                <Input
                  id="domain"
                  type="text"
                  placeholder="e.g., app.yourcompany.com"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  className="bg-slate-950 border-slate-700 text-white placeholder-slate-600 focus:border-indigo-500 focus:ring-indigo-500/20 h-12 pl-4 font-mono"
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveDomain()}
                  disabled={isLoading || isSaving}
                />
                {/* Optional Status Icon inside input */}
                {domain && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Do not include protocol (https://) or path segments. Subdomains are supported.
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-4 flex justify-end">
              <Button
                onClick={handleSaveDomain}
                disabled={isSaving || !domainInput.trim() || isLoading}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium min-w-[140px] shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all border border-indigo-500/50"
              >
                {isSaving || isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    {domain ? 'Update Record' : 'Register Domain'}
                  </>
                )}
              </Button>
            </div>

          </CardContent>
        </Card>

        {/* Info Note */}
        <div className="p-4 rounded-lg bg-indigo-950/20 border border-indigo-500/20 flex gap-4 items-start">
           <ShieldCheck className="text-indigo-400 shrink-0 mt-0.5" size={18} />
           <div>
             <h4 className="text-indigo-300 font-semibold text-sm mb-1">Security Enforcement</h4>
             <p className="text-indigo-200/60 text-xs leading-relaxed">
               The configured domain is used for strict origin verification (CORS) on API requests and Webhook validation. 
               Ensure this matches your production environment to prevent service interruption.
             </p>
           </div>
        </div>

      </div>
    </BusinessLayout>
  );
}