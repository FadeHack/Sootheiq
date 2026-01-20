import { EmotionalState } from "./emotional";

/**
 * Database types for Supabase tables
 * These types match the database schema for sessions and messages
 */

export type DbSession = {
  id: string;
  user_id: string;
  session_type: "chat" | "guided_exercise";
  title: string | null;
  emotional_state_before: EmotionalState | null;
  emotional_state_after: EmotionalState | null;
  started_at: string; // ISO timestamp
  ended_at: string | null;
  message_count: number;
  created_at: string;
  updated_at: string;
};

export type DbMessage = {
  id: string;
  session_id: string;
  sender_type: "user" | "companion";
  content: string;
  metadata: Record<string, unknown> | null;
  sequence_number: number;
  created_at: string;
};

export type DbSessionWithMessages = DbSession & {
  messages: DbMessage[];
};

// Insert types (for creating new records)
export type DbSessionInsert = {
  user_id: string;
  session_type?: "chat" | "guided_exercise";
  title?: string | null;
  emotional_state_before?: EmotionalState | null;
  started_at?: string;
};

export type DbMessageInsert = {
  session_id: string;
  sender_type: "user" | "companion";
  content: string;
  sequence_number: number;
  metadata?: Record<string, unknown> | null;
};

// Update types (for updating existing records)
export type DbSessionUpdate = {
  ended_at?: string;
  emotional_state_after?: EmotionalState | null;
  message_count?: number;
  title?: string;
};

// User profile types
export type NotificationPreferences = {
  email_summaries: boolean;
  session_reminders: boolean;
  milestone_notifications: boolean;
};

export type AudioPreferences = {
  enabled: boolean;
  volume: number; // 0.0 to 1.0
  currentTrack: string | null; // Track ID
  autoPlay: boolean;
};

export type DbUserProfile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  timezone: string;
  notification_preferences: NotificationPreferences;
  audio_preferences: AudioPreferences;
  theme_preference: "light" | "dark" | "system";
  language: string;
  created_at: string;
  updated_at: string;
};

export type DbUserProfileUpdate = {
  display_name?: string | null;
  avatar_url?: string | null;
  bio?: string | null;
  timezone?: string;
  notification_preferences?: NotificationPreferences;
  audio_preferences?: AudioPreferences;
  theme_preference?: "light" | "dark" | "system";
  language?: string;
};

// Mood tracking types
export type MoodLabel = "very_bad" | "bad" | "neutral" | "good" | "great";

export type DbMoodEntry = {
  id: string;
  user_id: string;
  mood_level: number; // 1-5
  mood_label: MoodLabel;
  emotions: string[]; // e.g., ['anxious', 'happy', 'stressed']
  energy_level: number | null; // 1-5
  stress_level: number | null; // 1-5
  notes: string | null;
  activities: string[]; // e.g., ['work', 'exercise', 'social']
  triggers: string[]; // What influenced the mood
  created_at: string;
  updated_at: string;
};

export type DbMoodEntryInsert = {
  user_id: string;
  mood_level: number;
  mood_label: MoodLabel;
  emotions?: string[];
  energy_level?: number | null;
  stress_level?: number | null;
  notes?: string | null;
  activities?: string[];
  triggers?: string[];
};

export type DbMoodEntryUpdate = {
  mood_level?: number;
  mood_label?: MoodLabel;
  emotions?: string[];
  energy_level?: number | null;
  stress_level?: number | null;
  notes?: string | null;
  activities?: string[];
  triggers?: string[];
};

/**
 * Journal Entry Types
 */
export type DbJournalEntry = {
  id: string;
  user_id: string;
  prompt_id: string | null;
  prompt_text: string | null;
  content: string;
  mood_after: MoodLabel | null;
  tags: string[];
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
};

export type DbJournalEntryInsert = {
  user_id: string;
  prompt_id?: string | null;
  prompt_text?: string | null;
  content: string;
  mood_after?: MoodLabel | null;
  tags?: string[];
  is_favorite?: boolean;
};

export type DbJournalEntryUpdate = {
  content?: string;
  mood_after?: MoodLabel | null;
  tags?: string[];
  is_favorite?: boolean;
};

/**
 * Exercise Completion Types
 */
export type ExerciseType = "breathing" | "grounding" | "muscle-relaxation";

export type DbExerciseCompletion = {
  id: string;
  user_id: string;
  exercise_type: ExerciseType;
  exercise_name: string;
  duration_seconds: number | null;
  mood_before: number | null; // 1-5
  mood_after: number | null; // 1-5
  notes: string | null;
  completed_at: string;
  created_at: string;
};

export type DbExerciseCompletionInsert = {
  user_id: string;
  exercise_type: ExerciseType;
  exercise_name: string;
  duration_seconds?: number | null;
  mood_before?: number | null;
  mood_after?: number | null;
  notes?: string | null;
};

export type ExerciseStats = {
  total_completions: number;
  this_week_completions: number;
  this_month_completions: number;
  current_streak: number;
  longest_streak: number;
  favorite_exercise: string | null;
  average_mood_improvement: number | null;
  by_type: {
    breathing: number;
    grounding: number;
    "muscle-relaxation": number;
  };
};
