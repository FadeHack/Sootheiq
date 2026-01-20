"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Lock } from "lucide-react";
import type { DbProgram, DbUserProgramProgress, DbProgramDayCompletion } from "@/lib/types/database";

interface ProgramProgressTrackerProps {
  program: DbProgram;
  progress: DbUserProgramProgress;
  completions: DbProgramDayCompletion[];
}

export function ProgramProgressTracker({
  program,
  progress,
  completions,
}: ProgramProgressTrackerProps) {
  const completedDays = completions.length;
  const completionPercentage = Math.round(
    (completedDays / program.duration_days) * 100
  );
  const daysRemaining = program.duration_days - completedDays;

  const isDayCompleted = (dayNumber: number) => {
    return completions.some((c) => c.day_number === dayNumber);
  };

  const isDayAvailable = (dayNumber: number) => {
    return dayNumber <= progress.current_day;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Your Progress</CardTitle>
            <CardDescription>
              {completedDays} of {program.duration_days} days completed
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary">
              {completionPercentage}%
            </div>
            <div className="text-sm text-muted-foreground">
              {daysRemaining} days left
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700">
            <div
              className="bg-primary h-3 rounded-full transition-all"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>

        {/* Status Badge */}
        <div className="mb-6">
          {progress.status === "completed" && (
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              <CheckCircle2 className="h-4 w-4 mr-1" />
              Program Completed
            </Badge>
          )}
          {progress.status === "active" && (
            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              In Progress - Day {progress.current_day}
            </Badge>
          )}
          {progress.status === "paused" && (
            <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
              Paused
            </Badge>
          )}
        </div>

        {/* Day Grid */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm">Days Overview</h4>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: program.duration_days }, (_, i) => i + 1).map(
              (dayNumber) => {
                const completed = isDayCompleted(dayNumber);
                const available = isDayAvailable(dayNumber);
                const isCurrent = dayNumber === progress.current_day;

                return (
                  <div
                    key={dayNumber}
                    className={`
                      aspect-square flex items-center justify-center rounded-lg border-2 text-sm font-medium
                      ${
                        completed
                          ? "bg-green-100 border-green-500 text-green-800 dark:bg-green-900 dark:border-green-500 dark:text-green-200"
                          : available
                          ? isCurrent
                            ? "bg-primary border-primary text-primary-foreground"
                            : "bg-gray-100 border-gray-300 text-gray-700 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300"
                          : "bg-gray-50 border-gray-200 text-gray-400 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-500"
                      }
                    `}
                    title={
                      completed
                        ? `Day ${dayNumber} - Completed`
                        : available
                        ? isCurrent
                          ? `Day ${dayNumber} - Current`
                          : `Day ${dayNumber} - Available`
                        : `Day ${dayNumber} - Locked`
                    }
                  >
                    {completed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : available ? (
                      <span>{dayNumber}</span>
                    ) : (
                      <Lock className="h-3 w-3" />
                    )}
                  </div>
                );
              }
            )}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
            <div className="flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3 text-green-600" />
              <span>Completed</span>
            </div>
            <div className="flex items-center gap-1">
              <Circle className="h-3 w-3 text-primary" />
              <span>Current</span>
            </div>
            <div className="flex items-center gap-1">
              <Lock className="h-3 w-3 text-gray-400" />
              <span>Locked</span>
            </div>
          </div>
        </div>

        {/* Recent Completions */}
        {completions.length > 0 && (
          <div className="mt-6 space-y-2">
            <h4 className="font-semibold text-sm">Recent Activity</h4>
            <div className="space-y-2">
              {completions
                .slice(-3)
                .reverse()
                .map((completion) => (
                  <div
                    key={completion.id}
                    className="flex items-center justify-between text-sm p-2 bg-gray-50 dark:bg-gray-800 rounded"
                  >
                    <span className="text-muted-foreground">
                      Day {completion.day_number}
                    </span>
                    <div className="flex items-center gap-2">
                      {completion.mood_rating && (
                        <span className="text-xs">
                          Mood: {completion.mood_rating}/5
                        </span>
                      )}
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
