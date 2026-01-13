/**
 * Audio Player - Web Audio API wrapper for therapeutic sounds
 * Handles audio loading, playback, volume control, and fade effects
 */

import { getSoundPath } from './sounds-library';
import type { SoundTrack } from './sounds-library';

export class AudioPlayer {
  private audioContext: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private source: AudioBufferSourceNode | null = null;
  private audioBuffer: AudioBuffer | null = null;
  private currentTrack: SoundTrack | null = null;
  private isInitialized = false;
  private startTime = 0;
  private pauseTime = 0;
  private isPlaying = false;
  private targetVolume = 0.5; // Store target volume for fade effects

  /**
   * Initialize Web Audio API context
   * Must be called after user interaction due to browser autoplay policies
   */
  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Create audio context
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();

      // Create gain node for volume control
      this.gainNode = this.audioContext.createGain();
      this.gainNode.connect(this.audioContext.destination);

      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to initialize audio context:', error);
      throw new Error('Audio initialization failed');
    }
  }

  /**
   * Load audio file into buffer
   */
  async loadTrack(track: SoundTrack): Promise<void> {
    if (!this.audioContext) {
      await this.initialize();
    }

    try {
      // CRITICAL: Stop and clean up any current playback completely
      this.stop();
      
      // Clear audio buffer to prevent old audio from playing
      this.audioBuffer = null;
      this.currentTrack = null;

      // Fetch audio file
      const soundPath = getSoundPath(track.filename);
      console.log('Loading audio from:', soundPath);
      const response = await fetch(soundPath);

      if (!response.ok) {
        throw new Error(`Failed to load audio file: ${soundPath}`);
      }

      const arrayBuffer = await response.arrayBuffer();

      // Decode audio data
      this.audioBuffer = await this.audioContext!.decodeAudioData(arrayBuffer);
      this.currentTrack = track;
      console.log('Track loaded successfully:', track.name);
    } catch (error) {
      console.error('Failed to load track:', error);
      throw new Error(`Failed to load track: ${track.name}`);
    }
  }

  /**
   * Play loaded audio track
   */
  play(): void {
    if (!this.audioContext || !this.audioBuffer || !this.gainNode) {
      console.error('Audio not initialized or no track loaded');
      return;
    }

    // CRITICAL: If already playing, don't create another source!
    if (this.isPlaying && this.source) {
      console.log('Audio already playing, skipping duplicate play()');
      return;
    }

    // Stop any existing source before creating a new one
    if (this.source) {
      try {
        this.source.stop();
        this.source.disconnect();
      } catch (e) {
        // Source might already be stopped, ignore error
      }
      this.source = null;
    }

    // Resume audio context if suspended (autoplay policy)
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    // Create new source node
    this.source = this.audioContext.createBufferSource();
    this.source.buffer = this.audioBuffer;
    this.source.loop = true; // Loop the audio
    this.source.connect(this.gainNode);

    // Calculate offset if resuming from pause
    const offset = this.pauseTime % this.audioBuffer.duration;

    // Start playback
    this.source.start(0, offset);
    this.startTime = this.audioContext.currentTime - offset;
    this.isPlaying = true;

    // Fade in
    this.fadeIn(0.5); // 500ms fade in
  }

  /**
   * Pause playback
   */
  pause(): void {
    if (!this.source || !this.audioContext || !this.isPlaying) return;

    // Calculate current position
    this.pauseTime = this.audioContext.currentTime - this.startTime;
    
    // Mark as not playing immediately to prevent race conditions
    this.isPlaying = false;

    // Fade out before stopping
    this.fadeOut(0.3).then(() => {
      if (this.source) {
        try {
          this.source.stop();
          this.source.disconnect();
        } catch (e) {
          console.log('Error stopping source during pause:', e);
        }
        this.source = null;
      }
    });
  }

  /**
   * Stop playback and reset position
   */
  stop(): void {
    if (this.source) {
      try {
        this.source.stop();
        this.source.disconnect();
      } catch (e) {
        // Source might already be stopped or not started, ignore error
        console.log('Source already stopped or not started');
      }
      this.source = null;
    }

    this.pauseTime = 0;
    this.startTime = 0;
    this.isPlaying = false;
  }

  /**
   * Set volume (0.0 to 1.0)
   */
  setVolume(volume: number): void {
    if (!this.gainNode) return;

    // Clamp volume between 0 and 1
    const clampedVolume = Math.max(0, Math.min(1, volume));
    this.targetVolume = clampedVolume; // Store for fade effects

    // Apply volume with smooth transition
    const currentTime = this.audioContext?.currentTime || 0;
    this.gainNode.gain.setTargetAtTime(clampedVolume, currentTime, 0.1);
  }

  /**
   * Fade in effect
   */
  private fadeIn(duration: number): void {
    if (!this.gainNode || !this.audioContext) return;

    const currentTime = this.audioContext.currentTime;
    this.gainNode.gain.setValueAtTime(0, currentTime);
    this.gainNode.gain.linearRampToValueAtTime(
      this.targetVolume, // Use stored target volume, not current gain value
      currentTime + duration
    );
  }

  /**
   * Fade out effect
   */
  private fadeOut(duration: number): Promise<void> {
    return new Promise((resolve) => {
      if (!this.gainNode || !this.audioContext) {
        resolve();
        return;
      }

      const currentTime = this.audioContext.currentTime;
      const currentVolume = this.gainNode.gain.value;

      this.gainNode.gain.setValueAtTime(currentVolume, currentTime);
      this.gainNode.gain.linearRampToValueAtTime(0, currentTime + duration);

      setTimeout(() => {
        resolve();
      }, duration * 1000);
    });
  }

  /**
   * Get current playback state
   */
  getPlaybackState(): {
    isPlaying: boolean;
    currentTrack: SoundTrack | null;
    currentTime: number;
  } {
    const currentTime = this.isPlaying && this.audioContext
      ? this.audioContext.currentTime - this.startTime
      : this.pauseTime;

    return {
      isPlaying: this.isPlaying,
      currentTrack: this.currentTrack,
      currentTime,
    };
  }

  /**
   * Clean up resources
   */
  destroy(): void {
    this.stop();

    if (this.gainNode) {
      this.gainNode.disconnect();
      this.gainNode = null;
    }

    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }

    this.audioBuffer = null;
    this.currentTrack = null;
    this.isInitialized = false;
  }

  /**
   * Check if audio is supported
   */
  static isSupported(): boolean {
    return !!(window.AudioContext || (window as any).webkitAudioContext);
  }
}

// Singleton instance for global use
let audioPlayerInstance: AudioPlayer | null = null;

/**
 * Get or create singleton audio player instance
 */
export function getAudioPlayer(): AudioPlayer {
  if (!audioPlayerInstance) {
    audioPlayerInstance = new AudioPlayer();
  }
  return audioPlayerInstance;
}

/**
 * Clean up global audio player instance
 */
export function destroyAudioPlayer(): void {
  if (audioPlayerInstance) {
    audioPlayerInstance.destroy();
    audioPlayerInstance = null;
  }
}
