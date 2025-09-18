import { NextRequest } from 'next/server';

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  blockDurationMs: number;
}

interface RateLimitEntry {
  count: number;
  resetTime: number;
  blockedUntil?: number;
}

class RateLimiter {
  private store = new Map<string, RateLimitEntry>();
  private config: RateLimitConfig;

  constructor(config: RateLimitConfig) {
    this.config = config;
    this.cleanup();
  }

  private cleanup() {
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (entry.resetTime < now && (!entry.blockedUntil || entry.blockedUntil < now)) {
        this.store.delete(key);
      }
    }
  }

  private getKey(request: NextRequest): string {
    const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';
    return `${ip}-${userAgent}`;
  }

  isAllowed(request: NextRequest): { allowed: boolean; remaining: number; resetTime: number } {
    this.cleanup();
    const key = this.getKey(request);
    const now = Date.now();
    const entry = this.store.get(key);

    // Check if currently blocked
    if (entry?.blockedUntil && entry.blockedUntil > now) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: entry.blockedUntil
      };
    }

    // Reset if window expired
    if (!entry || entry.resetTime < now) {
      const newEntry: RateLimitEntry = {
        count: 1,
        resetTime: now + this.config.windowMs
      };
      this.store.set(key, newEntry);
      return {
        allowed: true,
        remaining: this.config.maxRequests - 1,
        resetTime: newEntry.resetTime
      };
    }

    // Check if limit exceeded
    if (entry.count >= this.config.maxRequests) {
      entry.blockedUntil = now + this.config.blockDurationMs;
      return {
        allowed: false,
        remaining: 0,
        resetTime: entry.blockedUntil
      };
    }

    // Increment count
    entry.count++;
    return {
      allowed: true,
      remaining: this.config.maxRequests - entry.count,
      resetTime: entry.resetTime
    };
  }

  isBot(request: NextRequest): boolean {
    const userAgent = request.headers.get('user-agent')?.toLowerCase() || '';
    const botPatterns = [
      'bot', 'crawler', 'spider', 'scraper', 'scraper', 'curl', 'wget',
      'python', 'requests', 'urllib', 'scrapy', 'beautifulsoup', 'selenium',
      'phantom', 'headless', 'automation', 'test'
    ];
    return botPatterns.some(pattern => userAgent.includes(pattern));
  }
}

// Rate limit configurations
export const rateLimiters = {
  // General API rate limiting
  api: new RateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
    blockDurationMs: 60 * 60 * 1000 // 1 hour
  }),
  
  // Strict rate limiting for potential scrapers
  strict: new RateLimiter({
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 10,
    blockDurationMs: 30 * 60 * 1000 // 30 minutes
  }),
  
  // Waitlist form rate limiting
  waitlist: new RateLimiter({
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 5,
    blockDurationMs: 24 * 60 * 60 * 1000 // 24 hours
  })
};

export function withRateLimit(
  handler: (req: NextRequest) => Promise<Response>,
  limiter: RateLimiter = rateLimiters.api
) {
  return async (req: NextRequest) => {
    const result = limiter.isAllowed(req);
    
    if (!result.allowed) {
      return new Response(
        JSON.stringify({
          error: 'Rate limit exceeded',
          retryAfter: Math.ceil((result.resetTime - Date.now()) / 1000)
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': Math.ceil((result.resetTime - Date.now()) / 1000).toString(),
            'X-RateLimit-Limit': limiter['config'].maxRequests.toString(),
            'X-RateLimit-Remaining': result.remaining.toString(),
            'X-RateLimit-Reset': result.resetTime.toString()
          }
        }
      );
    }

    const response = await handler(req);
    
    // Add rate limit headers to response
    response.headers.set('X-RateLimit-Limit', limiter['config'].maxRequests.toString());
    response.headers.set('X-RateLimit-Remaining', result.remaining.toString());
    response.headers.set('X-RateLimit-Reset', result.resetTime.toString());
    
    return response;
  };
}
