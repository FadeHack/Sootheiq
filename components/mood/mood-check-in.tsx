"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createMoodEntry } from "@/app/actions/mood-actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AnimatedEmoji } from "./animated-emoji";
import {
  Heart,
  Zap,
  Activity,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import type { MoodLabel } from "@/lib/types/database";

const MOOD_OPTIONS = [
  {
    level: 1,
    label: "very_bad" as MoodLabel,
    emoji: "😢",
    text: "Very Bad",
    color: "from-red-500 to-orange-500",
    bgColor: "bg-red-500/10 hover:bg-red-500/20",
  },
  {
    level: 2,
    label: "bad" as MoodLabel,
    emoji: "😕",
    text: "Bad",
    color: "from-orange-500 to-yellow-500",
    bgColor: "bg-orange-500/10 hover:bg-orange-500/20",
  },
  {
    level: 3,
    label: "neutral" as MoodLabel,
    emoji: "😐",
    text: "Neutral",
    color: "from-yellow-500 to-green-500",
    bgColor: "bg-yellow-500/10 hover:bg-yellow-500/20",
  },
  {
    level: 4,
    label: "good" as MoodLabel,
    emoji: "🙂",
    text: "Good",
    color: "from-green-500 to-teal-500",
    bgColor: "bg-green-500/10 hover:bg-green-500/20",
  },
  {
    level: 5,
    label: "great" as MoodLabel,
    emoji: "😄",
    text: "Great",
    color: "from-teal-500 to-blue-500",
    bgColor: "bg-blue-500/10 hover:bg-blue-500/20",
  },
];

const EMOTIONS = [
  "Happy",
  "Sad",
  "Anxious",
  "Calm",
  "Stressed",
  "Excited",
  "Tired",
  "Angry",
  "Grateful",
  "Lonely",
  "Confident",
  "Overwhelmed",
];

const ACTIVITIES = [
  "Work",
  "Exercise",
  "Social",
  "Rest",
  "Hobbies",
  "Family Time",
  "Learning",
  "Creative Work",
];

export function MoodCheckIn() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedMood, setSelectedMood] = useState<{
    level: number;
    label: MoodLabel;
  } | null>(null);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [energyLevel, setEnergyLevel] = useState<number>(3);
  const [stressLevel, setStressLevel] = useState<number>(3);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions((prev) =>
      prev.includes(emotion)
        ? prev.filter((e) => e !== emotion)
        : [...prev, emotion]
    );
  };

  const toggleActivity = (activity: string) => {
    setSelectedActivities((prev) =>
      prev.includes(activity)
        ? prev.filter((a) => a !== activity)
        : [...prev, activity]
    );
  };

  const handleSubmit = async () => {
    if (!selectedMood) {
      setError("Please select your mood");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const { data, error: submitError } = await createMoodEntry({
      mood_level: selectedMood.level,
      mood_label: selectedMood.label,
      emotions: selectedEmotions,
      energy_level: energyLevel,
      stress_level: stressLevel,
      activities: selectedActivities,
      notes: notes || null,
    });

    if (submitError) {
      setError(submitError);
      setIsSubmitting(false);
      return;
    }

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      // Reset form
      setSelectedMood(null);
      setSelectedEmotions([]);
      setEnergyLevel(3);
      setStressLevel(3);
      setSelectedActivities([]);
      setNotes("");
      router.refresh();
    }, 2000);
    setIsSubmitting(false);
  };

  if (showSuccess) {
    return (
      <div className="glass shadow-soft rounded-2xl p-8 text-center">
        <CheckCircle2 className="w-16 h-16 mx-auto text-green-500 mb-4" />
        <h3 className="text-xl font-bold mb-2">Mood Logged!</h3>
        <p className="text-muted-foreground">
          Thank you for checking in. Keep tracking to see your progress.
        </p>
      </div>
    );
  }

  return (
    <div className="glass shadow-soft rounded-2xl p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">How are you feeling?</h2>
        <p className="text-muted-foreground">
          Take a moment to check in with yourself
        </p>
      </div>

      {/* Mood Selection */}
      <div className="space-y-3">
        <Label>Your Mood</Label>
        <div className="grid grid-cols-5 gap-2">
          {MOOD_OPTIONS.map((mood) => (
            <button
              key={mood.level}
              type="button"
              onClick={() =>
                setSelectedMood({ level: mood.level, label: mood.label })
              }
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedMood?.level === mood.level
                  ? "border-purple-500 bg-purple-500/10 scale-105"
                  : "border-transparent hover:border-purple-300"
              } ${mood.bgColor}`}
            >
              <div className="flex justify-center mb-1">
                <AnimatedEmoji emoji={mood.emoji} size={48} />
              </div>
              <div className="text-xs font-medium">{mood.text}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Emotions */}
      <div className="space-y-3">
        <Label>What emotions are you experiencing?</Label>
        <div className="flex flex-wrap gap-2">
          {EMOTIONS.map((emotion) => (
            <button
              key={emotion}
              type="button"
              onClick={() => toggleEmotion(emotion)}
              className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                selectedEmotions.includes(emotion)
                  ? "bg-purple-500 text-white"
                  : "bg-white/50 dark:bg-slate-800/50 hover:bg-purple-100 dark:hover:bg-purple-900/30"
              }`}
            >
              {emotion}
            </button>
          ))}
        </div>
      </div>

      {/* Energy Level */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-500" />
          <Label>Energy Level: {energyLevel}/5</Label>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          value={energyLevel}
          onChange={(e) => setEnergyLevel(parseInt(e.target.value))}
          className="w-full accent-purple-500"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Exhausted</span>
          <span>Energized</span>
        </div>
      </div>

      {/* Stress Level */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-red-500" />
          <Label>Stress Level: {stressLevel}/5</Label>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          value={stressLevel}
          onChange={(e) => setStressLevel(parseInt(e.target.value))}
          className="w-full accent-purple-500"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Relaxed</span>
          <span>Very Stressed</span>
        </div>
      </div>

      {/* Activities */}
      <div className="space-y-3">
        <Label>What have you been doing?</Label>
        <div className="flex flex-wrap gap-2">
          {ACTIVITIES.map((activity) => (
            <button
              key={activity}
              type="button"
              onClick={() => toggleActivity(activity)}
              className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                selectedActivities.includes(activity)
                  ? "bg-pink-500 text-white"
                  : "bg-white/50 dark:bg-slate-800/50 hover:bg-pink-100 dark:hover:bg-pink-900/30"
              }`}
            >
              {activity}
            </button>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-3">
        <Label htmlFor="notes">Additional Notes (Optional)</Label>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Anything else you'd like to note about your mood today?"
          rows={3}
          className="glass resize-none"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        disabled={isSubmitting || !selectedMood}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Heart className="w-4 h-4 mr-2" />
            Save Mood Check-in
          </>
        )}
      </Button>
    </div>
  );
}
