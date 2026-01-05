"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ExerciseCardProps = {
  title: string;
  description: string;
  duration: string;
  difficulty: "Easy" | "Medium" | "Advanced";
  icon: LucideIcon;
  color: string;
  onClick?: () => void;
};

const difficultyColors = {
  Easy: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400",
  Advanced: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
};

export function ExerciseCard({
  title,
  description,
  duration,
  difficulty,
  icon: Icon,
  color,
  onClick,
}: ExerciseCardProps) {
  return (
    <button
      onClick={onClick}
      className="glass shadow-soft rounded-2xl p-6 hover:scale-[1.02] transition-all text-left w-full group"
    >
      <div className="flex items-start gap-4">
        <div className={cn("p-3 rounded-xl", color)}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {title}
            </h3>
            <span className={cn("text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap", difficultyColors[difficulty])}>
              {difficulty}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <svg
              className="w-4 h-4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>{duration}</span>
          </div>
        </div>
      </div>
    </button>
  );
}
