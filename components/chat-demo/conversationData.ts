import { ChatMessage } from './types';

export const demoConversation: Omit<ChatMessage, 'id'>[] = [
  {
    type: 'user',
    content: 'Hi! Where is my order #12345?',
    timestamp: 500,
  },
  {
    type: 'typing',
    content: '',
    timestamp: 1500,
  },
  {
    type: 'ai',
    content: 'Your order #12345 was shipped yesterday! 📦',
    timestamp: 2500,
    metadata: {
      trackingNumber: 'TRK789',
      orderId: '12345'
    }
  },
  {
    type: 'user',
    content: 'Great! Can I change my delivery address?',
    timestamp: 4000,
  },
  {
    type: 'typing',
    content: '',
    timestamp: 5000,
  },
  {
    type: 'ai',
    content: 'I can help you with that! Since your package is in transit, I\'ll contact the carrier to update your delivery address. What\'s your new address?',
    timestamp: 6500,
  },
  {
    type: 'user',
    content: '123 New Street, City, State 12345',
    timestamp: 8000,
  },
  {
    type: 'typing',
    content: '',
    timestamp: 9000,
  },
  {
    type: 'ai',
    content: 'Perfect! ✅ I\'ve updated your delivery address with the carrier. You\'ll receive a confirmation email shortly. Your package will now be delivered to 123 New Street tomorrow between 2-6 PM.',
    timestamp: 10500,
  },
  {
    type: 'user',
    content: 'Amazing! Thank you so much! 🙏',
    timestamp: 12000,
  },
  {
    type: 'typing',
    content: '',
    timestamp: 12800,
  },
  {
    type: 'ai',
    content: 'You\'re very welcome! Is there anything else I can help you with today? 😊',
    timestamp: 13800,
  }
];
