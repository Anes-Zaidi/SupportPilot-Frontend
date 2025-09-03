import { FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { AppScreen, Notification, Conversation } from './types';

export const appConfig = {
  facebook: {
    icon: FaFacebook,
    color: 'bg-blue-600',
    name: 'Facebook',
    bgColor: 'bg-blue-50'
  },
  instagram: {
    icon: FaInstagram,
    color: 'bg-gradient-to-br from-purple-500 to-pink-500',
    name: 'Instagram',
    bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50'
  },
  whatsapp: {
    icon: FaWhatsapp,
    color: 'bg-green-500',
    name: 'WhatsApp',
    bgColor: 'bg-green-50'
  },
  gmail: {
    icon: FaEnvelope,
    color: 'bg-red-500',
    name: 'Gmail',
    bgColor: 'bg-red-50'
  }
};

export const initialScreens: Omit<AppScreen, 'id'>[] = [
  {
    app: 'facebook',
    customerName: 'Sarah Johnson',
    messages: [
      { id: '1', sender: 'customer', text: "Hi! I have a question about my order #12345", time: '2:30 PM' },
      { id: '2', sender: 'ai', text: "Hello Sarah! I'd be happy to help with your order. Let me check the details for you.", time: '2:31 PM' },
      { id: '3', sender: 'customer', text: "Great, thank you!", time: '2:31 PM' }
    ],
    isActive: true
  },
  {
    app: 'instagram',
    customerName: 'Mike Chen',
    messages: [
      { id: '1', sender: 'customer', text: "When will my package arrive?", time: '2:32 PM' }
    ],
    isActive: false
  },
  {
    app: 'whatsapp',
    customerName: 'Emma Davis',
    messages: [
      { id: '1', sender: 'customer', text: "Can I change my delivery address?", time: '2:33 PM' }
    ],
    isActive: false
  },
  {
    app: 'gmail',
    customerName: 'John Smith',
    messages: [
      { id: '1', sender: 'customer', text: "Order confirmation for #12346", time: '2:34 PM' }
    ],
    isActive: false
  }
];

export const conversationQueue: Conversation[] = [
  {
    app: 'instagram',
    customerName: 'Mike Chen',
    message: 'When will my package arrive?',
    response: "Hi Mike! Your package is scheduled to arrive on Friday between 2-4 PM. You'll get a notification when it's out for delivery! 📦"
  },
  {
    app: 'whatsapp',
    customerName: 'Emma Davis',
    message: 'Can I change my delivery address?',
    response: "Hello Emma! Absolutely, I can help you update your delivery address. Please provide the new address and I'll update it right away. 🏠"
  },
  {
    app: 'gmail',
    customerName: 'John Smith',
    message: 'Order confirmation for #12346',
    response: "Hi John! Thank you for your order #12346! Your confirmation has been sent and your items will be processed within 24 hours. ✅"
  },
  {
    app: 'instagram',
    customerName: 'Lisa Wang',
    message: 'Do you have this in size L?',
    response: "Hi Lisa! Yes, we have that item in size L. Would you like me to check the current stock and add it to your cart? 👕"
  },
  {
    app: 'whatsapp',
    customerName: 'David Kim',
    message: 'My order is missing an item',
    response: "Hi David! I'm sorry to hear that. Let me check your order details and help you get the missing item sorted out right away. 📦"
  },
  {
    app: 'gmail',
    customerName: 'Sophie Brown',
    message: 'Bulk order inquiry for our company',
    response: "Hello Sophie! We'd love to discuss bulk ordering options for your company. Let me connect you with our B2B team. 💼"
  },
  {
    app: 'instagram',
    customerName: 'Alex Rivera',
    message: "What's your return policy?",
    response: "Hey Alex! Our return policy allows returns within 30 days of purchase. Items must be unused and in original packaging. 🔄"
  },
  {
    app: 'whatsapp',
    customerName: 'Maria Garcia',
    message: 'Can you help me track my lost package?',
    response: "Hi Maria! I'll help you track your lost package. Can you provide your order number so I can investigate? 🔍"
  },
  {
    app: 'gmail',
    customerName: 'Tom Wilson',
    message: 'Do you ship internationally?',
    response: "Hi Tom! Yes, we ship to over 50 countries worldwide. Shipping times vary by location. Where are you located? 🌍"
  }
];

export const notificationQueue: Omit<Notification, 'id'>[] = [
  {
    app: 'instagram',
    title: 'Mike Chen',
    message: 'When will my package arrive?',
    time: '2:32 PM'
  },
  {
    app: 'whatsapp',
    title: 'Emma Davis',
    message: 'Can I change my delivery address?',
    time: '2:33 PM'
  },
  {
    app: 'gmail',
    title: 'John Smith',
    message: 'Order confirmation for #12346',
    time: '2:34 PM'
  },
  {
    app: 'instagram',
    title: 'Lisa Wang',
    message: 'Do you have this in size L?',
    time: '2:35 PM'
  },
  {
    app: 'whatsapp',
    title: 'David Kim',
    message: 'My order is missing an item',
    time: '2:36 PM'
  },
  {
    app: 'gmail',
    title: 'Sophie Brown',
    message: 'Bulk order inquiry for our company',
    time: '2:37 PM'
  },
  {
    app: 'instagram',
    title: 'Alex Rivera',
    message: "What's your return policy?",
    time: '2:38 PM'
  },
  {
    app: 'whatsapp',
    title: 'Maria Garcia',
    message: 'Can you help me track my lost package?',
    time: '2:39 PM'
  },
  {
    app: 'gmail',
    title: 'Tom Wilson',
    message: 'Do you ship internationally?',
    time: '2:40 PM'
  }
];
