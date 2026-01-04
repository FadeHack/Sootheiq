/**
 * AI Service
 * Central service for managing AI providers with automatic fallback
 */

import type {
  AIProvider,
  AIRequest,
  AIResponse,
  AIServiceConfig,
  AIProviderType,
} from "./types";
import { GroqProvider } from "./providers/groq";
import { MockAIProvider } from "./providers/mock";

/**
 * AI Service class that manages multiple providers
 * Automatically falls back to mock if no real providers are available
 */
export class AIService {
  private providers: Map<AIProviderType, AIProvider>;
  private config: AIServiceConfig;
  private currentProvider: AIProvider | null = null;

  constructor(config: AIServiceConfig = {}) {
    this.config = {
      useMockFallback: true,
      defaultTemperature: 0.7,
      defaultMaxTokens: 500,
      ...config,
    };

    // Initialize providers
    this.providers = new Map();
    this.providers.set("groq", new GroqProvider());
    this.providers.set("mock", new MockAIProvider());

    // Select the best available provider
    this.selectProvider();
  }

  /**
   * Select the best available provider
   */
  private selectProvider(): void {
    // Priority order: Groq > Mock
    const priorityOrder: AIProviderType[] = ["groq", "mock"];

    // If preferred provider is specified and available, use it
    if (this.config.preferredProvider) {
      const provider = this.providers.get(this.config.preferredProvider);
      if (provider?.isAvailable()) {
        this.currentProvider = provider;
        console.log(
          `[AI Service] Using preferred provider: ${this.config.preferredProvider}`
        );
        return;
      }
    }

    // Otherwise, use first available provider in priority order
    for (const type of priorityOrder) {
      const provider = this.providers.get(type);
      if (provider?.isAvailable()) {
        this.currentProvider = provider;
        console.log(`[AI Service] Using provider: ${type}`);
        return;
      }
    }

    // If no provider is available and fallback is disabled, throw error
    if (!this.config.useMockFallback) {
      throw new Error("No AI providers available and mock fallback is disabled");
    }

    // Fallback to mock (should always be available)
    this.currentProvider = this.providers.get("mock") || null;
    console.log("[AI Service] Falling back to mock provider");
  }

  /**
   * Generate a response using the current provider
   */
  async generateResponse(
    messages: Array<{ role: "user" | "assistant"; content: string }>,
    userId?: string
  ): Promise<AIResponse> {
    if (!this.currentProvider) {
      throw new Error("No AI provider available");
    }

    const request: AIRequest = {
      messages,
      temperature: this.config.defaultTemperature,
      maxTokens: this.config.defaultMaxTokens,
      userId,
    };

    try {
      const response = await this.currentProvider.generateResponse(request);
      console.log(
        `[AI Service] Generated response using ${response.provider}${
          response.usage ? ` (${response.usage.totalTokens} tokens)` : ""
        }`
      );
      return response;
    } catch (error) {
      console.error(
        `[AI Service] Provider ${this.currentProvider.type} failed:`,
        error
      );

      // If current provider failed and it's not mock, try falling back to mock
      if (
        this.currentProvider.type !== "mock" &&
        this.config.useMockFallback
      ) {
        console.log("[AI Service] Falling back to mock provider after error");
        const mockProvider = this.providers.get("mock");
        if (mockProvider) {
          return await mockProvider.generateResponse(request);
        }
      }

      throw error;
    }
  }

  /**
   * Get the current provider type
   */
  getCurrentProvider(): AIProviderType | null {
    return this.currentProvider?.type || null;
  }

  /**
   * Check if a specific provider is available
   */
  isProviderAvailable(type: AIProviderType): boolean {
    return this.providers.get(type)?.isAvailable() || false;
  }

  /**
   * Get list of all available providers
   */
  getAvailableProviders(): AIProviderType[] {
    return Array.from(this.providers.entries())
      .filter(([_, provider]) => provider.isAvailable())
      .map(([type]) => type);
  }

  /**
   * Switch to a different provider
   */
  switchProvider(type: AIProviderType): void {
    const provider = this.providers.get(type);
    if (!provider) {
      throw new Error(`Provider ${type} not found`);
    }
    if (!provider.isAvailable()) {
      throw new Error(`Provider ${type} is not available`);
    }

    this.currentProvider = provider;
    console.log(`[AI Service] Switched to provider: ${type}`);
  }

  /**
   * Validate all providers
   */
  async validateProviders(): Promise<Record<AIProviderType, boolean>> {
    const results: Partial<Record<AIProviderType, boolean>> = {};

    for (const [type, provider] of this.providers.entries()) {
      if (provider.validateConfig) {
        try {
          results[type] = await provider.validateConfig();
        } catch {
          results[type] = false;
        }
      } else {
        results[type] = provider.isAvailable();
      }
    }

    return results as Record<AIProviderType, boolean>;
  }
}

/**
 * Global AI service instance
 */
let globalAIService: AIService | null = null;

/**
 * Get or create the global AI service instance
 */
export function getAIService(config?: AIServiceConfig): AIService {
  if (!globalAIService) {
    globalAIService = new AIService(config);
  }
  return globalAIService;
}

/**
 * Reset the global AI service (useful for testing)
 */
export function resetAIService(): void {
  globalAIService = null;
}
