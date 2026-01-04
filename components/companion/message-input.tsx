"use client";

import { useState, KeyboardEvent, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SendIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { EmojiPicker } from "./emoji-picker";

type MessageInputProps = {
  onSend: (content: string) => void;
  disabled?: boolean;
};

const MAX_CHARACTERS = 500;

export function MessageInput({ onSend, disabled = false }: MessageInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const characterCount = message.length;
  const isNearLimit = characterCount > MAX_CHARACTERS * 0.8;
  const isOverLimit = characterCount > MAX_CHARACTERS;

  const handleSend = () => {
    const trimmed = message.trim();

    if (!trimmed || isOverLimit || disabled) {
      return;
    }

    onSend(trimmed);
    setMessage("");

    // Auto-focus back to input after sending
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 100);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter to send, Shift+Enter for newline
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setMessage((prev) => prev + emoji);
    // Focus back to textarea
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 0);
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <div className="sticky bottom-0 z-20 backdrop-blur-2xl bg-white/30 dark:bg-slate-900/30 border-t border-white/20 dark:border-slate-700/20 px-4 py-3">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="max-w-5xl mx-auto"
      >
        {/* Input container */}
        <div className="flex gap-2 items-end">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Share what's on your mind..."
            disabled={disabled}
            rows={1}
            className={cn(
              "flex-1 min-h-[44px] max-h-[120px] resize-none overflow-y-auto",
              "bg-white/40 dark:bg-slate-800/40 backdrop-blur-sm",
              "border border-white/30 dark:border-slate-700/30",
              "rounded-3xl px-4 py-3",
              "focus-visible:ring-2 focus-visible:ring-purple-400/30 focus-visible:ring-offset-0 focus-visible:border-purple-300/50 dark:focus-visible:border-purple-600/50",
              "placeholder:text-muted-foreground/60",
              "text-[15px] leading-relaxed",
              "transition-all",
              "scrollbar-thin scrollbar-thumb-purple-300/50 scrollbar-track-transparent",
              isOverLimit && "text-red-500 border-red-300 dark:border-red-700"
            )}
            aria-label="Message input"
          />

          {/* Emoji Picker */}
          <EmojiPicker onEmojiSelect={handleEmojiSelect} disabled={disabled} />

          {/* Send Button */}
          <Button
            type="submit"
            size="icon"
            disabled={disabled || !message.trim() || isOverLimit}
            aria-label="Send message"
            className={cn(
              "h-11 w-11 rounded-full shrink-0",
              "bg-gradient-to-br from-purple-500 to-pink-500",
              "hover:from-purple-600 hover:to-pink-600",
              "text-white shadow-lg",
              "transition-all hover:scale-105 active:scale-95",
              "disabled:opacity-40 disabled:hover:scale-100"
            )}
          >
            <SendIcon className="h-5 w-5" />
          </Button>
        </div>

        {/* Character count - subtle */}
        {characterCount > 0 && (
          <div
            className={cn(
              "mt-1.5 text-xs text-right px-1 transition-all",
              isOverLimit
                ? "text-red-500 dark:text-red-400 font-medium"
                : isNearLimit
                  ? "text-amber-600 dark:text-amber-500"
                  : "text-muted-foreground/60"
            )}
          >
            {characterCount} / {MAX_CHARACTERS}
          </div>
        )}
      </form>
    </div>
  );
}
