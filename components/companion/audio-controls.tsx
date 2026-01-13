"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Volume2, VolumeX, Play, Pause, Music } from "lucide-react";
import { useAudioStore } from "@/lib/stores/audio-store";
import { SOUND_TRACKS, CATEGORY_DESCRIPTIONS } from "@/lib/audio/sounds-library";
import { getAudioPlayer } from "@/lib/audio/audio-player";
import { updateAudioPreferences, getAudioPreferences } from "@/app/actions/profile-actions";
import type { SoundTrack } from "@/lib/audio/sounds-library";

export function AudioControls() {
  const {
    isPlaying,
    currentTrack,
    volume,
    preferences,
    play,
    pause,
    setVolume,
    setTrack,
    setLoading,
    updatePreferences,
    toggleEnabled,
    toggleAutoPlay,
  } = useAudioStore();

  const [audioPlayer] = useState(() => getAudioPlayer());
  const [localVolume, setLocalVolume] = useState(volume);

  // Initialize audio player on mount and cleanup on unmount
  useEffect(() => {
    const initAudio = async () => {
      try {
        await audioPlayer.initialize();
        console.log("Audio player initialized");

        // Load preferences from database
        const { data: dbPreferences, error } = await getAudioPreferences();
        
        // CRITICAL: Always reset playback state on mount first
        pause();
        setTrack(null);
        console.log("Reset playback state on mount");

        if (!error && dbPreferences) {
          console.log("Loaded preferences from database:", dbPreferences);
          // Sync with Zustand store
          updatePreferences(dbPreferences);
          
          // DIRECTLY handle auto-play here instead of separate effect
          // This avoids React state timing issues
          if (dbPreferences.enabled && dbPreferences.autoPlay && dbPreferences.currentTrack) {
            console.log("Auto-play: starting saved track", dbPreferences.currentTrack);
            const savedTrack = SOUND_TRACKS.find(t => t.id === dbPreferences.currentTrack);
            if (savedTrack) {
              console.log("Auto-play: found track, playing", savedTrack.name);
              play(savedTrack);
            } else {
              console.log("Auto-play: saved track not found in library");
            }
          } else {
            console.log("Auto-play: conditions not met", {
              enabled: dbPreferences.enabled,
              autoPlay: dbPreferences.autoPlay,
              currentTrack: dbPreferences.currentTrack,
            });
          }
        } else {
          console.log("No preferences in database or error:", error);
        }

      } catch (error) {
        console.error("Failed to initialize audio:", error);
      }
    };
    initAudio();

    // Cleanup: CRITICAL - stop all audio when leaving chat
    return () => {
      console.log("AudioControls unmounting: cleaning up audio");
      try {
        audioPlayer.stop();
        pause();
        setTrack(null);
      } catch (error) {
        console.error("Error during audio cleanup:", error);
      }
    };
  }, [audioPlayer, pause, setTrack, updatePreferences, play]);

  // Note: Auto-play is now handled directly in the init function above
  // This avoids React state timing issues with Zustand store updates

  // Handle track changes - load track when currentTrack changes
  useEffect(() => {
    if (!currentTrack) {
      console.log("Track effect: no current track, skipping");
      return;
    }

    let isCancelled = false;

    const loadTrack = async () => {
      try {
        console.log("Track effect: loading track", currentTrack.name);
        setLoading(true);

        // CRITICAL: Stop all playback before loading new track
        audioPlayer.stop();

        // Load the new track
        await audioPlayer.loadTrack(currentTrack);

        if (isCancelled) {
          console.log("Track effect: cancelled, not starting playback");
          return;
        }

        console.log("Track effect: track loaded successfully");
        
        // CRITICAL: Start playback if store says we should be playing
        // The play/pause effect won't re-run after track loads because dependencies haven't changed
        if (isPlaying) {
          console.log("Track effect: starting playback");
          audioPlayer.play();
        }
      } catch (error) {
        console.error("Failed to load track:", error);
        if (!isCancelled) {
          pause();
          setTrack(null);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    loadTrack();

    return () => {
      isCancelled = true;
    };
  }, [currentTrack, audioPlayer, setLoading, pause, setTrack, isPlaying]);

  // Handle play/pause state changes (pause/resume for already loaded track)
  useEffect(() => {
    // Skip if no track is loaded yet
    if (!currentTrack) {
      return;
    }

    const playbackState = audioPlayer.getPlaybackState();
    
    // Track not loaded in audio player yet - track loading effect will handle playback
    if (!playbackState.currentTrack) {
      console.log("Play/pause effect: track still loading, skipping");
      return;
    }

    // Sync playback state
    if (isPlaying && !playbackState.isPlaying) {
      console.log("Play/pause effect: resuming playback");
      audioPlayer.play();
    } else if (!isPlaying && playbackState.isPlaying) {
      console.log("Play/pause effect: pausing playback");
      audioPlayer.pause();
    }
  }, [isPlaying, currentTrack, audioPlayer]);

  // Handle volume changes
  useEffect(() => {
    audioPlayer.setVolume(volume);
  }, [volume, audioPlayer]);

  const handleTrackSelect = async (track: SoundTrack) => {
    console.log("Track selected:", track.name);
    // Play the track (updates Zustand store)
    play(track);
    
    // Save to database so it persists across sessions
    try {
      await updateAudioPreferences({
        ...preferences,
        currentTrack: track.id,
      });
      console.log("Track preference saved to database:", track.id);
    } catch (error) {
      console.error("Failed to save track preference:", error);
    }
  };

  const handlePlayPause = () => {
    if (!currentTrack) {
      // If no track selected, select the first one
      const firstTrack = SOUND_TRACKS[0];
      handleTrackSelect(firstTrack);
    } else {
      isPlaying ? pause() : play();
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setLocalVolume(newVolume);
    setVolume(newVolume);
  };

  const handleMuteToggle = () => {
    if (volume > 0) {
      setLocalVolume(0);
      setVolume(0);
    } else {
      setLocalVolume(0.5);
      setVolume(0.5);
    }
  };

  const handleToggleEnabled = async () => {
    // Toggle in local state
    toggleEnabled();

    // Get new state after toggle
    const newEnabled = !preferences.enabled;

    // Save to database
    try {
      await updateAudioPreferences({
        ...preferences,
        enabled: newEnabled,
      });
    } catch (error) {
      console.error("Failed to save audio preferences:", error);
      // Revert on error
      toggleEnabled();
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Audio controls"
          className="h-8 w-8 rounded-full hover:bg-white/50 dark:hover:bg-slate-800/50 relative"
        >
          <Music className={`h-4 w-4 ${preferences.enabled ? 'text-purple-600/70 dark:text-purple-400/70' : 'text-gray-400/50 dark:text-gray-500/50'}`} />
          {isPlaying && (
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 bg-green-500 rounded-full animate-pulse" />
          )}
          {!preferences.enabled && (
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 bg-yellow-500 rounded-full" title="Audio available - click to enable" />
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-72 backdrop-blur-2xl bg-white/90 dark:bg-slate-900/90 border-white/20 dark:border-slate-700/20"
      >
        <DropdownMenuLabel className="text-sm font-semibold">
          Therapeutic Sounds
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {/* Show enable prompt if audio is disabled */}
        {!preferences.enabled && (
          <div className="px-3 py-4 space-y-3">
            <div className="text-sm text-center">
              <p className="font-medium text-foreground mb-2">
                🎵 Calming sounds available
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                Play therapeutic sounds during your chat sessions to enhance relaxation
              </p>
              <Button
                size="sm"
                onClick={handleToggleEnabled}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                Enable Audio
              </Button>
            </div>
          </div>
        )}

        {/* Show controls if audio is enabled */}
        {preferences.enabled && (
          <>

        {/* Current Track Info */}
        {currentTrack && (
          <div className="px-2 py-2 mb-2">
            <div className="text-xs font-medium text-foreground/90">
              {currentTrack.name}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {currentTrack.description}
            </div>
          </div>
        )}

        {/* Play/Pause Control */}
        <div className="px-2 py-2">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePlayPause}
              className="flex-1 h-9 bg-white/50 dark:bg-slate-800/50 border-purple-200/50 dark:border-purple-800/50 hover:bg-purple-50 dark:hover:bg-purple-900/20"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Play
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Volume Control */}
        <div className="px-2 py-2">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleMuteToggle}
              className="h-8 w-8 shrink-0"
            >
              {volume > 0 ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </Button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={localVolume}
              onChange={handleVolumeChange}
              className="flex-1 h-2 bg-purple-200 dark:bg-purple-900/30 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-600 dark:[&::-webkit-slider-thumb]:bg-purple-400 [&::-webkit-slider-thumb]:cursor-pointer"
            />
            <span className="text-xs text-muted-foreground min-w-[3ch]">
              {Math.round(localVolume * 100)}%
            </span>
          </div>
        </div>

        <DropdownMenuSeparator />

        {/* Track Selection */}
        <DropdownMenuLabel className="text-xs">Select Sound</DropdownMenuLabel>

        <div className="max-h-64 overflow-y-auto">
          {SOUND_TRACKS.map((track) => (
            <DropdownMenuItem
              key={track.id}
              onClick={() => handleTrackSelect(track)}
              className={`cursor-pointer ${
                currentTrack?.id === track.id
                  ? "bg-purple-50 dark:bg-purple-900/20"
                  : ""
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{track.name}</span>
                  {currentTrack?.id === track.id && isPlaying && (
                    <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" />
                  )}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {CATEGORY_DESCRIPTIONS[track.category]}
                </div>
              </div>
            </DropdownMenuItem>
          ))}
        </div>

        <DropdownMenuSeparator />

        {/* Auto-play Toggle */}
        <div className="px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-foreground">Auto-play on session start</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={preferences.autoPlay}
                onChange={async () => {
                  toggleAutoPlay();
                  const newAutoPlay = !preferences.autoPlay;
                  try {
                    await updateAudioPreferences({
                      ...preferences,
                      autoPlay: newAutoPlay,
                    });
                  } catch (error) {
                    console.error("Failed to save auto-play:", error);
                    toggleAutoPlay(); // Revert on error
                  }
                }}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
            </label>
          </div>
        </div>

        <DropdownMenuSeparator />

        {/* Disable Audio */}
        <DropdownMenuItem
          onClick={handleToggleEnabled}
          className="cursor-pointer text-muted-foreground"
        >
          <span className="text-xs">Disable Audio</span>
        </DropdownMenuItem>
        </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
