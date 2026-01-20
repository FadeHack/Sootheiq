-- Verification Script for Programs Tables
-- Run this in Supabase SQL Editor to check if everything is set up correctly

-- 1. Check if tables exist
SELECT
  table_name,
  table_type
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('programs', 'program_days', 'user_program_progress', 'program_day_completions')
ORDER BY table_name;

-- 2. Check if programs exist
SELECT
  id,
  name,
  slug,
  category,
  duration_days,
  is_published,
  created_at
FROM programs
ORDER BY sort_order;

-- 3. Check program day counts
SELECT
  p.name as program_name,
  COUNT(pd.id) as day_count,
  p.duration_days as expected_days
FROM programs p
LEFT JOIN program_days pd ON p.id = pd.program_id
GROUP BY p.id, p.name, p.duration_days
ORDER BY p.sort_order;

-- 4. Check RLS policies
SELECT
  schemaname,
  tablename,
  policyname,
  cmd,
  qual
FROM pg_policies
WHERE tablename IN ('programs', 'program_days', 'user_program_progress', 'program_day_completions')
ORDER BY tablename, policyname;
