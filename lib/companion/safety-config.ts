/**
 * Safety Configuration
 * Crisis detection keywords and safety limits for the companion chat
 */

export const SAFETY_CONFIG = {
  // Session time limits (in milliseconds)
  SESSION_WARNING_TIME: 30 * 60 * 1000, // 30 minutes
  SESSION_STRONG_WARNING_TIME: 45 * 60 * 1000, // 45 minutes

  // Message limits
  MESSAGE_SOFT_LIMIT: 50, // Show gentle warning
  MESSAGE_HARD_LIMIT: 100, // Strong encouragement to end session

  // Crisis detection
  CRISIS_KEYWORDS: [
    // Suicide-related
    "suicide",
    "suicidal",
    "kill myself",
    "kill my self",
    "end my life",
    "end it all",
    "want to die",
    "better off dead",
    "no reason to live",
    "can't go on",

    // Self-harm
    "hurt myself",
    "harm myself",
    "cut myself",
    "cutting",

    // Hopelessness indicators
    "no point",
    "give up",
    "nothing matters",
  ],
} as const;

/**
 * Crisis Resources
 */
export const CRISIS_RESOURCES = {
  us: {
    suicide_prevention: {
      name: "National Suicide Prevention Lifeline",
      phone: "988",
      description: "24/7 free and confidential support",
    },
    crisis_text: {
      name: "Crisis Text Line",
      text: "Text HOME to 741741",
      description: "Free 24/7 crisis support via text",
    },
    emergency: {
      name: "Emergency Services",
      phone: "911",
      description: "For immediate life-threatening emergencies",
    },
  },
  international: {
    name: "International Association for Suicide Prevention",
    url: "https://www.iasp.info/resources/Crisis_Centres/",
    description: "Find crisis centers worldwide",
  },
} as const;

/**
 * Detect if a message contains crisis keywords
 */
export function detectCrisisKeywords(message: string): boolean {
  const lowerMessage = message.toLowerCase();

  return SAFETY_CONFIG.CRISIS_KEYWORDS.some((keyword) =>
    lowerMessage.includes(keyword.toLowerCase())
  );
}

/**
 * Get session time warning message
 */
export function getSessionTimeWarning(
  sessionDuration: number
): string | null {
  if (sessionDuration >= SAFETY_CONFIG.SESSION_STRONG_WARNING_TIME) {
    return "You've been chatting for over 45 minutes. It might be a good time to take a break, practice some self-care, or reach out to a trusted friend or professional.";
  } else if (sessionDuration >= SAFETY_CONFIG.SESSION_WARNING_TIME) {
    return "You've been chatting for 30 minutes. Remember to take breaks and care for yourself.";
  }
  return null;
}

/**
 * Get message limit warning
 */
export function getMessageLimitWarning(
  messageCount: number
): string | null {
  if (messageCount >= SAFETY_CONFIG.MESSAGE_HARD_LIMIT) {
    return "You've sent many messages in this session. While I'm here to support you, it's important to also connect with real people and professional resources. Consider ending this session and reaching out to someone you trust.";
  } else if (messageCount >= SAFETY_CONFIG.MESSAGE_SOFT_LIMIT) {
    return "You've been sharing a lot in this session. Remember, while I'm here to listen, professional support can provide more comprehensive help if you're struggling.";
  }
  return null;
}
