"use client";

import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Loader2, Volume2, Music } from "lucide-react";
import { useAudioStore } from "@/lib/stores/audio-store";
import { updateAudioPreferences, getAudioPreferences } from "@/app/actions/profile-actions";

export function AudioPreferencesSection() {
  const { preferences, updatePreferences, toggleEnabled, toggleAutoPlay } = useAudioStore();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Load preferences from database on mount
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const { data, error } = await getAudioPreferences();
        if (error) {
          console.error("Failed to load audio preferences:", error);
        } else if (data) {
          updatePreferences(data);
        }
      } catch (error) {
        console.error("Error loading audio preferences:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPreferences();
  }, [updatePreferences]);

  const handleToggleEnabled = async () => {
    try {
      setIsSaving(true);

      // Toggle in local state
      toggleEnabled();

      // Get new state after toggle
      const newEnabled = !preferences.enabled;

      // Save to database
      const { error } = await updateAudioPreferences({
        ...preferences,
        enabled: newEnabled,
      });

      if (error) {
        setStatusMessage("Failed to save audio preferences");
        // Revert on error
        toggleEnabled();
      } else {
        setStatusMessage(`Therapeutic sounds ${newEnabled ? "enabled" : "disabled"}`);
        // Clear message after 3 seconds
        setTimeout(() => setStatusMessage(null), 3000);
      }
    } catch (error) {
      console.error("Error saving audio preferences:", error);
      setStatusMessage("Failed to save audio preferences");
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleAutoPlay = async () => {
    try {
      setIsSaving(true);

      // Toggle in local state
      toggleAutoPlay();

      // Get new state after toggle
      const newAutoPlay = !preferences.autoPlay;

      // Save to database
      const { error } = await updateAudioPreferences({
        ...preferences,
        autoPlay: newAutoPlay,
      });

      if (error) {
        setStatusMessage("Failed to save auto-play preference");
        // Revert on error
        toggleAutoPlay();
      } else {
        setStatusMessage(`Auto-play ${newAutoPlay ? "enabled" : "disabled"}`);
        // Clear message after 3 seconds
        setTimeout(() => setStatusMessage(null), 3000);
      }
    } catch (error) {
      console.error("Error saving auto-play preference:", error);
      setStatusMessage("Failed to save auto-play preference");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {statusMessage && (
        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 text-sm text-foreground">
          {statusMessage}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Music className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            <Label htmlFor="audio-enabled" className="font-semibold">
              Therapeutic Sounds
            </Label>
          </div>
          <p className="text-sm text-muted-foreground">
            Play calming background sounds during AI companion sessions
          </p>
        </div>
        <Switch
          id="audio-enabled"
          checked={preferences.enabled}
          onCheckedChange={handleToggleEnabled}
          disabled={isSaving}
        />
      </div>

      {preferences.enabled && (
        <div className="pl-6 pt-4 space-y-4 border-l-2 border-purple-200 dark:border-purple-800">
          {/* Auto-play Toggle */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="auto-play" className="text-sm font-medium">
                Auto-play on Session Start
              </Label>
              <p className="text-xs text-muted-foreground">
                Automatically play your last selected sound when starting a new chat session
              </p>
            </div>
            <Switch
              id="auto-play"
              checked={preferences.autoPlay}
              onCheckedChange={handleToggleAutoPlay}
              disabled={isSaving}
            />
          </div>

          {/* Available Sounds Info */}
          <div className="flex items-start gap-3 text-sm text-muted-foreground pt-2">
            <Volume2 className="h-4 w-4 mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-foreground mb-1">Available Sounds:</p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>Gentle Rain - Soft rainfall for calming</li>
                <li>Ocean Waves - Slow waves for relaxation</li>
                <li>Forest Ambience - Natural sounds for grounding</li>
                <li>Light Wind - Gentle breeze for peace</li>
                <li>Singing Bowl - Tibetan bowl for meditation</li>
                <li>Warm Lo-Fi - Ambient music for comfort</li>
              </ul>
              <p className="mt-3 text-xs">
                Access audio controls from the music icon in the chat header during sessions.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
