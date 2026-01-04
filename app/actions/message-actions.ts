"use server";

import { createClient } from "@/lib/supabase/server";
import type { DbMessage } from "@/lib/types/database";
import type { MessageSender } from "@/lib/types/conversation";

/**
 * Message Server Actions
 * Handles CRUD operations for conversation messages
 */

/**
 * Save a message to the database
 */
export async function saveMessage(
  sessionId: string,
  content: string,
  senderType: MessageSender,
  sequenceNumber: number,
  metadata?: Record<string, unknown>
): Promise<{ data: DbMessage | null; error: string | null }> {
  try {
    const supabase = await createClient();

    // Verify user owns the session (RLS will also enforce this)
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const { data, error } = await supabase
      .from("messages")
      .insert({
        session_id: sessionId,
        sender_type: senderType,
        content,
        sequence_number: sequenceNumber,
        metadata: metadata || null,
      })
      .select()
      .single();

    if (error) {
      console.error("Error saving message:", error);
      return { data: null, error: error.message };
    }

    // Update message count in session
    await supabase
      .from("sessions")
      .update({ message_count: sequenceNumber })
      .eq("id", sessionId);

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error saving message:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get all messages for a specific session
 */
export async function getSessionMessages(
  sessionId: string
): Promise<{ data: DbMessage[] | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("session_id", sessionId)
      .order("sequence_number", { ascending: true });

    if (error) {
      console.error("Error fetching messages:", error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error fetching messages:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Save multiple messages in a batch (for efficiency)
 */
export async function saveMessagesBatch(
  sessionId: string,
  messages: Array<{
    content: string;
    senderType: MessageSender;
    sequenceNumber: number;
    metadata?: Record<string, unknown>;
  }>
): Promise<{ data: DbMessage[] | null; error: string | null }> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return { data: null, error: "Unauthorized" };
    }

    const messagesToInsert = messages.map((msg) => ({
      session_id: sessionId,
      sender_type: msg.senderType,
      content: msg.content,
      sequence_number: msg.sequenceNumber,
      metadata: msg.metadata || null,
    }));

    const { data, error } = await supabase
      .from("messages")
      .insert(messagesToInsert)
      .select();

    if (error) {
      console.error("Error saving messages batch:", error);
      return { data: null, error: error.message };
    }

    // Update message count in session
    const lastSequence = Math.max(...messages.map((m) => m.sequenceNumber));
    await supabase
      .from("sessions")
      .update({ message_count: lastSequence })
      .eq("id", sessionId);

    return { data, error: null };
  } catch (error) {
    console.error("Unexpected error saving messages batch:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
