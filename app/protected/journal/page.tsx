"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Plus, Sparkles, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  JOURNAL_PROMPTS,
  PROMPT_CATEGORIES,
  type JournalPrompt,
} from "@/components/journal/journal-prompts";
import { JournalEditor } from "@/components/journal/journal-editor";
import { JournalHistory } from "@/components/journal/journal-history";

type View = "prompts" | "write" | "history";

export default function JournalPage() {
  const [currentView, setCurrentView] = useState<View>("prompts");
  const [selectedPrompt, setSelectedPrompt] = useState<JournalPrompt | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredPrompts =
    selectedCategory === "All"
      ? JOURNAL_PROMPTS
      : JOURNAL_PROMPTS.filter((p) => p.category === selectedCategory);

  const handlePromptSelect = (prompt: JournalPrompt) => {
    setSelectedPrompt(prompt);
    setCurrentView("write");
  };

  const handleFreeWrite = () => {
    setSelectedPrompt(null);
    setCurrentView("write");
  };

  const handleSaveComplete = () => {
    setCurrentView("history");
    setSelectedPrompt(null);
  };

  if (currentView === "write") {
    return (
      <div className="min-h-screen gradient-calm">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <JournalEditor
            prompt={selectedPrompt}
            onBack={() => setCurrentView("prompts")}
            onSaveComplete={handleSaveComplete}
          />
        </div>
      </div>
    );
  }

  if (currentView === "history") {
    return (
      <div className="min-h-screen gradient-calm">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <JournalHistory onBack={() => setCurrentView("prompts")} />
        </div>
      </div>
    );
  }

  // Prompts view (default)
  return (
    <div className="min-h-screen gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/protected"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
              <BookOpen className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Journal
              </h1>
              <p className="text-lg text-muted-foreground mt-1">
                Reflect, explore, and grow through writing
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-8">
          <Button
            onClick={handleFreeWrite}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2"
          >
            <Plus className="w-4 h-4" />
            Free Write
          </Button>
          <Button
            onClick={() => setCurrentView("history")}
            variant="outline"
            className="gap-2"
          >
            <BookOpen className="w-4 h-4" />
            View Entries
          </Button>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">
              Filter by category:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === "All"
                  ? "bg-purple-500 text-white"
                  : "bg-white/50 dark:bg-slate-800/50 hover:bg-purple-100 dark:hover:bg-purple-900/30"
              }`}
            >
              All
            </button>
            {PROMPT_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-purple-500 text-white"
                    : "bg-white/50 dark:bg-slate-800/50 hover:bg-purple-100 dark:hover:bg-purple-900/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Prompts Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {filteredPrompts.map((prompt) => (
            <button
              key={prompt.id}
              onClick={() => handlePromptSelect(prompt)}
              className="glass shadow-soft rounded-2xl p-6 hover:scale-[1.01] transition-all text-left group"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-medium text-purple-600 dark:text-purple-400 mb-2 block">
                    {prompt.category}
                  </span>
                  <h3 className="font-semibold mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {prompt.prompt}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {prompt.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
