import { cn } from "@/lib/utils";
import type { Message } from "@/lib/types/conversation";
import { Heart, User } from "lucide-react";
import { AnimatedEmoji } from "@/components/mood/animated-emoji";

type MessageBubbleProps = {
  message: Message;
};

// Emojis that have animations
const ANIMATED_EMOJIS = ["😢", "😕", "😐", "🙂", "😄"];

// Function to replace emojis in text with animated components
function renderMessageContent(content: string) {
  const parts: (string | React.ReactElement)[] = [];
  let lastIndex = 0;

  // Find all emojis in the content
  const emojiRegex = /(\p{Emoji_Presentation}|\p{Emoji}\uFE0F)/gu;
  let match;
  let key = 0;

  while ((match = emojiRegex.exec(content)) !== null) {
    const emoji = match[0];
    const index = match.index;

    // Add text before emoji
    if (index > lastIndex) {
      parts.push(content.substring(lastIndex, index));
    }

    // Add emoji (animated if available, regular otherwise)
    if (ANIMATED_EMOJIS.includes(emoji)) {
      parts.push(
        <AnimatedEmoji
          key={`emoji-${key++}`}
          emoji={emoji}
          size={24}
          className="inline-block align-middle mx-0.5"
          loop={true}
        />
      );
    } else {
      parts.push(emoji);
    }

    lastIndex = index + emoji.length;
  }

  // Add remaining text
  if (lastIndex < content.length) {
    parts.push(content.substring(lastIndex));
  }

  return parts.length > 0 ? parts : content;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.senderId === "user";

  return (
    <div
      className={cn(
        "flex w-full gap-3 group animate-slideIn mb-4",
        isUser ? "justify-end" : "justify-start"
      )}
      aria-label={`Message from ${isUser ? "you" : "companion"}`}
    >
      {/* Companion Avatar - Left side */}
      {!isUser && (
        <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/50 dark:to-pink-900/50 border-2 border-purple-200/50 dark:border-purple-700/50 shadow-md transition-transform group-hover:scale-110">
          <Heart className="w-4 h-4 text-purple-600 dark:text-purple-300 animate-pulse" />
        </div>
      )}

      {/* Message Bubble */}
      <div className={cn("flex flex-col gap-1 max-w-[65%]", isUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "px-4 py-3 shadow-md transition-all hover:shadow-lg",
            isUser
              ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-3xl rounded-tr-md"
              : "bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm text-slate-900 dark:text-slate-100 border border-purple-100/50 dark:border-slate-700/30 rounded-3xl rounded-tl-md"
          )}
        >
          <div className="text-[15px] leading-relaxed whitespace-pre-wrap break-words">
            {renderMessageContent(message.content)}
          </div>
        </div>

        {/* Timestamp - shows on hover */}
        <time
          className={cn(
            "text-xs px-2 opacity-0 group-hover:opacity-100 transition-opacity",
            isUser
              ? "text-purple-600/70 dark:text-purple-400/70"
              : "text-slate-500 dark:text-slate-400"
          )}
          dateTime={message.timestamp.toISOString()}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
      </div>

      {/* User Avatar - Right side */}
      {isUser && (
        <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 shadow-md transition-transform group-hover:scale-110">
          <User className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
  );
}
