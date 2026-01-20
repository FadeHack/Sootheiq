"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { DbProgram, DbUserProgramProgress } from "@/lib/types/database";
import { Clock, TrendingUp, CheckCircle2 } from "lucide-react";

interface ProgramCardProps {
  program: DbProgram;
  userProgress?: DbUserProgramProgress & {
    completions?: any[];
  };
  onEnroll?: () => void;
  isEnrolling?: boolean;
}

const categoryColors: Record<string, string> = {
  anxiety: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  gratitude: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  cbt: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  sleep: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  stress: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  depression: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  general: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
};

const difficultyIcons: Record<string, string> = {
  beginner: "⭐",
  intermediate: "⭐⭐",
  advanced: "⭐⭐⭐",
};

export function ProgramCard({
  program,
  userProgress,
  onEnroll,
  isEnrolling = false,
}: ProgramCardProps) {
  const isEnrolled = !!userProgress;
  const isCompleted = userProgress?.status === "completed";
  const isPaused = userProgress?.status === "paused";

  const completedDays = userProgress?.completions?.length || 0;
  const completionPercentage = isEnrolled
    ? Math.round((completedDays / program.duration_days) * 100)
    : 0;

  const categoryColor = categoryColors[program.category] || categoryColors.general;

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge className={categoryColor}>
            {program.category.charAt(0).toUpperCase() + program.category.slice(1)}
          </Badge>
          <span className="text-sm" title={`Difficulty: ${program.difficulty_level}`}>
            {difficultyIcons[program.difficulty_level]}
          </span>
        </div>

        <CardTitle className="text-xl">{program.name}</CardTitle>
        <CardDescription className="line-clamp-2">
          {program.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{program.duration_days} days</span>
          </div>

          {isEnrolled && (
            <div className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              <span>{completionPercentage}% complete</span>
            </div>
          )}
        </div>

        {isEnrolled && (
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">
                Day {userProgress.current_day} of {program.duration_days}
              </span>
              <span className="font-medium">{completedDays} completed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        )}

        {isCompleted && (
          <div className="mt-4 flex items-center gap-2 text-green-600 dark:text-green-400">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-medium">Completed!</span>
          </div>
        )}

        {isPaused && (
          <div className="mt-4">
            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
              Paused
            </Badge>
          </div>
        )}
      </CardContent>

      <CardFooter>
        {!isEnrolled ? (
          <div className="w-full space-y-2">
            {onEnroll && (
              <Button
                onClick={onEnroll}
                disabled={isEnrolling}
                className="w-full"
              >
                {isEnrolling ? "Enrolling..." : "Start Program"}
              </Button>
            )}
            <Link href={`/protected/programs/${program.id}`} className="block">
              <Button variant={onEnroll ? "outline" : "default"} className="w-full">
                {onEnroll ? "Learn More" : "View Program"}
              </Button>
            </Link>
          </div>
        ) : isCompleted ? (
          <Link href={`/protected/programs/${program.id}`} className="w-full">
            <Button variant="outline" className="w-full">
              Review Program
            </Button>
          </Link>
        ) : (
          <Link
            href={`/protected/programs/${program.id}/day/${userProgress.current_day}`}
            className="w-full"
          >
            <Button className="w-full">
              {isPaused ? "Resume" : "Continue"} - Day {userProgress.current_day}
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
