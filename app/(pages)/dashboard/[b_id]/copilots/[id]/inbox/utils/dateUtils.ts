/**
 * Simple date formatting utilities
 */

export function formatDistanceToNow(date: Date | string, options?: { addSuffix?: boolean }): string {
  const now = new Date();
  const then = typeof date === 'string' ? new Date(date) : date;
  const diffInSeconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return options?.addSuffix ? 'just now' : 'less than a minute';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    const suffix = options?.addSuffix ? ' ago' : '';
    return `${diffInMinutes} minute${diffInMinutes !== 1 ? 's' : ''}${suffix}`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    const suffix = options?.addSuffix ? ' ago' : '';
    return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''}${suffix}`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    const suffix = options?.addSuffix ? ' ago' : '';
    return `${diffInDays} day${diffInDays !== 1 ? 's' : ''}${suffix}`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    const suffix = options?.addSuffix ? ' ago' : '';
    return `${diffInMonths} month${diffInMonths !== 1 ? 's' : ''}${suffix}`;
  }

  const diffInYears = Math.floor(diffInMonths / 12);
  const suffix = options?.addSuffix ? ' ago' : '';
  return `${diffInYears} year${diffInYears !== 1 ? 's' : ''}${suffix}`;
}

export function format(date: Date | string, formatStr: string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  
  const hours = d.getHours();
  const minutes = d.getMinutes();
  const formattedHours = hours.toString().padStart(2, '0');
  const formattedMinutes = minutes.toString().padStart(2, '0');

  if (formatStr === 'HH:mm') {
    return `${formattedHours}:${formattedMinutes}`;
  }

  // Default to HH:mm if format not recognized
  return `${formattedHours}:${formattedMinutes}`;
}

