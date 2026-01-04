/**
 * AI Server Actions
 * Server-side actions for AI interactions
 */

"use server";

import { getAIService } from "@/lib/ai/ai-service";
import type { AIResponse } from "@/lib/ai/types";
import {
  aiRateLimiter,
  getClientIdentifier,
  RateLimitError,
} from "@/lib/utils/rate-limit";

/**
 * Generate a response from the AI companion
 * Rate limited to 30 requests per minute per user
 */
export async function generateAIResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  userId?: string
): Promise<{ data: AIResponse | null; error: string | null }> {
  try {
    // Rate limiting - 30 requests per minute per user
    const identifier = getClientIdentifier(userId);
    await aiRateLimiter.check(30, identifier);

    const aiService = getAIService();
    const response = await aiService.generateResponse(messages, userId);

    return { data: response, error: null };
  } catch (error) {
    console.error("Error generating AI response:", error);

    if (error instanceof RateLimitError) {
      return {
        data: null,
        error:
          "You're sending messages too quickly. Please take a moment and try again.",
      };
    }

    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get information about available AI providers
 */
export async function getProviderInfo(): Promise<{
  currentProvider: string | null;
  availableProviders: string[];
}> {
  try {
    const aiService = getAIService();
    return {
      currentProvider: aiService.getCurrentProvider(),
      availableProviders: aiService.getAvailableProviders(),
    };
  } catch (error) {
    console.error("Error getting provider info:", error);
    return {
      currentProvider: null,
      availableProviders: [],
    };
  }
}
