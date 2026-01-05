"use client";

import { useMemo } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import type { DbMoodEntry } from "@/lib/types/database";
import { format, parseISO, subDays, eachDayOfInterval } from "date-fns";
import { TrendingUp, BarChart3, Activity, Brain } from "lucide-react";

type MoodTrendsProps = {
  entries: DbMoodEntry[];
  days?: number;
};

const moodEmojis: Record<string, string> = {
  very_bad: "😢",
  bad: "😕",
  neutral: "😐",
  good: "🙂",
  great: "😄",
};

export function MoodTrends({ entries, days = 30 }: MoodTrendsProps) {
  // Process mood data for charts
  const chartData = useMemo(() => {
    const endDate = new Date();
    const startDate = subDays(endDate, days - 1);
    const dateRange = eachDayOfInterval({ start: startDate, end: endDate });

    // Create a map of dates to mood data
    const moodByDate = new Map<string, DbMoodEntry[]>();
    entries.forEach((entry) => {
      const dateKey = format(parseISO(entry.created_at), "yyyy-MM-dd");
      if (!moodByDate.has(dateKey)) {
        moodByDate.set(dateKey, []);
      }
      moodByDate.get(dateKey)!.push(entry);
    });

    // Build daily data
    return dateRange.map((date) => {
      const dateKey = format(date, "yyyy-MM-dd");
      const dayEntries = moodByDate.get(dateKey) || [];

      const avgMood =
        dayEntries.length > 0
          ? dayEntries.reduce((sum, e) => sum + e.mood_level, 0) /
            dayEntries.length
          : null;

      const avgEnergy =
        dayEntries.length > 0
          ? dayEntries.reduce((sum, e) => sum + (e.energy_level || 0), 0) /
            dayEntries.length
          : null;

      const avgStress =
        dayEntries.length > 0
          ? dayEntries.reduce((sum, e) => sum + (e.stress_level || 0), 0) /
            dayEntries.length
          : null;

      return {
        date: format(date, "MMM d"),
        fullDate: dateKey,
        mood: avgMood ? Number(avgMood.toFixed(1)) : null,
        energy: avgEnergy ? Number(avgEnergy.toFixed(1)) : null,
        stress: avgStress ? Number(avgStress.toFixed(1)) : null,
        count: dayEntries.length,
      };
    });
  }, [entries, days]);

  // Emotion frequency analysis
  const emotionData = useMemo(() => {
    const emotionCount = new Map<string, number>();
    entries.forEach((entry) => {
      if (entry.emotions && Array.isArray(entry.emotions)) {
        entry.emotions.forEach((emotion) => {
          emotionCount.set(emotion, (emotionCount.get(emotion) || 0) + 1);
        });
      }
    });

    return Array.from(emotionCount.entries())
      .map(([emotion, count]) => ({ emotion, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8); // Top 8 emotions
  }, [entries]);

  // Weekly average comparison
  const weeklyData = useMemo(() => {
    const weeks = Math.ceil(days / 7);
    const weeklyStats = [];

    for (let i = 0; i < weeks && i < 4; i++) {
      const weekEnd = subDays(new Date(), i * 7);
      const weekStart = subDays(weekEnd, 6);

      const weekEntries = entries.filter((entry) => {
        const entryDate = parseISO(entry.created_at);
        return entryDate >= weekStart && entryDate <= weekEnd;
      });

      if (weekEntries.length > 0) {
        const avgMood =
          weekEntries.reduce((sum, e) => sum + e.mood_level, 0) /
          weekEntries.length;
        const avgEnergy =
          weekEntries.reduce((sum, e) => sum + (e.energy_level || 0), 0) /
          weekEntries.length;
        const avgStress =
          weekEntries.reduce((sum, e) => sum + (e.stress_level || 0), 0) /
          weekEntries.length;

        weeklyStats.unshift({
          week: i === 0 ? "This Week" : `${i + 1} Weeks Ago`,
          mood: Number(avgMood.toFixed(1)),
          energy: Number(avgEnergy.toFixed(1)),
          stress: Number(avgStress.toFixed(1)),
        });
      }
    }

    return weeklyStats;
  }, [entries, days]);

  // Activity correlation
  const activityData = useMemo(() => {
    const activityStats = new Map<
      string,
      { count: number; totalMood: number }
    >();

    entries.forEach((entry) => {
      if (entry.activities && Array.isArray(entry.activities)) {
        entry.activities.forEach((activity) => {
          const current = activityStats.get(activity) || {
            count: 0,
            totalMood: 0,
          };
          activityStats.set(activity, {
            count: current.count + 1,
            totalMood: current.totalMood + entry.mood_level,
          });
        });
      }
    });

    return Array.from(activityStats.entries())
      .map(([activity, stats]) => ({
        activity,
        avgMood: Number((stats.totalMood / stats.count).toFixed(1)),
        count: stats.count,
      }))
      .sort((a, b) => b.avgMood - a.avgMood);
  }, [entries]);

  if (entries.length === 0) {
    return (
      <div className="glass shadow-soft rounded-2xl p-8 text-center">
        <Brain className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
        <p className="text-muted-foreground">
          No mood data yet. Start tracking to see your trends!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Mood Trend Over Time */}
      <div className="glass shadow-soft rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-purple-500" />
          <h2 className="text-lg font-bold">Mood Trend</h2>
          <span className="text-sm text-muted-foreground ml-auto">
            Last {days} days
          </span>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={{ strokeOpacity: 0.2 }}
            />
            <YAxis
              domain={[0, 5]}
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={{ strokeOpacity: 0.2 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid rgba(168, 85, 247, 0.2)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelStyle={{ fontWeight: 600 }}
            />
            <Area
              type="monotone"
              dataKey="mood"
              stroke="#a855f7"
              strokeWidth={2}
              fill="url(#moodGradient)"
              connectNulls
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Energy vs Stress */}
      <div className="glass shadow-soft rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <Activity className="w-5 h-5 text-pink-500" />
          <h2 className="text-lg font-bold">Energy & Stress Levels</h2>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={{ strokeOpacity: 0.2 }}
            />
            <YAxis
              domain={[0, 5]}
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={{ strokeOpacity: 0.2 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid rgba(168, 85, 247, 0.2)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="energy"
              stroke="#10b981"
              strokeWidth={2}
              name="Energy"
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="stress"
              stroke="#ef4444"
              strokeWidth={2}
              name="Stress"
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Top Emotions */}
        {emotionData.length > 0 && (
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              <h2 className="text-lg font-bold">Top Emotions</h2>
            </div>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={emotionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="emotion"
                  tick={{ fontSize: 12 }}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid rgba(168, 85, 247, 0.2)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" fill="#a855f7" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Activity Impact */}
        {activityData.length > 0 && (
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-5 h-5 text-teal-500" />
              <h2 className="text-lg font-bold">Activity Impact</h2>
            </div>

            <div className="space-y-3">
              {activityData.slice(0, 6).map((item) => (
                <div key={item.activity} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{item.activity}</span>
                    <span className="text-muted-foreground">
                      {item.avgMood}/5
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all"
                      style={{ width: `${(item.avgMood / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Weekly Comparison */}
      {weeklyData.length > 1 && (
        <div className="glass shadow-soft rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <h2 className="text-lg font-bold">Weekly Comparison</h2>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={weeklyData}>
              <PolarGrid strokeOpacity={0.3} />
              <PolarAngleAxis
                dataKey="week"
                tick={{ fontSize: 12 }}
                tickLine={false}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 5]}
                tick={{ fontSize: 10 }}
              />
              <Radar
                name="Mood"
                dataKey="mood"
                stroke="#a855f7"
                fill="#a855f7"
                fillOpacity={0.3}
              />
              <Radar
                name="Energy"
                dataKey="energy"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.3}
              />
              <Radar
                name="Stress"
                dataKey="stress"
                stroke="#ef4444"
                fill="#ef4444"
                fillOpacity={0.3}
              />
              <Legend />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid rgba(168, 85, 247, 0.2)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
