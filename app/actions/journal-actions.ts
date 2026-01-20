"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type {
  DbJournalEntry,
  DbJournalEntryInsert,
  DbJournalEntryUpdate,
} from "@/lib/types/database";

/**
 * Journal Entry Server Actions
 * Handles CRUD operations for journal entries
 */

/**
 * Create a new journal entry
 */
export async function createJournalEntry(
  entry: Omit<DbJournalEntryInsert, "user_id">
): Promise<{ data: DbJournalEntry | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("journal_entries")
      .insert({
        ...entry,
        user_id: user.id,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating journal entry:", error);
      return { data: null, error: error.message };
    }

    revalidatePath("/protected/journal");
    revalidatePath("/protected/journal/guided");
    // If this is a program-linked entry, revalidate the program page
    if (entry.program_id && entry.day_number) {
      revalidatePath(`/protected/programs/${entry.program_id}/day/${entry.day_number}`);
    }
    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error creating journal entry:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get user's journal entries with optional filters
 */
export async function getJournalEntries(options?: {
  limit?: number;
  offset?: number;
  startDate?: string;
  endDate?: string;
  tags?: string[];
  favoritesOnly?: boolean;
}): Promise<{ data: DbJournalEntry[] | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    let query = supabase
      .from("journal_entries")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (options?.startDate) {
      query = query.gte("created_at", options.startDate);
    }

    if (options?.endDate) {
      query = query.lte("created_at", options.endDate);
    }

    if (options?.tags && options.tags.length > 0) {
      query = query.contains("tags", options.tags);
    }

    if (options?.favoritesOnly) {
      query = query.eq("is_favorite", true);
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
      console.error("Error fetching journal entries:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching journal entries:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get a single journal entry by ID
 */
export async function getJournalEntry(
  entryId: string
): Promise<{ data: DbJournalEntry | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("journal_entries")
      .select("*")
      .eq("id", entryId)
      .eq("user_id", user.id)
      .single();

    if (error) {
      console.error("Error fetching journal entry:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching journal entry:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Update a journal entry
 */
export async function updateJournalEntry(
  entryId: string,
  updates: DbJournalEntryUpdate
): Promise<{ data: DbJournalEntry | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("journal_entries")
      .update(updates)
      .eq("id", entryId)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating journal entry:", error);
      return { data: null, error: error.message };
    }

    revalidatePath("/protected/journal");
    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error updating journal entry:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Delete a journal entry
 */
export async function deleteJournalEntry(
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
      .from("journal_entries")
      .delete()
      .eq("id", entryId)
      .eq("user_id", user.id);

    if (error) {
      console.error("Error deleting journal entry:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/protected/journal");
    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error deleting journal entry:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Toggle favorite status
 */
export async function toggleJournalFavorite(
  entryId: string,
  isFavorite: boolean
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
      .from("journal_entries")
      .update({ is_favorite: isFavorite })
      .eq("id", entryId)
      .eq("user_id", user.id);

    if (error) {
      console.error("Error toggling journal favorite:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/protected/journal");
    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error toggling journal favorite:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get journal entries for a specific program day
 */
export async function getProgramDayJournalEntries(
  programId: string,
  dayNumber: number
): Promise<{ data: DbJournalEntry[] | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("journal_entries")
      .select("*")
      .eq("user_id", user.id)
      .eq("program_id", programId)
      .eq("day_number", dayNumber)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching program day journal entries:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching program day journal entries:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
