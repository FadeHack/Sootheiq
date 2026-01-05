"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star, Trash2, Calendar, BookOpen } from "lucide-react";
import { getJournalEntries, deleteJournalEntry, toggleJournalFavorite } from "@/app/actions/journal-actions";
import { AnimatedEmoji } from "@/components/mood/animated-emoji";
import { formatDistanceToNow } from "date-fns";
import type { DbJournalEntry } from "@/lib/types/database";

type JournalHistoryProps = {
  onBack: () => void;
};

const MOOD_EMOJIS: Record<string, string> = {
  very_bad: "😢",
  bad: "😕",
  neutral: "😐",
  good: "🙂",
  great: "😄",
};

export function JournalHistory({ onBack }: JournalHistoryProps) {
  const [entries, setEntries] = useState<DbJournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState<DbJournalEntry | null>(null);
  const [filter, setFilter] = useState<"all" | "favorites">("all");

  useEffect(() => {
    loadEntries();
  }, [filter]);

  const loadEntries = async () => {
    setIsLoading(true);
    const { data } = await getJournalEntries({
      favoritesOnly: filter === "favorites",
    });
    if (data) {
      setEntries(data);
    }
    setIsLoading(false);
  };

  const handleDelete = async (entryId: string) => {
    if (!confirm("Are you sure you want to delete this journal entry?")) {
      return;
    }

    const { success } = await deleteJournalEntry(entryId);
    if (success) {
      setEntries(entries.filter((e) => e.id !== entryId));
      if (selectedEntry?.id === entryId) {
        setSelectedEntry(null);
      }
    }
  };

  const handleToggleFavorite = async (entry: DbJournalEntry) => {
    const { success } = await toggleJournalFavorite(entry.id, !entry.is_favorite);
    if (success) {
      const updated = entries.map((e) =>
        e.id === entry.id ? { ...e, is_favorite: !e.is_favorite } : e
      );
      setEntries(updated);
      if (selectedEntry?.id === entry.id) {
        setSelectedEntry({ ...entry, is_favorite: !entry.is_favorite });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="glass shadow-soft rounded-2xl p-8 text-center">
        <div className="animate-pulse">
          <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded mx-auto mb-4" />
          <div className="h-4 w-64 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button onClick={onBack} variant="ghost" className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Prompts
        </Button>

        <div className="flex gap-2">
          <Button
            onClick={() => setFilter("all")}
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
          >
            All
          </Button>
          <Button
            onClick={() => setFilter("favorites")}
            variant={filter === "favorites" ? "default" : "outline"}
            size="sm"
            className="gap-1"
          >
            <Star className="w-4 h-4" />
            Favorites
          </Button>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="glass shadow-soft rounded-2xl p-12 text-center">
          <BookOpen className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">
            {filter === "favorites" ? "No Favorite Entries" : "No Journal Entries Yet"}
          </h3>
          <p className="text-muted-foreground">
            {filter === "favorites"
              ? "Star entries to save them as favorites"
              : "Start journaling to see your entries here"}
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Entries List */}
          <div className="lg:col-span-1 space-y-3">
            {entries.map((entry) => (
              <button
                key={entry.id}
                onClick={() => setSelectedEntry(entry)}
                className={`w-full glass rounded-xl p-4 text-left transition-all hover:scale-[1.01] ${
                  selectedEntry?.id === entry.id
                    ? "border-2 border-purple-500 bg-purple-500/10"
                    : "border-2 border-transparent"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {entry.prompt_text || "Free Writing"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(entry.created_at), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                  {entry.is_favorite && (
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500 flex-shrink-0" />
                  )}
                </div>
                {entry.mood_after && (
                  <div className="flex items-center gap-1">
                    <span className="text-lg">{MOOD_EMOJIS[entry.mood_after]}</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Entry Detail */}
          <div className="lg:col-span-2">
            {selectedEntry ? (
              <div className="glass shadow-soft rounded-2xl p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    {selectedEntry.prompt_text && (
                      <div className="mb-4 p-4 bg-purple-500/10 rounded-xl">
                        <p className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                          {selectedEntry.prompt_text}
                        </p>
                      </div>
                    )}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(selectedEntry.created_at).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                      {selectedEntry.mood_after && (
                        <div className="flex items-center gap-1">
                          <AnimatedEmoji
                            emoji={MOOD_EMOJIS[selectedEntry.mood_after]}
                            size={20}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleToggleFavorite(selectedEntry)}
                      variant="ghost"
                      size="icon"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          selectedEntry.is_favorite
                            ? "fill-yellow-500 text-yellow-500"
                            : ""
                        }`}
                      />
                    </Button>
                    <Button
                      onClick={() => handleDelete(selectedEntry.id)}
                      variant="ghost"
                      size="icon"
                      className="text-red-600 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/30"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                <div className="prose dark:prose-invert max-w-none">
                  <p className="whitespace-pre-wrap text-base leading-relaxed">
                    {selectedEntry.content}
                  </p>
                </div>
              </div>
            ) : (
              <div className="glass shadow-soft rounded-2xl p-12 text-center">
                <BookOpen className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Select an entry to view its contents
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
