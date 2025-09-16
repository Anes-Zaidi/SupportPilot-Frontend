"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Loader2,
  Sparkles,
  Zap,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { demoConversation } from './chat-demo/conversationData';
import { ChatMessage as ChatMessageType } from './chat-demo/types';

interface ChatTemplateProps {
  className?: string;
  autoStart?: boolean;
  conversationSpeed?: 'slow' | 'normal' | 'fast';
  showHeader?: boolean;
  title?: string;
  subtitle?: string;
}

export const ChatTemplate: React.FC<ChatTemplateProps> = ({
  className = '',
  autoStart = true,
  conversationSpeed = 'normal',
  showHeader = true,
  title = 'AI Chat Assistant',
  subtitle = 'Experience the power of AI conversation'
}) => {
  const { t } = useTranslation('landing');
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [visibleMessages, setVisibleMessages] = useState<Set<string>>(new Set());
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [userInput, setUserInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const speedMultiplier = {
    slow: 1.5,
    normal: 1,
    fast: 0.7
  }[conversationSpeed];

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (autoStart) {
      startConversation();
    }
  }, [autoStart]);

  useEffect(() => {
    scrollToBottom();
  }, [visibleMessages]);

  const startConversation = () => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    setMessages([]);
    setVisibleMessages(new Set());

    // Convert conversation data to full messages with IDs
    const fullMessages: ChatMessageType[] = demoConversation.map((msg, index) => ({
      ...msg,
      id: `msg-${index}`,
      timestamp: msg.timestamp * speedMultiplier
    }));

    setMessages(fullMessages);

    // Schedule message appearances
    fullMessages.forEach((message, index) => {
      setTimeout(() => {
        setVisibleMessages(prev => {
          const newSet = new Set(prev);
          
          // If this is an AI message, remove any previous typing indicator
          if (message.type === 'ai') {
            fullMessages.forEach((msg, msgIndex) => {
              if (msgIndex < index && msg.type === 'typing') {
                newSet.delete(msg.id);
              }
            });
          }
          
          newSet.add(message.id);
          return newSet;
        });

        // If this is the last message, restart after a delay
        if (index === fullMessages.length - 1) {
          setTimeout(() => {
            setIsPlaying(false);
            setTimeout(() => startConversation(), 2000);
          }, 3000);
        }
      }, message.timestamp);
    });
  };

  const handleSendMessage = () => {
    if (!userInput.trim() || isTyping) return;

    const userMessage: ChatMessageType = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: userInput.trim(),
      timestamp: 0
    };

    setMessages(prev => [...prev, userMessage]);
    setVisibleMessages(prev => new Set([...prev, userMessage.id]));
    setUserInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: ChatMessageType = {
        id: `ai-${Date.now()}`,
        type: 'ai',
        content: "Thanks for your message! This is a demo chat interface. In a real implementation, this would connect to our AI backend.",
        timestamp: 0
      };

      setMessages(prev => [...prev, aiMessage]);
      setVisibleMessages(prev => new Set([...prev, aiMessage.id]));
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const renderMessage = (message: ChatMessageType) => {
    if (!visibleMessages.has(message.id)) return null;

    if (message.type === 'typing') {
      return (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-start"
        >
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-blue-100">
                <Bot className="w-4 h-4 text-blue-600" />
              </AvatarFallback>
            </Avatar>
            <div className="bg-muted px-4 py-2 rounded-2xl rounded-bl-md">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        </motion.div>
      );
    }

    const isUser = message.type === 'user';
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
      >
        <div className={`flex items-end gap-3 max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
          {!isUser && (
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-blue-100">
                <Bot className="w-4 h-4 text-blue-600" />
              </AvatarFallback>
            </Avatar>
          )}
          <div
            className={`px-4 py-2 rounded-2xl ${
              isUser
                ? 'bg-primary text-primary-foreground rounded-br-md'
                : 'bg-muted text-foreground rounded-bl-md'
            }`}
          >
            <p className="text-sm leading-relaxed">{message.content}</p>
            {message.metadata?.trackingNumber && (
              <p className="text-xs mt-1 opacity-90">
                Tracking: {message.metadata.trackingNumber} • Arrives tomorrow
              </p>
            )}
          </div>
          {isUser && (
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-primary/10">
                <User className="w-4 h-4 text-primary" />
              </AvatarFallback>
            </Avatar>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className={`w-full max-w-4xl mx-auto ${className}`}>
      <Card className="overflow-hidden shadow-2xl border-0 bg-white/80 backdrop-blur-sm hover:shadow-3xl transition-all duration-300">
        {showHeader && (
          <CardHeader className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <div>
                  <CardTitle className="text-white text-lg">{title}</CardTitle>
                  <p className="text-blue-100 text-sm font-normal">{subtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  <Sparkles className="w-3 h-3 mr-1" />
                  AI Powered
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  <Clock className="w-3 h-3 mr-1" />
                  &lt; 1s
                </Badge>
              </div>
            </div>
          </CardHeader>
        )}
        
        <CardContent className="p-0">
          {/* Chat Messages */}
          <div 
            ref={chatContainerRef}
            className="h-80 md:h-96 overflow-y-auto p-4 md:p-6 space-y-4 bg-gradient-to-b from-white to-blue-50/10 scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-transparent"
          >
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
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-blue-100">
                      <Bot className="w-4 h-4 text-blue-600" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted px-4 py-2 rounded-2xl rounded-bl-md">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-75"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-150"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Quick Actions */}
          {messages.length === 0 && (
            <div className="px-4 md:px-6 py-4 border-t bg-gray-50/50">
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setUserInput("Hi! Where is my order?")}
                  className="text-xs"
                >
                  📦 Track Order
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setUserInput("I need help with my account")}
                  className="text-xs"
                >
                  👤 Account Help
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setUserInput("What are your business hours?")}
                  className="text-xs"
                >
                  🕒 Business Hours
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setUserInput("How can I return an item?")}
                  className="text-xs"
                >
                  🔄 Returns
                </Button>
              </div>
            </div>
          )}

          {/* Chat Input */}
          <div className="border-t bg-white p-3 md:p-4">
            <div className="flex items-end gap-2 md:gap-3">
              <div className="flex-1">
                <Textarea
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message here..."
                  className="min-h-[44px] max-h-32 resize-none border-gray-200 focus:border-primary focus:ring-primary/20"
                  disabled={isTyping}
                />
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!userInput.trim() || isTyping}
                size="icon"
                className="h-11 w-11 rounded-full bg-primary hover:bg-primary/90"
              >
                {isTyping ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
              <span>Press Enter to send, Shift+Enter for new line</span>
              <div className="flex items-center gap-2">
                <Zap className="w-3 h-3" />
                <span>Powered by AceKya AI</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Demo Controls */}
      <div className="text-center mt-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={startConversation}
            disabled={isPlaying}
            className="bg-white/80 backdrop-blur-sm border-blue-200 text-blue-700 hover:bg-blue-50"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            {isPlaying ? 'Demo Running...' : 'Restart Demo'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setMessages([]);
              setVisibleMessages(new Set());
              setUserInput('');
              setIsPlaying(false);
            }}
            className="bg-white/80 backdrop-blur-sm border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Clear Chat
          </Button>
        </div>
        <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-blue-200 text-blue-700">
          <Zap className="w-3 h-3 mr-1" />
          Live Demo - Experience AI conversation in real-time
        </Badge>
      </div>
    </div>
  );
};

export default ChatTemplate;
