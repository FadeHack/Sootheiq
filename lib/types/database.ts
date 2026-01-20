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
  program_id: string | null;
  day_number: number | null;
  activity_index: number | null;
  completed_for_program: boolean;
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
  program_id?: string | null;
  day_number?: number | null;
  activity_index?: number | null;
  completed_for_program?: boolean;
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
  program_id: string | null;
  day_number: number | null;
  activity_index: number | null;
  completed_for_program: boolean;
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
  program_id?: string | null;
  day_number?: number | null;
  activity_index?: number | null;
  completed_for_program?: boolean;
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

/**
 * Guided Programs Types
 */
export type ProgramCategory =
  | "anxiety"
  | "gratitude"
  | "cbt"
  | "sleep"
  | "stress"
  | "depression"
  | "general";

export type ProgramDifficulty = "beginner" | "intermediate" | "advanced";

export type ProgramStatus = "active" | "completed" | "paused" | "abandoned";

export type ActivityType =
  | "reading"
  | "exercise"
  | "journaling"
  | "reflection"
  | "video"
  | "meditation";

export type ProgramActivity = {
  type: ActivityType;
  title: string;
  description: string;
  duration_minutes?: number;
  exercise_type?: ExerciseType;
  journal_prompt?: string;
  content?: string;
};

export type ProgramDayContent = {
  activities: ProgramActivity[];
  learning_objectives: string[];
  tips: string[];
  homework?: string;
};

export type DbProgram = {
  id: string;
  name: string;
  slug: string;
  description: string;
  long_description: string | null;
  duration_days: number;
  category: ProgramCategory;
  difficulty_level: ProgramDifficulty;
  image_url: string | null;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type DbProgramDay = {
  id: string;
  program_id: string;
  day_number: number;
  title: string;
  description: string;
  content: ProgramDayContent;
  created_at: string;
  updated_at: string;
};

export type DbUserProgramProgress = {
  id: string;
  user_id: string;
  program_id: string;
  current_day: number;
  started_at: string;
  last_activity_at: string;
  completed_at: string | null;
  status: ProgramStatus;
  created_at: string;
  updated_at: string;
};

export type DbProgramDayCompletion = {
  id: string;
  user_progress_id: string;
  day_number: number;
  notes: string | null;
  mood_rating: number | null;
  time_spent_minutes: number | null;
  completed_at: string;
  created_at: string;
};

// Composite types for UI
export type ProgramWithDays = DbProgram & {
  days: DbProgramDay[];
};

export type UserProgramWithDetails = DbUserProgramProgress & {
  program: DbProgram;
  completions: DbProgramDayCompletion[];
  completion_percentage: number;
  days_remaining: number;
};

export type ProgramStats = {
  total_programs: number;
  active_programs: number;
  paused_programs: number;
  completed_programs: number;
  total_days_completed: number;
  current_streaks: {
    program_id: string;
    program_name: string;
    consecutive_days: number;
  }[];
};
