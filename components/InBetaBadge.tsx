import React from 'react';
import { Sparkles, ExternalLink } from 'lucide-react';
import { cn } from '@/app/lib/utils';

interface InBetaBadgeProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'secondary';
  showRequestAccess?: boolean;
  onRequestAccess?: () => void;
}

export default function InBetaBadge({ 
  className, 
  size = 'md',
  variant = 'default',
  showRequestAccess = true,
  onRequestAccess
}: InBetaBadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const variantClasses = {
    default: 'bg-gradient-to-r from-amber-400 to-orange-500 text-white border-0',
    outline: 'bg-transparent text-amber-600 border border-amber-200 hover:bg-amber-50',
    secondary: 'bg-amber-100 text-amber-800 border-0'
  };

  const handleRequestAccess = () => {
    if (onRequestAccess) {
      onRequestAccess();
    } else {
      // Default behavior - could open a modal or redirect to a contact form
      window.open('mailto:support@acekya.com?subject=Beta Access Request', '_blank');
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200',
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
      >
        <Sparkles className={cn(
          size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-4 h-4' : 'w-5 h-5'
        )} />
        <span>In Beta</span>
      </div>
      
      {showRequestAccess && (
        <button
          onClick={handleRequestAccess}
          className={cn(
            'inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200 group',
            'hover:underline'
          )}
        >
          <span>Request access to use this feature</span>
          <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
        </button>
      )}
    </div>
  );
}
