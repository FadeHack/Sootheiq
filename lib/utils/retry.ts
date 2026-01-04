/**
 * Retry Utility
 * Implements exponential backoff for failed operations
 */

export type RetryOptions = {
  maxAttempts?: number;
  initialDelay?: number;
  maxDelay?: number;
  backoffMultiplier?: number;
  onRetry?: (attempt: number, error: Error) => void;
};

/**
 * Retry a function with exponential backoff
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  options?: RetryOptions
): Promise<T> {
  const {
    maxAttempts = 3,
    initialDelay = 1000,
    maxDelay = 10000,
    backoffMultiplier = 2,
    onRetry,
  } = options || {};

  let lastError: Error | undefined;
  let delay = initialDelay;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      // Don't retry on last attempt
      if (attempt === maxAttempts) {
        break;
      }

      // Call retry callback if provided
      if (onRetry) {
        onRetry(attempt, lastError);
      }

      // Wait before retrying
      await sleep(Math.min(delay, maxDelay));

      // Increase delay for next attempt
      delay *= backoffMultiplier;
    }
  }

  throw lastError || new Error("Retry failed with unknown error");
}

/**
 * Sleep for specified milliseconds
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Check if an error is retryable
 */
export function isRetryableError(error: Error): boolean {
  const retryableMessages = [
    "network",
    "timeout",
    "connection",
    "econnrefused",
    "enotfound",
    "etimedout",
    "rate limit", // Temporary rate limits
  ];

  const message = error.message.toLowerCase();
  return retryableMessages.some((term) => message.includes(term));
}

/**
 * Retry only if error is retryable
 */
export async function retryIfRetryable<T>(
  fn: () => Promise<T>,
  options?: RetryOptions
): Promise<T> {
  try {
    return await retryWithBackoff(fn, {
      ...options,
      onRetry: (attempt, error) => {
        if (!isRetryableError(error)) {
          throw error; // Don't retry non-retryable errors
        }
        options?.onRetry?.(attempt, error);
      },
    });
  } catch (error) {
    throw error;
  }
}
