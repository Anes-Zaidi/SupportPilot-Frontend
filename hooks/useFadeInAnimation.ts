import { useEffect, useState } from "react";

interface UseFadeInAnimationOptions {
  delay?: number;
  duration?: number;
  staggerDelay?: number;
}

export function useFadeInAnimation(options: UseFadeInAnimationOptions = {}) {
  const { delay = 0, duration = 500, staggerDelay = 100 } = options;
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  // Handle staggered animation for individual items
  useEffect(() => {
    if (!isVisible) return;

    const timers: NodeJS.Timeout[] = [];
    
    // Create timers for each potential item (up to 20 items)
    for (let i = 0; i < 20; i++) {
      const timer = setTimeout(() => {
        setVisibleItems(prev => new Set(prev).add(i));
      }, i * staggerDelay);
      timers.push(timer);
    }

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [isVisible, staggerDelay]);

  const getFadeInClasses = (baseClasses: string = '') => {
    return `${baseClasses} transition-opacity duration-${duration} ${
      isVisible ? 'opacity-100' : 'opacity-0'
    }`.trim();
  };

  const getStaggeredClasses = (index: number, baseClasses: string = '') => {
    const isItemVisible = visibleItems.has(index);
    
    return `${baseClasses} transition-opacity duration-${duration} ${
      isItemVisible ? 'opacity-100' : 'opacity-0'
    }`.trim();
  };

  return {
    isVisible,
    getFadeInClasses,
    getStaggeredClasses,
    staggerDelay
  };
}
