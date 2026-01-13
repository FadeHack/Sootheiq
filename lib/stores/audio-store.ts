/**
 * Audio Store - Zustand state management for therapeutic sounds
 * Manages audio playback state, track selection, volume, and user preferences
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SoundTrack } from '../audio/sounds-library';

export interface AudioPreferences {
  enabled: boolean;
  volume: number; // 0.0 to 1.0
  currentTrack: string | null; // Track ID
  autoPlay: boolean;
}

interface AudioState {
  // Playback state
  isPlaying: boolean;
  isLoading: boolean;
  currentTrack: SoundTrack | null;
  volume: number;

  // User preferences (synced to database)
  preferences: AudioPreferences;

  // Actions
  play: (track?: SoundTrack) => void;
  pause: () => void;
  stop: () => void;
  setVolume: (volume: number) => void;
  setTrack: (track: SoundTrack | null) => void;
  setLoading: (loading: boolean) => void;

  // Preferences management
  updatePreferences: (preferences: Partial<AudioPreferences>) => void;
  toggleEnabled: () => void;
  toggleAutoPlay: () => void;

  // Utility
  reset: () => void;
}

const DEFAULT_PREFERENCES: AudioPreferences = {
  enabled: false,
  volume: 0.5,
  currentTrack: null,
  autoPlay: false,
};

export const useAudioStore = create<AudioState>()(
  persist(
    (set, get) => ({
      // Initial state
      isPlaying: false,
      isLoading: false,
      currentTrack: null,
      volume: 0.5,
      preferences: DEFAULT_PREFERENCES,

      // Play audio
      play: (track?) => {
        const state = get();

        // If track provided, set it before playing
        if (track) {
          set({
            currentTrack: track,
            isPlaying: true,
            preferences: {
              ...state.preferences,
              currentTrack: track.id,
            },
          });
        } else {
          // Resume current track
          set({ isPlaying: true });
        }
      },

      // Pause audio
      pause: () => {
        set({ isPlaying: false });
      },

      // Stop audio and reset
      stop: () => {
        set({
          isPlaying: false,
          currentTrack: null,
          preferences: {
            ...get().preferences,
            currentTrack: null,
          },
        });
      },

      // Set volume
      setVolume: (volume) => {
        // Clamp between 0 and 1
        const clampedVolume = Math.max(0, Math.min(1, volume));
        set({
          volume: clampedVolume,
          preferences: {
            ...get().preferences,
            volume: clampedVolume,
          },
        });
      },

      // Set current track
      setTrack: (track) => {
        set({
          currentTrack: track,
          isPlaying: false, // Don't auto-play when changing tracks
          preferences: {
            ...get().preferences,
            currentTrack: track?.id || null,
          },
        });
      },

      // Set loading state
      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      // Update preferences (and optionally sync to database)
      updatePreferences: (newPreferences) => {
        set({
          preferences: {
            ...get().preferences,
            ...newPreferences,
          },
        });
      },

      // Toggle audio enabled
      toggleEnabled: () => {
        const currentEnabled = get().preferences.enabled;
        set({
          preferences: {
            ...get().preferences,
            enabled: !currentEnabled,
          },
          // If disabling, also stop playback
          isPlaying: currentEnabled ? false : get().isPlaying,
        });
      },

      // Toggle auto-play
      toggleAutoPlay: () => {
        set({
          preferences: {
            ...get().preferences,
            autoPlay: !get().preferences.autoPlay,
          },
        });
      },

      // Reset to defaults
      reset: () => {
        set({
          isPlaying: false,
          isLoading: false,
          currentTrack: null,
          volume: 0.5,
          preferences: DEFAULT_PREFERENCES,
        });
      },
    }),
    {
      name: 'sootheiq-audio-storage', // LocalStorage key
      partialize: (state) => ({
        // Only persist preferences and volume (not playback state)
        volume: state.volume,
        preferences: state.preferences,
      }),
    }
  )
);

/**
 * Selector hooks for specific state slices (for performance optimization)
 */
export const useIsPlaying = () => useAudioStore((state) => state.isPlaying);
export const useCurrentTrack = () => useAudioStore((state) => state.currentTrack);
export const useVolume = () => useAudioStore((state) => state.volume);
export const useAudioPreferences = () => useAudioStore((state) => state.preferences);
export const useIsAudioEnabled = () => useAudioStore((state) => state.preferences.enabled);
