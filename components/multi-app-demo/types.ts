export interface Message {
  id: string;
  sender: 'customer' | 'ai';
  text: string;
  time: string;
}

export interface AppScreen {
  id: string;
  app: 'facebook' | 'instagram' | 'whatsapp' | 'gmail';
  customerName: string;
  messages: Message[];
  isActive: boolean;
}

export interface Notification {
  id: string;
  app: 'facebook' | 'instagram' | 'whatsapp' | 'gmail';
  title: string;
  message: string;
  time: string;
}

export interface MultiAppDemoProps {
  className?: string;
  autoStart?: boolean;
}

export interface Conversation {
  app: 'facebook' | 'instagram' | 'whatsapp' | 'gmail';
  customerName: string;
  message: string;
  response: string;
}
