import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getProgramWithDays,
  getUserProgramProgress,
} from "@/app/actions/program-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ProgramProgressTracker } from "@/components/programs/program-progress-tracker";
import { ProgramStatusButton } from "@/components/programs/program-status-button";
import { EnrollButton } from "../enroll-button";
import { ArrowLeft, Clock, TrendingUp, CheckCircle, Lock } from "lucide-react";

interface PageProps {
  params: Promise<{
    programId: string;
  }>;
}

async function ProgramContent({ programId }: { programId: string }) {
  const [program, userProgress] = await Promise.all([
    getProgramWithDays(programId),
    getUserProgramProgress(programId).catch(() => null),
  ]);

  if (!program) {
    notFound();
  }

  const isEnrolled = !!userProgress;
  const isCompleted = userProgress?.status === "completed";

  const categoryColors: Record<string, string> = {
    anxiety: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    gratitude: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    cbt: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    sleep: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
    stress: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    depression: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
    general: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  };

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link href="/protected/programs">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Programs
        </Button>
      </Link>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <Badge className={categoryColors[program.category]}>
                {program.category.charAt(0).toUpperCase() + program.category.slice(1)}
              </Badge>
              <Badge variant="outline">{program.difficulty_level}</Badge>
            </div>
            <h1 className="text-4xl font-bold">{program.name}</h1>
            <p className="text-xl text-muted-foreground">{program.description}</p>
          </div>

          <div className="flex flex-col items-end gap-2">
            {isCompleted && (
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-lg px-4 py-2">
                <CheckCircle className="h-5 w-5 mr-2" />
                Completed
              </Badge>
            )}
            {isEnrolled && userProgress && (
              <ProgramStatusButton
                progressId={userProgress.id}
                currentStatus={userProgress.status}
                programName={program.name}
              />
            )}
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{program.duration_days} days</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            <span>{program.difficulty_level} level</span>
          </div>
        </div>
      </div>

      {/* Progress Tracker (if enrolled) */}
      {isEnrolled && userProgress && (
        <ProgramProgressTracker
          program={program}
          progress={userProgress}
          completions={userProgress.completions || []}
        />
      )}

      {/* About Section */}
      {program.long_description && (
        <Card>
          <CardHeader>
            <CardTitle>About This Program</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {program.long_description}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Days Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Program Schedule</CardTitle>
          <CardDescription>
            {program.duration_days} days of guided activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {program.days?.map((day, index) => {
              const isDayCompleted = userProgress?.completions?.some(
                (c: { day_number: number }) => c.day_number === day.day_number
              );
              const isDayAvailable = !isEnrolled || day.day_number <= (userProgress?.current_day || 1);
              const isCurrent = day.day_number === userProgress?.current_day;

              return (
                <Link
                  key={day.id}
                  href={
                    isEnrolled && isDayAvailable
                      ? `/protected/programs/${program.id}/day/${day.day_number}`
                      : "#"
                  }
                  className={`
                    block p-4 rounded-lg border-2 transition-all
                    ${
                      isDayCompleted
                        ? "bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-900"
                        : isCurrent
                        ? "bg-primary/5 border-primary"
                        : isDayAvailable
                        ? "hover:bg-gray-50 border-gray-200 dark:hover:bg-gray-900 dark:border-gray-800"
                        : "bg-gray-50 border-gray-200 dark:bg-gray-900 dark:border-gray-800 opacity-60"
                    }
                    ${!isEnrolled || !isDayAvailable ? "cursor-default" : "cursor-pointer"}
                  `}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div
                        className={`
                        flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm
                        ${
                          isDayCompleted
                            ? "bg-green-500 text-white"
                            : isCurrent
                            ? "bg-primary text-primary-foreground"
                            : "bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                        }
                      `}
                      >
                        {isDayCompleted ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : !isDayAvailable ? (
                          <Lock className="h-4 w-4" />
                        ) : (
                          day.day_number
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">
                          Day {day.day_number}: {day.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {day.description}
                        </p>
                        {day.content?.activities && (
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-muted-foreground">
                              {day.content.activities.length} activities
                            </span>
                            {day.content.activities.some((a) => a.duration_minutes) && (
                              <>
                                <span className="text-xs text-muted-foreground">•</span>
                                <span className="text-xs text-muted-foreground">
                                  ~
                                  {day.content.activities.reduce(
                                    (total, a) => total + (a.duration_minutes || 0),
                                    0
                                  )}{" "}
                                  min
                                </span>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    {isCurrent && (
                      <Badge>Current</Badge>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Enroll Button */}
      {!isEnrolled && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-semibold">Ready to start?</h3>
              <p className="text-muted-foreground">
                Enroll in this program to begin your journey to better mental wellness.
              </p>
              <EnrollButton programId={program.id} programName={program.name} />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Continue Button */}
      {isEnrolled && !isCompleted && userProgress && (
        <div className="flex justify-center">
          <Link href={`/protected/programs/${program.id}/day/${userProgress.current_day}`}>
            <Button size="lg">
              Continue to Day {userProgress.current_day}
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-10 w-32" />
      <div className="space-y-4">
        <Skeleton className="h-12 w-96" />
        <Skeleton className="h-6 w-full max-w-2xl" />
      </div>
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { programId } = await params;

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <Suspense fallback={<LoadingSkeleton />}>
        <ProgramContent programId={programId} />
      </Suspense>
    </div>
  );
}
