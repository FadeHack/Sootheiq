import { EmotionalState } from "./emotional";

/**
 * Conversation and message types for the companion chat interface
 */

export type MessageSender = "user" | "companion";

export type Message = {
  id: string;
  senderId: MessageSender;
  content: string;
  timestamp: Date;
  metadata?: {
    emotionDetected?: string;
    isSystemMessage?: boolean;
    confidence?: number;
  };
};

export type Session = {
  id: string;
  userId?: string;
  startedAt: Date;
  endedAt?: Date;
  messageCount: number;
  emotionalStateBefore?: EmotionalState;
  emotionalStateAfter?: EmotionalState;
  sessionType?: "chat" | "guided_exercise";
  title?: string;
};

export type SessionWithMessages = Session & {
  messages: Message[];
};
