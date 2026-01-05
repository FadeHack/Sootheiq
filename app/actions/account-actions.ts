"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

/**
 * Account Management Server Actions
 * Handles password changes, email updates, and account deletion
 */

/**
 * Change user password
 */
export async function changePassword(
  newPassword: string
): Promise<{ success: boolean; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    // Validate password strength
    if (newPassword.length < 8) {
      return {
        success: false,
        error: "Password must be at least 8 characters long",
      };
    }

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      console.error("Error changing password:", error);
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error changing password:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Update user email
 */
export async function updateEmail(
  newEmail: string
): Promise<{ success: boolean; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
      return { success: false, error: "Invalid email format" };
    }

    const { error } = await supabase.auth.updateUser({
      email: newEmail,
    });

    if (error) {
      console.error("Error updating email:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/protected/settings");
    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error updating email:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Delete user account and all associated data
 */
export async function deleteAccount(): Promise<{
  success: boolean;
  error: string | null;
}> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    // Delete user's data from custom tables
    // The database cascade should handle related records via FK constraints
    const [profileResult, sessionsResult, moodsResult, journalResult] =
      await Promise.all([
        supabase.from("user_profiles").delete().eq("id", user.id),
        supabase.from("chat_sessions").delete().eq("user_id", user.id),
        supabase.from("mood_entries").delete().eq("user_id", user.id),
        supabase.from("journal_entries").delete().eq("user_id", user.id),
      ]);

    // Check for errors
    const errors = [
      profileResult.error,
      sessionsResult.error,
      moodsResult.error,
      journalResult.error,
    ].filter(Boolean);

    if (errors.length > 0) {
      console.error("Error deleting user data:", errors);
      return {
        success: false,
        error: "Failed to delete some user data. Please try again.",
      };
    }

    // Sign out the user
    await supabase.auth.signOut();

    return { success: true, error: null };
  } catch (error) {
    console.error("Unexpected error deleting account:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Export user data as JSON
 */
export async function exportUserData(): Promise<{
  data: any | null;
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

    // Fetch all user data
    const [profileResult, sessionsResult, moodsResult, journalResult] =
      await Promise.all([
        supabase.from("user_profiles").select("*").eq("id", user.id).single(),
        supabase.from("chat_sessions").select("*").eq("user_id", user.id),
        supabase.from("mood_entries").select("*").eq("user_id", user.id),
        supabase.from("journal_entries").select("*").eq("user_id", user.id),
      ]);

    const exportData = {
      exportedAt: new Date().toISOString(),
      account: {
        email: user.email,
        createdAt: user.created_at,
      },
      profile: profileResult.data,
      sessions: sessionsResult.data || [],
      moodEntries: moodsResult.data || [],
      journalEntries: journalResult.data || [],
    };

    return { data: exportData, error: null };
  } catch (error) {
    console.error("Unexpected error exporting user data:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
