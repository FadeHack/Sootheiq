/**
 * Emotional state tracking types
 * Used for mood entries, session emotional states, and user profiles
 */

export type EmotionalState = {
  primaryEmotion: string;
  intensity: number; // 1-10 scale
  secondaryEmotions?: string[];
  triggers?: string[];
  physicalSensations?: string[];
  context?: string;
};

export type MoodEntry = {
  id: string;
  userId: string;
  sessionId?: string;
  primaryEmotion: string;
  intensity: number;
  secondaryEmotions?: string[];
  triggers?: string[];
  physicalSensations?: string[];
  context?: string;
  recordedAt: Date;
  createdAt: Date;
};
