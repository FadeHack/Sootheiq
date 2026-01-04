import { cn } from "@/lib/utils";

export function TypingIndicator() {
  return (
    <div className="flex justify-start" aria-live="polite" aria-label="Companion is typing">
      <div className="max-w-[80%] rounded-2xl p-4 shadow-sm bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100">
        <div className="flex space-x-2">
          <div
            className={cn(
              "h-2 w-2 rounded-full bg-neutral-400 dark:bg-neutral-500",
              "animate-pulse"
            )}
            style={{ animationDelay: "0ms", animationDuration: "1.4s" }}
          />
          <div
            className={cn(
              "h-2 w-2 rounded-full bg-neutral-400 dark:bg-neutral-500",
              "animate-pulse"
            )}
            style={{ animationDelay: "200ms", animationDuration: "1.4s" }}
          />
          <div
            className={cn(
              "h-2 w-2 rounded-full bg-neutral-400 dark:bg-neutral-500",
              "animate-pulse"
            )}
            style={{ animationDelay: "400ms", animationDuration: "1.4s" }}
          />
        </div>
      </div>
    </div>
  );
}
