export type JournalPrompt = {
  id: string;
  category: string;
  prompt: string;
  description: string;
};

export const JOURNAL_PROMPTS: JournalPrompt[] = [
  // Gratitude
  {
    id: "gratitude-1",
    category: "Gratitude",
    prompt: "What are three things you're grateful for today?",
    description: "Focus on the positive aspects of your day",
  },
  {
    id: "gratitude-2",
    category: "Gratitude",
    prompt: "Who in your life are you most thankful for and why?",
    description: "Reflect on meaningful relationships",
  },
  {
    id: "gratitude-3",
    category: "Gratitude",
    prompt: "What small moment brought you joy today?",
    description: "Appreciate the little things",
  },

  // Self-Reflection
  {
    id: "reflection-1",
    category: "Self-Reflection",
    prompt: "How am I feeling right now, and why might I feel this way?",
    description: "Explore your current emotional state",
  },
  {
    id: "reflection-2",
    category: "Self-Reflection",
    prompt: "What did I learn about myself today?",
    description: "Discover personal insights",
  },
  {
    id: "reflection-3",
    category: "Self-Reflection",
    prompt: "What challenge did I face today, and how did I handle it?",
    description: "Reflect on your resilience",
  },
  {
    id: "reflection-4",
    category: "Self-Reflection",
    prompt: "What patterns do I notice in my thoughts or behaviors lately?",
    description: "Identify recurring themes",
  },

  // Emotions
  {
    id: "emotions-1",
    category: "Emotions",
    prompt: "What emotion am I trying to avoid, and what might it be telling me?",
    description: "Face difficult feelings",
  },
  {
    id: "emotions-2",
    category: "Emotions",
    prompt: "Describe a moment when you felt truly at peace.",
    description: "Connect with calm and contentment",
  },
  {
    id: "emotions-3",
    category: "Emotions",
    prompt: "What would you say to comfort yourself if you were your own best friend?",
    description: "Practice self-compassion",
  },

  // Growth
  {
    id: "growth-1",
    category: "Growth",
    prompt: "What's one thing I'd like to improve about myself, and what small step can I take?",
    description: "Set intentions for personal development",
  },
  {
    id: "growth-2",
    category: "Growth",
    prompt: "What fear is holding me back, and what would I do if I weren't afraid?",
    description: "Explore limiting beliefs",
  },
  {
    id: "growth-3",
    category: "Growth",
    prompt: "What accomplishment am I most proud of recently?",
    description: "Celebrate your wins",
  },

  // Relationships
  {
    id: "relationships-1",
    category: "Relationships",
    prompt: "How can I be more present with the people I care about?",
    description: "Strengthen connections",
  },
  {
    id: "relationships-2",
    category: "Relationships",
    prompt: "What boundaries do I need to set for my well-being?",
    description: "Honor your needs",
  },
  {
    id: "relationships-3",
    category: "Relationships",
    prompt: "Who inspires me and what qualities do I admire in them?",
    description: "Recognize positive influences",
  },

  // Future & Dreams
  {
    id: "future-1",
    category: "Future & Dreams",
    prompt: "If I could design my ideal life, what would it look like?",
    description: "Visualize your aspirations",
  },
  {
    id: "future-2",
    category: "Future & Dreams",
    prompt: "What do I hope to remember about this time in my life?",
    description: "Find meaning in the present",
  },
  {
    id: "future-3",
    category: "Future & Dreams",
    prompt: "What legacy do I want to leave behind?",
    description: "Reflect on your values and impact",
  },

  // Stress & Anxiety
  {
    id: "stress-1",
    category: "Stress & Anxiety",
    prompt: "What's weighing on my mind right now, and what can I control about it?",
    description: "Distinguish between what you can and can't control",
  },
  {
    id: "stress-2",
    category: "Stress & Anxiety",
    prompt: "What helps me feel calm and grounded?",
    description: "Identify your coping strategies",
  },
  {
    id: "stress-3",
    category: "Stress & Anxiety",
    prompt: "What negative thoughts keep recurring, and are they actually true?",
    description: "Challenge anxious thinking",
  },

  // Self-Care
  {
    id: "selfcare-1",
    category: "Self-Care",
    prompt: "What does my body need from me today?",
    description: "Listen to physical signals",
  },
  {
    id: "selfcare-2",
    category: "Self-Care",
    prompt: "How can I show myself kindness today?",
    description: "Practice self-compassion",
  },
  {
    id: "selfcare-3",
    category: "Self-Care",
    prompt: "What activities make me feel most alive and energized?",
    description: "Identify what nourishes you",
  },
];

export const PROMPT_CATEGORIES = Array.from(
  new Set(JOURNAL_PROMPTS.map((p) => p.category))
);
