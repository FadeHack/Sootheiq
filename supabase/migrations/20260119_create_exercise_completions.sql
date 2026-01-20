-- Create exercise_completions table to track user exercise activity
CREATE TABLE IF NOT EXISTS exercise_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_type TEXT NOT NULL CHECK (exercise_type IN ('breathing', 'grounding', 'muscle-relaxation')),
  exercise_name TEXT NOT NULL,
  duration_seconds INTEGER,
  mood_before INTEGER CHECK (mood_before >= 1 AND mood_before <= 5),
  mood_after INTEGER CHECK (mood_after >= 1 AND mood_after <= 5),
  notes TEXT,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for efficient querying
CREATE INDEX idx_exercise_completions_user_id ON exercise_completions(user_id);
CREATE INDEX idx_exercise_completions_completed_at ON exercise_completions(completed_at);
CREATE INDEX idx_exercise_completions_user_completed ON exercise_completions(user_id, completed_at DESC);
CREATE INDEX idx_exercise_completions_type ON exercise_completions(user_id, exercise_type);

-- Enable RLS
ALTER TABLE exercise_completions ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Users can only access their own exercise completions
CREATE POLICY "Users can view their own exercise completions"
  ON exercise_completions
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own exercise completions"
  ON exercise_completions
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own exercise completions"
  ON exercise_completions
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own exercise completions"
  ON exercise_completions
  FOR DELETE
  USING (auth.uid() = user_id);

-- Add helpful comments
COMMENT ON TABLE exercise_completions IS 'Tracks user completion of breathing, grounding, and muscle relaxation exercises';
COMMENT ON COLUMN exercise_completions.exercise_type IS 'Type of exercise: breathing, grounding, or muscle-relaxation';
COMMENT ON COLUMN exercise_completions.duration_seconds IS 'How long the exercise was performed in seconds';
COMMENT ON COLUMN exercise_completions.mood_before IS 'User mood rating before exercise (1-5 scale)';
COMMENT ON COLUMN exercise_completions.mood_after IS 'User mood rating after exercise (1-5 scale)';
