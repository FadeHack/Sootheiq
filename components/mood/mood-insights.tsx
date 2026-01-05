"use client";

import { useMemo } from "react";
import type { DbMoodEntry } from "@/lib/types/database";
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Heart,
  Sparkles,
  Sun,
  Moon,
} from "lucide-react";
import { parseISO, differenceInDays, format } from "date-fns";

type MoodInsightsProps = {
  entries: DbMoodEntry[];
};

type Insight = {
  type: "positive" | "negative" | "neutral" | "info";
  icon: React.ReactNode;
  title: string;
  message: string;
};

export function MoodInsights({ entries }: MoodInsightsProps) {
  const insights = useMemo((): Insight[] => {
    if (entries.length === 0) return [];

    const insights: Insight[] = [];
    const sortedEntries = [...entries].sort(
      (a, b) =>
        parseISO(b.created_at).getTime() - parseISO(a.created_at).getTime()
    );

    // 1. Streak analysis
    const today = new Date();
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const hasEntry = entries.some((entry) => {
        const entryDate = parseISO(entry.created_at);
        return (
          entryDate.getFullYear() === checkDate.getFullYear() &&
          entryDate.getMonth() === checkDate.getMonth() &&
          entryDate.getDate() === checkDate.getDate()
        );
      });
      if (hasEntry) {
        streak++;
      } else {
        break;
      }
    }

    if (streak >= 7) {
      insights.push({
        type: "positive",
        icon: <Sparkles className="w-5 h-5" />,
        title: "Amazing Streak!",
        message: `You've tracked your mood for ${streak} days in a row. Keep it up!`,
      });
    } else if (streak >= 3) {
      insights.push({
        type: "positive",
        icon: <Heart className="w-5 h-5" />,
        title: "Great Progress",
        message: `${streak} day streak! You're building a healthy habit.`,
      });
    }

    // 2. Mood trend analysis (last 7 days vs previous 7 days)
    if (entries.length >= 7) {
      const last7Days = sortedEntries.slice(0, 7);
      const prev7Days = sortedEntries.slice(7, 14);

      if (prev7Days.length > 0) {
        const recentAvg =
          last7Days.reduce((sum, e) => sum + e.mood_level, 0) /
          last7Days.length;
        const prevAvg =
          prev7Days.reduce((sum, e) => sum + e.mood_level, 0) /
          prev7Days.length;

        const diff = recentAvg - prevAvg;

        if (diff >= 0.5) {
          insights.push({
            type: "positive",
            icon: <TrendingUp className="w-5 h-5" />,
            title: "Mood Improving",
            message: `Your mood has improved by ${(diff * 20).toFixed(0)}% compared to last week!`,
          });
        } else if (diff <= -0.5) {
          insights.push({
            type: "negative",
            icon: <TrendingDown className="w-5 h-5" />,
            title: "Mood Declining",
            message: `Your mood has decreased. Consider reaching out for support or trying relaxation techniques.`,
          });
        } else {
          insights.push({
            type: "neutral",
            icon: <Heart className="w-5 h-5" />,
            title: "Mood Stable",
            message: "Your mood has been consistent lately. Keep maintaining your balance!",
          });
        }
      }
    }

    // 3. Energy pattern analysis
    const entriesWithEnergy = entries.filter(
      (e) => e.energy_level !== null && e.energy_level !== undefined
    );
    if (entriesWithEnergy.length >= 5) {
      const avgEnergy =
        entriesWithEnergy.reduce((sum, e) => sum + (e.energy_level || 0), 0) /
        entriesWithEnergy.length;

      if (avgEnergy <= 2) {
        insights.push({
          type: "info",
          icon: <Moon className="w-5 h-5" />,
          title: "Low Energy Pattern",
          message:
            "You've been feeling low energy. Consider adjusting sleep, exercise, or nutrition.",
        });
      } else if (avgEnergy >= 4) {
        insights.push({
          type: "positive",
          icon: <Sun className="w-5 h-5" />,
          title: "High Energy",
          message:
            "Great energy levels! Keep doing what you're doing to maintain this.",
        });
      }
    }

    // 4. Stress level warning
    const recentStressEntries = sortedEntries
      .slice(0, 5)
      .filter((e) => e.stress_level !== null && e.stress_level !== undefined);
    if (recentStressEntries.length >= 3) {
      const avgStress =
        recentStressEntries.reduce((sum, e) => sum + (e.stress_level || 0), 0) /
        recentStressEntries.length;

      if (avgStress >= 4) {
        insights.push({
          type: "negative",
          icon: <AlertCircle className="w-5 h-5" />,
          title: "High Stress Detected",
          message:
            "You've been experiencing high stress recently. Consider talking to someone or trying stress-reduction activities.",
        });
      }
    }

    // 5. Activity correlation insight
    const activityMoods = new Map<string, number[]>();
    entries.forEach((entry) => {
      if (entry.activities && Array.isArray(entry.activities)) {
        entry.activities.forEach((activity) => {
          if (!activityMoods.has(activity)) {
            activityMoods.set(activity, []);
          }
          activityMoods.get(activity)!.push(entry.mood_level);
        });
      }
    });

    const activityAverages = Array.from(activityMoods.entries())
      .map(([activity, moods]) => ({
        activity,
        avgMood: moods.reduce((sum, m) => sum + m, 0) / moods.length,
        count: moods.length,
      }))
      .filter((item) => item.count >= 3) // At least 3 occurrences
      .sort((a, b) => b.avgMood - a.avgMood);

    if (activityAverages.length > 0) {
      const bestActivity = activityAverages[0];
      if (bestActivity.avgMood >= 4) {
        insights.push({
          type: "positive",
          icon: <Sparkles className="w-5 h-5" />,
          title: "Activity Boost",
          message: `"${bestActivity.activity}" tends to improve your mood the most. Try doing it more often!`,
        });
      }

      const worstActivity = activityAverages[activityAverages.length - 1];
      if (worstActivity.avgMood <= 2.5 && activityAverages.length > 2) {
        insights.push({
          type: "info",
          icon: <AlertCircle className="w-5 h-5" />,
          title: "Activity Pattern",
          message: `"${worstActivity.activity}" correlates with lower mood. Consider balancing it with uplifting activities.`,
        });
      }
    }

    // 6. Emotion diversity
    const allEmotions = new Set<string>();
    entries.forEach((entry) => {
      if (entry.emotions && Array.isArray(entry.emotions)) {
        entry.emotions.forEach((e) => allEmotions.add(e));
      }
    });

    if (allEmotions.size >= 8) {
      insights.push({
        type: "neutral",
        icon: <Heart className="w-5 h-5" />,
        title: "Emotional Awareness",
        message: `You're experiencing a wide range of emotions (${allEmotions.size} different types). This shows good self-awareness!`,
      });
    }

    // 7. Consistency praise
    if (entries.length >= 30) {
      insights.push({
        type: "positive",
        icon: <Sparkles className="w-5 h-5" />,
        title: "Dedicated Tracker",
        message: `You've logged ${entries.length} mood entries! This commitment to self-awareness is impressive.`,
      });
    }

    return insights;
  }, [entries]);

  if (insights.length === 0) {
    return null;
  }

  const getInsightStyle = (type: Insight["type"]) => {
    switch (type) {
      case "positive":
        return "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900";
      case "negative":
        return "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900";
      case "info":
        return "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900";
      default:
        return "bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-900";
    }
  };

  const getIconColor = (type: Insight["type"]) => {
    switch (type) {
      case "positive":
        return "text-green-600 dark:text-green-400";
      case "negative":
        return "text-red-600 dark:text-red-400";
      case "info":
        return "text-blue-600 dark:text-blue-400";
      default:
        return "text-purple-600 dark:text-purple-400";
    }
  };

  return (
    <div className="glass shadow-soft rounded-2xl p-6">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-yellow-500" />
        Insights & Patterns
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl border transition-all hover:shadow-md ${getInsightStyle(
              insight.type
            )}`}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 ${getIconColor(insight.type)}`}>
                {insight.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm mb-1">{insight.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {insight.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
