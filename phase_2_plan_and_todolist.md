# SootheIQ Phase 2 Implementation Plan

## Executive Summary

Based on brutal honesty assessment and codebase exploration, here's what we're building:

**GOOD NEWS:** Crisis resources are already fully implemented!
**BUILD THESE:** Therapeutic sounds, enhanced progress tracking, guided programs
**DON'T BUILD:** Photo uploads, community features, peer marketplace (legal/ethical nightmares)

---

## Current State Analysis

### ✅ Already Implemented (Surprisingly Complete!)

**Crisis Intervention System:**
- 14 crisis keywords detection (suicide, self-harm, hopelessness)
- Automatic modal with 4 crisis resources (988, Crisis Text Line, 911, International)
- AI system prompts with explicit crisis protocols
- Session time/message warnings
- Footer disclaimers and safety notices

**Analytics & Progress Tracking:**
- Mood trends with 5 different chart types (area, line, bar, radar)
- Mood insights generating 7 types of analysis
- Streak calculations (consecutive days)
- Dashboard with stats (sessions, messages, mood average)
- Journal entries with mood correlation
- Using Recharts library for visualizations

**Missing Pages:**
- Privacy policy (referenced but not created)
- Terms of service (referenced but not created)
- About page (referenced but not created)

### ❌ Not Implemented

**Audio System:**
- Zero audio infrastructure
- No audio libraries installed
- No playback controls

**Exercise Tracking:**
- Exercises exist but no completion tracking
- No database persistence
- No exercise streaks or stats

**Goal System:**
- No goals table
- No goal tracking
- No achievement/badge system

**Advanced Progress Features:**
- No persistent streaks (calculated on-the-fly)
- No weekly/monthly summary reports
- No milestone notifications
- No guided therapeutic programs

---

## Phase 2 Priority Features (In Order)

### Priority 1: Legal Compliance (CRITICAL)
**Why:** Referenced in footer but missing - could be legal liability

**Tasks:**
1. Create `/app/privacy/page.tsx` - Privacy policy page
2. Create `/app/terms/page.tsx` - Terms of service page
3. Create `/app/about/page.tsx` - About page
4. Add GDPR-compliant data deletion language
5. Add mental health disclaimer language

**Files to Create:**
- `app/privacy/page.tsx`
- `app/terms/page.tsx`
- `app/about/page.tsx`

**Estimated Effort:** 2-3 hours (mostly content writing)

---

### Priority 2: Therapeutic Sounds System (HIGH VALUE, LOW RISK)
**Why:** Evidence-based, easy to implement, no liability

**User Stories:**
- As a user, I want to play calming sounds during AI conversations
- As a user, I want to control volume and turn sounds off
- As a user, I want my sound preferences saved

**Technical Approach:**

**1. Audio Infrastructure:**
- Use native Web Audio API (no external dependencies needed)
- Create audio store with Zustand for state management
- Store user preferences in Supabase user_profiles table

**2. UI Location:**
- Add audio controls button in ChatHeader (next to "End Session")
- Dropdown menu for track selection and volume control
- Visual indicator showing currently playing track

**3. Sound Library (Royalty-Free):**
- Rain sounds
- Ocean waves
- Forest ambience
- Binaural beats (anxiety/focus)
- White noise
- Lo-fi ambient music

**4. Database Schema Extension:**
```sql
-- Add to user_profiles table
ALTER TABLE user_profiles
ADD COLUMN audio_preferences JSONB DEFAULT '{
  "enabled": false,
  "volume": 0.5,
  "currentTrack": null,
  "autoPlay": false
}'::jsonb;
```

**Files to Create:**
- `lib/stores/audio-store.ts` - Zustand store for audio state
- `components/companion/audio-controls.tsx` - Control panel component
- `lib/audio/sounds-library.ts` - Sound track definitions
- `lib/audio/audio-player.ts` - Web Audio API wrapper
- `public/sounds/` - Directory for audio files

**Files to Modify:**
- `components/companion/chat-header.tsx` - Add audio controls button
- `app/actions/profile-actions.ts` - Add audio preferences update
- `supabase/migrations/YYYYMMDD_add_audio_preferences.sql` - Migration

**Estimated Effort:** 6-8 hours

---

### Priority 3: Exercise Completion Tracking (MISSING CORE FEATURE)
**Why:** Exercises exist but users have no record of doing them

**User Stories:**
- As a user, I want to track which exercises I've completed
- As a user, I want to see my exercise streaks
- As a user, I want to see my favorite exercises
- As a user, I want to see which exercises help my mood

**Technical Approach:**

**1. Database Schema:**
```sql
CREATE TABLE exercise_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_type TEXT NOT NULL, -- 'breathing' | 'grounding' | 'muscle-relaxation'
  exercise_name TEXT NOT NULL,
  duration_seconds INTEGER,
  mood_before INTEGER CHECK (mood_before >= 1 AND mood_before <= 5),
  mood_after INTEGER CHECK (mood_after >= 1 AND mood_after <= 5),
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_exercise_completions_user_id ON exercise_completions(user_id);
CREATE INDEX idx_exercise_completions_completed_at ON exercise_completions(completed_at);
```

**2. Server Actions:**
- `logExerciseCompletion()` - Save completion record
- `getExerciseStats()` - Get user exercise statistics
- `getExerciseHistory()` - Get recent completions

**3. UI Updates:**
- Add "Mark as Complete" button to each exercise
- Optional mood before/after ratings
- Exercise history page showing calendar view
- Stats card on dashboard showing exercise streaks

**Files to Create:**
- `supabase/migrations/YYYYMMDD_create_exercise_completions.sql`
- `app/actions/exercise-actions.ts` - Server actions
- `lib/types/database.ts` - Add DbExerciseCompletion type
- `app/protected/exercises/history/page.tsx` - Exercise history page
- `components/exercises/exercise-completion-modal.tsx` - Completion dialog

**Files to Modify:**
- `components/exercises/breathing-exercise.tsx` - Add completion tracking
- `components/exercises/grounding-exercise.tsx` - Add completion tracking
- `components/exercises/muscle-relaxation.tsx` - Add completion tracking
- `app/protected/page.tsx` - Add exercise stats card to dashboard

**Estimated Effort:** 8-10 hours

---

### Priority 4: Guided Therapeutic Programs (DIFFERENTIATION)
**Why:** Structured programs provide clear user value and retention

**User Stories:**
- As a user, I want step-by-step programs for specific issues
- As a user, I want to track my progress through programs
- As a user, I want completion certificates/badges

**Program Ideas:**
1. **7-Day Anxiety Relief Program**
   - Day 1: Understanding anxiety
   - Day 2: Breathing techniques
   - Day 3: Thought challenging
   - Day 4: Grounding practice
   - Day 5: Sleep hygiene
   - Day 6: Physical activity
   - Day 7: Maintenance plan

2. **14-Day Gratitude Challenge**
   - Daily gratitude journaling prompts
   - Mood tracking integration
   - Reflection exercises

3. **30-Day CBT Thought Restructuring**
   - Identifying thought patterns
   - Challenging negative thoughts
   - Building positive alternatives

**Technical Approach:**

**1. Database Schema:**
```sql
CREATE TABLE programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  duration_days INTEGER NOT NULL,
  category TEXT NOT NULL, -- 'anxiety' | 'gratitude' | 'cbt' | 'sleep'
  difficulty_level TEXT, -- 'beginner' | 'intermediate' | 'advanced'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE program_days (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  content JSONB, -- Activities, exercises, prompts
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_program_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  current_day INTEGER DEFAULT 1,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  status TEXT DEFAULT 'active', -- 'active' | 'completed' | 'paused'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, program_id)
);

CREATE TABLE program_day_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_progress_id UUID NOT NULL REFERENCES user_program_progress(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  notes TEXT,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**2. Server Actions:**
- `getAvailablePrograms()` - List all programs
- `enrollInProgram()` - Start a program
- `completeProgramDay()` - Mark day complete
- `getProgramProgress()` - Get user's progress
- `pauseProgram()` / `resumeProgram()`

**3. UI Components:**
- Programs library page (`/protected/programs`)
- Program detail page with day-by-day breakdown
- Daily activity view with completion tracking
- Progress dashboard showing all enrolled programs

**Files to Create:**
- `supabase/migrations/YYYYMMDD_create_programs_tables.sql`
- `app/actions/program-actions.ts`
- `lib/types/database.ts` - Add program types
- `app/protected/programs/page.tsx` - Programs library
- `app/protected/programs/[programId]/page.tsx` - Program detail
- `app/protected/programs/[programId]/day/[dayNumber]/page.tsx` - Daily view
- `components/programs/program-card.tsx`
- `components/programs/program-progress-tracker.tsx`
- `components/programs/day-completion-form.tsx`

**Files to Modify:**
- `app/protected/page.tsx` - Add active programs section
- `components/navbar.tsx` - Add Programs link (or add to dashboard)

**Estimated Effort:** 16-20 hours (including content creation)

---

### Priority 5: Enhanced Progress Analytics (POLISH)
**Why:** Users want to see "Am I getting better?"

**User Stories:**
- As a user, I want weekly summary emails
- As a user, I want to export my data (GDPR requirement)
- As a user, I want milestone celebrations
- As a user, I want predictive insights

**Technical Approach:**

**1. Weekly Summary Reports:**
- Cron job (Supabase Edge Function or Vercel Cron)
- Email template with mood trends, journal count, exercise count
- Opt-in via notification preferences

**2. Data Export:**
```typescript
// Export all user data as JSON
exportUserData(): {
  profile: UserProfile,
  sessions: Session[],
  messages: Message[],
  moodEntries: MoodEntry[],
  journalEntries: JournalEntry[],
  exerciseCompletions: ExerciseCompletion[]
}
```

**3. Persistent Streak System:**
```sql
CREATE TABLE user_streaks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  streak_type TEXT NOT NULL, -- 'mood_tracking' | 'journaling' | 'exercises'
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_activity_date DATE,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, streak_type)
);
```

**4. Milestone Notifications:**
- Use existing notification_preferences in user_profiles
- Display toast notifications for achievements
- Badge system on profile page

**Files to Create:**
- `supabase/functions/weekly-summary/index.ts` - Edge function for emails
- `app/actions/export-actions.ts` - Data export functionality
- `supabase/migrations/YYYYMMDD_create_streaks_table.sql`
- `lib/analytics/streak-calculator.ts` - Centralized streak logic
- `components/dashboard/milestone-badge.tsx`

**Files to Modify:**
- `app/protected/settings/page.tsx` - Add data export button
- `lib/stores/ui-store.ts` - Add milestone notification state
- Multiple pages - Add streak displays

**Estimated Effort:** 10-12 hours

---

## NOT Building (And Why)

### ❌ Daily Smiling Photo Upload
**Reason:** Toxic positivity, harmful to depressed users, no therapeutic value

### ❌ Anonymous Community Features
**Reason:** Requires 24/7 moderation, massive liability, expensive to operate safely

### ❌ Peer Support Marketplace
**Reason:** Legal nightmare (licensing, liability, insurance), ethical issues, exploitation risk

**Alternative:** Add "Find a Therapist" referral links to established platforms (BetterHelp, Psychology Today)

---

## Implementation Order

### USER PREFERENCES:
- **Audio Source:** Free royalty-free libraries (Freesound.org) - download and host ourselves
- **Sprint 1 Scope:** ALL features (legal, sounds, exercise tracking, guided programs)
- **Data Export:** JSON file download format

### Sprint 1 (FULL BUILD): All Core Features
**Estimated Total: 35-45 hours of work**

#### Phase 1: Legal Compliance (2-3 hours)
1. Privacy policy page
2. Terms of service page
3. About page

#### Phase 2: Therapeutic Sounds (6-8 hours)
1. Download royalty-free sound files
2. Create audio store (Zustand)
3. Build audio player wrapper (Web Audio API)
4. Create audio controls UI component
5. Add controls to ChatHeader
6. Database migration for audio preferences
7. Update profile actions for audio settings

#### Phase 3: Exercise Tracking (8-10 hours)
1. Database migration for exercise_completions table
2. Create exercise server actions
3. Add completion tracking to all 3 exercises
4. Build exercise history page
5. Add exercise stats to dashboard
6. Create completion modal/form

#### Phase 4: Guided Programs (16-20 hours)
1. Database migrations (programs, program_days, user_program_progress, program_day_completions)
2. Seed initial program data (2-3 programs)
3. Create program server actions
4. Build programs library page
5. Build program detail page
6. Build daily activity page
7. Progress tracking components
8. Add programs section to dashboard

#### Phase 5: Data Export (2-3 hours)
1. Create export server action
2. Add export button to settings page
3. Generate JSON with all user data

---

## Critical Files Reference

### Database Migrations Location:
`/Users/sacomtechnologies/Desktop/projects/inner-bloom/supabase/migrations/`

### Server Actions Location:
`/Users/sacomtechnologies/Desktop/projects/inner-bloom/app/actions/`

### Component Locations:
- Companion: `/Users/sacomtechnologies/Desktop/projects/inner-bloom/components/companion/`
- Exercises: `/Users/sacomtechnologies/Desktop/projects/inner-bloom/components/exercises/`
- UI Primitives: `/Users/sacomtechnologies/Desktop/projects/inner-bloom/components/ui/`

### State Management:
`/Users/sacomtechnologies/Desktop/projects/inner-bloom/lib/stores/`

### Type Definitions:
`/Users/sacomtechnologies/Desktop/projects/inner-bloom/lib/types/database.ts`

---

## Success Metrics

**Legal Compliance:**
- [x] Privacy policy accessible
- [x] Terms accessible
- [x] About page explains platform purpose

**Therapeutic Sounds:**
- [ ] Users can play/pause sounds during chat
- [ ] Preferences persist across sessions
- [ ] Volume controls work

**Exercise Tracking:**
- [ ] Exercise completions saved to database
- [ ] Users can view exercise history
- [ ] Streaks calculated for exercises

**Guided Programs:**
- [ ] At least 2 programs available
- [ ] Users can enroll and track progress
- [ ] Day-by-day completion works

**Progress Analytics:**
- [ ] Streaks persist in database
- [ ] Data export downloads complete JSON
- [ ] Milestone notifications display

---

## Detailed TODO Checklist

### PHASE 1: Legal Pages (2-3 hours) ✅ COMPLETED

**Files to Create:**
- [x] `app/privacy/page.tsx` - Privacy policy with GDPR language
- [x] `app/terms/page.tsx` - Terms of service with mental health disclaimers
- [x] `app/about/page.tsx` - About SootheIQ platform

**Content Requirements:**
- [x] Privacy: Data collection, storage, encryption, deletion rights
- [x] Privacy: Cookie usage, analytics, third-party services
- [x] Privacy: User rights under GDPR (access, deletion, portability)
- [x] Terms: Mental health disclaimer (not therapy replacement)
- [x] Terms: User responsibilities, acceptable use
- [x] Terms: Limitation of liability
- [x] About: Mission statement, how it works, team (optional)

---

### PHASE 2: Therapeutic Sounds (6-8 hours)

**Audio Files to Obtain:**
- [ ] Download 5-6 royalty-free sounds from Freesound.org:
  - Rain sounds (10-15 min loop)
  - Ocean waves (10-15 min loop)
  - Forest ambience (10-15 min loop)
  - White noise (generated or downloaded)
  - Binaural beats 432Hz (anxiety relief)
  - Lo-fi ambient background
- [ ] Convert to web-friendly format (MP3, optimized)
- [ ] Place in `public/sounds/` directory

**Database:**
- [ ] `supabase/migrations/YYYYMMDD_add_audio_preferences.sql`
- [ ] Run migration to add audio_preferences JSONB column

**Code Files to Create:**
- [ ] `lib/stores/audio-store.ts` - Zustand store
  - State: isPlaying, currentTrack, volume, isEnabled
  - Actions: play(), pause(), setVolume(), setTrack()
- [ ] `lib/audio/sounds-library.ts` - Sound definitions
  - Array of tracks with: id, name, filename, description, category
- [ ] `lib/audio/audio-player.ts` - Web Audio API wrapper
  - AudioContext management
  - Fade in/out functions
  - Volume control
  - Loop functionality
- [ ] `components/companion/audio-controls.tsx` - UI control panel
  - Dropdown with track selection
  - Volume slider
  - Play/pause button
  - Now playing indicator

**Code Files to Modify:**
- [ ] `components/companion/chat-header.tsx` - Add audio controls button (line ~70)
- [ ] `app/actions/profile-actions.ts` - Add updateAudioPreferences() function
- [ ] `lib/types/database.ts` - Add AudioPreferences type

**Testing:**
- [ ] Test audio plays/pauses correctly
- [ ] Test volume control works
- [ ] Test preferences save and load
- [ ] Test audio continues across page navigation
- [ ] Test audio stops when session ends

---

### PHASE 3: Exercise Tracking (8-10 hours)

**Database:**
- [ ] `supabase/migrations/YYYYMMDD_create_exercise_completions.sql`
- [ ] Create exercise_completions table with indexes
- [ ] Run migration

**Server Actions:**
- [ ] `app/actions/exercise-actions.ts` - Create file
- [ ] `logExerciseCompletion(type, name, duration, moodBefore, moodAfter)`
- [ ] `getExerciseStats(userId, timeframe)` - Returns stats object
- [ ] `getExerciseHistory(userId, limit)` - Returns recent completions
- [ ] `getExerciseStreak(userId, exerciseType)` - Calculate streak

**Type Definitions:**
- [ ] `lib/types/database.ts` - Add DbExerciseCompletion interface
- [ ] Add ExerciseStats interface
- [ ] Add ExerciseType union type

**UI Components:**
- [ ] `components/exercises/exercise-completion-modal.tsx`
  - Mood before rating (1-5 stars)
  - Mood after rating (1-5 stars)
  - Optional notes field
  - Save button
- [ ] `app/protected/exercises/history/page.tsx`
  - Calendar view of completed exercises
  - Stats summary (total, this week, streak)
  - List of recent completions
- [ ] `components/dashboard/exercise-stats-card.tsx`
  - Show current streak
  - Show total completions
  - Link to exercises page

**Modify Existing Exercises:**
- [ ] `components/exercises/breathing-exercise.tsx`
  - Add "Complete" button after exercise finishes
  - Track exercise duration
  - Show completion modal
- [ ] `components/exercises/grounding-exercise.tsx`
  - Same as breathing
- [ ] `components/exercises/muscle-relaxation.tsx`
  - Same as breathing

**Dashboard Integration:**
- [ ] `app/protected/page.tsx` - Add exercise stats card (after mood card)

---

### PHASE 4: Guided Programs (16-20 hours) 🎯 IN PROGRESS

#### Step 1: Database Schema & Migrations

**1.1 Create Migration File:**
- [ ] `supabase/migrations/YYYYMMDD_create_programs_tables.sql`

**1.2 Programs Table:**
```sql
CREATE TABLE programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE, -- URL-friendly identifier
  description TEXT NOT NULL,
  long_description TEXT, -- Detailed explanation
  duration_days INTEGER NOT NULL,
  category TEXT NOT NULL, -- 'anxiety' | 'gratitude' | 'cbt' | 'sleep' | 'stress'
  difficulty_level TEXT DEFAULT 'beginner', -- 'beginner' | 'intermediate' | 'advanced'
  image_url TEXT, -- Optional program image
  is_published BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0, -- For display ordering
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_programs_category ON programs(category);
CREATE INDEX idx_programs_published ON programs(is_published);
```

**1.3 Program Days Table:**
```sql
CREATE TABLE program_days (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  content JSONB NOT NULL, -- Flexible content structure
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(program_id, day_number)
);

CREATE INDEX idx_program_days_program_id ON program_days(program_id);
CREATE INDEX idx_program_days_day_number ON program_days(program_id, day_number);
```

**Content JSONB Structure:**
```typescript
{
  activities: [
    {
      type: 'reading' | 'exercise' | 'journaling' | 'reflection' | 'video',
      title: string,
      description: string,
      duration_minutes?: number,
      exercise_type?: 'breathing' | 'grounding' | 'muscle-relaxation',
      journal_prompt?: string,
      content?: string // For reading materials
    }
  ],
  learning_objectives: string[],
  tips: string[],
  homework?: string
}
```

**1.4 User Program Progress Table:**
```sql
CREATE TABLE user_program_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  current_day INTEGER DEFAULT 1,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  last_activity_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  status TEXT DEFAULT 'active', -- 'active' | 'completed' | 'paused' | 'abandoned'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, program_id)
);

CREATE INDEX idx_user_program_progress_user_id ON user_program_progress(user_id);
CREATE INDEX idx_user_program_progress_status ON user_program_progress(user_id, status);
```

**1.5 Program Day Completions Table:**
```sql
CREATE TABLE program_day_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_progress_id UUID NOT NULL REFERENCES user_program_progress(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  notes TEXT,
  mood_rating INTEGER CHECK (mood_rating >= 1 AND mood_rating <= 5),
  time_spent_minutes INTEGER,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_progress_id, day_number)
);

CREATE INDEX idx_program_day_completions_progress_id ON program_day_completions(user_progress_id);
CREATE INDEX idx_program_day_completions_day ON program_day_completions(user_progress_id, day_number);
```

**1.6 RLS Policies:**
```sql
-- Programs are public (everyone can view)
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Programs are viewable by everyone" ON programs FOR SELECT USING (is_published = true);

-- Program days are public
ALTER TABLE program_days ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Program days are viewable by everyone" ON program_days FOR SELECT USING (true);

-- Users can only see their own progress
ALTER TABLE user_program_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own progress" ON user_program_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own progress" ON user_program_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own progress" ON user_program_progress FOR UPDATE USING (auth.uid() = user_id);

-- Users can only see their own completions
ALTER TABLE program_day_completions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own completions" ON program_day_completions FOR SELECT USING (
  EXISTS (SELECT 1 FROM user_program_progress WHERE id = user_progress_id AND user_id = auth.uid())
);
CREATE POLICY "Users can insert their own completions" ON program_day_completions FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM user_program_progress WHERE id = user_progress_id AND user_id = auth.uid())
);
```

---

#### Step 2: Type Definitions

**2.1 Add to `lib/types/database.ts`:**

```typescript
/**
 * Guided Programs Types
 */
export type ProgramCategory = "anxiety" | "gratitude" | "cbt" | "sleep" | "stress" | "depression" | "general";
export type ProgramDifficulty = "beginner" | "intermediate" | "advanced";
export type ProgramStatus = "active" | "completed" | "paused" | "abandoned";

export type ActivityType = "reading" | "exercise" | "journaling" | "reflection" | "video" | "meditation";

export type ProgramActivity = {
  type: ActivityType;
  title: string;
  description: string;
  duration_minutes?: number;
  exercise_type?: ExerciseType;
  journal_prompt?: string;
  content?: string;
};

export type ProgramDayContent = {
  activities: ProgramActivity[];
  learning_objectives: string[];
  tips: string[];
  homework?: string;
};

export type DbProgram = {
  id: string;
  name: string;
  slug: string;
  description: string;
  long_description: string | null;
  duration_days: number;
  category: ProgramCategory;
  difficulty_level: ProgramDifficulty;
  image_url: string | null;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type DbProgramDay = {
  id: string;
  program_id: string;
  day_number: number;
  title: string;
  description: string;
  content: ProgramDayContent;
  created_at: string;
  updated_at: string;
};

export type DbUserProgramProgress = {
  id: string;
  user_id: string;
  program_id: string;
  current_day: number;
  started_at: string;
  last_activity_at: string;
  completed_at: string | null;
  status: ProgramStatus;
  created_at: string;
  updated_at: string;
};

export type DbProgramDayCompletion = {
  id: string;
  user_progress_id: string;
  day_number: number;
  notes: string | null;
  mood_rating: number | null;
  time_spent_minutes: number | null;
  completed_at: string;
  created_at: string;
};

// Composite types for UI
export type ProgramWithDays = DbProgram & {
  days: DbProgramDay[];
};

export type UserProgramWithDetails = DbUserProgramProgress & {
  program: DbProgram;
  completions: DbProgramDayCompletion[];
  completion_percentage: number;
  days_remaining: number;
};

export type ProgramStats = {
  total_programs: number;
  active_programs: number;
  completed_programs: number;
  total_days_completed: number;
  current_streaks: {
    program_id: string;
    program_name: string;
    consecutive_days: number;
  }[];
};
```

---

#### Step 3: Seed Data for Initial Programs

**3.1 Create Seed File:**
- [ ] `supabase/seed-programs.sql`

**3.2 Program 1: 7-Day Anxiety Relief**
```sql
-- Insert program
INSERT INTO programs (name, slug, description, long_description, duration_days, category, difficulty_level, sort_order)
VALUES (
  '7-Day Anxiety Relief',
  '7-day-anxiety-relief',
  'Learn practical techniques to manage anxiety through breathing, grounding, and mindfulness exercises.',
  'This evidence-based program combines cognitive behavioral therapy (CBT) principles with mindfulness techniques to help you understand and manage anxiety. Each day builds on the previous, creating a sustainable anxiety management toolkit.',
  7,
  'anxiety',
  'beginner',
  1
) RETURNING id;

-- Insert days (use returned id)
INSERT INTO program_days (program_id, day_number, title, description, content) VALUES
(
  '<PROGRAM_ID>',
  1,
  'Understanding Anxiety',
  'Learn what anxiety is, how it affects your body and mind, and begin your journey to relief.',
  '{"activities": [{"type": "reading", "title": "What is Anxiety?", "description": "Understanding the science behind anxiety", "duration_minutes": 10, "content": "Anxiety is your body''s natural response to stress..."}, {"type": "exercise", "title": "Box Breathing", "description": "Practice your first calming technique", "duration_minutes": 5, "exercise_type": "breathing"}], "learning_objectives": ["Understand the physiological response of anxiety", "Recognize your personal anxiety triggers", "Learn your first breathing technique"], "tips": ["Keep a journal of anxiety triggers today", "Practice box breathing whenever you feel stressed"]}'
),
(
  '<PROGRAM_ID>',
  2,
  'Grounding Techniques',
  'Connect with the present moment using the 5-4-3-2-1 method.',
  '{"activities": [{"type": "exercise", "title": "5-4-3-2-1 Grounding", "description": "Engage all five senses to anchor yourself in the present", "duration_minutes": 10, "exercise_type": "grounding"}, {"type": "journaling", "title": "Reflection", "description": "Write about a time grounding helped you", "duration_minutes": 10, "journal_prompt": "Describe a moment today when you felt anxious. How did grounding help?"}], "learning_objectives": ["Master the 5-4-3-2-1 technique", "Understand how sensory awareness reduces anxiety", "Practice present-moment awareness"], "tips": ["Use grounding when you notice anxiety building", "Practice in calm moments to build the skill"]}'
),
-- Continue for days 3-7...
(
  '<PROGRAM_ID>',
  3,
  'Challenging Anxious Thoughts',
  'Learn to identify and reframe negative thought patterns.',
  '{"activities": [{"type": "reading", "title": "Cognitive Distortions", "description": "Common thinking patterns that increase anxiety", "duration_minutes": 15}, {"type": "journaling", "title": "Thought Record", "description": "Practice identifying and challenging anxious thoughts", "duration_minutes": 15, "journal_prompt": "Write down an anxious thought you had today. Is it based on facts or assumptions? What evidence supports or contradicts it?"}], "learning_objectives": ["Identify common cognitive distortions", "Practice thought challenging", "Develop balanced thinking patterns"], "tips": ["Notice when you''re catastrophizing or mind-reading", "Ask yourself: What would I tell a friend with this thought?"]}'
);
-- Days 4-7 continue with: Progressive Muscle Relaxation, Sleep Hygiene, Physical Activity, Maintenance Plan
```

**3.3 Program 2: 14-Day Gratitude Journey**
```sql
INSERT INTO programs (name, slug, description, long_description, duration_days, category, difficulty_level, sort_order)
VALUES (
  '14-Day Gratitude Journey',
  '14-day-gratitude-journey',
  'Transform your mindset through daily gratitude practice backed by positive psychology research.',
  'Research shows gratitude practice can significantly improve mood, reduce depression, and increase life satisfaction. This program guides you through 14 days of structured gratitude exercises, building a sustainable practice.',
  14,
  'gratitude',
  'beginner',
  2
);
-- 14 days of gratitude prompts...
```

**3.4 Program 3: 10-Day Sleep Recovery (Optional)**
```sql
INSERT INTO programs (name, slug, description, long_description, duration_days, category, difficulty_level, sort_order)
VALUES (
  '10-Day Sleep Recovery',
  '10-day-sleep-recovery',
  'Improve sleep quality through evidence-based sleep hygiene and relaxation techniques.',
  'Poor sleep affects mental health significantly. This program combines CBT-I (Cognitive Behavioral Therapy for Insomnia) principles with relaxation exercises to help you reclaim restful sleep.',
  10,
  'sleep',
  'beginner',
  3
);
-- 10 days of sleep-focused content...
```

---

#### Step 4: Server Actions

**4.1 Create `app/actions/program-actions.ts`:**

```typescript
"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

// Get all available programs
export async function getAvailablePrograms(category?: string) {
  const supabase = await createClient();

  let query = supabase
    .from("programs")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data;
}

// Get program with all days
export async function getProgramWithDays(programId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("programs")
    .select(`
      *,
      days:program_days(*)
    `)
    .eq("id", programId)
    .single();

  if (error) throw error;
  return data;
}

// Enroll user in program
export async function enrollInProgram(programId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("user_program_progress")
    .insert({
      user_id: user.id,
      program_id: programId,
      current_day: 1,
      status: "active"
    })
    .select()
    .single();

  if (error) throw error;

  revalidatePath("/protected/programs");
  return data;
}

// Get user's progress for a program
export async function getUserProgramProgress(programId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("user_program_progress")
    .select(`
      *,
      program:programs(*),
      completions:program_day_completions(*)
    `)
    .eq("user_id", user.id)
    .eq("program_id", programId)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null; // Not enrolled
    throw error;
  }

  return data;
}

// Get all user's enrolled programs
export async function getUserPrograms(status?: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  let query = supabase
    .from("user_program_progress")
    .select(`
      *,
      program:programs(*),
      completions:program_day_completions(*)
    `)
    .eq("user_id", user.id)
    .order("last_activity_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data;
}

// Complete a program day
export async function completeProgramDay(
  progressId: string,
  dayNumber: number,
  notes?: string,
  moodRating?: number,
  timeSpentMinutes?: number
) {
  const supabase = await createClient();

  // Insert completion
  const { error: completionError } = await supabase
    .from("program_day_completions")
    .insert({
      user_progress_id: progressId,
      day_number: dayNumber,
      notes,
      mood_rating: moodRating,
      time_spent_minutes: timeSpentMinutes
    });

  if (completionError) throw completionError;

  // Get program to check total days
  const { data: progress } = await supabase
    .from("user_program_progress")
    .select("program:programs(duration_days)")
    .eq("id", progressId)
    .single();

  const totalDays = progress?.program?.duration_days || 0;
  const isLastDay = dayNumber >= totalDays;

  // Update progress
  const { error: updateError } = await supabase
    .from("user_program_progress")
    .update({
      current_day: isLastDay ? dayNumber : dayNumber + 1,
      last_activity_at: new Date().toISOString(),
      completed_at: isLastDay ? new Date().toISOString() : null,
      status: isLastDay ? "completed" : "active"
    })
    .eq("id", progressId);

  if (updateError) throw updateError;

  revalidatePath("/protected/programs");
  return { success: true, isLastDay };
}

// Pause program
export async function pauseProgram(progressId: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("user_program_progress")
    .update({ status: "paused" })
    .eq("id", progressId);

  if (error) throw error;
  revalidatePath("/protected/programs");
}

// Resume program
export async function resumeProgram(progressId: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("user_program_progress")
    .update({
      status: "active",
      last_activity_at: new Date().toISOString()
    })
    .eq("id", progressId);

  if (error) throw error;
  revalidatePath("/protected/programs");
}

// Get program statistics
export async function getProgramStats() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { data: programs } = await supabase
    .from("user_program_progress")
    .select(`
      *,
      program:programs(name),
      completions:program_day_completions(*)
    `)
    .eq("user_id", user.id);

  const stats = {
    total_programs: programs?.length || 0,
    active_programs: programs?.filter(p => p.status === "active").length || 0,
    completed_programs: programs?.filter(p => p.status === "completed").length || 0,
    total_days_completed: programs?.reduce((acc, p) => acc + (p.completions?.length || 0), 0) || 0
  };

  return stats;
}
```

---

#### Step 5: UI Components

**5.1 Create `components/programs/program-card.tsx`:**
- Display program name, description, duration
- Show category badge
- Show difficulty level
- Enroll button or "Continue" if enrolled
- Progress indicator if enrolled

**5.2 Create `components/programs/program-progress-tracker.tsx`:**
- Visual progress bar showing completed days
- Current day indicator
- Completion percentage
- Days remaining

**5.3 Create `components/programs/day-completion-form.tsx`:**
- Mood rating (1-5)
- Notes textarea
- Time spent input
- Mark Complete button

**5.4 Create `components/programs/program-activity-card.tsx`:**
- Render different activity types
- Show duration
- Link to exercises if exercise activity
- Link to journal if journaling activity

---

#### Step 6: UI Pages

**6.1 Create `app/protected/programs/page.tsx`:**
- Programs library/browse page
- Grid of program cards
- Filter by category tabs
- Sort options (duration, popularity)
- Show enrolled programs at top

**6.2 Create `app/protected/programs/[programId]/page.tsx`:**
- Program overview page
- Full description
- Day-by-day outline
- Enroll button or progress tracker
- Reviews/testimonials section (future)

**6.3 Create `app/protected/programs/[programId]/day/[dayNumber]/page.tsx`:**
- Daily activity page
- Day title and description
- List of activities
- Completion form
- Navigation (Previous/Next day buttons)
- Progress breadcrumb

---

#### Step 7: Dashboard Integration

**7.1 Modify `app/protected/page.tsx`:**
- Add "My Programs" section
- Show active programs with progress
- Quick "Continue" buttons
- Link to browse all programs

---

#### Step 8: Navigation

**8.1 Update Navigation:**
- Add "Programs" link to main nav or sidebar
- Add programs icon
- Badge showing active program count

---

#### Implementation Checklist Summary:

**Database & Types:**
- [ ] Create migration file with all 4 tables + RLS policies
- [ ] Add type definitions to database.ts
- [ ] Create seed data for 2-3 initial programs
- [ ] Run migrations in Supabase SQL editor
- [ ] Run seed data

**Server Actions:**
- [ ] Create program-actions.ts with all 9 functions
- [ ] Test each action in isolation

**UI Components:**
- [ ] program-card.tsx
- [ ] program-progress-tracker.tsx
- [ ] day-completion-form.tsx
- [ ] program-activity-card.tsx

**UI Pages:**
- [ ] /programs (library)
- [ ] /programs/[programId] (detail)
- [ ] /programs/[programId]/day/[dayNumber] (daily view)

**Integration:**
- [ ] Update dashboard with programs section
- [ ] Update navigation
- [ ] Add loading states
- [ ] Add error handling
- [ ] Add toast notifications for actions

**Testing:**
- [ ] Test enrollment flow
- [ ] Test day completion
- [ ] Test program completion
- [ ] Test pause/resume
- [ ] Test navigation between days
- [ ] Test stats calculation

---

### PHASE 5: Data Export (2-3 hours)

**Server Action:**
- [ ] `app/actions/export-actions.ts` - Create file
- [ ] `exportUserData(userId)` - Returns complete JSON:
  ```typescript
  {
    profile: UserProfile,
    sessions: Session[],
    messages: Message[],
    moodEntries: MoodEntry[],
    journalEntries: JournalEntry[],
    exerciseCompletions: ExerciseCompletion[],
    programProgress: UserProgramProgress[],
    exportedAt: ISO timestamp
  }
  ```

**UI Integration:**
- [ ] `app/protected/settings/page.tsx` - Add "Export Data" section
  - Button to download data
  - Explanation of what's included
  - GDPR compliance note

**Implementation:**
- [ ] Client-side: Trigger download as JSON file
- [ ] Filename: `sootheiq-data-export-YYYY-MM-DD.json`
- [ ] Handle large exports (stream if needed)

---

## Final Notes

**Crisis Resources:** Already excellent - no changes needed!

**What We're Building:**
1. ✅ Legal compliance (privacy, terms, about)
2. ✅ Therapeutic sounds (royalty-free, Web Audio API)
3. ✅ Exercise tracking (database + UI)
4. ✅ Guided programs (full system with 2-3 programs)
5. ✅ Data export (JSON format, GDPR compliant)

**What We're NOT Building:**
- ❌ Photo uploads (toxic positivity)
- ❌ Community features (moderation nightmare)
- ❌ Peer marketplace (legal/ethical issues)

**Total Estimated Effort:** 35-45 hours

**Recommended Work Order:**
1. Legal pages (quick wins, compliance)
2. Audio system (high user value)
3. Exercise tracking (core missing feature)
4. Guided programs (biggest effort, highest differentiation)
5. Data export (compliance requirement)

**Next Phase Ideas (Future):**
- Integration with licensed therapist directories
- Voice mode for AI companion
- Advanced CBT/DBT therapeutic modules
- Weekly email summaries
- Persistent streak system with milestone notifications
