-- Add program context fields to exercise_completions table
ALTER TABLE exercise_completions
ADD COLUMN program_id UUID REFERENCES programs(id) ON DELETE SET NULL,
ADD COLUMN day_number INTEGER,
ADD COLUMN activity_index INTEGER,
ADD COLUMN completed_for_program BOOLEAN DEFAULT false;

-- Add index for faster queries filtering by program
CREATE INDEX idx_exercise_completions_program_id ON exercise_completions(program_id);

-- Add index for program completion tracking
CREATE INDEX idx_exercise_completions_program_completion ON exercise_completions(program_id, day_number, completed_for_program);

-- Add comment for documentation
COMMENT ON COLUMN exercise_completions.program_id IS 'Optional reference to the program this exercise was completed for';
COMMENT ON COLUMN exercise_completions.day_number IS 'Day number within the program if this completion is program-linked';
COMMENT ON COLUMN exercise_completions.activity_index IS 'Index of the activity within the program day';
COMMENT ON COLUMN exercise_completions.completed_for_program IS 'Whether this exercise completion fulfills a program activity requirement';
