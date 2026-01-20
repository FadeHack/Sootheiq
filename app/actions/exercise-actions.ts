"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type ExerciseType = "breathing" | "grounding" | "muscle-relaxation";

export interface ExerciseCompletion {
  id: string;
  user_id: string;
  exercise_type: ExerciseType;
  exercise_name: string;
  duration_seconds: number | null;
  mood_before: number | null;
  mood_after: number | null;
  notes: string | null;
  program_id: string | null;
  day_number: number | null;
  activity_index: number | null;
  completed_for_program: boolean;
  completed_at: string;
  created_at: string;
}

export interface ExerciseStats {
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
}

/**
 * Log a completed exercise
 */
export async function logExerciseCompletion(
  exerciseType: ExerciseType,
  exerciseName: string,
  durationSeconds: number | null = null,
  moodBefore: number | null = null,
  moodAfter: number | null = null,
  notes: string | null = null,
  programContext?: {
    programId: string;
    dayNumber: number;
    activityIndex: number;
  }
) {
  try {
    const supabase = await createClient();

    // Get current user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { success: false, error: "User not authenticated" };
    }

    // Insert exercise completion
    const { data, error } = await supabase
      .from("exercise_completions")
      .insert({
        user_id: user.id,
        exercise_type: exerciseType,
        exercise_name: exerciseName,
        duration_seconds: durationSeconds,
        mood_before: moodBefore,
        mood_after: moodAfter,
        notes: notes,
        program_id: programContext?.programId || null,
        day_number: programContext?.dayNumber || null,
        activity_index: programContext?.activityIndex || null,
        completed_for_program: !!programContext,
      })
      .select()
      .single();

    if (error) {
      console.error("Error logging exercise completion:", error);
      return { success: false, error: error.message };
    }

    // Revalidate relevant paths
    revalidatePath("/protected");
    revalidatePath("/protected/exercises");
    revalidatePath("/protected/exercises/history");

    // If this is a program-linked completion, revalidate the program page
    if (programContext) {
      revalidatePath(`/protected/programs/${programContext.programId}/day/${programContext.dayNumber}`);
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error in logExerciseCompletion:", error);
    return { success: false, error: "Failed to log exercise completion" };
  }
}

/**
 * Get user's exercise statistics
 */
export async function getExerciseStats(): Promise<{
  success: boolean;
  data?: ExerciseStats;
  error?: string;
}> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { success: false, error: "User not authenticated" };
    }

    // Get all completions for the user
    const { data: completions, error } = await supabase
      .from("exercise_completions")
      .select("*")
      .eq("user_id", user.id)
      .order("completed_at", { ascending: false });

    if (error) {
      console.error("Error fetching exercise completions:", error);
      return { success: false, error: error.message };
    }

    if (!completions || completions.length === 0) {
      return {
        success: true,
        data: {
          total_completions: 0,
          this_week_completions: 0,
          this_month_completions: 0,
          current_streak: 0,
          longest_streak: 0,
          favorite_exercise: null,
          average_mood_improvement: null,
          by_type: {
            breathing: 0,
            grounding: 0,
            "muscle-relaxation": 0,
          },
        },
      };
    }

    // Calculate stats
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const thisWeekCompletions = completions.filter(
      (c) => new Date(c.completed_at) >= oneWeekAgo
    ).length;

    const thisMonthCompletions = completions.filter(
      (c) => new Date(c.completed_at) >= oneMonthAgo
    ).length;

    // Calculate streaks
    const { currentStreak, longestStreak } = calculateStreaks(completions);

    // Find favorite exercise
    const exerciseCounts = completions.reduce(
      (acc, c) => {
        acc[c.exercise_name] = (acc[c.exercise_name] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    const favoriteExercise =
      Object.keys(exerciseCounts).length > 0
        ? (Object.entries(exerciseCounts).sort((a, b) => (b[1] as number) - (a[1] as number))[0]?.[0] ?? null)
        : null;

    // Calculate average mood improvement
    const completionsWithMood = completions.filter(
      (c) => c.mood_before !== null && c.mood_after !== null
    );

    const averageMoodImprovement =
      completionsWithMood.length > 0
        ? completionsWithMood.reduce(
            (sum, c) => sum + (c.mood_after! - c.mood_before!),
            0
          ) / completionsWithMood.length
        : null;

    // Count by type
    const byType = completions.reduce(
      (acc, c) => {
        if (c.exercise_type in acc) {
          acc[c.exercise_type as ExerciseType]++;
        }
        return acc;
      },
      {
        breathing: 0,
        grounding: 0,
        "muscle-relaxation": 0,
      }
    );

    return {
      success: true,
      data: {
        total_completions: completions.length,
        this_week_completions: thisWeekCompletions,
        this_month_completions: thisMonthCompletions,
        current_streak: currentStreak,
        longest_streak: longestStreak,
        favorite_exercise: favoriteExercise,
        average_mood_improvement: averageMoodImprovement,
        by_type: byType,
      },
    };
  } catch (error) {
    console.error("Error in getExerciseStats:", error);
    return { success: false, error: "Failed to get exercise stats" };
  }
}

/**
 * Get user's exercise history
 */
export async function getExerciseHistory(limit: number = 50): Promise<{
  success: boolean;
  data?: ExerciseCompletion[];
  error?: string;
}> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { success: false, error: "User not authenticated" };
    }

    const { data: completions, error } = await supabase
      .from("exercise_completions")
      .select("*")
      .eq("user_id", user.id)
      .order("completed_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error fetching exercise history:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data: completions || [] };
  } catch (error) {
    console.error("Error in getExerciseHistory:", error);
    return { success: false, error: "Failed to get exercise history" };
  }
}

/**
 * Calculate current and longest streaks from exercise completions
 */
function calculateStreaks(completions: ExerciseCompletion[]): {
  currentStreak: number;
  longestStreak: number;
} {
  if (completions.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  // Get unique dates (YYYY-MM-DD format)
  const uniqueDates = [
    ...new Set(
      completions.map((c) => new Date(c.completed_at).toISOString().split("T")[0])
    ),
  ].sort((a, b) => b.localeCompare(a)); // Sort descending (newest first)

  if (uniqueDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 1;

  // Check if most recent date is today or yesterday
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000)
    .toISOString()
    .split("T")[0];

  if (uniqueDates[0] === today || uniqueDates[0] === yesterday) {
    currentStreak = 1;

    // Calculate current streak
    for (let i = 1; i < uniqueDates.length; i++) {
      const prevDate = new Date(uniqueDates[i - 1]);
      const currDate = new Date(uniqueDates[i]);
      const diffDays = Math.floor(
        (prevDate.getTime() - currDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (diffDays === 1) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  longestStreak = currentStreak;

  for (let i = 1; i < uniqueDates.length; i++) {
    const prevDate = new Date(uniqueDates[i - 1]);
    const currDate = new Date(uniqueDates[i]);
    const diffDays = Math.floor(
      (prevDate.getTime() - currDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 1) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 1;
    }
  }

  return { currentStreak, longestStreak };
}

/**
 * Delete an exercise completion
 */
export async function deleteExerciseCompletion(completionId: string) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { success: false, error: "User not authenticated" };
    }

    const { error } = await supabase
      .from("exercise_completions")
      .delete()
      .eq("id", completionId)
      .eq("user_id", user.id); // Ensure user can only delete their own

    if (error) {
      console.error("Error deleting exercise completion:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/protected/exercises/history");
    return { success: true };
  } catch (error) {
    console.error("Error in deleteExerciseCompletion:", error);
    return { success: false, error: "Failed to delete exercise completion" };
  }
}

/**
 * Get exercise completions for a specific program day
 */
export async function getProgramDayExerciseCompletions(
  programId: string,
  dayNumber: number
): Promise<{
  success: boolean;
  data?: ExerciseCompletion[];
  error?: string;
}> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { success: false, error: "User not authenticated" };
    }

    const { data: completions, error } = await supabase
      .from("exercise_completions")
      .select("*")
      .eq("user_id", user.id)
      .eq("program_id", programId)
      .eq("day_number", dayNumber)
      .order("completed_at", { ascending: false });

    if (error) {
      console.error("Error fetching program day exercise completions:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data: completions || [] };
  } catch (error) {
    console.error("Error in getProgramDayExerciseCompletions:", error);
    return {
      success: false,
      error: "Failed to get program day exercise completions",
    };
  }
}
