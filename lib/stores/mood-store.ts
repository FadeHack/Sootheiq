import { create } from "zustand";
import type { EmotionalState } from "@/lib/types/emotional";

/**
 * Mood Store
 * Temporary emotional state tracking (before saving to Supabase)
 *
 * State categories:
 * - Local-only: Current mood during session
 * - Synced to Supabase: When user explicitly saves or session ends
 * - Reset per session: Cleared when session ends (unless saved)
 */

type MoodState = {
  // Temporary mood (during session)
  currentMood: EmotionalState | null;

  // Actions
  updateMood: (mood: EmotionalState) => void;
  clearMood: () => void;
  setEmotion: (emotion: string, intensity: number) => void;
  addTrigger: (trigger: string) => void;
  addPhysicalSensation: (sensation: string) => void;
};

export const useMoodStore = create<MoodState>((set, get) => ({
  // Initial state
  currentMood: null,

  // Update entire mood state
  updateMood: (mood) => set({ currentMood: mood }),

  // Clear mood state
  clearMood: () => set({ currentMood: null }),

  // Set primary emotion and intensity
  setEmotion: (emotion, intensity) => {
    const { currentMood } = get();

    set({
      currentMood: {
        ...(currentMood || {}),
        primaryEmotion: emotion,
        intensity,
      } as EmotionalState,
    });
  },

  // Add a trigger
  addTrigger: (trigger) => {
    const { currentMood } = get();

    if (!currentMood) {
      return;
    }

    const triggers = currentMood.triggers || [];

    set({
      currentMood: {
        ...currentMood,
        triggers: [...triggers, trigger],
      },
    });
  },

  // Add a physical sensation
  addPhysicalSensation: (sensation) => {
    const { currentMood } = get();

    if (!currentMood) {
      return;
    }

    const physicalSensations = currentMood.physicalSensations || [];

    set({
      currentMood: {
        ...currentMood,
        physicalSensations: [...physicalSensations, sensation],
      },
    });
  },
}));
