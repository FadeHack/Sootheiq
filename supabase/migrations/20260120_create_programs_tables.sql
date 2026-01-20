-- Migration: Create Guided Programs Tables
-- Description: Creates tables for guided therapeutic programs with days, user progress tracking, and completions
-- Created: 2026-01-20

-- ==============================================
-- 1. PROGRAMS TABLE
-- ==============================================
CREATE TABLE programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  long_description TEXT,
  duration_days INTEGER NOT NULL,
  category TEXT NOT NULL,
  difficulty_level TEXT DEFAULT 'beginner',
  image_url TEXT,
  is_published BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  CONSTRAINT valid_duration CHECK (duration_days > 0 AND duration_days <= 365),
  CONSTRAINT valid_category CHECK (category IN ('anxiety', 'gratitude', 'cbt', 'sleep', 'stress', 'depression', 'general')),
  CONSTRAINT valid_difficulty CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced'))
);

-- Indexes for programs
CREATE INDEX idx_programs_category ON programs(category);
CREATE INDEX idx_programs_published ON programs(is_published);
CREATE INDEX idx_programs_slug ON programs(slug);

-- ==============================================
-- 2. PROGRAM DAYS TABLE
-- ==============================================
CREATE TABLE program_days (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  content JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  CONSTRAINT valid_day_number CHECK (day_number > 0),
  UNIQUE(program_id, day_number)
);

-- Indexes for program_days
CREATE INDEX idx_program_days_program_id ON program_days(program_id);
CREATE INDEX idx_program_days_day_number ON program_days(program_id, day_number);

-- ==============================================
-- 3. USER PROGRAM PROGRESS TABLE
-- ==============================================
CREATE TABLE user_program_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  current_day INTEGER DEFAULT 1,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  last_activity_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  CONSTRAINT valid_current_day CHECK (current_day > 0),
  CONSTRAINT valid_status CHECK (status IN ('active', 'completed', 'paused', 'abandoned')),
  UNIQUE(user_id, program_id)
);

-- Indexes for user_program_progress
CREATE INDEX idx_user_program_progress_user_id ON user_program_progress(user_id);
CREATE INDEX idx_user_program_progress_status ON user_program_progress(user_id, status);
CREATE INDEX idx_user_program_progress_program_id ON user_program_progress(program_id);

-- ==============================================
-- 4. PROGRAM DAY COMPLETIONS TABLE
-- ==============================================
CREATE TABLE program_day_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_progress_id UUID NOT NULL REFERENCES user_program_progress(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  notes TEXT,
  mood_rating INTEGER CHECK (mood_rating >= 1 AND mood_rating <= 5),
  time_spent_minutes INTEGER,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),

  -- Constraints
  CONSTRAINT valid_day_number_completion CHECK (day_number > 0),
  CONSTRAINT valid_time_spent CHECK (time_spent_minutes IS NULL OR time_spent_minutes >= 0),
  UNIQUE(user_progress_id, day_number)
);

-- Indexes for program_day_completions
CREATE INDEX idx_program_day_completions_progress_id ON program_day_completions(user_progress_id);
CREATE INDEX idx_program_day_completions_day ON program_day_completions(user_progress_id, day_number);
CREATE INDEX idx_program_day_completions_completed_at ON program_day_completions(completed_at);

-- ==============================================
-- 5. ROW LEVEL SECURITY POLICIES
-- ==============================================

-- Programs: Everyone can view published programs
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Programs are viewable by everyone"
  ON programs FOR SELECT
  USING (is_published = true);

CREATE POLICY "Only admins can modify programs"
  ON programs FOR ALL
  USING (false);

-- Program days: Everyone can view days of published programs
ALTER TABLE program_days ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Program days are viewable by everyone"
  ON program_days FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM programs
      WHERE programs.id = program_days.program_id
      AND programs.is_published = true
    )
  );

CREATE POLICY "Only admins can modify program days"
  ON program_days FOR ALL
  USING (false);

-- User program progress: Users can only see and manage their own progress
ALTER TABLE user_program_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own progress"
  ON user_program_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress"
  ON user_program_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress"
  ON user_program_progress FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own progress"
  ON user_program_progress FOR DELETE
  USING (auth.uid() = user_id);

-- Program day completions: Users can only see and manage their own completions
ALTER TABLE program_day_completions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own completions"
  ON program_day_completions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_program_progress
      WHERE user_program_progress.id = program_day_completions.user_progress_id
      AND user_program_progress.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their own completions"
  ON program_day_completions FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_program_progress
      WHERE user_program_progress.id = program_day_completions.user_progress_id
      AND user_program_progress.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own completions"
  ON program_day_completions FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_program_progress
      WHERE user_program_progress.id = program_day_completions.user_progress_id
      AND user_program_progress.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete their own completions"
  ON program_day_completions FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM user_program_progress
      WHERE user_program_progress.id = program_day_completions.user_progress_id
      AND user_program_progress.user_id = auth.uid()
    )
  );

-- ==============================================
-- 6. HELPER FUNCTIONS
-- ==============================================

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_programs_updated_at
  BEFORE UPDATE ON programs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_program_days_updated_at
  BEFORE UPDATE ON program_days
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_program_progress_updated_at
  BEFORE UPDATE ON user_program_progress
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ==============================================
-- MIGRATION COMPLETE
-- ==============================================
-- Next steps:
-- 1. Run this migration in Supabase SQL editor
-- 2. Run the seed data script to populate initial programs
-- 3. Verify tables and policies are created correctly
