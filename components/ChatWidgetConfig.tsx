"use client";
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChatWidgetConfig } from './FloatingChatWidget';
import { Copy, Download, Eye, Settings, Palette, Code, Zap } from 'lucide-react';

interface ChatWidgetConfigProps {
  onConfigChange: (config: ChatWidgetConfig) => void;
  initialConfig?: Partial<ChatWidgetConfig>;
}

export const ChatWidgetConfigurator: React.FC<ChatWidgetConfigProps> = ({
  onConfigChange,
  initialConfig = {}
}) => {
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
    ],
    ...initialConfig
  });

  const [generatedCode, setGeneratedCode] = useState('');

  const updateConfig = (updates: Partial<ChatWidgetConfig>) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    onConfigChange(newConfig);
    generateCode(newConfig);
  };

  const generateCode = (config: ChatWidgetConfig) => {
    const code = `// Chat Widget Configuration
const chatConfig = ${JSON.stringify(config, null, 2)};

// Initialize the chat widget
<FloatingChatWidget config={chatConfig} />

// Or for external websites (HTML/JS)
<script>
  window.AceKyaChatConfig = ${JSON.stringify(config, null, 2)};
</script>`;
    setGeneratedCode(code);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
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
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Chat Widget Configurator</h1>
        <p className="text-gray-600">Customize your AI chat widget with ease</p>
      </div>

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Basic
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Features
          </TabsTrigger>
          <TabsTrigger value="code" className="flex items-center gap-2">
            <Code className="w-4 h-4" />
            Code
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessId">Business ID</Label>
                  <Input
                    id="businessId"
                    value={config.businessId}
                    onChange={(e) => updateConfig({ businessId: e.target.value })}
                    placeholder="your_business_id"
                  />
                </div>
                <div>
                  <Label htmlFor="apiUrl">API URL</Label>
                  <Input
                    id="apiUrl"
                    value={config.apiUrl}
                    onChange={(e) => updateConfig({ apiUrl: e.target.value })}
                    placeholder="https://your-backend.com/api/v1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={config.title}
                    onChange={(e) => updateConfig({ title: e.target.value })}
                    placeholder="AI Assistant"
                  />
                </div>
                <div>
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input
                    id="subtitle"
                    value={config.subtitle}
                    onChange={(e) => updateConfig({ subtitle: e.target.value })}
                    placeholder="How can I help you today?"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="welcomeMessage">Welcome Message</Label>
                <Textarea
                  id="welcomeMessage"
                  value={config.welcomeMessage}
                  onChange={(e) => updateConfig({ welcomeMessage: e.target.value })}
                  placeholder="👋 Welcome! How can I help you today?"
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="placeholder">Input Placeholder</Label>
                <Input
                  id="placeholder"
                  value={config.placeholder}
                  onChange={(e) => updateConfig({ placeholder: e.target.value })}
                  placeholder="Type your message..."
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Appearance & Layout</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="position">Position</Label>
                  <Select value={config.position} onValueChange={(value) => updateConfig({ position: value as any })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bottom-right">Bottom Right</SelectItem>
                      <SelectItem value="bottom-left">Bottom Left</SelectItem>
                      <SelectItem value="top-right">Top Right</SelectItem>
                      <SelectItem value="top-left">Top Left</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="borderRadius">Border Radius</Label>
                  <Input
                    id="borderRadius"
                    value={config.borderRadius}
                    onChange={(e) => updateConfig({ borderRadius: e.target.value })}
                    placeholder="16px"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="width">Width (px)</Label>
                  <Input
                    id="width"
                    type="number"
                    value={config.width}
                    onChange={(e) => updateConfig({ width: parseInt(e.target.value) })}
                    placeholder="380"
                  />
                </div>
                <div>
                  <Label htmlFor="height">Height (px)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={config.height}
                    onChange={(e) => updateConfig({ height: parseInt(e.target.value) })}
                    placeholder="600"
                  />
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="primaryColor"
                      value={config.primaryColor}
                      onChange={(e) => updateConfig({ primaryColor: e.target.value })}
                      placeholder="#3B82F6"
                    />
                    <input
                      type="color"
                      value={config.primaryColor}
                      onChange={(e) => updateConfig({ primaryColor: e.target.value })}
                      className="w-12 h-10 rounded border"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="secondaryColor">Secondary Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="secondaryColor"
                      value={config.secondaryColor}
                      onChange={(e) => updateConfig({ secondaryColor: e.target.value })}
                      placeholder="#1E40AF"
                    />
                    <input
                      type="color"
                      value={config.secondaryColor}
                      onChange={(e) => updateConfig({ secondaryColor: e.target.value })}
                      className="w-12 h-10 rounded border"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="backgroundColor">Background Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="backgroundColor"
                      value={config.backgroundColor}
                      onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
                      placeholder="#FFFFFF"
                    />
                    <input
                      type="color"
                      value={config.backgroundColor}
                      onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
                      className="w-12 h-10 rounded border"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="textColor">Text Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="textColor"
                      value={config.textColor}
                      onChange={(e) => updateConfig({ textColor: e.target.value })}
                      placeholder="#1F2937"
                    />
                    <input
                      type="color"
                      value={config.textColor}
                      onChange={(e) => updateConfig({ textColor: e.target.value })}
                      className="w-12 h-10 rounded border"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Features & Behavior</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Display Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="showHeader">Show Header</Label>
                      <Switch
                        id="showHeader"
                        checked={config.showHeader}
                        onCheckedChange={(checked: boolean) => updateConfig({ showHeader: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="showAvatar">Show Avatar</Label>
                      <Switch
                        id="showAvatar"
                        checked={config.showAvatar}
                        onCheckedChange={(checked: boolean) => updateConfig({ showAvatar: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="showQuickActions">Show Quick Actions</Label>
                      <Switch
                        id="showQuickActions"
                        checked={config.showQuickActions}
                        onCheckedChange={(checked: boolean) => updateConfig({ showQuickActions: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="showTypingIndicator">Show Typing Indicator</Label>
                      <Switch
                        id="showTypingIndicator"
                        checked={config.showTypingIndicator}
                        onCheckedChange={(checked: boolean) => updateConfig({ showTypingIndicator: checked })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Behavior</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="autoOpen">Auto Open</Label>
                      <Switch
                        id="autoOpen"
                        checked={config.autoOpen}
                        onCheckedChange={(checked: boolean) => updateConfig({ autoOpen: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="enableRealChat">Enable Real Chat</Label>
                      <Switch
                        id="enableRealChat"
                        checked={config.enableRealChat}
                        onCheckedChange={(checked: boolean) => updateConfig({ enableRealChat: checked })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator />


              <div>
                <Label htmlFor="maxMessages">Max Messages</Label>
                <Input
                  id="maxMessages"
                  type="number"
                  value={config.maxMessages}
                  onChange={(e) => updateConfig({ maxMessages: parseInt(e.target.value) })}
                  placeholder="50"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="code" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Generated Code
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={copyToClipboard}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadConfig}>
                    <Download className="w-4 h-4 mr-2" />
                    Download Config
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                <code>{generatedCode}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ChatWidgetConfigurator;
