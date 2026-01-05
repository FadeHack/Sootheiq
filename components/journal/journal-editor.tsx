"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save, Loader2, Sparkles } from "lucide-react";
import { createJournalEntry } from "@/app/actions/journal-actions";
import { AnimatedEmoji } from "@/components/mood/animated-emoji";
import type { JournalPrompt } from "./journal-prompts";
import type { MoodLabel } from "@/lib/types/database";

type JournalEditorProps = {
  prompt: JournalPrompt | null;
  onBack: () => void;
  onSaveComplete: () => void;
};

const MOOD_OPTIONS: { emoji: string; label: MoodLabel; text: string }[] = [
  { emoji: "😢", label: "very_bad", text: "Very Bad" },
  { emoji: "😕", label: "bad", text: "Bad" },
  { emoji: "😐", label: "neutral", text: "Neutral" },
  { emoji: "🙂", label: "good", text: "Good" },
  { emoji: "😄", label: "great", text: "Great" },
];

export function JournalEditor({
  prompt,
  onBack,
  onSaveComplete,
}: JournalEditorProps) {
  const [content, setContent] = useState("");
  const [moodAfter, setMoodAfter] = useState<MoodLabel | null>(null);
  const [isSaving, setIsSaving] = useState(false);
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
      prompt_id: prompt?.id || null,
      prompt_text: prompt?.prompt || null,
      content: content.trim(),
      mood_after: moodAfter,
    });

    if (saveError) {
      setError(saveError);
      setIsSaving(false);
      return;
    }

    setIsSaving(false);
    onSaveComplete();
  };

  return (
    <div className="space-y-6">
      <Button onClick={onBack} variant="ghost" className="gap-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Prompts
      </Button>

      <div className="glass shadow-soft rounded-2xl p-8">
        {/* Prompt Display */}
        {prompt && (
          <div className="mb-6 p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-1 flex-shrink-0" />
              <div>
                <span className="text-xs font-medium text-purple-600 dark:text-purple-400 mb-1 block">
                  {prompt.category}
                </span>
                <p className="font-semibold text-lg">{prompt.prompt}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {prompt.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {!prompt && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Free Writing</h2>
            <p className="text-muted-foreground mt-1">
              Write freely about whatever is on your mind
            </p>
          </div>
        )}

        {/* Editor */}
        <div className="space-y-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing..."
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
                  Save Entry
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
            <span>Take your time - there's no rush</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
