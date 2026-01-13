/**
 * Therapeutic Sounds Library
 * Definitions for all available audio tracks for calming background sounds
 * during AI companion sessions
 */

export type SoundCategory = 'calm' | 'relax' | 'ground' | 'deep' | 'comfort';
export type SoundEffect = 'calm' | 'relax' | 'ground' | 'deep' | 'comfort';

export interface SoundTrack {
  id: string;
  name: string;
  filename: string;
  description: string;
  category: SoundCategory;
  primaryEffect: SoundEffect;
  duration?: string; // Optional, for display purposes
  tags: string[];
}

/**
 * Available therapeutic sound tracks
 * Naming convention: <primary_effect>_<sound_source>[_variant].mp3
 */
export const SOUND_TRACKS: SoundTrack[] = [
  {
    id: 'calm_rain_soft',
    name: 'Gentle Rain',
    filename: 'calm_rain_soft.mp3',
    description: 'Soft rainfall sounds for calming and relaxation',
    category: 'calm',
    primaryEffect: 'calm',
    tags: ['rain', 'nature', 'peaceful', 'calming'],
  },
  {
    id: 'relax_ocean_slow',
    name: 'Ocean Waves',
    filename: 'relax_ocean_slow.mp3',
    description: 'Slow ocean waves for deep relaxation',
    category: 'relax',
    primaryEffect: 'relax',
    tags: ['ocean', 'waves', 'water', 'meditation'],
  },
  {
    id: 'ground_forest_ambience',
    name: 'Forest Ambience',
    filename: 'ground_forest_ambience.mp3',
    description: 'Natural forest sounds for grounding and presence',
    category: 'ground',
    primaryEffect: 'ground',
    tags: ['forest', 'birds', 'nature', 'grounding'],
  },
  {
    id: 'calm_wind_light',
    name: 'Light Wind',
    filename: 'calm_wind_light.mp3',
    description: 'Gentle wind sounds for calming the mind',
    category: 'calm',
    primaryEffect: 'calm',
    tags: ['wind', 'breeze', 'peaceful', 'calming'],
  },
  {
    id: 'deep_rest_bowl_v1',
    name: 'Singing Bowl',
    filename: 'deep_rest_bowl_v1.mp3',
    description: 'Tibetan singing bowl for deep rest and meditation',
    category: 'deep',
    primaryEffect: 'deep',
    tags: ['singing bowl', 'meditation', 'spiritual', 'deep rest'],
  },
  {
    id: 'comfort_lofi_warm',
    name: 'Warm Lo-Fi',
    filename: 'comfort_lofi_warm.mp3',
    description: 'Warm lo-fi ambient music for comfort and ease',
    category: 'comfort',
    primaryEffect: 'comfort',
    tags: ['lofi', 'music', 'ambient', 'comfortable'],
  },
];

/**
 * Get sound track by ID
 */
export function getSoundTrackById(id: string): SoundTrack | undefined {
  return SOUND_TRACKS.find((track) => track.id === id);
}

/**
 * Get sound tracks by category
 */
export function getSoundTracksByCategory(category: SoundCategory): SoundTrack[] {
  return SOUND_TRACKS.filter((track) => track.category === category);
}

/**
 * Get sound tracks by effect
 */
export function getSoundTracksByEffect(effect: SoundEffect): SoundTrack[] {
  return SOUND_TRACKS.filter((track) => track.primaryEffect === effect);
}

/**
 * Get full path to sound file
 */
export function getSoundPath(filename: string): string {
  return `/sounds/${filename}`;
}

/**
 * Category descriptions for UI
 */
export const CATEGORY_DESCRIPTIONS: Record<SoundCategory, string> = {
  calm: 'Soothing sounds to calm anxiety and racing thoughts',
  relax: 'Gentle audio for deep relaxation and stress relief',
  ground: 'Natural sounds to help you feel present and grounded',
  deep: 'Meditative tones for deep rest and inner peace',
  comfort: 'Warm, comforting audio for emotional support',
};
