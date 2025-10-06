import { AlertTriangle } from "lucide-react";
import { Card } from "@/components/business";

export const SecurityNotice = () => {
  return (
    <Card className="border-amber-600 bg-amber-900/20">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
        <div> 
          <h3 className="font-semibold text-amber-200 mb-1">Security Best Practices</h3>
          <ul className="text-sm text-amber-300 space-y-1">
            <li>• <strong className="text-amber-200">Anonymous keys</strong> are safe for public use and client-side code</li>
            <li>• <strong className="text-amber-200">Private keys</strong> should be kept secure and used only in server-side applications</li>
            <li>• You can only have <strong className="text-amber-200">one key of each type</strong> per business</li>
            <li>• Rotate your keys regularly and revoke unused keys</li>
            <li>• Use environment variables to store keys in your applications when possible</li>
            <li>• Monitor key usage and set up alerts for unusual activity</li>
          </ul>
        </div>
      </div>
    </Card>
  );
};

