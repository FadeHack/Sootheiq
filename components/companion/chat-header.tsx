"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOutIcon, InfoIcon } from "lucide-react";
import { useConversationStore } from "@/lib/stores/conversation-store";
import { AudioControls } from "./audio-controls";

type ChatHeaderProps = {
  onEndSession: () => void;
  onShowDisclaimer?: () => void;
};

export function ChatHeader({ onEndSession, onShowDisclaimer }: ChatHeaderProps) {
  const currentSession = useConversationStore((state) => state.currentSession);
  const messageCount = useConversationStore((state) => state.messages.length);
  const [duration, setDuration] = useState("0:00");

  // Update session duration every second
  useEffect(() => {
    if (!currentSession) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const start = currentSession.startedAt.getTime();
      const diff = Math.floor((now - start) / 1000);

      const minutes = Math.floor(diff / 60);
      const seconds = diff % 60;

      setDuration(`${minutes}:${seconds.toString().padStart(2, "0")}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentSession]);

  if (!currentSession) return null;

  return (
    <header className="sticky top-0 z-20 backdrop-blur-2xl bg-white/30 dark:bg-slate-900/30 border-b border-white/20 dark:border-slate-700/20 px-6 py-3.5">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Left: Title & Info */}
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            SootheIQ
          </h1>
          <div className="flex items-center gap-2 text-xs text-muted-foreground/70">
            <span>{duration}</span>
            <span>•</span>
            <span>{messageCount} {messageCount === 1 ? "msg" : "msgs"}</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          <AudioControls />

          {onShowDisclaimer && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onShowDisclaimer}
              aria-label="Show safety information"
              className="h-8 w-8 rounded-full hover:bg-white/50 dark:hover:bg-slate-800/50"
            >
              <InfoIcon className="h-4 w-4 text-purple-600/70 dark:text-purple-400/70" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={onEndSession}
            aria-label="End session"
            className="h-8 rounded-full hover:bg-white/50 dark:hover:bg-slate-800/50 text-red-600/80 dark:text-red-400/80 gap-1.5 px-3"
          >
            <LogOutIcon className="h-3.5 w-3.5" />
            <span className="text-xs">End</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
