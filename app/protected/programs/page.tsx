import { Suspense } from "react";
import { getAvailablePrograms, getUserPrograms, enrollInProgram } from "@/app/actions/program-actions";
import { ProgramCard } from "@/components/programs/program-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Heart, Brain, Moon, Zap, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EnrollButton } from "./enroll-button";

const categoryInfo = {
  all: { label: "All Programs", icon: BookOpen },
  anxiety: { label: "Anxiety", icon: Zap },
  gratitude: { label: "Gratitude", icon: Heart },
  cbt: { label: "CBT", icon: Brain },
  sleep: { label: "Sleep", icon: Moon },
  stress: { label: "Stress", icon: Zap },
};

export const metadata = {
  title: "Guided Programs | SootheIQ",
  description: "Browse and enroll in therapeutic programs designed to support your mental wellness journey.",
};

async function ProgramsContent() {
  const [allPrograms, userPrograms] = await Promise.all([
    getAvailablePrograms(),
    getUserPrograms().catch(() => []),
  ]);

  // Create a map of program IDs to user progress
  const progressMap = new Map(
    userPrograms.map((up) => [up.program_id, up])
  );

  const enrolledPrograms = allPrograms.filter((p) => progressMap.has(p.id));
  const availablePrograms = allPrograms.filter((p) => !progressMap.has(p.id));

  const programsByCategory = (category: string) => {
    const programs = category === "all" ? allPrograms : allPrograms.filter((p) => p.category === category);
    return programs;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <Link
          href="/protected"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold">Guided Programs</h1>
        <p className="text-muted-foreground">
          Structured programs to help you build mental wellness skills step by step.
        </p>
      </div>

      {/* My Programs Section */}
      {enrolledPrograms.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">My Programs</h2>
            <span className="text-sm text-muted-foreground">
              {enrolledPrograms.length} enrolled
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledPrograms.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                userProgress={progressMap.get(program.id)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Browse Programs Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          {enrolledPrograms.length > 0 ? "Browse More Programs" : "Available Programs"}
        </h2>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
            {Object.entries(categoryInfo).map(([key, { label, icon: Icon }]) => (
              <TabsTrigger key={key} value={key} className="gap-2">
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.keys(categoryInfo).map((category) => (
            <TabsContent key={category} value={category} className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {programsByCategory(category).map((program) => {
                  const userProgress = progressMap.get(program.id);
                  const isEnrolled = !!userProgress;

                  return (
                    <ProgramCard
                      key={program.id}
                      program={program}
                      userProgress={userProgress}
                      onEnroll={
                        !isEnrolled
                          ? undefined
                          : undefined
                      }
                    />
                  );
                })}
              </div>

              {programsByCategory(category).length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">
                    No programs available in this category yet.
                  </p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Empty State */}
      {allPrograms.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Programs Available</h3>
          <p className="text-muted-foreground">
            Check back soon for guided therapeutic programs.
          </p>
        </div>
      )}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-5 w-96" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} className="h-80 w-full" />
        ))}
      </div>
    </div>
  );
}

export default function ProgramsPage() {
  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <Suspense fallback={<LoadingSkeleton />}>
        <ProgramsContent />
      </Suspense>
    </div>
  );
}
