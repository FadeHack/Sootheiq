"use client";

import { useEffect, useRef } from "react";
import { MessageBubble } from "./message-bubble";
import { TypingIndicator } from "./typing-indicator";
import { useConversationStore } from "@/lib/stores/conversation-store";
import { useUIStore } from "@/lib/stores/ui-store";
import { Heart, Sparkles, MessageCircle, Smile } from "lucide-react";

const STARTER_PROMPTS = [
  { icon: Smile, text: "How are you feeling today?", prompt: "I'd like to talk about how I'm feeling today." },
  { icon: Heart, text: "I need support", prompt: "I'm going through a difficult time and need some support." },
  { icon: Sparkles, text: "Share something positive", prompt: "I want to share something positive that happened." },
  { icon: MessageCircle, text: "Just want to talk", prompt: "I just need someone to talk to right now." },
];

export function MessageList() {
  const messages = useConversationStore((state) => state.messages);
  const isCompanionTyping = useUIStore((state) => state.isCompanionTyping);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isCompanionTyping]);

  const handleStarterPrompt = (prompt: string) => {
    // This will be handled by parent component
    const event = new CustomEvent('starterPromptSelected', { detail: { prompt } });
    window.dispatchEvent(event);
  };

  return (
    <div className="flex-1 overflow-y-auto scroll-smooth px-4 py-6 relative">
      {/* Subtle gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-purple-50/30 via-transparent to-pink-50/30 dark:from-purple-950/20 dark:via-transparent dark:to-pink-950/20 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fadeIn">
            {/* Welcome Message */}
            <div className="space-y-3">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg animate-pulse">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Welcome to your safe space
              </h2>
              <p className="text-muted-foreground text-base max-w-md">
                I'm here to listen with empathy and without judgment. How can I support you today?
              </p>
            </div>

            {/* Starter Prompts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
              {STARTER_PROMPTS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleStarterPrompt(item.prompt)}
                    className="glass rounded-2xl p-6 text-left hover:scale-105 transition-all duration-300 hover:shadow-xl group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-colors">
                        <Icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isCompanionTyping && <TypingIndicator />}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
