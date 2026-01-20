"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Save, Loader2, Sparkles, CheckCircle2, Calendar, BookOpen } from "lucide-react";
import { createJournalEntry } from "@/app/actions/journal-actions";
import { AnimatedEmoji } from "@/components/mood/animated-emoji";
import type { MoodLabel } from "@/lib/types/database";
import { useRouter } from "next/navigation";

type GuidedJournalEditorProps = {
  userId: string;
  programId: string;
  dayNumber: number;
  activityIndex?: number;
  prompt: string;
  programName?: string;
  dayTitle?: string;
};

const MOOD_OPTIONS: { emoji: string; label: MoodLabel; text: string }[] = [
  { emoji: "😢", label: "very_bad", text: "Very Bad" },
  { emoji: "😕", label: "bad", text: "Bad" },
  { emoji: "😐", label: "neutral", text: "Neutral" },
  { emoji: "🙂", label: "good", text: "Good" },
  { emoji: "😄", label: "great", text: "Great" },
];

export function GuidedJournalEditor({
  userId,
  programId,
  dayNumber,
  activityIndex,
  prompt,
  programName,
  dayTitle,
}: GuidedJournalEditorProps) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [moodAfter, setMoodAfter] = useState<MoodLabel | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const charCount = content.length;

  const handleSave = async () => {
    if (!content.trim()) {
      setError("Please write something before saving");
      return;
    }

    setIsSaving(true);
    setError(null);

    const { data, error: saveError } = await createJournalEntry({
      prompt_text: prompt,
      content: content.trim(),
      mood_after: moodAfter,
      program_id: programId,
      day_number: dayNumber,
      activity_index: activityIndex,
      completed_for_program: true,
    });

    if (saveError) {
      setError(saveError);
      setIsSaving(false);
      return;
    }

    setIsSaving(false);
    setIsSaved(true);

    // Redirect back to program day after a short delay
    setTimeout(() => {
      router.push(`/protected/programs/${programId}/day/${dayNumber}`);
    }, 2000);
  };

  if (isSaved) {
    return (
      <div className="glass shadow-soft rounded-2xl p-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-4">
              <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h2 className="text-2xl font-bold">Journal Entry Saved!</h2>
          <p className="text-muted-foreground">
            Your reflection has been saved and marked as complete for this program activity.
          </p>
          <p className="text-sm text-muted-foreground">
            Redirecting you back to the program...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Program Context Card */}
      <div className="glass shadow-soft rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="rounded-lg bg-purple-100 dark:bg-purple-900/30 p-3">
            <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>Program Activity</span>
            </div>
            <h3 className="font-semibold text-lg">
              {programName || "Your Program"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {dayTitle || `Day ${dayNumber}`}
            </p>
          </div>
        </div>
      </div>

      {/* Journal Editor */}
      <div className="glass shadow-soft rounded-2xl p-8">
        {/* Prompt Display */}
        <div className="mb-6 p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-1 flex-shrink-0" />
            <div className="flex-1">
              <span className="text-xs font-medium text-purple-600 dark:text-purple-400 mb-1 block">
                Today's Prompt
              </span>
              <p className="font-medium text-lg leading-relaxed">{prompt}</p>
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="space-y-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing your thoughts..."
            className="min-h-[400px] resize-none glass text-base leading-relaxed"
            autoFocus
          />

          {/* Word & Character Count */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{wordCount} words</span>
            <span>•</span>
            <span>{charCount} characters</span>
          </div>

          {/* Mood After Writing */}
          <div className="space-y-3">
            <label className="text-sm font-medium">
              How do you feel after writing? (Optional)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {MOOD_OPTIONS.map((mood) => (
                <button
                  key={mood.label}
                  type="button"
                  onClick={() =>
                    setMoodAfter(moodAfter === mood.label ? null : mood.label)
                  }
                  className={`p-3 rounded-xl border-2 transition-all ${
                    moodAfter === mood.label
                      ? "border-purple-500 bg-purple-500/10 scale-105"
                      : "border-transparent hover:border-purple-300 bg-white/30 dark:bg-slate-800/30"
                  }`}
                >
                  <div className="flex justify-center mb-1">
                    <AnimatedEmoji emoji={mood.emoji} size={32} />
                  </div>
                  <div className="text-xs font-medium">{mood.text}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={handleSave}
              disabled={isSaving || !content.trim()}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save & Complete Activity
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Writing Tips */}
      <div className="glass shadow-soft rounded-2xl p-6">
        <h3 className="font-bold mb-3">Writing Tips</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-purple-500">•</span>
            <span>Write without judging yourself - there's no right or wrong</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500">•</span>
            <span>Be honest and authentic with your feelings</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500">•</span>
            <span>Don't worry about grammar or spelling - just let it flow</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-500">•</span>
            <span>Take your time and reflect deeply on the prompt</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
