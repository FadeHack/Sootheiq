import type { DbSession, DbMessage } from "@/lib/types/database";
import type { Session, Message } from "@/lib/types/conversation";

/**
 * Utility functions to convert between database types and client types
 */

/**
 * Convert database session to client session
 */
export function dbSessionToSession(dbSession: DbSession): Session {
  return {
    id: dbSession.id,
    userId: dbSession.user_id,
    startedAt: new Date(dbSession.started_at),
    endedAt: dbSession.ended_at ? new Date(dbSession.ended_at) : undefined,
    messageCount: dbSession.message_count,
    emotionalStateBefore: dbSession.emotional_state_before || undefined,
    emotionalStateAfter: dbSession.emotional_state_after || undefined,
    sessionType: dbSession.session_type,
    title: dbSession.title || undefined,
  };
}

/**
 * Convert database message to client message
 */
export function dbMessageToMessage(dbMessage: DbMessage): Message {
  return {
    id: dbMessage.id,
    senderId: dbMessage.sender_type,
    content: dbMessage.content,
    timestamp: new Date(dbMessage.created_at),
    metadata: dbMessage.metadata || undefined,
  };
}

/**
 * Convert array of database messages to client messages
 */
export function dbMessagesToMessages(dbMessages: DbMessage[]): Message[] {
  return dbMessages.map(dbMessageToMessage);
}
