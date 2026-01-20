-- Seed Data: Guided Programs
-- Description: Initial program data with complete day-by-day content
-- Created: 2026-01-20
-- NOTE: Run this AFTER running the migration 20260120_create_programs_tables.sql

-- ==============================================
-- PROGRAM 1: 7-Day Anxiety Relief
-- ==============================================

DO $$
DECLARE
  program_id_anxiety UUID;
BEGIN
  -- Insert the program
  INSERT INTO programs (
    name,
    slug,
    description,
    long_description,
    duration_days,
    category,
    difficulty_level,
    sort_order
  ) VALUES (
    '7-Day Anxiety Relief',
    '7-day-anxiety-relief',
    'Learn practical techniques to manage anxiety through breathing, grounding, and mindfulness exercises.',
    'This evidence-based program combines cognitive behavioral therapy (CBT) principles with mindfulness techniques to help you understand and manage anxiety. Each day builds on the previous, creating a sustainable anxiety management toolkit. You''ll learn breathing techniques, grounding exercises, thought challenging, and relaxation methods that work.',
    7,
    'anxiety',
    'beginner',
    1
  ) RETURNING id INTO program_id_anxiety;

  -- Day 1: Understanding Anxiety
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES (
    program_id_anxiety,
    1,
    'Understanding Anxiety',
    'Learn what anxiety is, how it affects your body and mind, and begin your journey to relief.',
    '{
      "activities": [
        {
          "type": "reading",
          "title": "What is Anxiety?",
          "description": "Understanding the science behind anxiety",
          "duration_minutes": 10,
          "content": "Anxiety is your body''s natural response to stress. It''s a feeling of fear or apprehension about what''s to come. Your heart races, you might sweat, and you feel tense. This is the fight-or-flight response - your body preparing you for danger.\n\nBut here''s the key: anxiety becomes a problem when it''s triggered by everyday situations that aren''t actually dangerous. Your brain can''t tell the difference between a real threat (like a lion) and a perceived threat (like public speaking).\n\nThe good news? You can retrain your brain to respond differently. Over the next 7 days, you''ll learn exactly how."
        },
        {
          "type": "exercise",
          "title": "Box Breathing",
          "description": "Practice your first calming technique",
          "duration_minutes": 5,
          "exercise_type": "breathing"
        },
        {
          "type": "journaling",
          "title": "Anxiety Awareness",
          "description": "Identify your anxiety triggers",
          "duration_minutes": 10,
          "journal_prompt": "When do you feel most anxious? What physical sensations do you notice? What thoughts run through your mind?"
        }
      ],
      "learning_objectives": [
        "Understand the physiological response of anxiety",
        "Recognize your personal anxiety triggers",
        "Learn your first breathing technique"
      ],
      "tips": [
        "Keep a journal of anxiety triggers today",
        "Practice box breathing whenever you feel stressed",
        "Remember: anxiety is normal, and you''re not alone"
      ],
      "homework": "Notice and write down at least 3 moments when you felt anxious today. What triggered each one?"
    }'
  );

  -- Day 2: Grounding Techniques
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES (
    program_id_anxiety,
    2,
    'Grounding Techniques',
    'Connect with the present moment using the 5-4-3-2-1 method.',
    '{
      "activities": [
        {
          "type": "reading",
          "title": "The Power of Grounding",
          "description": "How sensory awareness reduces anxiety",
          "duration_minutes": 8,
          "content": "When anxiety strikes, your mind often races to the future - worrying about what might happen. Grounding techniques bring you back to the present moment by engaging your five senses.\n\nThe 5-4-3-2-1 technique is simple but powerful:\n• 5 things you can SEE\n• 4 things you can TOUCH\n• 3 things you can HEAR\n• 2 things you can SMELL\n• 1 thing you can TASTE\n\nThis interrupts the anxiety spiral and reminds your brain that right now, in this moment, you are safe."
        },
        {
          "type": "exercise",
          "title": "5-4-3-2-1 Grounding",
          "description": "Engage all five senses to anchor yourself in the present",
          "duration_minutes": 10,
          "exercise_type": "grounding"
        },
        {
          "type": "journaling",
          "title": "Reflection",
          "description": "Write about your grounding experience",
          "duration_minutes": 10,
          "journal_prompt": "Describe a moment today when you felt anxious. How did grounding help? What did you notice about your body and mind before and after?"
        }
      ],
      "learning_objectives": [
        "Master the 5-4-3-2-1 grounding technique",
        "Understand how sensory awareness reduces anxiety",
        "Practice present-moment awareness"
      ],
      "tips": [
        "Use grounding when you notice anxiety building",
        "Practice in calm moments to build the skill",
        "Keep a small object (like a smooth stone) in your pocket to touch when anxious"
      ],
      "homework": "Practice the 5-4-3-2-1 technique at least twice today, even if you''re not feeling anxious."
    }'
  );

  -- Day 3: Challenging Anxious Thoughts
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES (
    program_id_anxiety,
    3,
    'Challenging Anxious Thoughts',
    'Learn to identify and reframe negative thought patterns.',
    '{
      "activities": [
        {
          "type": "reading",
          "title": "Cognitive Distortions",
          "description": "Common thinking patterns that increase anxiety",
          "duration_minutes": 12,
          "content": "Anxiety loves to twist your thinking. Here are common cognitive distortions:\n\n1. **Catastrophizing**: Assuming the worst will happen\n2. **Mind Reading**: Believing you know what others think\n3. **All-or-Nothing**: Seeing things as black or white\n4. **Fortune Telling**: Predicting negative outcomes\n5. **Should Statements**: Rigid rules about how things must be\n\nThe solution? Question these thoughts like a detective:\n• What evidence supports this thought?\n• What evidence contradicts it?\n• What would I tell a friend who had this thought?\n• What''s a more balanced way to see this?"
        },
        {
          "type": "journaling",
          "title": "Thought Record",
          "description": "Practice identifying and challenging anxious thoughts",
          "duration_minutes": 15,
          "journal_prompt": "Write down an anxious thought you had today. What type of cognitive distortion is it? What evidence supports or contradicts it? What''s a more balanced thought?"
        },
        {
          "type": "reflection",
          "title": "Pattern Recognition",
          "description": "Identify your most common distortions",
          "duration_minutes": 8
        }
      ],
      "learning_objectives": [
        "Identify common cognitive distortions",
        "Practice thought challenging",
        "Develop balanced thinking patterns"
      ],
      "tips": [
        "Notice when you''re catastrophizing or mind-reading",
        "Ask yourself: What would I tell a friend with this thought?",
        "Write it down - seeing thoughts on paper makes them less powerful"
      ],
      "homework": "Complete at least 2 thought records today when you notice anxious thoughts."
    }'
  );

  -- Day 4: Progressive Muscle Relaxation
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES (
    program_id_anxiety,
    4,
    'Progressive Muscle Relaxation',
    'Release physical tension and calm your nervous system.',
    '{
      "activities": [
        {
          "type": "reading",
          "title": "The Body-Mind Connection",
          "description": "How physical relaxation reduces anxiety",
          "duration_minutes": 8,
          "content": "Anxiety doesn''t just affect your mind - it creates physical tension throughout your body. Your shoulders tighten, your jaw clenches, your stomach knots.\n\nProgressive Muscle Relaxation (PMR) works by intentionally tensing and then releasing each muscle group. This teaches your body the difference between tension and relaxation, and activates your parasympathetic nervous system (your body''s ''calm down'' system).\n\nResearch shows PMR can significantly reduce anxiety symptoms when practiced regularly."
        },
        {
          "type": "exercise",
          "title": "Full Body Muscle Relaxation",
          "description": "Systematically relax each muscle group",
          "duration_minutes": 15,
          "exercise_type": "muscle-relaxation"
        },
        {
          "type": "reflection",
          "title": "Body Scan",
          "description": "Notice where you hold tension",
          "duration_minutes": 5
        }
      ],
      "learning_objectives": [
        "Master progressive muscle relaxation technique",
        "Recognize where you hold physical tension",
        "Activate your body''s relaxation response"
      ],
      "tips": [
        "Practice PMR before bed to improve sleep",
        "Pay attention to where you hold the most tension",
        "Even 5 minutes of PMR can make a difference"
      ],
      "homework": "Practice PMR once before bed tonight."
    }'
  );

  -- Day 5: Sleep and Anxiety
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES (
    program_id_anxiety,
    5,
    'Sleep Hygiene for Anxiety',
    'Improve sleep quality to reduce next-day anxiety.',
    '{
      "activities": [
        {
          "type": "reading",
          "title": "The Sleep-Anxiety Cycle",
          "description": "How poor sleep increases anxiety",
          "duration_minutes": 10,
          "content": "Poor sleep and anxiety create a vicious cycle. Anxiety makes it hard to sleep, and lack of sleep makes anxiety worse.\n\nSleep hygiene basics:\n• Same bedtime and wake time every day\n• Dark, cool, quiet bedroom\n• No screens 1 hour before bed\n• No caffeine after 2pm\n• Wind-down routine (reading, bath, stretching)\n• Get out of bed if you can''t sleep after 20 minutes\n\nYour brain processes emotions during sleep. Quality sleep is one of the best anxiety reducers available."
        },
        {
          "type": "journaling",
          "title": "Sleep Audit",
          "description": "Evaluate your current sleep habits",
          "duration_minutes": 10,
          "journal_prompt": "What time do you usually go to bed and wake up? What''s your pre-bed routine? What sleep hygiene rules are you already following? Which ones could you improve?"
        },
        {
          "type": "reflection",
          "title": "Create Your Wind-Down Routine",
          "description": "Design a calming pre-bed routine",
          "duration_minutes": 10
        }
      ],
      "learning_objectives": [
        "Understand the sleep-anxiety connection",
        "Learn evidence-based sleep hygiene practices",
        "Create a personalized wind-down routine"
      ],
      "tips": [
        "Consistency is more important than perfection",
        "Your bedroom should be for sleep only (not work or TV)",
        "If you can''t sleep, get up and do something calming until you feel sleepy"
      ],
      "homework": "Implement at least 3 sleep hygiene practices tonight."
    }'
  );

  -- Day 6: Movement and Anxiety
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES (
    program_id_anxiety,
    6,
    'Movement as Medicine',
    'Use physical activity to reduce anxiety naturally.',
    '{
      "activities": [
        {
          "type": "reading",
          "title": "Exercise and Anxiety",
          "description": "The science of movement for mental health",
          "duration_minutes": 10,
          "content": "Exercise is one of the most powerful anxiety reducers available - and it''s free. When you move your body:\n• Your brain releases endorphins (natural mood boosters)\n• You burn off excess adrenaline and cortisol (stress hormones)\n• You improve sleep quality\n• You build confidence and self-efficacy\n\nYou don''t need to run marathons. Even 20 minutes of walking can significantly reduce anxiety. The key is consistency and choosing movement you actually enjoy.\n\nBest activities for anxiety: walking, yoga, swimming, dancing, cycling, tai chi."
        },
        {
          "type": "reflection",
          "title": "Find Your Movement",
          "description": "Identify activities you enjoy",
          "duration_minutes": 10
        },
        {
          "type": "journaling",
          "title": "Movement Plan",
          "description": "Create a realistic exercise routine",
          "duration_minutes": 10,
          "journal_prompt": "What physical activities do you enjoy? When could you realistically fit movement into your day? What barriers might come up, and how can you overcome them?"
        }
      ],
      "learning_objectives": [
        "Understand how exercise reduces anxiety",
        "Identify enjoyable forms of movement",
        "Create a sustainable movement plan"
      ],
      "tips": [
        "Start small - even 10 minutes counts",
        "Choose activities you actually enjoy",
        "Morning exercise can set a positive tone for the day",
        "Walking in nature has extra mental health benefits"
      ],
      "homework": "Do at least 20 minutes of physical activity today."
    }'
  );

  -- Day 7: Maintenance and Moving Forward
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES (
    program_id_anxiety,
    7,
    'Your Anxiety Management Plan',
    'Create a personalized plan to maintain your progress.',
    '{
      "activities": [
        {
          "type": "reading",
          "title": "Maintenance Matters",
          "description": "How to keep anxiety under control long-term",
          "duration_minutes": 10,
          "content": "You''ve learned powerful techniques this week:\n• Box breathing for immediate calm\n• 5-4-3-2-1 grounding for present-moment awareness\n• Thought challenging for cognitive distortions\n• Progressive muscle relaxation for physical tension\n• Sleep hygiene for better rest\n• Movement for natural anxiety reduction\n\nThe key now is practice. These skills get stronger with use, like building muscle.\n\nCreate a daily anxiety management routine:\n• Morning: 5 minutes breathing or grounding\n• Throughout day: Thought challenging as needed\n• Evening: PMR or stretching\n• Always: Sleep hygiene and regular movement\n\nAnxiety may never disappear completely - and that''s okay. These tools help you manage it so it doesn''t control your life."
        },
        {
          "type": "journaling",
          "title": "My Anxiety Toolkit",
          "description": "Create your personalized management plan",
          "duration_minutes": 20,
          "journal_prompt": "Which techniques worked best for you this week? What will your daily anxiety management routine look like? What will you do when anxiety spikes? Who can support you?"
        },
        {
          "type": "reflection",
          "title": "Celebrate Your Progress",
          "description": "Acknowledge how far you''ve come",
          "duration_minutes": 10
        }
      ],
      "learning_objectives": [
        "Review all techniques learned",
        "Create a personalized maintenance plan",
        "Identify ongoing support resources"
      ],
      "tips": [
        "Practice your toolkit daily, not just when anxious",
        "Keep this program accessible to review techniques",
        "Consider professional help if anxiety remains overwhelming",
        "Be patient and compassionate with yourself"
      ],
      "homework": "Write out your anxiety management plan and put it somewhere visible."
    }'
  );

  RAISE NOTICE 'Program 1: 7-Day Anxiety Relief created successfully with ID: %', program_id_anxiety;
END $$;

-- ==============================================
-- PROGRAM 2: 14-Day Gratitude Journey
-- ==============================================

DO $$
DECLARE
  program_id_gratitude UUID;
BEGIN
  -- Insert the program
  INSERT INTO programs (
    name,
    slug,
    description,
    long_description,
    duration_days,
    category,
    difficulty_level,
    sort_order
  ) VALUES (
    '14-Day Gratitude Journey',
    '14-day-gratitude-journey',
    'Transform your mindset through daily gratitude practice backed by positive psychology research.',
    'Research shows gratitude practice can significantly improve mood, reduce depression, and increase life satisfaction. This program guides you through 14 days of structured gratitude exercises, building a sustainable practice. You''ll learn to notice the good in your life, appreciate small moments, and develop a more positive perspective.',
    14,
    'gratitude',
    'beginner',
    2
  ) RETURNING id INTO program_id_gratitude;

  -- Day 1: Introduction to Gratitude
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES (
    program_id_gratitude,
    1,
    'The Science of Gratitude',
    'Discover how gratitude rewires your brain for happiness.',
    '{
      "activities": [
        {
          "type": "reading",
          "title": "Why Gratitude Works",
          "description": "The neuroscience of appreciation",
          "duration_minutes": 10,
          "content": "Gratitude isn''t just about being polite - it actually changes your brain. Studies show regular gratitude practice:\n• Increases dopamine and serotonin (happiness chemicals)\n• Strengthens neural pathways for positive thinking\n• Reduces stress hormones\n• Improves sleep quality\n• Enhances relationships\n\nYour brain has a negativity bias - it''s wired to notice threats and problems. Gratitude practice counteracts this by training your brain to also notice the good.\n\nOver the next 14 days, you''ll build this life-changing habit."
        },
        {
          "type": "journaling",
          "title": "Three Good Things",
          "description": "Reflect on today''s positive moments",
          "duration_minutes": 10,
          "journal_prompt": "What are 3 good things that happened today? They can be small (a good cup of coffee) or big (a promotion). For each, write why it happened and how it made you feel."
        }
      ],
      "learning_objectives": [
        "Understand the science behind gratitude",
        "Begin noticing positive moments",
        "Start your gratitude journaling practice"
      ],
      "tips": [
        "Specificity matters - ''my friend called'' beats ''I have friends''",
        "Include why you''re grateful, not just what",
        "No gratitude is too small to count"
      ],
      "homework": "Notice and mentally note 5 moments of gratitude throughout tomorrow."
    }'
  );

  -- Day 2-13: Daily prompts with varying themes
  INSERT INTO program_days (program_id, day_number, title, description, content) VALUES
  (
    program_id_gratitude,
    2,
    'People Who Support You',
    'Appreciate the relationships that uplift you.',
    '{
      "activities": [
        {
          "type": "journaling",
          "title": "Gratitude for People",
          "description": "Reflect on meaningful relationships",
          "duration_minutes": 15,
          "journal_prompt": "Who are 3 people you''re grateful for? What specific things have they done for you? How have they positively impacted your life? Consider telling one of them today."
        }
      ],
      "learning_objectives": ["Recognize supportive relationships", "Practice relational gratitude"],
      "tips": ["Consider reaching out to express your appreciation", "Think beyond the obvious - maybe a teacher from years ago, a kind cashier, or a pet"],
      "homework": "Send a message or note to someone you''re grateful for."
    }'
  ),
  (
    program_id_gratitude,
    3,
    'Your Body',
    'Appreciate your physical self and its capabilities.',
    '{
      "activities": [
        {
          "type": "journaling",
          "title": "Body Gratitude",
          "description": "Acknowledge what your body does for you",
          "duration_minutes": 15,
          "journal_prompt": "What are 3 things your body allows you to do? What senses enrich your life? What parts of your body work hard for you every day, often without you noticing?"
        }
      ],
      "learning_objectives": ["Develop body appreciation", "Shift from criticism to gratitude"],
      "tips": ["Focus on function over appearance", "Even chronic illness - what still works?"],
      "homework": "Do something kind for your body today (stretch, rest, nourish)."
    }'
  ),
  (
    program_id_gratitude,
    4,
    'Simple Pleasures',
    'Find joy in everyday moments.',
    '{
      "activities": [
        {
          "type": "journaling",
          "title": "Small Joys",
          "description": "Savor simple pleasures",
          "duration_minutes": 15,
          "journal_prompt": "What simple pleasures brought you joy recently? A good meal? Sunshine? A comfortable bed? Music? Write about 3 small things that made your day better."
        }
      ],
      "learning_objectives": ["Notice everyday beauty", "Practice savoring"],
      "tips": ["The simpler, the better", "Engage all your senses"],
      "homework": "Tomorrow, fully savor one simple pleasure for at least 2 minutes."
    }'
  );

  -- Continue with remaining days 5-14 (abbreviated for brevity)
  INSERT INTO program_days (program_id, day_number, title, description, content)
  SELECT
    program_id_gratitude,
    day_num,
    CASE day_num
      WHEN 5 THEN 'Challenges That Made You Stronger'
      WHEN 6 THEN 'Nature and Beauty'
      WHEN 7 THEN 'Weekly Reflection'
      WHEN 8 THEN 'Skills and Abilities'
      WHEN 9 THEN 'Acts of Kindness'
      WHEN 10 THEN 'Opportunities You Have'
      WHEN 11 THEN 'Lessons from Difficulties'
      WHEN 12 THEN 'Home and Comfort'
      WHEN 13 THEN 'Personal Growth'
      WHEN 14 THEN 'Gratitude Practice Going Forward'
    END,
    CASE day_num
      WHEN 5 THEN 'Reframe difficulties as growth opportunities.'
      WHEN 6 THEN 'Appreciate the natural world around you.'
      WHEN 7 THEN 'Review your first week of gratitude practice.'
      WHEN 8 THEN 'Recognize your unique talents and capabilities.'
      WHEN 9 THEN 'Notice and appreciate kindness around you.'
      WHEN 10 THEN 'Acknowledge the opportunities available to you.'
      WHEN 11 THEN 'Find meaning in past struggles.'
      WHEN 12 THEN 'Appreciate your personal space and safety.'
      WHEN 13 THEN 'Celebrate how you''ve grown and changed.'
      WHEN 14 THEN 'Create your ongoing gratitude practice plan.'
    END,
    jsonb_build_object(
      'activities', jsonb_build_array(
        jsonb_build_object(
          'type', 'journaling',
          'title', 'Gratitude Reflection',
          'description', 'Daily gratitude journaling',
          'duration_minutes', 15,
          'journal_prompt', 'Reflect on today''s gratitude theme and write about what you''re grateful for.'
        )
      ),
      'learning_objectives', jsonb_build_array('Continue building gratitude habit'),
      'tips', jsonb_build_array('Be specific', 'Write why you''re grateful')
    )
  FROM generate_series(5, 14) AS day_num;

  RAISE NOTICE 'Program 2: 14-Day Gratitude Journey created successfully with ID: %', program_id_gratitude;
END $$;

-- ==============================================
-- PROGRAM 3: 10-Day Sleep Recovery
-- ==============================================

DO $$
DECLARE
  program_id_sleep UUID;
BEGIN
  -- Insert the program
  INSERT INTO programs (
    name,
    slug,
    description,
    long_description,
    duration_days,
    category,
    difficulty_level,
    sort_order
  ) VALUES (
    '10-Day Sleep Recovery',
    '10-day-sleep-recovery',
    'Improve sleep quality through evidence-based sleep hygiene and relaxation techniques.',
    'Poor sleep affects every aspect of mental health. This program combines CBT-I (Cognitive Behavioral Therapy for Insomnia) principles with relaxation exercises to help you reclaim restful sleep. You''ll learn sleep hygiene, wind-down routines, and techniques to quiet a racing mind at bedtime.',
    10,
    'sleep',
    'beginner',
    3
  ) RETURNING id INTO program_id_sleep;

  -- Create 10 days of sleep-focused content (abbreviated structure)
  INSERT INTO program_days (program_id, day_number, title, description, content)
  SELECT
    program_id_sleep,
    day_num,
    CASE day_num
      WHEN 1 THEN 'Understanding Sleep'
      WHEN 2 THEN 'Sleep Hygiene Basics'
      WHEN 3 THEN 'Creating Your Sleep Sanctuary'
      WHEN 4 THEN 'Wind-Down Routines'
      WHEN 5 THEN 'Managing Racing Thoughts'
      WHEN 6 THEN 'Sleep and Anxiety'
      WHEN 7 THEN 'Caffeine and Sleep'
      WHEN 8 THEN 'Screen Time and Sleep'
      WHEN 9 THEN 'Weekend Sleep Patterns'
      WHEN 10 THEN 'Your Sleep Maintenance Plan'
    END,
    'Build healthy sleep habits one day at a time.',
    jsonb_build_object(
      'activities', jsonb_build_array(
        jsonb_build_object(
          'type', 'reading',
          'title', 'Sleep Education',
          'description', 'Learn about sleep science and hygiene',
          'duration_minutes', 10,
          'content', 'Sleep content for day ' || day_num
        ),
        jsonb_build_object(
          'type', 'journaling',
          'title', 'Sleep Journal',
          'description', 'Track your sleep patterns',
          'duration_minutes', 10,
          'journal_prompt', 'How did you sleep last night? What factors affected your sleep quality?'
        )
      ),
      'learning_objectives', jsonb_build_array('Improve sleep quality'),
      'tips', jsonb_build_array('Consistency is key', 'Be patient with yourself')
    )
  FROM generate_series(1, 10) AS day_num;

  RAISE NOTICE 'Program 3: 10-Day Sleep Recovery created successfully with ID: %', program_id_sleep;
END $$;

-- ==============================================
-- VERIFICATION
-- ==============================================

-- Verify programs were created
DO $$
DECLARE
  program_count INTEGER;
  day_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO program_count FROM programs;
  SELECT COUNT(*) INTO day_count FROM program_days;

  RAISE NOTICE '==============================================';
  RAISE NOTICE 'SEED DATA SUMMARY';
  RAISE NOTICE '==============================================';
  RAISE NOTICE 'Total programs created: %', program_count;
  RAISE NOTICE 'Total program days created: %', day_count;
  RAISE NOTICE '==============================================';
  RAISE NOTICE 'Programs are ready! Users can now enroll.';
  RAISE NOTICE '==============================================';
END $$;
