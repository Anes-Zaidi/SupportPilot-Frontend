"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { FaPlay, FaTrash, FaDownload, FaUpload, FaRobot, FaUser } from 'react-icons/fa';
import { BusinessLayout } from '@/components/business';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { config } from '@/app/core/config';
import { getLogger } from '@/app/core/logger';
import { getSession } from '@/app/lib/session';
import axios from 'axios';
import routes from '@/app/lib/routes';
import { fetchApiKeys } from '../../../settings/api-keys/actions';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const logger = getLogger('PlaygroundPage');

export default function PlaygroundPage() {
  const { id } = useParams<{ id: string }>();
  const { b_id } = useParams<{ b_id: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);


    // Get current user session
    const session = await getSession();
    if (!session?.user?.id) {
      throw new Error('Authentication required. Please log in and try again.');
    }
    // To avoid the problem of token state not updating in time
    let tempToken = token;
    if(!token){
      try {
        const api_keys = await fetchApiKeys(b_id, session.user.id);
        logger.debug('Fetched API Keys:', api_keys);
  
        // Check if we have API keys
        if (!api_keys || !Array.isArray(api_keys) || api_keys.length === 0) {
          throw new Error('No API keys found for this business. Please create an API key first.');
        }
  
        // Get the first active API key
        for(const key of api_keys) {
          logger.debug(`API Key ID: ${key.id}, Status: ${key.status}`);
          if(key.type === 'private' && key.status === 'active') {
            setToken(key.key);
            tempToken = key.key;
            break;
          }
        }
  
        if (token) {
          throw new Error('API key is not available. Please create a new API key.');
        }
  
        logger.debug('API Token retrieved successfully:', token?.substring(0, 20) + '...');
  
      } catch (error) {
        logger.error('Failed to get API key:', error);
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 400) {
            throw new Error('Authentication required. Please log in and try again.');
          } else if (error.response?.status === 404) {
            throw new Error('No API keys found for this business. Please create an API key first.');
          } else {
            throw new Error(`Failed to retrieve API key: ${error.response?.data?.error || error.message}`);
          }
        }
        throw new Error('Failed to retrieve API key. Please try again.');
      }
    }

    try {
        // Send to the same webhook endpoint as the chat widget
        const response = await fetch(config.MOBILE_MESSAGING_WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key':  tempToken || ''
          },
          body: JSON.stringify({
            message: userMessage.content,
            copilot_id: id,
          })
        });

        if (response.ok) {
          const data = await response.json();
          console.log('API Response:', data); // Debug log
          
          // Handle different response structures
          let responseText = 'Sorry, I couldn\'t process your message.';


          // Walah just for safety, sometimes i change stuff and forget it is related to other things
          if (data?.data?.reply) {
            responseText = data.data.reply;
          } else if (data?.response) {
            responseText = data.response;
          } else if (data?.message) {
            responseText = data.message;
          } else if (typeof data === 'string') {
            responseText = data;
          }
          
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            type: 'assistant',
            content: responseText,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, assistantMessage]);
        } else {
          const errorData = await response.json().catch(() => ({}));
          console.error('API Error:', response.status, errorData);
          throw new Error(`API request failed: ${response.status}`);
        }
      } catch (error) {
        console.error('Playground API error:', error);
        
        let errorMessage = 'Sorry, I\'m having trouble connecting to the AI service right now. Please try again later.';
        
        if (error instanceof Error) {
          if (error.message.includes('Failed to fetch')) {
            errorMessage = 'Unable to connect to the AI service. Please check your internet connection and try again.';
          } else if (error.message.includes('API request failed')) {
            errorMessage = 'The AI service returned an error. Please try again or contact support if the issue persists.';
          }
        }
        
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: errorMessage,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantMessage]);
      } finally {
        setIsLoading(false);
      }
  };


  const clearChat = () => {
    setMessages([]);
  };

  const exportChat = () => {
    const chatData = {
      timestamp: new Date().toISOString(),
      messages: messages,
    };
    
    const blob = new Blob([JSON.stringify(chatData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `playground-chat-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importChat = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const chatData = JSON.parse(e.target?.result as string);
        if (chatData.messages) {
          setMessages(chatData.messages);
        }
      } catch (error) {
        console.error('Failed to parse chat file:', error);
        alert('Invalid chat file format');
      }
    };
    reader.readAsText(file);
  };

  return (
    <BusinessLayout
      title="Copilot Playground"
      subtitle="Test and interact with your Copilot configuration"
      breadcrumbs={[
        { label: "My Business", href: routes.myBusinesses },
        { label: "Dashboard", href: routes.DashboardId(id) },
        { label: "Playground" }
      ]}
    >  
      <div className="min-h-screen flex">
        {/* Right Panel - Chat Interface */}
        <div className="w-full bg-slate-900 flex flex-col p-8 lg:p-12">
          <div className="max-w-4xl mx-auto w-full space-y-4 flex-1 flex flex-col">

            {/* Chat Interface */}
            <Card className="bg-slate-800 border-slate-700 flex flex-col h-[800px]">
              <CardHeader className="space-y-1 flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FaRobot className="w-6 h-6 text-blue-400" />
                    <div>
                      <CardTitle className="text-xl text-white">Copilot Chat</CardTitle>
                      <CardDescription className="text-slate-400">
                        Test your Copilot 
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col space-y-4 min-h-0">
                {/* Action Buttons */}
                <div className="flex items-center gap-2 pb-4 border-b border-slate-700">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearChat}
                    className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500"
                  >
                    <FaTrash className="w-4 h-4 mr-2" />
                    Clear
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportChat}
                    className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500"
                  >
                    <FaDownload className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = '.json';
                      input.onchange = (e) => {
                        const target = e.target as HTMLInputElement;
                        if (target.files?.[0]) {
                          importChat({ target } as React.ChangeEvent<HTMLInputElement>);
                        }
                      };
                      input.click();
                    }}
                    className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500"
                  >
                    <FaUpload className="w-4 h-4 mr-2" />
                    Import
                  </Button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900 rounded-lg h-">
                  <div className="space-y-4">
                    {messages.length === 0 ? (
                      <div className="text-center text-slate-400 py-12">
                        <FaRobot className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                        <p className="text-lg font-medium mb-2">Start a conversation</p>
                        <p className="text-sm">Send a message to test your Copilot</p>
                      </div>
                    ) : (
                      messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                              message.type === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-700 text-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-2">
                              {message.type === 'user' ? (
                                <FaUser className="w-3 h-3" />
                              ) : (
                                <FaRobot className="w-3 h-3" />
                              )}
                              <span className="text-xs opacity-75">
                                {message.type === 'user' ? 'You' : 'Copilot'}
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            <p className="text-xs opacity-75 mt-2">
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                    
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-slate-700 text-slate-200 px-4 py-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <FaRobot className="w-3 h-3" />
                            <span className="text-xs opacity-75">Copilot</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="flex gap-2 flex-shrink-0">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-400"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <>
                        <FaPlay className="w-4 h-4 mr-2" />
                        Send
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </BusinessLayout>
  );
}
