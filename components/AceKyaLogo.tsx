import Link from "next/link";
import { COMPANY_NAME } from '@/app/core/constants';

interface AceKyaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  variant?: 'default' | 'light' | 'dark';
}

export default function AceKyaLogo({ 
  size = 'md', 
  showText = true, 
  variant = 'default' 
}: AceKyaLogoProps) {
  const sizeClasses = {
    sm: {
      icon: 'w-6 h-6',
      container: 'w-8 h-8',
      text: 'text-lg',
      subtitle: 'text-xs'
    },
    md: {
      icon: 'w-6 h-6',
      container: 'w-10 h-10',
      text: 'text-xl',
      subtitle: 'text-xs'
    },
    lg: {
      icon: 'w-8 h-8',
      container: 'w-12 h-12',
      text: 'text-2xl',
      subtitle: 'text-sm'
    }
  };

  const variantClasses = {
    default: {
      container: 'bg-gradient-to-br from-blue-600 to-cyan-600',
      icon: 'text-white',
      text: 'text-gray-700',
      subtitle: 'text-gray-500'
    },
    light: {
      container: 'bg-white shadow-lg',
      icon: 'text-blue-600',
      text: 'text-white',
      subtitle: 'text-gray-200'
    },
    dark: {
      container: 'bg-gradient-to-br from-blue-600 to-cyan-600',
      icon: 'text-white',
      text: 'text-white',
      subtitle: 'text-gray-300'
    }
  };

  const currentSize = sizeClasses[size];
  const currentVariant = variantClasses[variant];

  return (
    <Link href="/">
      <div className="flex items-center space-x-3">
        {/* Logo Icon */}
        <div className={`${currentSize.container} ${currentVariant.container} rounded-xl flex items-center justify-center shadow-lg`}>
          <svg className={`${currentSize.icon} ${currentVariant.icon}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2L3 7v11c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V7l-7-5z"/>
          </svg>
        </div>
        
        {/* Brand Text */}
        {showText && (
          <div>
            <h1 className={`${currentSize.text} font-bold ${currentVariant.text}`}>
              {COMPANY_NAME}
            </h1>
            <p className={`${currentSize.subtitle} ${currentVariant.subtitle}`}>
              Customer Service AI
            </p>
          </div>
        )}
      </div>
    </Link>
  );
}
