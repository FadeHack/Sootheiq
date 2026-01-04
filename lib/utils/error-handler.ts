/**
 * Error Handling Utilities
 * Centralized error handling and user-friendly messages
 */

export type AppError = {
  message: string;
  code?: string;
  details?: any;
  userMessage: string;
};

/**
 * Convert any error to a user-friendly AppError
 */
export function toAppError(error: unknown): AppError {
  // Already an AppError
  if (isAppError(error)) {
    return error;
  }

  // Standard Error
  if (error instanceof Error) {
    return {
      message: error.message,
      code: error.name,
      userMessage: getUserFriendlyMessage(error),
    };
  }

  // Unknown error type
  return {
    message: String(error),
    userMessage: "Something went wrong. Please try again.",
  };
}

/**
 * Check if an object is an AppError
 */
function isAppError(error: unknown): error is AppError {
  return (
    typeof error === "object" &&
    error !== null &&
    "userMessage" in error &&
    typeof (error as any).userMessage === "string"
  );
}

/**
 * Convert technical error messages to user-friendly ones
 */
function getUserFriendlyMessage(error: Error): string {
  const message = error.message.toLowerCase();

  // Network errors
  if (
    message.includes("network") ||
    message.includes("fetch") ||
    message.includes("connection")
  ) {
    return "Connection issue. Please check your internet and try again.";
  }

  // Timeout errors
  if (message.includes("timeout")) {
    return "Request timed out. Please try again.";
  }

  // Auth errors
  if (
    message.includes("unauthorized") ||
    message.includes("authentication") ||
    message.includes("token")
  ) {
    return "Session expired. Please sign in again.";
  }

  // Rate limit errors
  if (message.includes("rate limit") || message.includes("too many")) {
    return "You're doing that too quickly. Please slow down and try again.";
  }

  // Database errors
  if (message.includes("database") || message.includes("postgres")) {
    return "Database error. Please try again in a moment.";
  }

  // Validation errors
  if (message.includes("validation") || message.includes("invalid")) {
    return "Invalid input. Please check your information and try again.";
  }

  // AI/API errors
  if (message.includes("api") || message.includes("groq")) {
    return "AI service temporarily unavailable. Please try again.";
  }

  // Generic fallback
  return "Something went wrong. Please try again.";
}

/**
 * Log error for debugging (in development) and monitoring (in production)
 */
export function logError(error: unknown, context?: string) {
  const appError = toAppError(error);

  if (process.env.NODE_ENV === "development") {
    console.error(`[Error${context ? ` - ${context}` : ""}]`, {
      message: appError.message,
      code: appError.code,
      details: appError.details,
      userMessage: appError.userMessage,
    });
  } else {
    // In production, you'd send this to a service like Sentry
    console.error(appError.message);
  }
}

/**
 * Create a custom AppError
 */
export function createAppError(
  message: string,
  userMessage: string,
  code?: string,
  details?: any
): AppError {
  return {
    message,
    userMessage,
    code,
    details,
  };
}

/**
 * Async error boundary wrapper
 */
export async function withErrorHandling<T>(
  fn: () => Promise<T>,
  context?: string
): Promise<{ data: T | null; error: AppError | null }> {
  try {
    const data = await fn();
    return { data, error: null };
  } catch (error) {
    logError(error, context);
    return { data: null, error: toAppError(error) };
  }
}
