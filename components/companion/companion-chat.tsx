"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ChatHeader } from "./chat-header";
import { MessageList } from "./message-list";
import { MessageInput } from "./message-input";
import { CrisisResources } from "./crisis-resources";
import { useConversationStore } from "@/lib/stores/conversation-store";
import { useUIStore } from "@/lib/stores/ui-store";
import { createSession, endSession as endSessionAction } from "@/app/actions/session-actions";
import { saveMessage } from "@/app/actions/message-actions";
import { generateAIResponse } from "@/app/actions/ai-actions";
import type { DbSessionWithMessages } from "@/lib/types/database";
import { dbSessionToSession, dbMessagesToMessages } from "@/lib/utils/db-converters";
import {
  detectCrisisKeywords,
  getSessionTimeWarning,
  getMessageLimitWarning,
} from "@/lib/companion/safety-config";

type CompanionChatProps = {
  initialSession?: DbSessionWithMessages | null;
};

export function CompanionChat({ initialSession }: CompanionChatProps) {
  const router = useRouter();
  const {
    currentSession,
    messages,
    addMessage,
    clearMessages,
    loadSession,
    loadMessages,
  } = useConversationStore();

  const {
    isCompanionTyping,
    setCompanionTyping,
    isSendingMessage,
    setSendingMessage,
    showCrisisResources,
    triggerCrisisResources,
    closeCrisisResources,
  } = useUIStore();

  const [isInitializing, setIsInitializing] = useState(true);
  const [sessionWarning, setSessionWarning] = useState<string | null>(null);
  const hasInitializedRef = useRef(false);
  const sessionStartTimeRef = useRef<Date | null>(null);

  // Initialize or reset session on mount
  useEffect(() => {
    const initializeSession = async () => {
      // Prevent duplicate initialization
      if (hasInitializedRef.current) {
        console.log("Already initialized, skipping...");
        return;
      }

      hasInitializedRef.current = true;
      console.log("Initializing session. Initial session:", initialSession);

      // If there's an active session from server, load it
      if (initialSession && !initialSession.ended_at) {
        console.log("Loading existing session:", initialSession.id);
        const session = dbSessionToSession(initialSession);
        const msgs = initialSession.messages
          ? dbMessagesToMessages(initialSession.messages)
          : [];

        loadSession(session);
        loadMessages(msgs);
        sessionStartTimeRef.current = session.startedAt;
        setSessionWarning(null); // Clear any previous warnings
        setIsInitializing(false);
      } else {
        // No active session - create a new one
        console.log("Creating new session...");

        // Create session in database first
        try {
          const { data, error } = await createSession();

          if (error || !data) {
            console.error("Failed to create session in database:", error);
            setIsInitializing(false);
            hasInitializedRef.current = false;
            return;
          }

          console.log("Session created in database:", data.id);

          // Now create local session with the database ID
          const session = dbSessionToSession(data);
          loadSession(session);
          clearMessages(); // Clear messages only, not session
          sessionStartTimeRef.current = session.startedAt;
          setSessionWarning(null); // Clear any previous warnings

          console.log("Local session initialized with ID:", data.id);
          setIsInitializing(false);
        } catch (error) {
          console.error("Error initializing session:", error);
          setIsInitializing(false);
          hasInitializedRef.current = false;
        }
      }
    };

    initializeSession();

    // Reset on unmount
    return () => {
      console.log("Component unmounting, resetting initialization flag");
      hasInitializedRef.current = false;
    };
  }, []);

  // Monitor session time and show warnings
  useEffect(() => {
    if (!sessionStartTimeRef.current) return;

    const interval = setInterval(() => {
      const duration = Date.now() - sessionStartTimeRef.current!.getTime();
      const warning = getSessionTimeWarning(duration);

      if (warning && warning !== sessionWarning) {
        setSessionWarning(warning);
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [sessionWarning]);

  const handleSendMessage = useCallback(async (content: string) => {
    if (!currentSession || isSendingMessage) return;

    // Check for crisis keywords
    const hasCrisisKeywords = detectCrisisKeywords(content);
    if (hasCrisisKeywords) {
      triggerCrisisResources();
    }

    // Check message limit
    const messageLimitWarning = getMessageLimitWarning(messages.length + 1);
    if (messageLimitWarning && messageLimitWarning !== sessionWarning) {
      setSessionWarning(messageLimitWarning);
    }

    setSendingMessage(true);

    // Calculate sequence number
    const sequenceNumber = messages.length + 1;

    // Add user message to store (optimistic update)
    addMessage(content, "user");

    // Save user message to database
    try {
      const { error: saveError } = await saveMessage(
        currentSession.id,
        content,
        "user",
        sequenceNumber
      );

      if (saveError) {
        console.error("Failed to save user message:", saveError);
      }
    } catch (error) {
      console.error("Error saving user message:", error);
    }

    // Show typing indicator and get companion response
    setCompanionTyping(true);

    try {
      // Build conversation history for AI (last 20 messages for efficiency)
      const MAX_CONTEXT_MESSAGES = 20;
      const recentMessages = messages.slice(-MAX_CONTEXT_MESSAGES);

      const conversationHistory = recentMessages.map((msg) => ({
        role: msg.senderId === "user" ? ("user" as const) : ("assistant" as const),
        content: msg.content,
      }));

      // Add current message
      conversationHistory.push({
        role: "user" as const,
        content,
      });

      // Get AI response
      const { data: aiResponse, error: aiError } = await generateAIResponse(
        conversationHistory,
        currentSession.userId
      );

      if (aiError || !aiResponse) {
        throw new Error(aiError || "Failed to get AI response");
      }

      // Add companion response to store (optimistic)
      addMessage(aiResponse.content, "companion");

      // Save companion message to database
      const companionSequence = messages.length + 2; // +1 for user message, +1 for companion
      const { error: saveError } = await saveMessage(
        currentSession.id,
        aiResponse.content,
        "companion",
        companionSequence
      );

      if (saveError) {
        console.error("Failed to save companion message:", saveError);
      }
    } catch (error) {
      console.error("Error getting companion response:", error);

      // Add error message
      addMessage(
        "I'm having trouble responding right now. Please try again.",
        "companion",
        { isSystemMessage: true }
      );
    } finally {
      setCompanionTyping(false);
      setSendingMessage(false);
    }
  }, [currentSession, isSendingMessage, messages, sessionWarning, addMessage, setCompanionTyping, setSendingMessage, triggerCrisisResources, setSessionWarning]);

  // Listen for starter prompt selections
  useEffect(() => {
    const handleStarterPrompt = (event: CustomEvent) => {
      const { prompt } = event.detail;
      handleSendMessage(prompt);
    };

    window.addEventListener('starterPromptSelected', handleStarterPrompt as EventListener);
    return () => {
      window.removeEventListener('starterPromptSelected', handleStarterPrompt as EventListener);
    };
  }, [handleSendMessage]);

  const handleEndSession = async () => {
    if (!currentSession) return;

    const sessionId = currentSession.id;

    console.log("Ending session:", sessionId);

    // Set to initializing to prevent "failed to initialize" flash
    setIsInitializing(true);

    // End session in database first
    try {
      const result = await endSessionAction(sessionId);
      if (result.error) {
        console.error("Error ending session in database:", result.error);
      } else {
        console.log("Session ended successfully in database:", sessionId);
      }
    } catch (error) {
      console.error("Error ending session:", error);
    }

    // Clear local state
    loadSession(null as any); // Clear session
    clearMessages(); // Clear messages

    // Navigate back to protected page
    router.push("/protected");
  };

  // Show loading only if still initializing
  if (isInitializing) {
    return (
      <div className="flex flex-col h-screen w-full">
        <div className="flex-1 flex items-center justify-center">
          <div className="glass rounded-2xl px-8 py-6 shadow-soft">
            <p className="text-muted-foreground">Initializing your space...</p>
          </div>
        </div>
      </div>
    );
  }

  // If initialization is done but no session, something went wrong
  if (!currentSession && !isInitializing) {
    return (
      <div className="flex flex-col h-screen w-full">
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <div className="glass rounded-2xl px-8 py-6 shadow-soft text-center">
            <p className="text-red-500 mb-4">Failed to initialize session</p>
            <button
              onClick={() => router.push("/companion")}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-semibold transition-all hover:scale-105 shadow-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-full">
      <ChatHeader onEndSession={handleEndSession} />

      {/* Crisis Resources Modal */}
      {showCrisisResources && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CrisisResources onClose={closeCrisisResources} />
          </div>
        </div>
      )}

      {/* Session Warning Banner */}
      {sessionWarning && (
        <div className="bg-amber-50 dark:bg-amber-950/20 border-b border-amber-200 dark:border-amber-900 px-4 py-3">
          <div className="flex items-start gap-3">
            <span className="text-amber-600 dark:text-amber-400 text-lg">
              ⏰
            </span>
            <div className="flex-1">
              <p className="text-sm text-amber-800 dark:text-amber-200">
                {sessionWarning}
              </p>
            </div>
            <button
              onClick={() => setSessionWarning(null)}
              className="text-amber-600 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-200"
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <MessageList />
      <MessageInput
        onSend={handleSendMessage}
        disabled={isCompanionTyping || isSendingMessage}
      />
    </div>
  );
}
