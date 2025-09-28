import { Integration } from "./types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ArrowRight, Plug, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

function getStatusBadge(status: string, isConnected: boolean) {
  if (isConnected) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 border border-green-300">
        <CheckCircle className="w-3 h-3 mr-1" />
        Connected
      </span>
    );
  }
  switch (status) {
    case "available":
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-500 text-white border border-white">
          <Plug className="w-3 h-3 mr-1" />
          Available
        </span>
      );
    case "coming_soon":
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-500 text-white border border-gray-300">
          <Clock className="w-3 h-3 mr-1" />
          Coming Soon
        </span>
      );
    case "beta":
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border border-orange-300 text-orange-700 bg-orange-50">
          <AlertCircle className="w-3 h-3 mr-1" />
          Beta
        </span>
      );
    default:
      return null;
  }
}

export default function IntegrationCard({
  integration,
  connectedIntegrations,
  id,
}: {
  integration: Integration;
  connectedIntegrations: Set<string>;
  id: string;
}) {
  const isConnected = connectedIntegrations.has(integration.id);
  const isDisabled = integration.status === "coming_soon";

  return (
    <Card
      className={`bg-slate-700 transition-all duration-200 hover:shadow-lg ${
        isConnected ? "ring-2 ring-green-500 ring-opacity-20" : ""
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className="p-3 rounded-lg"
              style={{
                backgroundColor: `${integration.color}15`,
                color: integration.color,
              }}
            >
              {integration.icon}
            </div>
            <div>
              <CardTitle className="text-lg text-white">{integration.name}</CardTitle>
              <p className="text-sm text-gray-300 mt-1">
                {integration.description}
              </p>
            </div>
          </div>
          {getStatusBadge(integration.status, isConnected)}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              Key Features
            </h4>
            <ul className="text-xs text-gray-600 space-y-1">
              {integration.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-300">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-xs text-gray-300">
              Setup time: {integration.setupTime}
            </span>
            <Button
              size="sm"
              disabled={isDisabled}
              onClick={() =>
                window.location.href = `/my-businesses/dashboard/${id}/integrations${integration.path}`
              }
              className={isConnected ? "bg-green-600 hover:bg-green-700" : ""}
            >
              {isConnected
                ? "Manage"
                : isDisabled
                ? "Coming Soon"
                : "Connect"}
              <ArrowRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
