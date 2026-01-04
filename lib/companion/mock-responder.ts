/**
 * Mock Companion Responder
 * Generates empathetic, soothing responses based on user messages
 *
 * Tone Guidelines:
 * ✅ Empathetic, validating
 * ✅ Non-judgmental
 * ✅ Gentle, warm
 * ✅ Reflective (mirror user's emotions)
 * ❌ Never prescriptive ("you should...")
 * ❌ Never medical advice
 * ❌ Never dismissive ("just...")
 */

type MockResponse = {
  trigger: RegExp | ((message: string) => boolean);
  responses: string[];
  delay: number; // Simulate typing delay in ms
};

const responseTemplates: MockResponse[] = [
  // Sadness and heartbreak
  {
    trigger: /\b(sad|hurt|heartbr(oken|eak)|pain|miss|lost|alone|empty)\b/i,
    responses: [
      "I hear how much pain you're in right now. That takes courage to share.",
      "It's okay to feel sad. Your feelings are valid.",
      "Heartbreak is so difficult. I'm here with you.",
      "What you're feeling is real and it matters. Thank you for trusting me with this.",
      "I can feel the weight of what you're carrying. You don't have to carry it alone.",
    ],
    delay: 2000,
  },

  // Anger
  {
    trigger: /\b(angry|mad|furious|rage|hate|frustrated)\b/i,
    responses: [
      "It's completely natural to feel angry. Let it out.",
      "Your anger is telling you something important.",
      "That frustration makes so much sense. You have every right to feel this way.",
      "Anger can be protective. What is it protecting you from?",
    ],
    delay: 1500,
  },

  // Anxiety and worry
  {
    trigger: /\b(anxious|worried|scared|afraid|panic|overwhelming|stress)\b/i,
    responses: [
      "That sounds really overwhelming. Let's take this one moment at a time.",
      "It's okay to feel anxious. You're safe right now.",
      "I hear the worry in your words. What's weighing on you most?",
      "When things feel this big, sometimes we need to start small. What feels manageable right now?",
    ],
    delay: 1800,
  },

  // Loneliness
  {
    trigger: /\b(lonely|nobody|no one|isolated|alone)\b/i,
    responses: [
      "Loneliness is so hard. I'm here, and I'm listening.",
      "You're not alone in this moment. I'm right here with you.",
      "That feeling of being alone can be so heavy. Tell me more about it.",
      "I'm glad you're here. You deserve connection and support.",
    ],
    delay: 2000,
  },

  // Confusion or uncertainty
  {
    trigger: /\b(confused|don't know|uncertain|lost|stuck|helpless)\b/i,
    responses: [
      "It's okay not to have all the answers right now.",
      "Confusion is part of healing. You don't need to figure it all out today.",
      "Tell me what feels unclear. Sometimes speaking it out helps.",
      "That feeling of being stuck is so real. Let's explore it together.",
    ],
    delay: 1700,
  },

  // Hope or progress
  {
    trigger: /\b(better|good|hope|improving|trying|progress)\b/i,
    responses: [
      "I'm so glad to hear that. How does it feel to notice that shift?",
      "That's a meaningful step. Be proud of yourself.",
      "It takes strength to see the good, even when things are hard.",
      "I'm here to celebrate that with you.",
    ],
    delay: 1500,
  },

  // Gratitude or closure
  {
    trigger: /\b(thank|grateful|appreciate|helped|better now)\b/i,
    responses: [
      "I'm honored to be here with you through this.",
      "You did the work. I'm just here to witness it.",
      "Thank you for letting me be part of your journey today.",
    ],
    delay: 1500,
  },

  // Default fallback (always matches)
  {
    trigger: () => true,
    responses: [
      "I'm listening. Tell me more.",
      "That sounds really hard. How are you feeling right now?",
      "Thank you for sharing that with me.",
      "I'm here. What's on your heart?",
      "Take your time. I'm not going anywhere.",
      "That makes sense. What else is coming up for you?",
      "I can hear that this matters to you. Keep going.",
    ],
    delay: 1800,
  },
];

/**
 * Generate a mock response based on the user's message
 */
export async function getMockResponse(userMessage: string): Promise<string> {
  // Find the first matching template
  const template =
    responseTemplates.find((t) => {
      if (typeof t.trigger === "function") {
        return t.trigger(userMessage);
      }
      return t.trigger.test(userMessage);
    }) || responseTemplates[responseTemplates.length - 1]; // Fallback

  // Pick a random response from the template
  const response =
    template.responses[Math.floor(Math.random() * template.responses.length)];

  // Simulate typing delay
  await new Promise((resolve) => setTimeout(resolve, template.delay));

  return response;
}
