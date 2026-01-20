"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, CheckCircle2, ArrowLeft } from "lucide-react";
import { ExerciseCompletionModal } from "./exercise-completion-modal";

type MuscleRelaxationProps = {
  onBack: () => void;
  programContext?: {
    programId: string;
    dayNumber: number;
    activityIndex: number;
  } | null;
};

const MUSCLE_GROUPS = [
  { name: "Hands & Arms", instruction: "Make tight fists with both hands", duration: 5 },
  { name: "Upper Arms", instruction: "Bend your arms and tense your biceps", duration: 5 },
  { name: "Shoulders", instruction: "Raise your shoulders up toward your ears", duration: 5 },
  { name: "Face", instruction: "Scrunch your facial muscles tightly", duration: 5 },
  { name: "Chest & Back", instruction: "Take a deep breath and hold it", duration: 5 },
  { name: "Stomach", instruction: "Tighten your abdominal muscles", duration: 5 },
  { name: "Thighs", instruction: "Squeeze your thighs together tightly", duration: 5 },
  { name: "Calves", instruction: "Point your toes upward toward your head", duration: 5 },
  { name: "Feet", instruction: "Curl your toes downward", duration: 5 },
];

type Phase = "tense" | "relax" | "rest";

export function MuscleRelaxation({ onBack, programContext }: MuscleRelaxationProps) {
  const [currentGroup, setCurrentGroup] = useState(0);
  const [phase, setPhase] = useState<Phase>("tense");
  const [secondsLeft, setSecondsLeft] = useState(5);
  const [isActive, setIsActive] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [exerciseStartTime] = useState<number>(Date.now());

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && secondsLeft === 0) {
      if (phase === "tense") {
        setPhase("relax");
        setSecondsLeft(10);
      } else if (phase === "relax") {
        if (currentGroup < MUSCLE_GROUPS.length - 1) {
          setPhase("rest");
          setSecondsLeft(3);
        } else {
          setCompleted(true);
          setIsActive(false);
        }
      } else if (phase === "rest") {
        setCurrentGroup(currentGroup + 1);
        setPhase("tense");
        setSecondsLeft(5);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, secondsLeft, phase, currentGroup]);

  const reset = () => {
    setIsActive(false);
    setCurrentGroup(0);
    setPhase("tense");
    setSecondsLeft(5);
    setCompleted(false);
  };

  const toggleActive = () => {
    setIsActive(!isActive);
  };

  const handleComplete = () => {
    setShowCompletionModal(true);
  };

  const exerciseDuration = Math.floor((Date.now() - exerciseStartTime) / 1000);

  if (completed) {
    return (
      <div className="space-y-6">
        <Button onClick={onBack} variant="ghost" className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Exercises
        </Button>

        <div className="glass shadow-soft rounded-2xl p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Session Complete!</h2>
          <p className="text-muted-foreground mb-6">
            You've completed the full body progressive muscle relaxation. Notice
            how relaxed your body feels.
          </p>
          <div className="flex gap-3 justify-center">
            <Button
              onClick={handleComplete}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Mark as Complete
            </Button>
            <Button onClick={reset} variant="outline">
              Practice Again
            </Button>
            <Button onClick={onBack} variant="outline">
              Choose Another Exercise
            </Button>
          </div>
        </div>

        {/* Completion Modal */}
        <ExerciseCompletionModal
          open={showCompletionModal}
          onOpenChange={(open) => {
            setShowCompletionModal(open);
            if (!open) {
              reset();
            }
          }}
          exerciseType="muscle-relaxation"
          exerciseName="Progressive Muscle Relaxation"
          durationSeconds={exerciseDuration}
          programContext={programContext}
        />
      </div>
    );
  }

  const group = MUSCLE_GROUPS[currentGroup];
  const phaseText = phase === "tense" ? "Tense" : phase === "relax" ? "Release & Relax" : "Rest";
  const phaseColor =
    phase === "tense"
      ? "from-orange-500 to-red-500"
      : phase === "relax"
      ? "from-blue-500 to-cyan-500"
      : "from-green-500 to-teal-500";

  return (
    <div className="space-y-6">
      <Button onClick={onBack} variant="ghost" className="gap-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Exercises
      </Button>

      <div className="glass shadow-soft rounded-2xl p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Progressive Muscle Relaxation</h2>
          <p className="text-muted-foreground">
            Release tension by systematically tensing and relaxing muscle groups
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>Progress</span>
            <span>
              {currentGroup + 1} / {MUSCLE_GROUPS.length}
            </span>
          </div>
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
              style={{
                width: `${((currentGroup + 1) / MUSCLE_GROUPS.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Current Exercise */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <h3 className="text-xl font-semibold mb-2">{group.name}</h3>
            <p className="text-muted-foreground">{group.instruction}</p>
          </div>

          <div
            className={`inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br ${phaseColor} text-white mb-4 transition-all ${
              isActive ? "scale-110" : "scale-100"
            }`}
          >
            <div className="text-center">
              <div className="text-4xl font-bold">{secondsLeft}</div>
              <div className="text-sm">{phaseText}</div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            {phase === "tense" && "Hold the tension"}
            {phase === "relax" && "Let go completely and feel the relaxation"}
            {phase === "rest" && "Take a moment to notice the difference"}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <Button
            onClick={toggleActive}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8"
          >
            {isActive ? (
              <>
                <Pause className="w-5 h-5 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" />
                {currentGroup === 0 && phase === "tense" ? "Start" : "Resume"}
              </>
            )}
          </Button>

          <Button onClick={reset} variant="outline" size="lg" className="border-2">
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {/* Instructions */}
      <div className="glass shadow-soft rounded-2xl p-6">
        <h3 className="font-bold mb-3">How It Works</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">Tense (5 seconds):</strong> Tighten
            the muscle group as much as you comfortably can
          </p>
          <p>
            <strong className="text-foreground">Relax (10 seconds):</strong> Release
            all tension suddenly and completely
          </p>
          <p>
            <strong className="text-foreground">Rest (3 seconds):</strong> Notice
            the difference between tension and relaxation
          </p>
        </div>
      </div>
    </div>
  );
}
