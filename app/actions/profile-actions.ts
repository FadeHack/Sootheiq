"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { DbUserProfile, DbUserProfileUpdate } from "@/lib/types/database";

/**
 * Profile Server Actions
 * Handles CRUD operations for user profiles
 */

/**
 * Get the current user's profile
 */
export async function getUserProfile(): Promise<{
  data: DbUserProfile | null;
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
      .from("user_profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) {
      console.error("Error fetching user profile:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching user profile:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Update the current user's profile
 */
export async function updateUserProfile(
  updates: DbUserProfileUpdate
): Promise<{ data: DbUserProfile | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("user_profiles")
      .update(updates)
      .eq("id", user.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating user profile:", error);
      return { data: null, error: error.message };
    }

    revalidatePath("/protected/profile");
    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error updating user profile:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Create or ensure user profile exists
 */
export async function ensureUserProfile(): Promise<{
  data: DbUserProfile | null;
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

    // Try to get existing profile
    const { data: existingProfile } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (existingProfile) {
      return { data: existingProfile, error: null };
    }

    // Create profile if it doesn't exist
    const displayName = user.email?.split("@")[0] || "User";
    const { data, error } = await supabase
      .from("user_profiles")
      .insert({
        id: user.id,
        display_name: displayName,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating user profile:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error ensuring user profile:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
