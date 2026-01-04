"use client";

import { useState } from "react";
import { Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedEmoji } from "@/components/mood/animated-emoji";
import { cn } from "@/lib/utils";

type EmojiPickerProps = {
  onEmojiSelect: (emoji: string) => void;
  disabled?: boolean;
};

const EMOJIS = [
  { emoji: "😄", label: "Happy" },
  { emoji: "🙂", label: "Slight Smile" },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😕", label: "Confused" },
  { emoji: "😢", label: "Sad" },
  { emoji: "❤️", label: "Heart" },
  { emoji: "💜", label: "Purple Heart" },
  { emoji: "✨", label: "Sparkles" },
  { emoji: "🌟", label: "Star" },
  { emoji: "🌸", label: "Flower" },
  { emoji: "🦋", label: "Butterfly" },
  { emoji: "☀️", label: "Sun" },
];

export function EmojiPicker({ onEmojiSelect, disabled = false }: EmojiPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleEmojiClick = (emoji: string) => {
    onEmojiSelect(emoji);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Emoji Button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled}
        className="h-11 w-11 rounded-full hover:bg-white/50 dark:hover:bg-slate-800/50"
        aria-label="Add emoji"
      >
        <Smile className="h-5 w-5 text-purple-600/70 dark:text-purple-400/70" />
      </Button>

      {/* Emoji Picker Popup */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
          />

          {/* Picker */}
          <div className="absolute bottom-full right-0 mb-2 z-40 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-purple-200/50 dark:border-slate-700/50 rounded-2xl p-3 shadow-2xl min-w-[280px]">
            <p className="text-xs font-medium text-muted-foreground mb-2 px-1">
              Add an emoji
            </p>
            <div className="grid grid-cols-6 gap-1.5">
              {EMOJIS.map((item) => (
                <button
                  key={item.emoji}
                  type="button"
                  onClick={() => handleEmojiClick(item.emoji)}
                  className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-lg",
                    "hover:bg-purple-100/50 dark:hover:bg-purple-900/30",
                    "transition-all hover:scale-110 active:scale-95",
                    "group"
                  )}
                  title={item.label}
                >
                  {/* Use animated emoji for mood emojis, regular for others */}
                  {["😄", "🙂", "😐", "😕", "😢"].includes(item.emoji) ? (
                    <AnimatedEmoji emoji={item.emoji} size={28} loop={false} />
                  ) : (
                    <span className="text-2xl">{item.emoji}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
