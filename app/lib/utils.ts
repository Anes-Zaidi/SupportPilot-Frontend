import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function getFallback(str: string | null ): string {
    str ?  str.trim() : str = "?";
    if (str?.length) {
      return str
            .split(" ", 2)
            .map((word) => word[0])
            .join("")
            .toUpperCase()
    }
    return str; 
  }
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
  }

/**
 * Generates reusable border styles with hover effects
 * @param variant - The border variant ('default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error')
 * @param size - The border size ('1' | '2' | '4')
 * @param hoverColor - Custom hover color (optional)
 * @returns Combined border classes
 */
export function getBorderStyles(
  variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' = 'default',
  size: '1' | '2' | '4' = '2',
  hoverColor?: string
): string {
  const baseClasses = `border-${size}`;
  
  const variantClasses = {
    default: 'border-gray-200 hover:border-blue-300',
    primary: 'border-blue-200 hover:border-blue-400',
    secondary: 'border-gray-300 hover:border-gray-400',
    success: 'border-green-200 hover:border-green-400',
    warning: 'border-yellow-200 hover:border-yellow-400',
    error: 'border-red-200 hover:border-red-400'
  };
  
  const hoverClass = hoverColor ? `hover:border-${hoverColor}` : '';
  
  return cn(
    baseClasses,
    variantClasses[variant],
    hoverClass
  );
}