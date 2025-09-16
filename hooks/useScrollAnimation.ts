import { useEffect, useRef, useState } from "react";

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  delay?: number;
}

export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const { threshold = 0.1, rootMargin = '0px 0px -50px 0px', delay = 0 } = options;
  const [visibleElements, setVisibleElements] = useState<Set<string>>(new Set());
  const elementRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elementKey = entry.target.getAttribute('data-scroll-key');
            if (elementKey) {
              setVisibleElements(prev => new Set(prev).add(elementKey));
            }
          }
        });
      },
      {
        threshold,
        rootMargin
      }
    );

    Object.values(elementRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const registerElement = (key: string, options: { delay?: number } = {}) => {
    const elementDelay = options.delay || delay;
    return {
      ref: (el: HTMLElement | null) => { elementRefs.current[key] = el; },
      'data-scroll-key': key
    };
  };

  const getAnimationClasses = (key: string, existingClasses: string = '', options: { delay?: number } = {}) => {
    const elementDelay = options.delay || delay;
    const animationClasses = `transition-all duration-700 ${elementDelay > 0 ? `delay-${elementDelay}` : ''} ${
      visibleElements.has(key) 
        ? 'opacity-100 translate-y-0' 
        : 'opacity-0 translate-y-8'
    }`;
    return `${existingClasses} ${animationClasses}`.trim();
  };

  const isVisible = (key: string) => visibleElements.has(key);

  return { registerElement, getAnimationClasses, isVisible };
}
