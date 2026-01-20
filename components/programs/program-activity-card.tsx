"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ProgramActivity } from "@/lib/types/database";
import {
  BookOpen,
  Dumbbell,
  PenTool,
  Lightbulb,
  Video,
  Brain,
  Clock,
  ExternalLink,
} from "lucide-react";
import { ProgramActivityStatus } from "./program-activity-status";

interface ProgramActivityCardProps {
  activity: ProgramActivity;
  activityIndex: number;
  programId?: string;
  dayNumber?: number;
  programName?: string;
  dayTitle?: string;
  isCompleted?: boolean;
}

const activityIcons = {
  reading: BookOpen,
  exercise: Dumbbell,
  journaling: PenTool,
  reflection: Lightbulb,
  video: Video,
  meditation: Brain,
};

const activityColors = {
  reading: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  exercise: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  journaling: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  reflection: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  video: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  meditation: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
};

export function ProgramActivityCard({
  activity,
  activityIndex,
  programId,
  dayNumber,
  programName,
  dayTitle,
  isCompleted = false,
}: ProgramActivityCardProps) {
  const Icon = activityIcons[activity.type];
  const colorClass = activityColors[activity.type];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className={`p-2 rounded-lg ${colorClass}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-muted-foreground">
                  Activity {activityIndex + 1}
                </span>
                {activity.duration_minutes && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{activity.duration_minutes} min</span>
                  </div>
                )}
              </div>
              <CardTitle className="text-lg">{activity.title}</CardTitle>
              <CardDescription className="mt-1">
                {activity.description}
              </CardDescription>
            </div>
          </div>
          {(activity.type === "journaling" || activity.type === "exercise") && (
            <ProgramActivityStatus isCompleted={isCompleted} />
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Reading Content */}
        {activity.type === "reading" && activity.content && (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <div className="whitespace-pre-line text-sm leading-relaxed">
              {activity.content}
            </div>
          </div>
        )}

        {/* Exercise Activity */}
        {activity.type === "exercise" && activity.exercise_type && (
          <div className="space-y-3">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">
                This activity uses the {activity.exercise_type.replace("-", " ")} exercise
                from your toolkit.
              </p>
              {programId && dayNumber ? (
                <Link
                  href={`/protected/exercises?type=${activity.exercise_type}&programId=${programId}&dayNumber=${dayNumber}&activityIndex=${activityIndex}`}
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    Open Exercise
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <Link href={`/protected/exercises?type=${activity.exercise_type}`}>
                  <Button variant="outline" size="sm" className="gap-2">
                    Open Exercise
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Journaling Prompt */}
        {activity.type === "journaling" && activity.journal_prompt && (
          <div className="bg-muted p-4 rounded-lg space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <PenTool className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Journal Prompt</span>
              </div>
              <p className="text-sm italic text-muted-foreground leading-relaxed">
                {activity.journal_prompt}
              </p>
            </div>
            {programId && dayNumber ? (
              <Link
                href={`/protected/journal/guided?programId=${programId}&dayNumber=${dayNumber}&activityIndex=${activityIndex}&prompt=${encodeURIComponent(activity.journal_prompt)}${programName ? `&programName=${encodeURIComponent(programName)}` : ""}${dayTitle ? `&dayTitle=${encodeURIComponent(dayTitle)}` : ""}`}
              >
                <Button variant="outline" size="sm" className="gap-2 w-full sm:w-auto">
                  Open Journal
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <Link href="/protected/journal">
                <Button variant="outline" size="sm" className="gap-2 w-full sm:w-auto">
                  Open Journal
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
        )}

        {/* Reflection Activity */}
        {activity.type === "reflection" && (
          <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-lg border border-amber-200 dark:border-amber-900">
            <div className="flex items-start gap-2">
              <Lightbulb className="h-5 w-5 text-amber-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                  Take time to reflect
                </p>
                <p className="text-sm text-amber-800 dark:text-amber-200 mt-1">
                  Pause and think about what you've learned. There's no right or wrong
                  way to reflect - just be honest with yourself.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Meditation Activity */}
        {activity.type === "meditation" && (
          <div className="bg-indigo-50 dark:bg-indigo-950/20 p-4 rounded-lg border border-indigo-200 dark:border-indigo-900">
            <div className="flex items-start gap-2">
              <Brain className="h-5 w-5 text-indigo-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-indigo-900 dark:text-indigo-100">
                  Meditation Practice
                </p>
                <p className="text-sm text-indigo-800 dark:text-indigo-200 mt-1">
                  Find a quiet space, set a timer for the suggested duration, and follow
                  the meditation guidance.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Video Content */}
        {activity.type === "video" && (
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Video content will be available here. For now, refer to the description
              above for guidance on this activity.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
