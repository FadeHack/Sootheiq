"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { EmotionalState } from "@/lib/types/emotional";
import type { DbSession, DbSessionWithMessages } from "@/lib/types/database";
import {
  sessionCache,
  cacheKeys,
  invalidateSessionCaches,
} from "@/lib/utils/cache";

/**
 * Session Server Actions
 * Handles CRUD operations for conversation sessions
 */

/**
 * Create a new conversation session
 */
export async function createSession(
  emotionalState?: EmotionalState
): Promise<{ data: DbSession | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("sessions")
      .insert({
        user_id: user.id,
        session_type: "chat",
        emotional_state_before: emotionalState,
        started_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating session:", error);
      return { data: null, error: error.message };
    }

    revalidatePath("/companion");
    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error creating session:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * End a conversation session
 */
export async function endSession(
  sessionId: string,
  emotionalStateAfter?: EmotionalState
): Promise<{ data: DbSession | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from("sessions")
      .update({
        ended_at: new Date().toISOString(),
        emotional_state_after: emotionalStateAfter,
      })
      .eq("id", sessionId)
      .select()
      .single();

    if (error) {
      console.error("Error ending session:", error);
      return { data: null, error: error.message };
    }

    // Invalidate caches when session ends
    invalidateSessionCaches(sessionId, user?.id);

    revalidatePath("/companion");
    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error ending session:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get the most recent active (not ended) session for the current user
 */
export async function getRecentSession(): Promise<{
  data: DbSessionWithMessages | null;
  error: string | null;
}> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("sessions")
      .select(
        `
        *,
        messages:messages(*)
      `
      )
      .eq("user_id", user.id)
      .is("ended_at", null) // Only get sessions that haven't ended
      .order("started_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Error fetching recent session:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching recent session:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get a specific session by ID (with caching)
 */
export async function getSessionById(
  sessionId: string
): Promise<{ data: DbSessionWithMessages | null; error: string | null }> {
  try {
    // Check cache first
    const cacheKey = cacheKeys.session(sessionId);
    const cached = sessionCache.get(cacheKey);
    if (cached) {
      return { data: cached, error: null };
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("sessions")
      .select(
        `
        *,
        messages:messages(*)
      `
      )
      .eq("id", sessionId)
      .single();

    if (error) {
      console.error("Error fetching session:", error);
      return { data: null, error: error.message };
    }

    // Store in cache
    if (data) {
      sessionCache.set(cacheKey, data);
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching session:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Update session message count
 */
export async function updateSessionMessageCount(
  sessionId: string,
  count: number
): Promise<{ data: DbSession | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("sessions")
      .update({ message_count: count })
      .eq("id", sessionId)
      .select()
      .single();

    if (error) {
      console.error("Error updating session message count:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error updating session:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get all sessions for the current user (with caching and pagination)
 */
export async function getUserSessions(options?: {
  limit?: number;
  offset?: number;
  includeActive?: boolean;
}): Promise<{ data: DbSession[] | null; error: string | null; total?: number }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { limit = 20, offset = 0, includeActive = true } = options || {};

    // Check cache first (only for first page with default limit)
    const cacheKey = cacheKeys.userSessions(user.id);
    const cached = sessionCache.get(cacheKey);
    if (cached && offset === 0 && limit === 20) {
      return { data: cached, error: null };
    }

    // Build query
    let query = supabase
      .from("sessions")
      .select("*", { count: "exact" })
      .eq("user_id", user.id)
      .order("started_at", { ascending: false });

    // Filter by status if needed
    if (!includeActive) {
      query = query.not("ended_at", "is", null);
    }

    // Apply pagination
    query = query.range(offset, offset + limit - 1);

    const { data, error, count } = await query;

    if (error) {
      console.error("Error fetching user sessions:", error);
      return { data: null, error: error.message };
    }

    // Cache first page only (with default limit)
    if (data && offset === 0 && limit === 20) {
      sessionCache.set(cacheKey, data);
    }

    return { data, error: null, total: count || 0 };
  } catch (error) {
    console.error("Unexpected error fetching user sessions:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get user stats (total sessions and total messages)
 */
export async function getUserStats(): Promise<{
  totalSessions: number;
  totalMessages: number;
  error: string | null;
}> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { totalSessions: 0, totalMessages: 0, error: "Unauthorized" };
    }

    // Get total sessions count
    const { count: sessionCount } = await supabase
      .from("sessions")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    // Get sum of all message counts
    const { data: sessions } = await supabase
      .from("sessions")
      .select("message_count")
      .eq("user_id", user.id);

    const totalMessages = sessions?.reduce((sum, s) => sum + (s.message_count || 0), 0) || 0;

    return {
      totalSessions: sessionCount || 0,
      totalMessages,
      error: null,
    };
  } catch (error) {
    console.error("Unexpected error fetching user stats:", error);
    return {
      totalSessions: 0,
      totalMessages: 0,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Delete a session and all its messages
 */
export async function deleteSession(
  sessionId: string
): Promise<{ success: boolean; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    // Delete session (messages will cascade delete due to foreign key)
    const { error } = await supabase
      .from("sessions")
      .delete()
      .eq("id", sessionId)
      .eq("user_id", user.id); // Ensure user owns this session

    if (error) {
      console.error("Error deleting session:", error);
      return { success: false, error: error.message };
    }

    // Invalidate caches
    invalidateSessionCaches(sessionId, user.id);

    revalidatePath("/history");
    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error deleting session:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
