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

  // Guards
  const hasStartedRef = useRef(false);
  const isProcessingRef = useRef(false);

  useEffect(() => {
    if (autoStart && !hasStartedRef.current) {
      hasStartedRef.current = true;
      startDemo();
    }

    return () => {
      // Clear timers
      timeoutRefs.current.forEach(clearTimeout);
      timeoutRefs.current = [];
      // Reset guards to allow restart after Fast Refresh/remount
      hasStartedRef.current = false;
      isProcessingRef.current = false;
      // Ensure state is reset so startDemo can run next mount
      setIsPlaying(false);
      setIsTyping(false);
      setShowNotification(false);
      setCurrentNotification(null);
    };
  }, [autoStart]);

  const startDemo = () => {
    if (isPlaying) return;

    console.log('[MultiAppDemo] ▶️ Starting demo');

    // reset processing lock
    isProcessingRef.current = false;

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
    const t1 = setTimeout(() => {
      console.log('[MultiAppDemo] ⌨️ AI typing in facebook...');
      setIsTyping(true);
      const t2 = setTimeout(() => {
        setIsTyping(false);
        // Add AI response to Facebook conversation
        const firstResponse = "I can see your order #12345 is currently being processed and will ship tomorrow. You'll receive a tracking number via email.";
        console.log('[MultiAppDemo] 💬 facebook response →', {
          customer: initialScreens[0]?.customerName,
          response: firstResponse
        });
        setScreens(prev => prev.map(screen => 
          screen.app === 'facebook' 
            ? {
                ...screen,
                messages: [...screen.messages, {
                  id: generateUniqueId(),
                  sender: 'ai',
                  text: firstResponse,
                  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]
              }
            : screen
        ));

        // Start showing notifications after Facebook response
        const t3 = setTimeout(() => {
          console.log('[MultiAppDemo] 🔔 Showing first notification...');
          showNextNotification();
        }, 1200);
        timeoutRefs.current.push(t3);
      }, 1200);
      timeoutRefs.current.push(t2);
    }, 1800);
    timeoutRefs.current.push(t1);
  };

  const showNextNotification = () => {
    // prevent overlapping notifications
    if (isProcessingRef.current) {
      console.log('[MultiAppDemo] ⏸️ Skipping notification: processing in progress');
      return;
    }
    isProcessingRef.current = true;

    if (currentIndexRef.current >= notificationQueue.length) {
      // All notifications processed, restart demo
      const t = setTimeout(() => {
        console.log('[MultiAppDemo] 🔁 Reached end of queue. Restarting demo...');
        setIsPlaying(false);
        const tRestart = setTimeout(() => startDemo(), 800);
        timeoutRefs.current.push(tRestart);
      }, 1200);
      timeoutRefs.current.push(t);
      return;
    }

    const nextNotification = notificationQueue[currentIndexRef.current];
    
    const newNotification: Notification = {
      ...nextNotification,
      id: `notif-${currentIndexRef.current}`
    };

    console.log('[MultiAppDemo] 🔔 Notification', {
      index: currentIndexRef.current,
      app: nextNotification.app,
      customer: nextNotification.title,
      message: nextNotification.message,
      time: nextNotification.time
    });

    setCurrentNotification(newNotification);
    setShowNotification(true);

    // Hide notification after 1.2 seconds and switch to that app
    const t = setTimeout(() => {
      setShowNotification(false);
      switchToApp(nextNotification.app);
    }, 1200);
    timeoutRefs.current.push(t);
  };

  const switchToApp = (appName: string) => {
    // Get the current conversation from the queue
    const currentConversation = conversationQueue[currentIndexRef.current];
    console.log('[MultiAppDemo] 📲 Switching app', {
      to: appName,
      customer: currentConversation.customerName,
      customerMessage: currentConversation.message
    });
    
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
    const t1 = setTimeout(() => {
      console.log('[MultiAppDemo] ⌨️ AI typing in', appName);
      setIsTyping(true);
      
      const t2 = setTimeout(() => {
        setIsTyping(false);
        
        // Add AI response to the conversation (replace messages completely)
        console.log('[MultiAppDemo] 🤖 AI response', {
          app: appName,
          customer: currentConversation.customerName,
          messageIn: currentConversation.message,
          messageOut: currentConversation.response
        });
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
        const t3 = setTimeout(() => {
          // Increment notification index and show next notification
          currentIndexRef.current += 1;
          setNotificationIndex(currentIndexRef.current);
          console.log('[MultiAppDemo] ➡️ Next conversation index', currentIndexRef.current);

          // release processing lock right before scheduling next step
          isProcessingRef.current = false;

          // Show next notification
          const t4 = setTimeout(() => {
            showNextNotification();
          }, 600);
          timeoutRefs.current.push(t4);
        }, 1400);
        timeoutRefs.current.push(t3);

      }, 1000);
      timeoutRefs.current.push(t2);
    }, 600);
    timeoutRefs.current.push(t1);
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
