-- Add audio preferences to user_profiles table for therapeutic sounds feature
-- Phase 2: Therapeutic Sounds System

-- Add audio preferences column
ALTER TABLE user_profiles
ADD COLUMN IF NOT EXISTS audio_preferences JSONB DEFAULT '{
  "enabled": false,
  "volume": 0.5,
  "currentTrack": null,
  "autoPlay": false
}'::jsonb;

-- Add comment for documentation
COMMENT ON COLUMN user_profiles.audio_preferences IS
'User audio playback preferences for therapeutic sounds during AI companion sessions. Stores enabled state, volume level (0.0-1.0), currently selected track, and auto-play preference.';

-- Create index for better query performance on audio preferences
CREATE INDEX IF NOT EXISTS idx_user_profiles_audio_enabled
ON user_profiles ((audio_preferences->>'enabled'))
WHERE (audio_preferences->>'enabled')::boolean = true;
