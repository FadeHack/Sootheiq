import { create } from "zustand";

/**
 * UI Store
 * Manages UI-specific state like loading, typing indicators, modals
 *
 * State categories:
 * - Local-only: All UI state (never persisted)
 * - Reset per session: Typing indicators, loading states
 */

type DistressLevel = "none" | "moderate" | "severe";

type UIState = {
  // Companion state
  isCompanionTyping: boolean;
  isCompanionThinking: boolean;

  // Loading states
  isLoadingHistory: boolean;
  isSendingMessage: boolean;

  // UI feedback
  showBreakSuggestion: boolean;
  showSafetyDisclaimer: boolean;
  showCrisisResources: boolean;
  showGroundingPrompt: boolean;

  // Safety
  distressLevel: DistressLevel;

  // Actions
  setCompanionTyping: (typing: boolean) => void;
  setCompanionThinking: (thinking: boolean) => void;
  setLoadingHistory: (loading: boolean) => void;
  setSendingMessage: (sending: boolean) => void;
  showBreak: () => void;
  hideBreak: () => void;
  dismissSafetyDisclaimer: () => void;
  triggerCrisisResources: () => void;
  closeCrisisResources: () => void;
  setDistressLevel: (level: DistressLevel) => void;
  resetUI: () => void;
};

const initialState = {
  isCompanionTyping: false,
  isCompanionThinking: false,
  isLoadingHistory: false,
  isSendingMessage: false,
  showBreakSuggestion: false,
  showSafetyDisclaimer: true, // Show on first visit
  showCrisisResources: false,
  showGroundingPrompt: false,
  distressLevel: "none" as DistressLevel,
};

export const useUIStore = create<UIState>((set) => ({
  // Initial state
  ...initialState,

  // Companion typing/thinking
  setCompanionTyping: (typing) => set({ isCompanionTyping: typing }),
  setCompanionThinking: (thinking) => set({ isCompanionThinking: thinking }),

  // Loading states
  setLoadingHistory: (loading) => set({ isLoadingHistory: loading }),
  setSendingMessage: (sending) => set({ isSendingMessage: sending }),

  // Break suggestion
  showBreak: () => set({ showBreakSuggestion: true }),
  hideBreak: () => set({ showBreakSuggestion: false }),

  // Safety disclaimer
  dismissSafetyDisclaimer: () => set({ showSafetyDisclaimer: false }),

  // Crisis resources
  triggerCrisisResources: () => set({ showCrisisResources: true }),
  closeCrisisResources: () => set({ showCrisisResources: false }),

  // Distress level
  setDistressLevel: (level) => set({ distressLevel: level }),

  // Reset UI state (e.g., when starting new session)
  resetUI: () => set({ ...initialState, showSafetyDisclaimer: false }),
}));
