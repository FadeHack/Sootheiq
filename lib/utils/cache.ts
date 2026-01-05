/**
 * Caching Utility
 * In-memory cache for frequently accessed data
 */

import { LRUCache } from "lru-cache";

type CacheOptions = {
  max?: number;
  ttl?: number; // Time to live in milliseconds
};

/**
 * Generic cache wrapper
 */
export class Cache<T extends {}> {
  private cache: LRUCache<string, T>;

  constructor(options?: CacheOptions) {
    this.cache = new LRUCache({
      max: options?.max || 100,
      ttl: options?.ttl || 5 * 60 * 1000, // 5 minutes default
    });
  }

  get(key: string): T | undefined {
    return this.cache.get(key);
  }

  set(key: string, value: T): void {
    this.cache.set(key, value);
  }

  has(key: string): boolean {
    return this.cache.has(key);
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  /**
   * Get or compute value if not in cache
   */
  async getOrCompute(
    key: string,
    compute: () => Promise<T>
  ): Promise<T> {
    const cached = this.get(key);
    if (cached !== undefined) {
      return cached;
    }

    const value = await compute();
    this.set(key, value);
    return value;
  }
}

/**
 * Pre-configured caches for different data types
 */

// Message cache - 500 sessions, 10 minutes TTL
export const messageCache = new Cache<any>({
  max: 500,
  ttl: 10 * 60 * 1000,
});

// Session cache - 200 sessions, 5 minutes TTL
export const sessionCache = new Cache<any>({
  max: 200,
  ttl: 5 * 60 * 1000,
});

// User profile cache - 100 users, 15 minutes TTL
export const userCache = new Cache<any>({
  max: 100,
  ttl: 15 * 60 * 1000,
});

/**
 * Helper to generate cache keys
 */
export const cacheKeys = {
  messages: (sessionId: string) => `messages:${sessionId}`,
  session: (sessionId: string) => `session:${sessionId}`,
  userSessions: (userId: string) => `user:${userId}:sessions`,
  user: (userId: string) => `user:${userId}`,
};

/**
 * Invalidate related caches when data changes
 */
export function invalidateSessionCaches(sessionId: string, userId?: string) {
  messageCache.delete(cacheKeys.messages(sessionId));
  sessionCache.delete(cacheKeys.session(sessionId));
  if (userId) {
    sessionCache.delete(cacheKeys.userSessions(userId));
  }
}
