"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type {
  DbProgram,
  ProgramWithDays,
  DbUserProgramProgress,
  ProgramStats,
  DbProgramDay,
  DbProgramDayCompletion,
} from "@/lib/types/database";

/**
 * Get all available programs, optionally filtered by category
 */
export async function getAvailablePrograms(
  category?: string
): Promise<DbProgram[]> {
  const supabase = await createClient();

  let query = supabase
    .from("programs")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching programs:", error);
    throw new Error("Failed to fetch programs");
  }

  return data || [];
}

/**
 * Get a single program with all its days
 */
export async function getProgramWithDays(
  programId: string
): Promise<ProgramWithDays | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("programs")
    .select(
      `
      *,
      days:program_days(*)
    `
    )
    .eq("id", programId)
    .eq("is_published", true)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null; // Program not found
    }
    console.error("Error fetching program:", error);
    console.error("Error details:", JSON.stringify(error, null, 2));
    console.error("Error message:", error.message);
    console.error("Error code:", error.code);
    throw new Error(`Failed to fetch program: ${error.message || 'Unknown error'}`);
  }

  // Sort days by day_number
  if (data && data.days) {
    data.days.sort((a: DbProgramDay, b: DbProgramDay) => a.day_number - b.day_number);
  }

  return data as ProgramWithDays;
}

/**
 * Get a program by its slug
 */
export async function getProgramBySlug(
  slug: string
): Promise<ProgramWithDays | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("programs")
    .select(
      `
      *,
      days:program_days(*)
    `
    )
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }
    console.error("Error fetching program by slug:", error);
    throw new Error("Failed to fetch program");
  }

  // Sort days by day_number
  if (data && data.days) {
    data.days.sort((a: DbProgramDay, b: DbProgramDay) => a.day_number - b.day_number);
  }

  return data as ProgramWithDays;
}

/**
 * Enroll the current user in a program
 */
export async function enrollInProgram(
  programId: string
): Promise<DbUserProgramProgress> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  // Check if already enrolled
  const { data: existing } = await supabase
    .from("user_program_progress")
    .select("*")
    .eq("user_id", user.id)
    .eq("program_id", programId)
    .single();

  if (existing) {
    throw new Error("Already enrolled in this program");
  }

  const { data, error } = await supabase
    .from("user_program_progress")
    .insert({
      user_id: user.id,
      program_id: programId,
      current_day: 1,
      status: "active",
    })
    .select()
    .single();

  if (error) {
    console.error("Error enrolling in program:", error);
    throw new Error("Failed to enroll in program");
  }

  revalidatePath("/protected/programs");
  revalidatePath("/protected");

  return data;
}

/**
 * Get the current user's progress for a specific program
 */
export async function getUserProgramProgress(programId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  const { data, error } = await supabase
    .from("user_program_progress")
    .select(
      `
      *,
      program:programs(*),
      completions:program_day_completions(*)
    `
    )
    .eq("user_id", user.id)
    .eq("program_id", programId)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null; // Not enrolled
    }
    console.error("Error fetching program progress:", error);
    throw new Error("Failed to fetch program progress");
  }

  // Sort completions by day_number
  if (data && data.completions) {
    data.completions.sort((a: DbProgramDayCompletion, b: DbProgramDayCompletion) => a.day_number - b.day_number);
  }

  return data;
}

/**
 * Get all programs the current user is enrolled in
 */
export async function getUserPrograms(status?: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  let query = supabase
    .from("user_program_progress")
    .select(
      `
      *,
      program:programs(*),
      completions:program_day_completions(*)
    `
    )
    .eq("user_id", user.id)
    .order("last_activity_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching user programs:", error);
    throw new Error("Failed to fetch user programs");
  }

  return data || [];
}

/**
 * Complete a program day
 */
export async function completeProgramDay(
  progressId: string,
  dayNumber: number,
  notes?: string,
  moodRating?: number,
  timeSpentMinutes?: number
): Promise<{ success: boolean; isLastDay: boolean }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  // Verify this progress belongs to the user
  const { data: progress } = await supabase
    .from("user_program_progress")
    .select("*, program:programs(duration_days)")
    .eq("id", progressId)
    .eq("user_id", user.id)
    .single();

  if (!progress) {
    throw new Error("Progress not found or unauthorized");
  }

  // Check if day already completed
  const { data: existingCompletion } = await supabase
    .from("program_day_completions")
    .select("*")
    .eq("user_progress_id", progressId)
    .eq("day_number", dayNumber)
    .single();

  if (existingCompletion) {
    throw new Error("Day already completed");
  }

  // Insert completion
  const { error: completionError } = await supabase
    .from("program_day_completions")
    .insert({
      user_progress_id: progressId,
      day_number: dayNumber,
      notes,
      mood_rating: moodRating,
      time_spent_minutes: timeSpentMinutes,
    });

  if (completionError) {
    console.error("Error completing program day:", completionError);
    throw new Error("Failed to complete program day");
  }

  // Get total days in program
  const totalDays = (progress.program as any)?.duration_days || 0;
  const isLastDay = dayNumber >= totalDays;

  // Update progress
  const { error: updateError } = await supabase
    .from("user_program_progress")
    .update({
      current_day: isLastDay ? dayNumber : dayNumber + 1,
      last_activity_at: new Date().toISOString(),
      completed_at: isLastDay ? new Date().toISOString() : null,
      status: isLastDay ? "completed" : "active",
    })
    .eq("id", progressId);

  if (updateError) {
    console.error("Error updating program progress:", updateError);
    throw new Error("Failed to update program progress");
  }

  revalidatePath("/protected/programs");
  revalidatePath("/protected");

  return { success: true, isLastDay };
}

/**
 * Pause a program
 */
export async function pauseProgram(progressId: string): Promise<void> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  const { error } = await supabase
    .from("user_program_progress")
    .update({ status: "paused" })
    .eq("id", progressId)
    .eq("user_id", user.id);

  if (error) {
    console.error("Error pausing program:", error);
    throw new Error("Failed to pause program");
  }

  revalidatePath("/protected/programs");
  revalidatePath("/protected");
}

/**
 * Resume a paused program
 */
export async function resumeProgram(progressId: string): Promise<void> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  const { error } = await supabase
    .from("user_program_progress")
    .update({
      status: "active",
      last_activity_at: new Date().toISOString(),
    })
    .eq("id", progressId)
    .eq("user_id", user.id);

  if (error) {
    console.error("Error resuming program:", error);
    throw new Error("Failed to resume program");
  }

  revalidatePath("/protected/programs");
  revalidatePath("/protected");
}

/**
 * Get program statistics for the current user
 */
export async function getProgramStats(): Promise<ProgramStats> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

  const { data: programs } = await supabase
    .from("user_program_progress")
    .select(
      `
      *,
      program:programs(name),
      completions:program_day_completions(*)
    `
    )
    .eq("user_id", user.id);

  const stats: ProgramStats = {
    total_programs: programs?.length || 0,
    active_programs:
      programs?.filter((p) => p.status === "active").length || 0,
    paused_programs:
      programs?.filter((p) => p.status === "paused").length || 0,
    completed_programs:
      programs?.filter((p) => p.status === "completed").length || 0,
    total_days_completed:
      programs?.reduce((acc, p) => acc + (p.completions?.length || 0), 0) || 0,
    current_streaks: [], // TODO: Implement streak calculation
  };

  return stats;
}

/**
 * Get a specific program day
 */
export async function getProgramDay(programId: string, dayNumber: number) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("program_days")
    .select("*")
    .eq("program_id", programId)
    .eq("day_number", dayNumber)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }
    console.error("Error fetching program day:", error);
    throw new Error("Failed to fetch program day");
  }

  return data;
}

/**
 * Check if user has completed a specific day
 */
export async function isDayCompleted(
  progressId: string,
  dayNumber: number
): Promise<boolean> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("program_day_completions")
    .select("id")
    .eq("user_progress_id", progressId)
    .eq("day_number", dayNumber)
    .single();

  return !!data;
}
