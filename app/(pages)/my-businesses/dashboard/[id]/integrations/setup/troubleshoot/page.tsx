"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  AlertCircle, 
  CheckCircle, 
  HelpCircle,
  ExternalLink,
  RefreshCw,
  Settings
} from "lucide-react";
import { BusinessLayout } from "@/components/business";

const commonIssues = [
  {
    id: 'connection-failed',
    title: 'Connection Failed',
    description: 'Integration test connection is failing',
    severity: 'high',
    solutions: [
      'Verify your API credentials are correct',
      'Check if your store URL is properly formatted',
      'Ensure API permissions are properly configured',
      'Try regenerating your access token'
    ]
  },
  {
    id: 'permissions-error',
    title: 'Permission Denied',
    description: 'API returning permission or access errors',
    severity: 'medium',
    solutions: [
      'Check that your app has the required scopes',
      'Verify your account has admin access',
      'Review API permission settings',
      'Contact platform support if needed'
    ]
  },
  {
    id: 'sync-issues',
    title: 'Data Not Syncing',
    description: 'Products or data not updating properly',
    severity: 'medium',
    solutions: [
      'Check your internet connection',
      'Verify webhook endpoints are accessible',
      'Review sync settings and frequency',
      'Try manually refreshing the connection'
    ]
  },
  {
    id: 'rate-limits',
    title: 'Rate Limit Exceeded',
    description: 'Too many API requests being made',
    severity: 'low',
    solutions: [
      'Wait for rate limit to reset (usually 1 hour)',
      'Reduce sync frequency in settings',
      'Consider upgrading your platform plan',
      'Contact support for higher limits'
    ]
  }
];

const getSeverityBadge = (severity: string) => {
  switch (severity) {
    case 'high':
      return <Badge variant="destructive">High Priority</Badge>;
    case 'medium':
      return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">Medium</Badge>;
    case 'low':
      return <Badge variant="secondary">Low Priority</Badge>;
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
};

export default function TroubleshootPage() {
  const { id } = useParams();

  return (
    <BusinessLayout
      title="Integration Troubleshooting"
      subtitle="Common issues and solutions for your integrations"
      breadcrumbs={[
        { label: "My Business", href: "/my-businesses" },
        { label: "Dashboard", href: `/my-businesses/dashboard/${id}` },
        { label: "Integrations", href: `/my-businesses/dashboard/${id}/integrations` },
        { label: "Troubleshooting" }
      ]}
      className="p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="p-4 text-center">
              <RefreshCw className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-semibold text-blue-700 mb-1">Test All Connections</h3>
              <p className="text-xs text-blue-600 mb-3">Verify all integrations are working</p>
              <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                Run Tests
              </Button>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-4 text-center">
              <Settings className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <h3 className="font-semibold text-green-700 mb-1">Reset Integration</h3>
              <p className="text-xs text-green-600 mb-3">Clear cache and reconnect</p>
              <Button size="sm" variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
                Reset
              </Button>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-4 text-center">
              <HelpCircle className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <h3 className="font-semibold text-purple-700 mb-1">Contact Support</h3>
              <p className="text-xs text-purple-600 mb-3">Get help from our team</p>
              <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 hover:bg-purple-50">
                Get Help
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Common Issues */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Common Issues & Solutions</h2>
          <div className="space-y-4">
            {commonIssues.map((issue) => (
              <Card key={issue.id} className="transition-all duration-200 hover:shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5" />
                      <div>
                        <CardTitle className="text-lg">{issue.title}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{issue.description}</p>
                      </div>
                    </div>
                    {getSeverityBadge(issue.severity)}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Recommended Solutions</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {issue.solutions.map((solution, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Resources */}
        <Card className="bg-gradient-to-br from-gray-50 to-slate-50 border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-gray-600" />
              Additional Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="justify-start h-auto p-4"
                onClick={() => window.open('https://docs.acekya.ai/integrations', '_blank')}
              >
                <div className="text-left">
                  <div className="font-medium">Documentation</div>
                  <div className="text-xs text-gray-500">Complete integration guides</div>
                </div>
                <ExternalLink className="w-4 h-4 ml-auto" />
              </Button>
              
              <Button 
                variant="outline" 
                className="justify-start h-auto p-4"
                onClick={() => window.open('https://support.acekya.ai', '_blank')}
              >
                <div className="text-left">
                  <div className="font-medium">Support Center</div>
                  <div className="text-xs text-gray-500">Get help from our team</div>
                </div>
                <ExternalLink className="w-4 h-4 ml-auto" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </BusinessLayout>
  );
}

