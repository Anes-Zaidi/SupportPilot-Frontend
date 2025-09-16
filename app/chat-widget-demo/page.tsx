"use client";
import React, { useState } from 'react';
import { ChatWidgetConfig } from '@/components/FloatingChatWidget';
import FloatingChatWidget from '@/components/FloatingChatWidget';
import ChatWidgetConfigurator from '@/components/ChatWidgetConfig';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Code, Download, Copy } from 'lucide-react';

export default function ChatWidgetDemoPage() {
  const [config, setConfig] = useState<ChatWidgetConfig>({
    businessId: 'demo_business',
    apiUrl: 'https://your-backend.com/api/v1',
    primaryColor: '#3B82F6',
    secondaryColor: '#1E40AF',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
    borderRadius: '16px',
    position: 'bottom-right',
    width: 380,
    height: 600,
    title: 'AI Assistant',
    subtitle: 'How can I help you today?',
    placeholder: 'Type your message...',
    welcomeMessage: '👋 Welcome! How can I help you today?',
    showHeader: true,
    showQuickActions: true,
    showTypingIndicator: true,
    showTimestamp: false,
    showAvatar: true,
    autoOpen: false,    
    maxMessages: 50,
    enableRealChat: false,
    quickActions: [
      { label: '📦 Track Order', message: 'Hi! Where is my order?', icon: '📦' },
      { label: '👤 Account Help', message: 'I need help with my account', icon: '👤' },
      { label: '🕒 Business Hours', message: 'What are your business hours?', icon: '🕒' },
      { label: '🔄 Returns', message: 'How can I return an item?', icon: '🔄' }
    ]
  });

  const [showPreview, setShowPreview] = useState(true);

  const handleConfigChange = (newConfig: ChatWidgetConfig) => {
    setConfig(newConfig);
  };

  const copyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const downloadConfig = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chat-widget-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Chat Widget Demo</h1>
              <p className="text-gray-600 mt-1">Configure and preview your AI chat widget</p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </Button>
              <Button
                variant="outline"
                onClick={copyConfig}
                className="flex items-center gap-2"
              >
                <Copy className="w-4 h-4" />
                Copy Config
              </Button>
              <Button
                variant="outline"
                onClick={downloadConfig}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configurator */}
          <div className="lg:col-span-2">
            <ChatWidgetConfigurator
              onConfigChange={handleConfigChange}
              initialConfig={config}
            />
          </div>

          {/* Preview Panel */}
          {showPreview && (
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Live Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm text-gray-600">
                      <p>Configure the widget on the left to see changes here in real-time.</p>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Current Settings:</h4>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span>Position:</span>
                          <Badge variant="outline" className="text-xs">
                            {config.position}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Size:</span>
                          <Badge variant="outline" className="text-xs">
                            {config.width}×{config.height}
                          </Badge>
                        </div>

                        <div className="flex justify-between">
                          <span>Real Chat:</span>
                          <Badge variant={config.enableRealChat ? "default" : "outline"} className="text-xs">
                            {config.enableRealChat ? 'Enabled' : 'Disabled'}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h4 className="font-semibold text-sm mb-2">Quick Actions:</h4>
                      <div className="space-y-1">
                        {config.quickActions?.slice(0, 3).map((action, index) => (
                          <div key={index} className="text-xs text-gray-600 flex items-center gap-2">
                            <span>{action.icon}</span>
                            <span className="truncate">{action.label}</span>
                          </div>
                        ))}
                        {config.quickActions && config.quickActions.length > 3 && (
                          <div className="text-xs text-gray-500">
                            +{config.quickActions.length - 3} more...
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Floating Chat Widget Preview */}
      <FloatingChatWidget config={config} />
    </div>
  );
}
