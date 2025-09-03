import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Plug, Store, Zap } from "lucide-react";

export default function StatsOverview() {
    // Mock data - replace with actual data from props or context
    const connectedIntegrations = { size: 0 };
    const getCategoryStats = (category: string) => ({ connected: 0 });

    return (
        <div>
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                <CardContent className="p-4 text-center">
                  <Plug className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <div className="text-2xl font-bold text-blue-700">{connectedIntegrations.size}</div>
                  <div className="text-sm text-blue-600">Connected</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-4 text-center">
                  <Store className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <div className="text-2xl font-bold text-green-700">{getCategoryStats('ecommerce').connected}</div>
                  <div className="text-sm text-green-600">E-commerce</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                <CardContent className="p-4 text-center">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <div className="text-2xl font-bold text-purple-700">{getCategoryStats('social').connected}</div>
                  <div className="text-sm text-purple-600">Social</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
                <CardContent className="p-4 text-center">
                  <Zap className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                  <div className="text-2xl font-bold text-orange-700">{getCategoryStats('other').connected}</div>
                  <div className="text-sm text-orange-600">Other</div>
                </CardContent>
              </Card>
            </div>
        </div>
    )
}