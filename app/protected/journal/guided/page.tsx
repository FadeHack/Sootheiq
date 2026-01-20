import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { GuidedJournalEditor } from "@/components/journal/guided-journal-editor";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PageProps {
  searchParams: Promise<{
    programId?: string;
    dayNumber?: string;
    activityIndex?: string;
    prompt?: string;
    programName?: string;
    dayTitle?: string;
  }>;
}

export default async function GuidedJournalPage({ searchParams }: PageProps) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  const params = await searchParams;
  const programId = params.programId;
  const dayNumber = params.dayNumber ? parseInt(params.dayNumber) : undefined;
  const activityIndex = params.activityIndex ? parseInt(params.activityIndex) : undefined;
  const prompt = params.prompt;
  const programName = params.programName;
  const dayTitle = params.dayTitle;

  if (!programId || !dayNumber || !prompt) {
    return redirect("/protected/journal");
  }

  return (
    <div className="flex-1 w-full flex flex-col gap-6 px-4 py-6">
      <div className="flex items-center gap-4">
        <Link
          href={`/protected/programs/${programId}/day/${dayNumber}`}
        >
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to {dayTitle || `Day ${dayNumber}`}
          </Button>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto w-full space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{programName || "Program"}</span>
            <span>•</span>
            <span>{dayTitle || `Day ${dayNumber}`}</span>
          </div>
          <h1 className="text-3xl font-bold">Guided Journal</h1>
          <p className="text-muted-foreground">
            Complete this journal entry as part of your program activity
          </p>
        </div>

        <Suspense fallback={<div>Loading journal editor...</div>}>
          <GuidedJournalEditor
            userId={user.id}
            programId={programId}
            dayNumber={dayNumber}
            activityIndex={activityIndex}
            prompt={prompt}
            programName={programName}
            dayTitle={dayTitle}
          />
        </Suspense>
      </div>
    </div>
  );
}
