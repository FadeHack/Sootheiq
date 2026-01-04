import { create } from "zustand";
import type { Message, Session, MessageSender } from "@/lib/types/conversation";
import type { EmotionalState } from "@/lib/types/emotional";

/**
 * Conversation Store
 * Manages active conversation session and message state
 *
 * State categories:
 * - Local-only: messages array (ephemeral during session, synced to Supabase later)
 * - Synced to Supabase: Session metadata (when saved), message history (on persistence)
 * - Reset per session: Messages cleared when session ends
 */

type ConversationState = {
  // Active session
  currentSession: Session | null;
  messages: Message[];

  // Actions
  startSession: (emotionalState?: EmotionalState) => void;
  endSession: () => void;
  addMessage: (content: string, sender: MessageSender, metadata?: Message["metadata"]) => void;
  removeMessage: (messageId: string) => void;
  clearMessages: () => void;
  loadSession: (session: Session) => void;
  loadMessages: (messages: Message[]) => void;
  updateSessionId: (sessionId: string) => void;
};

export const useConversationStore = create<ConversationState>((set, get) => ({
  // Initial state
  currentSession: null,
  messages: [],

  // Start a new session
  startSession: (emotionalState) => {
    const session: Session = {
      id: crypto.randomUUID(),
      startedAt: new Date(),
      messageCount: 0,
      emotionalStateBefore: emotionalState,
      sessionType: "chat",
    };

    set({
      currentSession: session,
      messages: [],
    });
  },

  // End the current session
  endSession: () => {
    const { currentSession } = get();

    if (currentSession) {
      set({
        currentSession: {
          ...currentSession,
          endedAt: new Date(),
        },
      });
    }
  },

  // Add a message to the conversation
  addMessage: (content, sender, metadata) => {
    const { currentSession, messages } = get();

    const message: Message = {
      id: crypto.randomUUID(),
      senderId: sender,
      content,
      timestamp: new Date(),
      metadata,
    };

    const newMessages = [...messages, message];

    set({
      messages: newMessages,
      currentSession: currentSession
        ? { ...currentSession, messageCount: newMessages.length }
        : null,
    });
  },

  // Remove a message (for optimistic update rollback)
  removeMessage: (messageId) => {
    const { messages, currentSession } = get();
    const newMessages = messages.filter((m) => m.id !== messageId);

    set({
      messages: newMessages,
      currentSession: currentSession
        ? { ...currentSession, messageCount: newMessages.length }
        : null,
    });
  },

  // Clear all messages (keeps session intact)
  clearMessages: () => {
    set({ messages: [] });
  },

  // Load a session from Supabase (hydration)
  loadSession: (session) => {
    set({ currentSession: session });
  },

  // Load messages from Supabase (hydration)
  loadMessages: (messages) => {
    set({ messages });
  },

  // Update session ID (after creating session in Supabase)
  updateSessionId: (sessionId) => {
    const { currentSession } = get();

    if (currentSession) {
      set({
        currentSession: {
          ...currentSession,
          id: sessionId,
        },
      });
    }
  },
}));
