/**
 * Mock AI Provider
 * Provides simulated responses for development and fallback
 */

import type { AIProvider, AIRequest, AIResponse } from "../types";

/**
 * Mock provider that simulates AI responses
 * Uses keyword matching and templates like the original mock-responder
 */
export class MockAIProvider implements AIProvider {
  readonly type = "mock" as const;

  isAvailable(): boolean {
    // Mock provider is always available
    return true;
  }

  async generateResponse(request: AIRequest): Promise<AIResponse> {
    // Get the last user message
    const lastMessage = [...request.messages]
      .reverse()
      .find((m) => m.role === "user");

    if (!lastMessage) {
      throw new Error("No user message found in request");
    }

    // Simulate thinking time (realistic delay)
    await this.simulateDelay();

    const response = this.generateMockResponse(lastMessage.content);

    return {
      content: response,
      provider: "mock",
      model: "mock-v1",
      usage: {
        promptTokens: this.estimateTokens(
          request.messages.map((m) => m.content).join(" ")
        ),
        completionTokens: this.estimateTokens(response),
        totalTokens: 0, // Will be calculated
      },
    };
  }

  /**
   * Generate a mock response based on user input
   */
  private generateMockResponse(userMessage: string): string {
    const message = userMessage.toLowerCase();

    // Crisis keywords - serious response
    if (this.containsCrisisKeywords(message)) {
      return this.getCrisisResponse();
    }

    // Emotional keywords - empathetic responses
    if (message.includes("sad") || message.includes("depressed")) {
      return this.getRandomResponse([
        "I hear that you're feeling really down right now. That heaviness can be so overwhelming. What's been weighing on you the most?",
        "It sounds like you're carrying a lot of sadness. That's completely valid, and I'm here to listen. Would it help to talk about what's making you feel this way?",
        "I'm sorry you're feeling this way. Depression and sadness can make everything feel so much harder. You're not alone in this.",
      ]);
    }

    if (message.includes("angry") || message.includes("furious")) {
      return this.getRandomResponse([
        "It's completely understandable to feel angry. Anger often comes when we feel hurt or betrayed. What's fueling that anger for you?",
        "Your anger is valid. It's okay to feel this way. Sometimes anger is our way of protecting ourselves from deeper pain. What happened?",
        "I can hear the frustration in your words. Anger can be a really powerful emotion. What would help you process this?",
      ]);
    }

    if (message.includes("anxious") || message.includes("worried")) {
      return this.getRandomResponse([
        "Anxiety can make everything feel uncertain and overwhelming. What are you most worried about right now?",
        "It sounds like your mind is racing with worries. That's exhausting. Would it help to talk through what's making you anxious?",
        "I hear that anxiety. Sometimes our minds create worst-case scenarios to try to protect us. What thoughts keep coming up for you?",
      ]);
    }

    if (message.includes("lonely") || message.includes("alone")) {
      return this.getRandomResponse([
        "Loneliness can feel so isolating, especially when you're going through something difficult. I'm here with you. You're not alone in this.",
        "Feeling alone is one of the hardest parts of heartbreak. I'm glad you're here sharing this with me. What would connection look like for you right now?",
        "I hear that loneliness. It's a heavy feeling, isn't it? You matter, and your feelings matter. I'm here to listen.",
      ]);
    }

    if (message.includes("miss") || message.includes("thinking about")) {
      return this.getRandomResponse([
        "Missing someone is such a natural part of the process. Those thoughts and memories don't just disappear. How are you coping with those feelings?",
        "It's okay to still think about them. Your heart is processing a loss. Be gentle with yourself. What memory comes up most often?",
        "That longing is real and valid. Sometimes missing someone comes in waves. What helps you when those waves hit?",
      ]);
    }

    // General supportive responses
    return this.getRandomResponse([
      "I'm here to listen. Tell me more about what you're going through.",
      "That sounds really difficult. How are you holding up with all of this?",
      "Thank you for sharing that with me. What's been the hardest part for you?",
      "I hear you. It takes courage to open up about these feelings. How can I best support you right now?",
      "That must be really challenging. What would feel helpful to talk about?",
    ]);
  }

  /**
   * Check if message contains crisis keywords
   */
  private containsCrisisKeywords(message: string): boolean {
    const crisisKeywords = [
      "suicide",
      "suicidal",
      "kill myself",
      "end my life",
      "want to die",
      "better off dead",
      "no reason to live",
      "hurt myself",
      "harm myself",
    ];

    return crisisKeywords.some((keyword) => message.includes(keyword));
  }

  /**
   * Get crisis response
   */
  private getCrisisResponse(): string {
    return "I hear how much pain you're in right now, and I'm really concerned about you. Please know that you don't have to face this alone. I strongly encourage you to reach out to the National Suicide Prevention Lifeline at 988 - they have trained counselors available 24/7. Your life matters, and there are people who want to help you through this. If you're in immediate danger, please call 911 or go to your nearest emergency room.";
  }

  /**
   * Get random response from array
   */
  private getRandomResponse(responses: string[]): string {
    return responses[Math.floor(Math.random() * responses.length)];
  }

  /**
   * Simulate realistic API delay
   */
  private async simulateDelay(): Promise<void> {
    const delay = 800 + Math.random() * 1200; // 800-2000ms
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  /**
   * Estimate token count (rough approximation)
   */
  private estimateTokens(text: string): number {
    // Rough estimate: ~4 characters per token
    return Math.ceil(text.length / 4);
  }
}
