/**
 * AI Provider Types
 * Abstract interface for different AI providers (OpenAI, Anthropic, Mock)
 */

/**
 * Message role in conversation
 */
export type MessageRole = "user" | "assistant" | "system";

/**
 * Single message in conversation history
 */
export interface AIMessage {
  role: MessageRole;
  content: string;
}

/**
 * Request to AI provider
 */
export interface AIRequest {
  messages: AIMessage[];
  temperature?: number;
  maxTokens?: number;
  userId?: string; // For tracking and rate limiting
}

/**
 * Response from AI provider
 */
export interface AIResponse {
  content: string;
  provider: AIProviderType;
  model?: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

/**
 * Error from AI provider
 */
export interface AIError {
  message: string;
  code?: string;
  provider: AIProviderType;
}

/**
 * Supported AI providers
 */
export type AIProviderType = "groq" | "anthropic" | "mock";

/**
 * Abstract AI Provider interface
 * All providers must implement this interface
 */
export interface AIProvider {
  /**
   * Provider identifier
   */
  readonly type: AIProviderType;

  /**
   * Whether this provider is available (has valid API key)
   */
  isAvailable(): boolean;

  /**
   * Generate a response to user messages
   */
  generateResponse(request: AIRequest): Promise<AIResponse>;

  /**
   * Optional: Validate configuration
   */
  validateConfig?(): Promise<boolean>;
}

/**
 * AI Service configuration
 */
export interface AIServiceConfig {
  /**
   * Preferred provider (if multiple are available)
   */
  preferredProvider?: AIProviderType;

  /**
   * Whether to use mock provider if no real providers are available
   */
  useMockFallback?: boolean;

  /**
   * Default temperature for all providers
   */
  defaultTemperature?: number;

  /**
   * Default max tokens
   */
  defaultMaxTokens?: number;
}
