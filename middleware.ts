import { NextRequest, NextResponse } from 'next/server';
import { botDetector } from '@/lib/botDetector';

export function middleware(request: NextRequest) {
  const startTime = Date.now();
  
  // Detect bot
  const botResult = botDetector.detect(request);
  
  // Log bot detection for monitoring
  if (botResult.isBot) {
    console.log(`Bot detected: ${botResult.botType} (${botResult.confidence}) - ${botResult.ip} - ${request.nextUrl.pathname}`);
    
    // Send monitoring data to our monitoring API
    fetch(`${request.nextUrl.origin}/api/monitor`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        endpoint: request.nextUrl.pathname,
        method: request.method,
        botType: botResult.botType,
        confidence: botResult.confidence,
        ip: botResult.ip,
        userAgent: botResult.userAgent
      })
    }).catch(err => console.error('Failed to log monitoring data:', err));
  }

  // Add security headers
  const response = NextResponse.next();
  
  // Security headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  // Bot detection headers
  if (botResult.isBot) {
    response.headers.set('X-Bot-Detected', 'true');
    response.headers.set('X-Bot-Type', botResult.botType || 'unknown');
    response.headers.set('X-Bot-Confidence', botResult.confidence.toString());
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
