"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Loader2,
  Sparkles,
  Zap,
  Clock,
  X,
  Minimize2,
  Maximize2,
  Settings,
  Phone,
  Mail,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { ChatMessage as ChatMessageType } from './chat-demo/types';

export interface ChatWidgetConfig {
  // Basic Configuration
  businessId: string;
  apiUrl?: string;
  
  // Appearance
  primaryColor?: string;
  secondaryColor?: string;
  backgroundColor?: string;
  textColor?: string;
  borderRadius?: string;
  
  // Position & Size
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  width?: number;
  height?: number;
  
  // Content
  title?: string;
  subtitle?: string;
  placeholder?: string;
  welcomeMessage?: string;
  
  // Features
  showHeader?: boolean;
  showQuickActions?: boolean;
  showTypingIndicator?: boolean;
  showTimestamp?: boolean;
  showAvatar?: boolean;
  
  // Quick Actions
  quickActions?: Array<{
    label: string;
    message: string;
    icon?: string;
  }>;
  
  // Behavior
  autoOpen?: boolean;
  maxMessages?: number;
  
  // API Configuration
  enableRealChat?: boolean;
  
  // Customization
  customCSS?: string;
  customJS?: string;
}

interface FloatingChatWidgetProps {
  config: ChatWidgetConfig;
  className?: string;
}

const defaultConfig: Partial<ChatWidgetConfig> = {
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
};

export const FloatingChatWidget: React.FC<FloatingChatWidgetProps> = ({
  config,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [userInput, setUserInput] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);

  // Merge config with defaults
  const finalConfig = { ...defaultConfig, ...config } as ChatWidgetConfig;

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (finalConfig.autoOpen) {
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);


  const handleSendMessage = async () => {
    if (!userInput.trim() || isTyping) return;

    const userMessage: ChatMessageType = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: userInput.trim(),
      timestamp: 0
    };

    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setIsTyping(true);

    if (finalConfig.enableRealChat && finalConfig.apiUrl) {
      try {
        const response = await fetch(`${finalConfig.apiUrl}/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: userMessage.content,
            business_id: finalConfig.businessId,
            user_id: `web_${Date.now()}`,
            platform: 'web'
          })
        });

        if (response.ok) {
          const data = await response.json();
          const aiMessage: ChatMessageType = {
            id: `ai-${Date.now()}`,
            type: 'ai',
            content: data.reply || 'Sorry, I couldn\'t process your message.',
            timestamp: 0
          };
          setMessages(prev => [...prev, aiMessage]);
        } else {
          throw new Error('API request failed');
        }
      } catch (error) {
        console.error('Chat API error:', error);
        const errorMessage: ChatMessageType = {
          id: `ai-${Date.now()}`,
          type: 'ai',
          content: 'Sorry, I\'m having trouble connecting right now. Please try again later.',
          timestamp: 0
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } else {
      // Demo response
      setTimeout(() => {
        const aiMessage: ChatMessageType = {
          id: `ai-${Date.now()}`,
          type: 'ai',
          content: "Thanks for your message! This is a demo chat interface. In a real implementation, this would connect to our AI backend.",
          timestamp: 0
        };
        setMessages(prev => [...prev, aiMessage]);
      }, 1500);
    }

    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setUserInput('');
  };

  const renderMessage = (message: ChatMessageType) => {
    const isUser = message.type === 'user';
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
      >
        <div className={`flex items-end gap-3 max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
          {!isUser && finalConfig.showAvatar && (
            <Avatar className="w-8 h-8">
              <AvatarFallback style={{ backgroundColor: finalConfig.primaryColor + '20' }}>
                <Bot className="w-4 h-4" style={{ color: finalConfig.primaryColor }} />
              </AvatarFallback>
            </Avatar>
          )}
          <div
            className={`px-4 py-2 rounded-2xl ${
              isUser
                ? 'rounded-br-md text-white'
                : 'rounded-bl-md bg-gray-100 text-gray-800'
            }`}
            style={{
              backgroundColor: isUser ? finalConfig.primaryColor : undefined,
              color: isUser ? 'white' : finalConfig.textColor
            }}
          >
            <p className="text-sm leading-relaxed">{message.content}</p>
            {message.metadata?.trackingNumber && (
              <p className="text-xs mt-1 opacity-90">
                Tracking: {message.metadata.trackingNumber} • Arrives tomorrow
              </p>
            )}
          </div>
          {isUser && finalConfig.showAvatar && (
            <Avatar className="w-8 h-8">
              <AvatarFallback style={{ backgroundColor: finalConfig.primaryColor + '20' }}>
                <User className="w-4 h-4" style={{ color: finalConfig.primaryColor }} />
              </AvatarFallback>
            </Avatar>
          )}
        </div>
      </motion.div>
    );
  };

  const getPositionClasses = () => {
    const positions = {
      'bottom-right': 'bottom-6 right-6',
      'bottom-left': 'bottom-6 left-6',
      'top-right': 'top-6 right-6',
      'top-left': 'top-6 left-6'
    };
    return positions[finalConfig.position!];
  };

  return (
    <div
      ref={widgetRef}
      className={`fixed z-50 ${className} w-full h-screen`}
      style={{ width: finalConfig.width, height: isMinimized ? 'auto' : finalConfig.height }}
    >
      {/* Toggle Button */}
      {!isOpen && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full h-full`}
        >
          <Button
            onClick={() => setIsOpen(true)}
            size="icon"
            className={`w-14 h-14 rounded-full ${getPositionClasses()} shadow-2xl`}
            style={{ backgroundColor: finalConfig.primaryColor }}
          >
            <MessageCircle className="w-6 h-6 text-white" />
          </Button>
        </motion.div>
      )}

      {/* Chat Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="w-full h-full"
          >
            <Card 
              className="overflow-hidden shadow-2xl border-0 h-full flex flex-col"
              style={{ 
                backgroundColor: finalConfig.backgroundColor,
                borderRadius: finalConfig.borderRadius
              }}
            >
              {finalConfig.showHeader && (
                <CardHeader 
                  className="text-white border-0 flex-shrink-0"
                  style={{ 
                    background: `linear-gradient(135deg, ${finalConfig.primaryColor}, ${finalConfig.secondaryColor})`
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <div>
                        <CardTitle className="text-white text-lg">{finalConfig.title}</CardTitle>
                        <p className="text-white/80 text-sm font-normal">{finalConfig.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsMinimized(!isMinimized)}
                        className="text-white hover:bg-white/20 h-8 w-8"
                      >
                        {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsOpen(false)}
                        className="text-white hover:bg-white/20 h-8 w-8"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              )}
              
              {!isMinimized && (
                <CardContent className="p-0 flex-1 flex flex-col">
                  {/* Chat Messages */}
                  <div 
                    ref={chatContainerRef}
                    className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50"
                  >
                    {messages.length === 0 && (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" 
                             style={{ backgroundColor: finalConfig.primaryColor + '20' }}>
                          <Bot className="w-8 h-8" style={{ color: finalConfig.primaryColor }} />
                        </div>
                        <p className="text-gray-600 text-sm">{finalConfig.welcomeMessage}</p>
                      </div>
                    )}
                    
                    <AnimatePresence>
                      {messages.map((message) => (
                        <div key={message.id}>
                          {renderMessage(message)}
                        </div>
                      ))}
                    </AnimatePresence>
                    
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                      >
                        <div className="flex items-center gap-3">
                          {finalConfig.showAvatar && (
                            <Avatar className="w-8 h-8">
                              <AvatarFallback style={{ backgroundColor: finalConfig.primaryColor + '20' }}>
                                <Bot className="w-4 h-4" style={{ color: finalConfig.primaryColor }} />
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <div className="bg-gray-100 px-4 py-2 rounded-2xl rounded-bl-md">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    
                    <div ref={messagesEndRef} />
                  </div>
                  
                  {/* Quick Actions */}
                  {finalConfig.showQuickActions && messages.length === 0 && finalConfig.quickActions && (
                    <div className="px-4 py-3 border-t bg-white/50">
                      <div className="flex flex-wrap gap-2">
                        {finalConfig.quickActions.map((action, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => setUserInput(action.message)}
                            className="text-xs"
                          >
                            {action.icon && <span className="mr-1">{action.icon}</span>}
                            {action.label}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Chat Input */}
                  <div className="border-t bg-white p-3 flex-shrink-0">
                    <div className="flex items-end gap-2">
                      <div className="flex-1">
                        <Textarea
                          value={userInput}
                          onChange={(e) => setUserInput(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder={finalConfig.placeholder}
                          className="min-h-[40px] max-h-24 resize-none text-sm"
                          disabled={isTyping}
                        />
                      </div>
                      <Button
                        onClick={handleSendMessage}
                        disabled={!userInput.trim() || isTyping}
                        size="icon"
                        className="h-10 w-10 rounded-full"
                        style={{ backgroundColor: finalConfig.primaryColor }}
                      >
                        {isTyping ? (
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                        ) : (
                          <Send className="w-4 h-4 text-white" />
                        )}
                      </Button>
                    </div>
                    
                    {/* Chat Controls */}
                    <div className="flex items-center justify-end mt-2 text-xs text-gray-500">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearChat}
                        className="text-xs h-6 px-2"
                      >
                        Clear
                      </Button>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingChatWidget;
