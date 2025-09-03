export interface ChatMessage {
  id: string;
  type: 'user' | 'ai' | 'typing';
  content: string;
  timestamp: number;
  metadata?: {
    trackingNumber?: string;
    orderId?: string;
  };
}

export interface ChatDemoProps {
  className?: string;
  autoStart?: boolean;
  conversationSpeed?: 'slow' | 'normal' | 'fast';
}
