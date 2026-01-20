"use client";

import { useState, ReactNode, useEffect } from "react";
import { ArrowLeft, Wind, Hand, Brain, Flower2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ExerciseCard } from "@/components/exercises/exercise-card";
import { BreathingExercise } from "@/components/exercises/breathing-exercise";
import { GroundingExercise } from "@/components/exercises/grounding-exercise";
import { MuscleRelaxation } from "@/components/exercises/muscle-relaxation";

type ExerciseType = "library" | "breathing" | "grounding" | "muscle-relaxation";

interface ProgramContext {
  programId: string;
  dayNumber: number;
  activityIndex: number;
}

function ExercisesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {children}
      </div>
    </div>
  );
}

export default function ExercisesPage() {
  const searchParams = useSearchParams();
  const [currentView, setCurrentView] = useState<ExerciseType>("library");
  const [programContext, setProgramContext] = useState<ProgramContext | null>(null);

  // Extract program context from URL params
  useEffect(() => {
    const type = searchParams.get("type") as ExerciseType | null;
    const programId = searchParams.get("programId");
    const dayNumber = searchParams.get("dayNumber");
    const activityIndex = searchParams.get("activityIndex");

    if (type && ["breathing", "grounding", "muscle-relaxation"].includes(type)) {
      setCurrentView(type);
    }

    if (programId && dayNumber && activityIndex) {
      setProgramContext({
        programId,
        dayNumber: parseInt(dayNumber),
        activityIndex: parseInt(activityIndex),
      });
    }
  }, [searchParams]);

  const handleBack = () => {
    if (programContext) {
      // Redirect back to program day
      window.location.href = `/protected/programs/${programContext.programId}/day/${programContext.dayNumber}`;
    } else {
      setCurrentView("library");
    }
  };

  if (currentView === "breathing") {
    return (
      <ExercisesLayout>
        <div className="mb-8">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {programContext ? "Back to Program" : "Back to Exercise Library"}
          </button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Breathing Exercises
          </h1>
        </div>
        <BreathingExercise programContext={programContext} />
      </ExercisesLayout>
    );
  }

  if (currentView === "grounding") {
    return (
      <ExercisesLayout>
        <GroundingExercise onBack={handleBack} programContext={programContext} />
      </ExercisesLayout>
    );
  }

  if (currentView === "muscle-relaxation") {
    return (
      <ExercisesLayout>
        <MuscleRelaxation onBack={handleBack} programContext={programContext} />
      </ExercisesLayout>
    );
  }

  // Library view
  return (
    <ExercisesLayout>
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/protected"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
            <Flower2 className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              Wellness Exercises
            </h1>
            <p className="text-lg text-muted-foreground mt-1">
              Guided exercises to calm your mind and relax your body
            </p>
          </div>
        </div>
      </div>

      {/* Exercise Categories */}
      <div className="space-y-8">
        {/* Breathing Exercises */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Wind className="w-6 h-6 text-teal-500" />
            Breathing Exercises
          </h2>
          <div className="grid gap-4">
            <ExerciseCard
              title="Guided Breathing Techniques"
              description="Practice 4 different breathing techniques including Box Breathing, 4-7-8, and more with visual guidance"
              duration="5-10 min"
              difficulty="Easy"
              icon={Wind}
              color="bg-gradient-to-br from-teal-500 to-cyan-500"
              onClick={() => setCurrentView("breathing")}
            />
          </div>
        </div>

        {/* Grounding Exercises */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Hand className="w-6 h-6 text-purple-500" />
            Grounding Techniques
          </h2>
          <div className="grid gap-4">
            <ExerciseCard
              title="5-4-3-2-1 Grounding"
              description="Use your five senses to anchor yourself in the present moment and reduce anxiety"
              duration="3-5 min"
              difficulty="Easy"
              icon={Hand}
              color="bg-gradient-to-br from-purple-500 to-pink-500"
              onClick={() => setCurrentView("grounding")}
            />
          </div>
        </div>

        {/* Relaxation Exercises */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Brain className="w-6 h-6 text-blue-500" />
            Muscle Relaxation
          </h2>
          <div className="grid gap-4">
            <ExerciseCard
              title="Progressive Muscle Relaxation"
              description="Systematically tense and relax muscle groups to release physical tension and stress"
              duration="10-15 min"
              difficulty="Easy"
              icon={Brain}
              color="bg-gradient-to-br from-blue-500 to-indigo-500"
              onClick={() => setCurrentView("muscle-relaxation")}
            />
          </div>
        </div>
      </div>

      {/* General Tips */}
      <div className="mt-8 glass shadow-soft rounded-2xl p-6">
        <h2 className="text-lg font-bold mb-4">Tips for Best Results</h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <h3 className="font-semibold text-purple-600 dark:text-purple-400">
              Before You Begin
            </h3>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Find a quiet, comfortable space</li>
              <li>• Sit or lie down in a relaxed position</li>
              <li>• Turn off distractions and notifications</li>
              <li>• Wear comfortable, loose clothing</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-purple-600 dark:text-purple-400">
              During Practice
            </h3>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Focus on the present moment</li>
              <li>• Don't force anything - stay relaxed</li>
              <li>• It's okay if your mind wanders</li>
              <li>• Practice regularly for best results</li>
            </ul>
          </div>
        </div>
      </div>
    </ExercisesLayout>
  );
}
