"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { 
  Globe, 
  CheckCircle,
  AlertTriangle,
  Shield
} from "lucide-react";
import { BusinessLayout, Card } from "@/components/business";
import routes from "@/app/lib/routes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchDomain } from "./actions";
import { useUserStore } from "@/app/lib/states/UserState";
import { getLogger } from "@/app/core/logger";

const logger = getLogger("Domains page")

export default function DomainsPage() {
  const { id } = useParams() as { id: string };
  const [domain, setDomain] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [domainInput, setDomainInput] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const initializeAuth = useUserStore(state => state.initializeAuth)


  const fetchDomainData = async () => {
    try {
      setIsLoading(true);
      const f_domain = await fetchDomain(parseInt(id))
      if (f_domain) {
        setDomain(f_domain);
        setDomainInput(f_domain); // Populate the input field with fetched domain
        setError(null);
      } else {
        setDomain(null);
        setDomainInput(""); // Clear input if no domain found
        setError(null); // Don't show error if no domain exists yet
      }
    } catch (error) {
      logger.error("Error fetching domain:", error);
      setError('Failed to fetch domain');
    } finally {
      setIsLoading(false);
    }
  }
  
  useEffect(() => {
    (async () => {
      await initializeAuth()
      const isAuthenticated  = useUserStore.getState().isAuthenticated

      logger.info("is auth " , {isAuthenticated})
      setIsAuthenticated(isAuthenticated);
      
      // Fetch domain data after authentication is confirmed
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

      // Use single POST route for upsert
      const response = await fetch('/api/domains', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(domainData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.error || "Failed to save domain");
        return;
      }

      setSuccess(result.message || "Domain saved successfully!");
      await fetchDomainData(); // Refresh the domain data (this will update domainInput)
    } catch (error) {
      setError("An error occurred while saving the domain");
      console.error('Error saving domain:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Show login prompt if no user
  if (!isAuthenticated) {
    return (
      <BusinessLayout
        title="Domain"
        subtitle="Manage your business domain"
        breadcrumbs={[
          { label: "Dashboard", href: routes.DashboardId(id) },
          { label: "Domain" }
        ]}
        className="p-3 sm:p-4 lg:p-6 bg-slate-950 min-h-screen"
      >
        <div className="max-w-2xl mx-auto">
          <Card className="text-center py-12 bg-slate-800 border-slate-700">
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Authentication Required</h3>
                <p className="text-slate-400 mb-6 max-w-md">
                  You need to be logged in to manage your domain. Please log in to continue.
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
      title="Domain"
      subtitle="Manage your business domain"
      breadcrumbs={[
        { label: "Dashboard", href: routes.DashboardId(id) },
        { label: "Domain" }
      ]}
      className="p-3 sm:p-4 lg:p-6 bg-slate-950 min-h-screen"
    >
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Domain Form */}
        <Card className="bg-slate-800 border-slate-700">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-6 h-6 text-blue-400" />
              <h2 className="text-xl font-semibold text-white">Business Domain</h2>
            </div>
            
            {/* Success/Error Messages */}
            {success && (
              <div className="mb-4 p-3 bg-green-900/20 border border-green-600 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <p className="text-green-300 text-sm">{success}</p>
                </div>
              </div>
            )}
            
            {error && (
              <div className="mb-4 p-3 bg-red-900/20 border border-red-600 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <Label htmlFor="domain" className="text-sm font-medium text-slate-300 mb-2 block">
                  Domain Name
                </Label>
                <Input
                  id="domain"
                  type="text"
                  placeholder="example.com"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleSaveDomain()}
                />
                <p className="text-xs text-slate-400 mt-2">
                  Enter only the domain name without "https://" or "www."
                </p>
              </div>
              
              <Button
                onClick={handleSaveDomain}
                disabled={isSaving || !domainInput.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white disabled:bg-blue-400 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <>
                    <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    {domain ? 'Update Domain' : 'Save Domain'}
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Information Card */}
        <Card className="border-blue-600 bg-blue-900/20">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
              <div> 
                <h3 className="font-semibold text-blue-200 mb-2">Domain Usage</h3>
                <p className="text-sm text-blue-300">
                  Your domain is used for webhook verification and API access. Only one domain per business is allowed.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <Card className="text-center py-12 bg-slate-800 border-slate-700">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 border-4 border-slate-600 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="text-slate-400 font-medium">Loading domain...</p>
            </div>
          </Card>
        )}
      </div>
    </BusinessLayout>
  );
}