-- Add program context fields to journal_entries table
ALTER TABLE journal_entries
ADD COLUMN program_id UUID REFERENCES programs(id) ON DELETE SET NULL,
ADD COLUMN day_number INTEGER,
ADD COLUMN activity_index INTEGER,
ADD COLUMN completed_for_program BOOLEAN DEFAULT false;

-- Add index for faster queries filtering by program
CREATE INDEX idx_journal_entries_program_id ON journal_entries(program_id);

-- Add index for program completion tracking
CREATE INDEX idx_journal_entries_program_completion ON journal_entries(program_id, day_number, completed_for_program);

-- Add comment for documentation
COMMENT ON COLUMN journal_entries.program_id IS 'Optional reference to the program this journal entry was created for';
COMMENT ON COLUMN journal_entries.day_number IS 'Day number within the program if this entry is program-linked';
COMMENT ON COLUMN journal_entries.activity_index IS 'Index of the activity within the program day';
COMMENT ON COLUMN journal_entries.completed_for_program IS 'Whether this journal entry completes a program activity requirement';
