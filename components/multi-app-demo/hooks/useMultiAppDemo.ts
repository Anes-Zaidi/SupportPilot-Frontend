import { useState, useEffect, useRef } from 'react';
import { AppScreen, Notification } from '../types';
import { initialScreens, conversationQueue, notificationQueue } from '../config';

// generate unique IDs
let messageIdCounter = 0;
const generateUniqueId = () => {
  messageIdCounter += 1;
  return `${Date.now()}-${messageIdCounter}`;
};

export const useMultiAppDemo = (autoStart: boolean = true) => {
  const [screens, setScreens] = useState<AppScreen[]>([]);
  const [currentApp, setCurrentApp] = useState<string>('facebook');
  const [isTyping, setIsTyping] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [notificationIndex, setNotificationIndex] = useState(0);
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);
  const currentIndexRef = useRef(0);

  useEffect(() => {
    if (autoStart) {
      startDemo();
    }

    return () => {
      timeoutRefs.current.forEach(clearTimeout);
    };
  }, [autoStart]);

  const startDemo = () => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    setScreens(initialScreens.map((screen, index) => ({ ...screen, id: `screen-${index}` })));
    setCurrentApp('facebook');
    setIsTyping(false);
    setShowNotification(false);
    setCurrentNotification(null);
    setNotificationIndex(0);
    currentIndexRef.current = 0;

    // Clear any existing timeouts
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current = [];

    // Start with AI typing in Facebook conversation
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        // Add AI response to Facebook conversation
        setScreens(prev => prev.map(screen => 
          screen.app === 'facebook' 
            ? {
                ...screen,
                messages: [...screen.messages, {
                  id: generateUniqueId(),
                  sender: 'ai',
                  text: "I can see your order #12345 is currently being processed and will ship tomorrow. You'll receive a tracking number via email.",
                  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]
              }
            : screen
        ));

        // Start showing notifications after Facebook response
        setTimeout(() => {
          showNextNotification();
        }, 2000);
      }, 2000);
    }, 3000);
  };

  const showNextNotification = () => {
    if (currentIndexRef.current >= notificationQueue.length) {
      // All notifications processed, restart demo
      setTimeout(() => {
        setIsPlaying(false);
        setTimeout(() => startDemo(), 2000);
      }, 3000);
      return;
    }

    const nextNotification = notificationQueue[currentIndexRef.current];
    
    const newNotification: Notification = {
      ...nextNotification,
      id: `notif-${currentIndexRef.current}`
    };

    setCurrentNotification(newNotification);
    setShowNotification(true);

    // Hide notification after 2 seconds and switch to that app
    setTimeout(() => {
      setShowNotification(false);
      switchToApp(nextNotification.app);
    }, 2000);
  };

  const switchToApp = (appName: string) => {
    
    // Get the current conversation from the queue
    const currentConversation = conversationQueue[currentIndexRef.current];
    
    // Update the screen content BEFORE switching to the app
    setScreens(prev => prev.map(screen => 
      screen.app === appName 
        ? {
            ...screen,
            customerName: currentConversation.customerName,
            messages: [
              { 
                id: generateUniqueId(),
                sender: 'customer', 
                text: currentConversation.message, 
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }
            ]
          }
        : screen
    ));
    
    // Now switch to the app
    setCurrentApp(appName);
    
    // Simulate AI typing and responding
    setTimeout(() => {
      setIsTyping(true);
      
      setTimeout(() => {
        setIsTyping(false);
        


        // Add AI response to the conversation (replace messages completely)
        setScreens(prev => prev.map(screen => 
          screen.app === appName 
            ? {
                ...screen,
                messages: [
                  { 
                    id: generateUniqueId(),
                    sender: 'customer', 
                    text: currentConversation.message, 
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  },
                  {
                    id: generateUniqueId(),
                    sender: 'ai',
                    text: currentConversation.response,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  }
                ]
              }
            : screen
        ));

        // Switch to next conversation after a delay
        setTimeout(() => {
          // Increment notification index and show next notification
          currentIndexRef.current += 1;
          setNotificationIndex(currentIndexRef.current);
          
          // Show next notification
          setTimeout(() => {
            showNextNotification();
          }, 1000);
        }, 3000);

      }, 2000);
    }, 1000);
  };

  return {
    screens,
    currentApp,
    isTyping,
    isPlaying,
    showNotification,
    currentNotification,
    notificationIndex,
    startDemo
  };
};
