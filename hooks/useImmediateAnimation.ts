import { useState, useEffect } from "react";

interface UseImmediateAnimationOptions {
  delay?: number;
  duration?: number;
}

interface AnimationClasses {
  base: string;
  visible: string;
  hidden: string;
}

export function useImmediateAnimation(options: UseImmediateAnimationOptions = {}) {
  const { delay = 100, duration = 700 } = options;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const getAnimationClasses = (customDelay: number = 0): string => {
    const delayClass = customDelay > 0 ? `delay-${customDelay}` : '';
    const durationClass = `duration-${duration}`;
    
    return `transition-all ${durationClass} ${delayClass} ${
      isVisible 
        ? 'opacity-100 translate-y-0' 
        : 'opacity-0 translate-y-8'
    }`.trim();
  };

  const getStaggeredClasses = (index: number, staggerDelay: number = 200): string => {
    return getAnimationClasses(index * staggerDelay);
  };

  return { 
    isVisible, 
    getAnimationClasses, 
    getStaggeredClasses 
  };
}
