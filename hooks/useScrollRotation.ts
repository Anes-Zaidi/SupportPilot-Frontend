import { useState, useEffect, useRef } from "react";

interface UseScrollRotationOptions {
  initialRotation?: number;
  finalRotation?: number;
  axis?: 'x' | 'y' | 'z';
  threshold?: number;
  rootMargin?: string;
}

export function useScrollRotation(options: UseScrollRotationOptions = {}) {
  const {
    initialRotation = 70,
    finalRotation = 0,
    axis = 'x',
    threshold = 0.3,
    rootMargin = '0px 0px -100px 0px'
  } = options;

  const [rotation, setRotation] = useState(initialRotation);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Smooth transition to final rotation when element comes into view
            setRotation(finalRotation);
          } else {
            setIsVisible(false);
            // Reset to initial rotation when element goes out of view
            setRotation(initialRotation);
          }
        });
      },
      {
        threshold,
        rootMargin
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [initialRotation, finalRotation, threshold, rootMargin]);

  const registerElement = () => ({
    ref: (el: HTMLElement | null) => { elementRef.current = el; }
  });

  const getTransformStyle = (duration: number = 1000, additionalTransforms: string = ''): React.CSSProperties => {
    const rotateProperty = `rotate${axis.toUpperCase()}(${rotation}deg)`;
    
    return {
      transform: rotateProperty,
      transition: `transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
      '--rotation-x': `${rotation}deg`,
      transformStyle: 'preserve-3d'
    } as React.CSSProperties;
  };

  const getContainerStyle = (): React.CSSProperties => ({
    perspective: '1000px',
    perspectiveOrigin: 'center center'
  });

  return {
    rotation,
    isVisible,
    registerElement,
    getTransformStyle,
    getContainerStyle
  };
}
