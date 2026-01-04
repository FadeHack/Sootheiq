"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type {
  DbMoodEntry,
  DbMoodEntryInsert,
  DbMoodEntryUpdate,
} from "@/lib/types/database";

/**
 * Mood Tracking Server Actions
 * Handles CRUD operations for mood entries
 */

/**
 * Create a new mood entry
 */
export async function createMoodEntry(
  entry: Omit<DbMoodEntryInsert, "user_id">
): Promise<{ data: DbMoodEntry | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("mood_entries")
      .insert({
        ...entry,
        user_id: user.id,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating mood entry:", error);
      return { data: null, error: error.message };
    }

    revalidatePath("/protected/mood");
    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error creating mood entry:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get user's mood entries with optional date range
 */
export async function getMoodEntries(options?: {
  limit?: number;
  offset?: number;
  startDate?: string;
  endDate?: string;
}): Promise<{ data: DbMoodEntry[] | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    let query = supabase
      .from("mood_entries")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (options?.startDate) {
      query = query.gte("created_at", options.startDate);
    }

    if (options?.endDate) {
      query = query.lte("created_at", options.endDate);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    if (options?.offset) {
      query = query.range(
        options.offset,
        options.offset + (options.limit || 20) - 1
      );
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching mood entries:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching mood entries:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get a single mood entry by ID
 */
export async function getMoodEntry(
  entryId: string
): Promise<{ data: DbMoodEntry | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("mood_entries")
      .select("*")
      .eq("id", entryId)
      .eq("user_id", user.id)
      .single();

    if (error) {
      console.error("Error fetching mood entry:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching mood entry:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Update a mood entry
 */
export async function updateMoodEntry(
  entryId: string,
  updates: DbMoodEntryUpdate
): Promise<{ data: DbMoodEntry | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("mood_entries")
      .update(updates)
      .eq("id", entryId)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating mood entry:", error);
      return { data: null, error: error.message };
    }

    revalidatePath("/protected/mood");
    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error updating mood entry:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Delete a mood entry
 */
export async function deleteMoodEntry(
  entryId: string
): Promise<{ success: boolean; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const { error } = await supabase
      .from("mood_entries")
      .delete()
      .eq("id", entryId)
      .eq("user_id", user.id);

    if (error) {
      console.error("Error deleting mood entry:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/protected/mood");
    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error deleting mood entry:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get mood statistics for a date range
 */
export async function getMoodStats(options?: {
  startDate?: string;
  endDate?: string;
}): Promise<{
  averageMood: number;
  totalEntries: number;
  moodDistribution: Record<string, number>;
  error: string | null;
}> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return {
        averageMood: 0,
        totalEntries: 0,
        moodDistribution: {},
        error: "Unauthorized",
      };
    }

    let query = supabase
      .from("mood_entries")
      .select("mood_level, mood_label")
      .eq("user_id", user.id);

    if (options?.startDate) {
      query = query.gte("created_at", options.startDate);
    }

    if (options?.endDate) {
      query = query.lte("created_at", options.endDate);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching mood stats:", error);
      return {
        averageMood: 0,
        totalEntries: 0,
        moodDistribution: {},
        error: error.message,
      };
    }

    if (!data || data.length === 0) {
      return {
        averageMood: 0,
        totalEntries: 0,
        moodDistribution: {},
        error: null,
      };
    }

    const totalEntries = data.length;
    const averageMood =
      data.reduce((sum, entry) => sum + entry.mood_level, 0) / totalEntries;

    const moodDistribution = data.reduce(
      (acc, entry) => {
        acc[entry.mood_label] = (acc[entry.mood_label] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    return {
      averageMood: Math.round(averageMood * 10) / 10,
      totalEntries,
      moodDistribution,
      error: null,
    };
  } catch (error) {
    console.error("Unexpected error fetching mood stats:", error);
    return {
      averageMood: 0,
      totalEntries: 0,
      moodDistribution: {},
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
