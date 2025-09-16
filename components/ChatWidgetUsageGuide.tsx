"use client";
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Code, 
  Download, 
  Copy, 
  ExternalLink, 
  Zap, 
  Palette, 
  Settings,
  MessageCircle,
  Bot,
  Users
} from 'lucide-react';

export const ChatWidgetUsageGuide: React.FC = () => {
  const basicUsageCode = `import FloatingChatWidget from '@/components/FloatingChatWidget';

// Basic usage
<FloatingChatWidget 
  config={{
    businessId: 'your_business_id',
    title: 'Your AI Assistant',
    primaryColor: '#3B82F6'
  }}
/>`;

  const advancedUsageCode = `import FloatingChatWidget from '@/components/FloatingChatWidget';

// Advanced configuration
<FloatingChatWidget 
  config={{
    businessId: 'your_business_id',
    apiUrl: 'https://your-backend.com/api/v1',
    primaryColor: '#10B981',
    secondaryColor: '#059669',
    position: 'bottom-left',
    width: 400,
    height: 700,
    title: 'Customer Support',
    subtitle: 'We\'re here to help!',
    enableRealChat: true,
    enableDemoMode: false,
    showQuickActions: true,
    quickActions: [
      { label: '📞 Contact', message: 'I need to speak with someone', icon: '📞' },
      { label: '💳 Billing', message: 'I have a billing question', icon: '💳' },
      { label: '🔧 Technical', message: 'I need technical support', icon: '🔧' }
    ]
  }}
/>`;

  const htmlUsageCode = `<!-- For external websites -->
<script src="https://your-domain.com/chat-widget.js"></script>
<script>
  AceKyaChat.init({
    businessId: 'your_business_id',
    apiUrl: 'https://your-backend.com/api/v1',
    primaryColor: '#3B82F6',
    title: 'AI Assistant',
    position: 'bottom-right'
  });
</script>`;

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Chat Widget Usage Guide</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Learn how to integrate and customize the AceKya AI Chat Widget for your website or application.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Integration</h3>
            <p className="text-gray-600">Simple React component with TypeScript support</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Palette className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Highly Customizable</h3>
            <p className="text-gray-600">Colors, position, size, and behavior options</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Production Ready</h3>
            <p className="text-gray-600">Built with shadcn/ui and modern React patterns</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="react" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="react" className="flex items-center gap-2">
            <Code className="w-4 h-4" />
            React/Next.js
          </TabsTrigger>
          <TabsTrigger value="html" className="flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            HTML/JS
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Features
          </TabsTrigger>
        </TabsList>

        <TabsContent value="react" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Basic Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{basicUsageCode}</code>
                </pre>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(basicUsageCode)}
                  className="mt-3"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Code
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="w-5 h-5" />
                  Advanced Configuration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{advancedUsageCode}</code>
                </pre>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(advancedUsageCode)}
                  className="mt-3"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Code
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="html" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="w-5 h-5" />
                HTML/JavaScript Integration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600">
                  For external websites or non-React applications, you can use the JavaScript version:
                </p>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{htmlUsageCode}</code>
                </pre>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(htmlUsageCode)}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Code
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Core Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Badge variant="default">✓</Badge>
                  <span>Real-time chat with AI backend</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="default">✓</Badge>
                  <span>Demo mode for showcasing</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="default">✓</Badge>
                  <span>Quick action buttons</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="default">✓</Badge>
                  <span>Typing indicators</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="default">✓</Badge>
                  <span>Mobile responsive design</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="default">✓</Badge>
                  <span>Customizable appearance</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Configuration Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Badge variant="outline">Position</Badge>
                  <span className="text-sm text-gray-600">4 corner positions</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">Colors</Badge>
                  <span className="text-sm text-gray-600">Primary, secondary, background</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">Size</Badge>
                  <span className="text-sm text-gray-600">Custom width & height</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">Content</Badge>
                  <span className="text-sm text-gray-600">Title, subtitle, messages</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">Behavior</Badge>
                  <span className="text-sm text-gray-600">Auto-open, demo mode</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">API</Badge>
                  <span className="text-sm text-gray-600">Custom backend integration</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
            <p className="text-gray-600 mb-6">
              Use the configurator above to customize your chat widget, then copy the generated code to integrate it into your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                <MessageCircle className="w-5 h-5 mr-2" />
                Try the Configurator
              </Button>
              <Button variant="outline" size="lg">
                <Download className="w-5 h-5 mr-2" />
                Download Widget
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatWidgetUsageGuide;
