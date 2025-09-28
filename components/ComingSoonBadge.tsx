import React from 'react';
import { Clock } from 'lucide-react';
import { cn } from '@/app/lib/utils';

interface ComingSoonBadgeProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'secondary';
}

export default function ComingSoonBadge({ 
  className, 
  size = 'md',
  variant = 'default' 
}: ComingSoonBadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const variantClasses = {
    default: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0',
    outline: 'bg-transparent text-blue-600 border border-blue-200 hover:bg-blue-50',
    secondary: 'bg-gray-100 text-gray-700 border-0'
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      <Clock className={cn(
        size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-4 h-4' : 'w-5 h-5'
      )} />
      <span>Coming Soon</span>
    </div>
  );
}
