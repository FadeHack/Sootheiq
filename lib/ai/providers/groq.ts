/**
 * Groq Provider
 * Integrates with Groq's ultra-fast LLM API
 * Free tier available with excellent models (Llama 3, Mixtral, etc.)
 */

import type { AIProvider, AIRequest, AIResponse } from "../types";
import { getSystemPrompt } from "../prompts";

/**
 * Groq provider using their cloud API
 * Requires GROQ_API_KEY environment variable
 *
 * Available models (as of 2025):
 * - llama-3.3-70b-versatile (recommended - best quality, latest)
 * - llama-3.1-8b-instant (faster, still good)
 * - mixtral-8x7b-32768 (long context)
 * - gemma2-9b-it (Google's model)
 */
export class GroqProvider implements AIProvider {
  readonly type = "groq" as const;
  private apiKey: string | undefined;
  private baseURL = "https://api.groq.com/openai/v1";
  private model = "llama-3.3-70b-versatile"; // Latest and best balance of speed and quality

  constructor() {
    this.apiKey = process.env.GROQ_API_KEY;
  }

  isAvailable(): boolean {
    return Boolean(this.apiKey);
  }

  async generateResponse(request: AIRequest): Promise<AIResponse> {
    if (!this.apiKey) {
      throw new Error("Groq API key not configured");
    }

    // Build messages array with system prompt
    const messages = [
      {
        role: "system" as const,
        content: getSystemPrompt({ includeCrisisProtocol: true }),
      },
      ...request.messages,
    ];

    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature: request.temperature ?? 0.7,
          max_tokens: request.maxTokens ?? 500,
          top_p: 0.9,
          stream: false,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(
          `Groq API error: ${error.error?.message || response.statusText}`
        );
      }

      const data = await response.json();

      return {
        content: data.choices[0].message.content,
        provider: "groq",
        model: this.model,
        usage: {
          promptTokens: data.usage.prompt_tokens,
          completionTokens: data.usage.completion_tokens,
          totalTokens: data.usage.total_tokens,
        },
      };
    } catch (error) {
      throw new Error(
        `Groq request failed: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  }

  async validateConfig(): Promise<boolean> {
    if (!this.apiKey) {
      return false;
    }

    try {
      // Test with a minimal request
      const response = await fetch(`${this.baseURL}/models`, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
        },
      });

      return response.ok;
    } catch {
      return false;
    }
  }

  /**
   * Change the model being used
   * Useful for switching between speed/quality tradeoffs
   */
  setModel(model: string): void {
    this.model = model;
  }
}
