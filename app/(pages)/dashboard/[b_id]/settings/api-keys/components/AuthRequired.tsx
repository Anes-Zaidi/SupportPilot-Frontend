import { Shield } from "lucide-react";
import { BusinessLayout, Card } from "@/components/business";
import routes from "@/app/lib/routes";

export const AuthRequired = () => {
  return (
    <BusinessLayout
      title="API Keys"
      subtitle="Manage your API keys and access tokens"
      breadcrumbs={[
        { label: "My Workspace"},
        { label: "Settings" },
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
};

