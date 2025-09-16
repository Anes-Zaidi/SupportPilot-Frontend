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
    customerName: 'Sara Mohamed',
    messages: [
      { id: '1', sender: 'customer', text: "مرحباً! لدي سؤال عن طلبي #12345", time: '2:30 PM' },
      { id: '2', sender: 'ai', text: "أهلاً سارة! سأكون سعيداً لمساعدتك مع طلبك. دعيني أتحقق من التفاصيل", time: '2:31 PM' },
      { id: '3', sender: 'customer', text: "رائع، شكراً لك!", time: '2:31 PM' }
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
    customerName: 'Ahmed Al-Sharif',
    messages: [
      { id: '1', sender: 'customer', text: "متى سيصل طلبي؟ لقد انتظرت أسبوعاً كاملاً", time: '2:33 PM' }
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

// Single source of truth for all conversations and their notifications
// Languages rotate: English → Arabic → French → Spanish → Italian
const conversationData: Array<{
  app: 'facebook' | 'instagram' | 'whatsapp' | 'gmail';
  customerName: string;
  message: string;
  response: string;
  time: string;
}> = [
  // Cycle 1: English → Arabic → French → Spanish → Italian
  {
    app: 'instagram',
    customerName: 'Mike Chen',
    message: 'When will my package arrive?',
    response: "Hi Mike! Your package is scheduled to arrive on Friday between 2-4 PM. You'll get a notification when it's out for delivery! 📦",
    time: '2:32 PM'
  },
  {
    app: 'whatsapp',
    customerName: 'Ahmed Ziani',
    message: 'Salam khouya, L9it un probleme avec un produit chrito 3likom le dernier jour.',
    response: "Salam Ahmed! Donnez moi plus de détials et votre numéro de commande pour que je puisse vous aider.",
    time: '2:36 PM'
  },
  {
    app: 'facebook',
    customerName: 'Marie Dubois',
    message: 'Bonjour, est-ce que ce produit est disponible en taille L?',
    response: "Bonjour Marie! Oui, ce produit est disponible en taille L. Je peux vous l'ajouter au panier tout de suite. Souhaitez-vous passer commande? 👕",
    time: '2:34 PM'
  },
  {
    app: 'gmail',
    customerName: 'Ahmed Al-Sharif',
    message: 'متى سيصل طلبي؟ لقد انتظرت أسبوعاً كاملاً',
    response: "مرحباً أحمد! أعتذر عن التأخير. طلبك #12347 في طريقه إليك وسيصل غداً. ستحصل على رسالة تتبع قريباً 📦",
    time: '2:33 PM'
  },
  // {
  //   app: 'instagram',
  //   customerName: 'Carlos Rodriguez',
  //   message: '¿Cuándo llegará mi pedido? He estado esperando una semana',
  //   response: "¡Hola Carlos! Disculpa la demora. Tu pedido #12348 está en camino y llegará mañana. Te enviaremos el número de seguimiento pronto 📦",
  //   time: '2:35 PM'
  // },
  
  // Cycle 2: English → Arabic → French → Spanish → Italian
  // {
  //   app: 'gmail',
  //   customerName: 'John Smith',
  //   message: 'Order confirmation for #12346',
  //   response: "Hi John! Thank you for your order #12346! Your confirmation has been sent and your items will be processed within 24 hours. ✅",
  //   time: '2:37 PM'
  // },
  {
    app: 'whatsapp',
    customerName: 'Pierre Martin',
    message: 'Combien de temps prend la livraison en France?',
    response: "Bonjour Pierre! La livraison en France métropolitaine prend généralement 2-3 jours ouvrés. Nous proposons aussi la livraison express en 24h. 🇫🇷",
    time: '2:39 PM'
  },
  {
    app: 'gmail',
    customerName: 'Hamid Ben Ali',
    message: 'Salam, Rakom overt le venderi wla no?',
    response: "Salam Hamid! Oui nous avons ouvert le vendredi de 14h à 18h.",
    time: '2:40 PM'
  },
  {
    app: 'instagram',
    customerName: 'Mohammed Kareem',
    message: '7bit ne3ref votre politique de retour?',
    response: "Bonjour Mohammed! Oui, nous avons une politique de retour. Vous pouvez retourner un produit dans les 15 jours suivant la date de livraison avec le bon d'achat. 🔄",
    time: '2:41 PM'
  },
  
  {
    app: 'facebook',
    customerName: 'Antoine Rousseau',
    message: 'Avez-vous des codes de réduction disponibles?',
    response: "Salut Antoine! Oui, utilisez le code WELCOME10 pour 10% de réduction sur votre première commande. Valable jusqu'à la fin du mois! 🎉",
    time: '2:49 PM'
  },
  {
    app: 'instagram',
    customerName: 'Fatima Al-Nour',
    message: 'هل يمكنني تغيير لون المنتج؟',
    response: "أهلاً فاطمة! بالطبع يمكنك تغيير اللون. المنتج متوفر بـ 5 ألوان مختلفة. أي لون تفضلين؟ 🎨",
    time: '2:38 PM'
  },
  {
    app: 'gmail',
    customerName: 'Alex Rivera',
    message: "I would like to pass by your office today, are you open?",
    response: "Hey Alex! Yes we open all days from 9am to 5pm.",
    time: '2:47 PM'
  },

  // Cycle 3: English → Arabic → French → Spanish → Italian
  {
    app: 'whatsapp',
    customerName: 'David Kim',
    message: 'My order is missing an item',
    response: "Hi David! I'm sorry to hear that. Let me check your order details and help you get the missing item sorted out right away. 📦",
    time: '2:42 PM'
  },
  {
    app: 'gmail',
    customerName: 'Omar Al-Masri',
    message: 'استفسار عن سياسة الإرجاع والاستبدال',
    response: "مرحباً عمر! يمكنك إرجاع أي منتج خلال 30 يوماً من الشراء. المنتج يجب أن يكون في حالته الأصلية. هل تحتاج مساعدة في إرجاع منتج معين؟ 🔄",
    time: '2:43 PM'
  },
  {
    app: 'instagram',
    customerName: 'Sophie Leroy',
    message: 'Je souhaite retourner ma commande #12351',
    response: "Bonjour Sophie! Bien sûr, je peux vous aider avec le retour de votre commande #12351. Vous avez 30 jours pour effectuer un retour gratuit. 📦",
    time: '2:44 PM'
  },
  // {
  //   app: 'whatsapp',
  //   customerName: 'Diego Martinez',
  //   message: '¿Envían a toda España? ¿Cuánto cuesta el envío?',
  //   response: "¡Hola Diego! Sí, enviamos a toda España. El envío estándar cuesta 4.95€ y es gratis para pedidos superiores a 50€. ¡También tenemos envío express! 🇪🇸",
  //   time: '2:45 PM'
  // },
  // {
  //   app: 'gmail',
  //   customerName: 'Alessandro Bianchi',
  //   message: 'Il prodotto che ho ricevuto è difettoso, vorrei un rimborso',
  //   response: "Ciao Alessandro! Mi dispiace per il problema. Processerò immediatamente il rimborso. Riceverai il denaro entro 3-5 giorni lavorativi 💰",
  //   time: '2:46 PM'
  // },

  // Cycle 4: English → Arabic → French → Spanish → Italian
  {
    app: 'whatsapp',
    customerName: 'Layla Hassan',
    message: 'هل تشحنون للمملكة العربية السعودية؟',
    response: "أهلاً ليلى! نعم نشحن لجميع دول الخليج بما في ذلك السعودية. الشحن يستغرق 3-5 أيام عمل والدفع عند الاستلام متاح 🇸🇦",
    time: '2:48 PM'
  },

  // {
  //   app: 'instagram',
  //   customerName: 'Isabella Lopez',
  //   message: '¿Hacen descuentos para pedidos grandes? Necesito comprar para mi empresa',
  //   response: "¡Hola Isabella! Sí, ofrecemos descuentos para pedidos corporativos. Para más de 10 unidades, 15% de descuento. ¿Cuántas piezas necesitas? 💼",
  //   time: '2:50 PM'
  // },
];

// Generate conversation queue from the single source
export const conversationQueue: Conversation[] = conversationData.map(item => ({
  app: item.app,
  customerName: item.customerName,
  message: item.message,
  response: item.response
}));

// Generate notification queue from the single source
export const notificationQueue: Omit<Notification, 'id'>[] = conversationData.map(item => ({
  app: item.app,
  title: item.customerName,
  message: item.message,
  time: item.time
}));
