import React from 'react';

interface GridBackgroundProps {
  className?: string;
  gridSize?: number;
  opacity?: number;
  color?: string;
  gradientDirection?: 'horizontal' | 'vertical' | 'radial';
  gradientIntensity?: 'subtle' | 'medium' | 'strong';
  children?: React.ReactNode;
}

export const GridBackground: React.FC<GridBackgroundProps> = ({
  className = '',
  gridSize = 60,
  opacity = 0.15,
  color = 'rgba(0,0,0,0.15)',
  gradientDirection = 'horizontal',
  gradientIntensity = 'medium',
  children
}) => {
  const getGradientMask = () => {
    const baseColor = color.replace(/[\d.]+\)$/, '1)');
    
    switch (gradientDirection) {
      case 'horizontal':
        const horizontalStops = gradientIntensity === 'subtle' 
          ? 'transparent 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.3) 70%, transparent 100%'
          : gradientIntensity === 'medium'
          ? 'transparent 0%, rgba(0,0,0,0.5) 20%, rgba(0,0,0,0.5) 80%, transparent 100%'
          : 'transparent 0%, rgba(0,0,0,0.7) 15%, rgba(0,0,0,0.7) 85%, transparent 100%';
        return `linear-gradient(to right, ${horizontalStops})`;
      
      case 'vertical':
        const verticalStops = gradientIntensity === 'subtle'
          ? 'transparent 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.3) 70%, transparent 100%'
          : gradientIntensity === 'medium'
          ? 'transparent 0%, rgba(0,0,0,0.5) 20%, rgba(0,0,0,0.5) 80%, transparent 100%'
          : 'transparent 0%, rgba(0,0,0,0.7) 15%, rgba(0,0,0,0.7) 85%, transparent 100%';
        return `linear-gradient(to bottom, ${verticalStops})`;
      
      case 'radial':
        const radialStops = gradientIntensity === 'subtle'
          ? 'transparent 0%, rgba(0,0,0,0.3) 50%, transparent 100%'
          : gradientIntensity === 'medium'
          ? 'transparent 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.5) 60%, transparent 100%'
          : 'transparent 0%, rgba(0,0,0,0.7) 30%, rgba(0,0,0,0.7) 70%, transparent 100%';
        return `radial-gradient(circle, ${radialStops})`;
      
      default:
        return 'none';
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Grid Background Pattern */}
      <div className="absolute inset-0">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `
              linear-gradient(${color} 1px, transparent 1px),
              linear-gradient(90deg, ${color} 1px, transparent 1px)
            `,
            backgroundSize: `${gridSize}px ${gridSize}px`,
            maskImage: getGradientMask(),
            WebkitMaskImage: getGradientMask()
          }}
        />
      </div>
      
      {/* Content */}
      {children && (
        <div className="relative z-10">
          {children}
        </div>
      )}
    </div>
  );
};

export default GridBackground;
