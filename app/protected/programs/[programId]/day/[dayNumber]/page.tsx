import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import {
  getProgramWithDays,
  getUserProgramProgress,
  getProgramDay,
} from "@/app/actions/program-actions";
import { getProgramDayJournalEntries } from "@/app/actions/journal-actions";
import { getProgramDayExerciseCompletions } from "@/app/actions/exercise-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ProgramActivityCard } from "@/components/programs/program-activity-card";
import { DayCompletionForm } from "@/components/programs/day-completion-form";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Target,
} from "lucide-react";

interface PageProps {
  params: Promise<{
    programId: string;
    dayNumber: string;
  }>;
}

async function DayContent({
  programId,
  dayNumber,
}: {
  programId: string;
  dayNumber: number;
}) {
  const [program, userProgress, day, journalEntriesResult, exerciseCompletionsResult] = await Promise.all([
    getProgramWithDays(programId),
    getUserProgramProgress(programId),
    getProgramDay(programId, dayNumber),
    getProgramDayJournalEntries(programId, dayNumber),
    getProgramDayExerciseCompletions(programId, dayNumber),
  ]);

  const journalEntries = journalEntriesResult.data || [];
  const exerciseCompletions = exerciseCompletionsResult.data || [];

  // Validations
  if (!program || !day) {
    notFound();
  }

  if (!userProgress) {
    // Not enrolled, redirect to program page
    redirect(`/protected/programs/${programId}`);
  }

  // Check if day is accessible
  if (dayNumber > userProgress.current_day) {
    // Day is locked
    redirect(`/protected/programs/${programId}`);
  }

  const isDayCompleted = userProgress.completions?.some(
    (c: { day_number: number }) => c.day_number === dayNumber
  );

  const previousDay = dayNumber > 1 ? dayNumber - 1 : null;
  const nextDay = dayNumber < program.duration_days ? dayNumber + 1 : null;
  const nextDayAvailable = nextDay && nextDay <= userProgress.current_day;

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/protected/programs" className="hover:text-foreground">
          Programs
        </Link>
        <span>/</span>
        <Link
          href={`/protected/programs/${programId}`}
          className="hover:text-foreground"
        >
          {program.name}
        </Link>
        <span>/</span>
        <span className="text-foreground">Day {dayNumber}</span>
      </nav>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <Badge>Day {dayNumber} of {program.duration_days}</Badge>
              {isDayCompleted && (
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Completed
                </Badge>
              )}
            </div>
            <h1 className="text-4xl font-bold">{day.title}</h1>
            <p className="text-xl text-muted-foreground">{day.description}</p>
          </div>
        </div>
      </div>

      {/* Learning Objectives */}
      {day.content?.learning_objectives &&
        day.content.learning_objectives.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Today's Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {day.content.learning_objectives.map((objective: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

      {/* Activities */}
      {day.content?.activities && day.content.activities.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Activities</h2>
          <div className="space-y-6">
            {day.content.activities.map((activity: any, index: number) => {
              // Check if this journaling activity has been completed
              const isJournalingCompleted =
                activity.type === "journaling" &&
                journalEntries.some(
                  (entry) =>
                    entry.activity_index === index &&
                    entry.completed_for_program === true
                );

              // Check if this exercise activity has been completed
              const isExerciseCompleted =
                activity.type === "exercise" &&
                exerciseCompletions.some(
                  (completion) =>
                    completion.activity_index === index &&
                    completion.completed_for_program === true
                );

              const isCompleted = isJournalingCompleted || isExerciseCompleted;

              return (
                <ProgramActivityCard
                  key={index}
                  activity={activity}
                  activityIndex={index}
                  programId={programId}
                  dayNumber={dayNumber}
                  programName={program.name}
                  dayTitle={day.title}
                  isCompleted={isCompleted}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Tips */}
      {day.content?.tips && day.content.tips.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Tips for Success
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {day.content.tips.map((tip: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">💡</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Homework */}
      {day.content?.homework && (
        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
          <CardHeader>
            <CardTitle>Homework</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{day.content.homework}</p>
          </CardContent>
        </Card>
      )}

      {/* Completion Form */}
      {!isDayCompleted && (
        <DayCompletionForm
          progressId={userProgress.id}
          dayNumber={dayNumber}
          programId={programId}
          totalDays={program.duration_days}
        />
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-8 border-t">
        {previousDay ? (
          <Link href={`/protected/programs/${programId}/day/${previousDay}`}>
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Day {previousDay}
            </Button>
          </Link>
        ) : (
          <div />
        )}

        {isDayCompleted && nextDayAvailable ? (
          <Link href={`/protected/programs/${programId}/day/${nextDay}`}>
            <Button className="gap-2">
              Day {nextDay}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        ) : (
          <Link href={`/protected/programs/${programId}`}>
            <Button variant="outline">Back to Program</Button>
          </Link>
        )}
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-4 w-64" />
      <div className="space-y-4">
        <Skeleton className="h-12 w-96" />
        <Skeleton className="h-6 w-full max-w-2xl" />
      </div>
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}

export default async function ProgramDayPage({ params }: PageProps) {
  const { programId, dayNumber: dayNumberStr } = await params;
  const dayNumber = parseInt(dayNumberStr);

  if (isNaN(dayNumber) || dayNumber < 1) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <Suspense fallback={<LoadingSkeleton />}>
        <DayContent programId={programId} dayNumber={dayNumber} />
      </Suspense>
    </div>
  );
}
