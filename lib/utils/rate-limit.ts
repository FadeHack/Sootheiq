/**
 * Rate Limiting Utility
 * Prevents API abuse and ensures fair usage
 */

import { LRUCache } from "lru-cache";

type RateLimitOptions = {
  uniqueTokenPerInterval?: number;
  interval?: number;
};

/**
 * Rate limiter using LRU cache
 * Tracks requests per identifier (user ID, IP, etc.)
 */
export function rateLimit(options?: RateLimitOptions) {
  const tokenCache = new LRUCache({
    max: options?.uniqueTokenPerInterval || 500,
    ttl: options?.interval || 60000, // 1 minute default
  });

  return {
    check: (limit: number, token: string) =>
      new Promise<void>((resolve, reject) => {
        const tokenCount = (tokenCache.get(token) as number[]) || [0];
        if (tokenCount[0] === 0) {
          tokenCache.set(token, [1]);
          resolve();
        } else if (tokenCount[0] < limit) {
          tokenCount[0] += 1;
          tokenCache.set(token, tokenCount);
          resolve();
        } else {
          reject(new Error("Rate limit exceeded"));
        }
      }),
  };
}

/**
 * Pre-configured rate limiters for different endpoints
 */

// AI message generation - 30 requests per minute per user
export const aiRateLimiter = rateLimit({
  uniqueTokenPerInterval: 500,
  interval: 60 * 1000, // 1 minute
});

// Session creation - 10 per hour per user
export const sessionRateLimiter = rateLimit({
  uniqueTokenPerInterval: 500,
  interval: 60 * 60 * 1000, // 1 hour
});

// Auth endpoints - 5 per 15 minutes per IP
export const authRateLimiter = rateLimit({
  uniqueTokenPerInterval: 1000,
  interval: 15 * 60 * 1000, // 15 minutes
});

/**
 * Helper to get client identifier for rate limiting
 */
export function getClientIdentifier(userId?: string, ip?: string): string {
  return userId || ip || "anonymous";
}

/**
 * Rate limit error response
 */
export class RateLimitError extends Error {
  constructor(
    message: string = "Too many requests. Please try again later.",
    public retryAfter?: number
  ) {
    super(message);
    this.name = "RateLimitError";
  }
}
