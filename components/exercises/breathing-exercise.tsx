"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, Wind, Heart, Sparkles, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ExerciseCompletionModal } from "./exercise-completion-modal";

type BreathingTechnique = {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  pattern: {
    inhale: number;
    hold1?: number;
    exhale: number;
    hold2?: number;
  };
  cycles: number;
  benefits: string[];
};

const BREATHING_TECHNIQUES: BreathingTechnique[] = [
  {
    id: "box",
    name: "Box Breathing",
    description: "Equal counts for calm focus",
    icon: <Sparkles className="w-5 h-5" />,
    pattern: {
      inhale: 4,
      hold1: 4,
      exhale: 4,
      hold2: 4,
    },
    cycles: 4,
    benefits: ["Reduces stress", "Improves focus", "Calms nervous system"],
  },
  {
    id: "478",
    name: "4-7-8 Breathing",
    description: "Natural tranquilizer for the mind",
    icon: <Heart className="w-5 h-5" />,
    pattern: {
      inhale: 4,
      hold1: 7,
      exhale: 8,
    },
    cycles: 4,
    benefits: ["Promotes sleep", "Reduces anxiety", "Lowers blood pressure"],
  },
  {
    id: "calm",
    name: "Calm Breathing",
    description: "Simple and effective relaxation",
    icon: <Wind className="w-5 h-5" />,
    pattern: {
      inhale: 4,
      exhale: 6,
    },
    cycles: 5,
    benefits: ["Quick relaxation", "Easy to learn", "Portable technique"],
  },
  {
    id: "energize",
    name: "Energizing Breath",
    description: "Quick energy boost",
    icon: <Sparkles className="w-5 h-5" />,
    pattern: {
      inhale: 2,
      hold1: 2,
      exhale: 4,
    },
    cycles: 6,
    benefits: ["Increases energy", "Improves alertness", "Quick refresh"],
  },
];

type Phase = "inhale" | "hold1" | "exhale" | "hold2" | "complete";

interface BreathingExerciseProps {
  programContext?: {
    programId: string;
    dayNumber: number;
    activityIndex: number;
  } | null;
}

export function BreathingExercise({ programContext }: BreathingExerciseProps = {}) {
  const [selectedTechnique, setSelectedTechnique] = useState<BreathingTechnique>(
    BREATHING_TECHNIQUES[0]
  );
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<Phase>("inhale");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [totalCycles] = useState(selectedTechnique.cycles);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [exerciseDuration, setExerciseDuration] = useState(0);
  const [exerciseStartTime, setExerciseStartTime] = useState<number | null>(null);

  const getPhaseDetails = useCallback(
    (currentPhase: Phase) => {
      const { pattern } = selectedTechnique;
      switch (currentPhase) {
        case "inhale":
          return {
            label: "Breathe In",
            duration: pattern.inhale,
            color: "from-blue-400 to-cyan-400",
            scale: 1.3,
          };
        case "hold1":
          return {
            label: "Hold",
            duration: pattern.hold1 || 0,
            color: "from-purple-400 to-pink-400",
            scale: 1.3,
          };
        case "exhale":
          return {
            label: "Breathe Out",
            duration: pattern.exhale,
            color: "from-green-400 to-teal-400",
            scale: 0.7,
          };
        case "hold2":
          return {
            label: "Hold",
            duration: pattern.hold2 || 0,
            color: "from-orange-400 to-yellow-400",
            scale: 0.7,
          };
        case "complete":
          return {
            label: "Complete!",
            duration: 0,
            color: "from-purple-500 to-pink-500",
            scale: 1,
          };
      }
    },
    [selectedTechnique]
  );

  const getNextPhase = (currentPhase: Phase): Phase | null => {
    const { pattern } = selectedTechnique;
    switch (currentPhase) {
      case "inhale":
        return pattern.hold1 ? "hold1" : "exhale";
      case "hold1":
        return "exhale";
      case "exhale":
        return pattern.hold2 ? "hold2" : null;
      case "hold2":
        return null;
      default:
        return null;
    }
  };

  const startNewCycle = () => {
    setPhase("inhale");
    setSecondsLeft(selectedTechnique.pattern.inhale);
  };

  const reset = () => {
    setIsActive(false);
    setPhase("inhale");
    setSecondsLeft(selectedTechnique.pattern.inhale);
    setCurrentCycle(1);
    setExerciseStartTime(null);
    setExerciseDuration(0);
  };

  const toggleActive = () => {
    if (!isActive) {
      setSecondsLeft(getPhaseDetails(phase).duration);
      // Start timing the exercise
      if (exerciseStartTime === null) {
        setExerciseStartTime(Date.now());
      }
    }
    setIsActive(!isActive);
  };

  const handleComplete = () => {
    // Calculate total duration
    if (exerciseStartTime) {
      const duration = Math.floor((Date.now() - exerciseStartTime) / 1000);
      setExerciseDuration(duration);
    }
    setShowCompletionModal(true);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && secondsLeft === 0) {
      const nextPhase = getNextPhase(phase);

      if (nextPhase) {
        // Move to next phase in current cycle
        setPhase(nextPhase);
        setSecondsLeft(getPhaseDetails(nextPhase).duration);
      } else {
        // Cycle complete
        if (currentCycle < totalCycles) {
          // Start next cycle
          setCurrentCycle((prev) => prev + 1);
          startNewCycle();
        } else {
          // All cycles complete
          setPhase("complete");
          setIsActive(false);
        }
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, secondsLeft, phase, currentCycle, totalCycles, getPhaseDetails]);

  useEffect(() => {
    // Reset when technique changes
    reset();
  }, [selectedTechnique]);

  const currentPhaseDetails = getPhaseDetails(phase);
  const progress =
    phase !== "complete"
      ? ((currentPhaseDetails.duration - secondsLeft) /
          currentPhaseDetails.duration) *
        100
      : 100;

  return (
    <div className="space-y-6">
      {/* Technique Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {BREATHING_TECHNIQUES.map((technique) => (
          <button
            key={technique.id}
            onClick={() => setSelectedTechnique(technique)}
            disabled={isActive}
            className={cn(
              "p-4 rounded-xl border-2 transition-all text-left",
              selectedTechnique.id === technique.id
                ? "border-purple-500 bg-purple-500/10 scale-105"
                : "border-transparent bg-white/40 dark:bg-slate-800/40 hover:border-purple-300",
              isActive && "opacity-50 cursor-not-allowed"
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="text-purple-600 dark:text-purple-400">
                {technique.icon}
              </div>
              <h3 className="font-semibold text-sm">{technique.name}</h3>
            </div>
            <p className="text-xs text-muted-foreground">
              {technique.description}
            </p>
          </button>
        ))}
      </div>

      {/* Main Exercise Area */}
      <div className="glass shadow-soft rounded-2xl p-8">
        {/* Breathing Circle */}
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="relative">
            {/* Outer ring - progress indicator */}
            <svg className="w-72 h-72 -rotate-90">
              <circle
                cx="144"
                cy="144"
                r="136"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                className="text-slate-200 dark:text-slate-700"
              />
              <circle
                cx="144"
                cy="144"
                r="136"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 136}`}
                strokeDashoffset={`${
                  2 * Math.PI * 136 * (1 - progress / 100)
                }`}
                className="transition-all duration-1000 ease-linear"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" className="text-purple-500" stopColor="currentColor" />
                  <stop offset="100%" className="text-pink-500" stopColor="currentColor" />
                </linearGradient>
              </defs>
            </svg>

            {/* Breathing circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div
                className={cn(
                  "w-56 h-56 rounded-full transition-all duration-1000 ease-in-out",
                  `bg-gradient-to-br ${currentPhaseDetails.color}`,
                  "flex items-center justify-center shadow-2xl backdrop-blur-sm"
                )}
                style={{
                  transform: `scale(${isActive ? currentPhaseDetails.scale : 1})`,
                  opacity: isActive ? 0.9 : 0.7,
                }}
              >
                <div className="text-center text-white">
                  {phase !== "complete" ? (
                    <>
                      <p className="text-2xl font-bold mb-2">
                        {currentPhaseDetails.label}
                      </p>
                      <p className="text-6xl font-bold">{secondsLeft}</p>
                      <p className="text-sm mt-2 opacity-80">
                        Cycle {currentCycle} of {totalCycles}
                      </p>
                    </>
                  ) : (
                    <div>
                      <CheckCircle className="w-12 h-12 mx-auto mb-2" />
                      <p className="text-2xl font-bold">Complete!</p>
                      <p className="text-sm mt-1">Well done</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          {phase === "complete" ? (
            <>
              <Button
                onClick={handleComplete}
                size="lg"
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Mark as Complete
              </Button>
              <Button
                onClick={reset}
                variant="outline"
                size="lg"
                className="border-2"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Start Again
              </Button>
            </>
          ) : (
            <>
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
                    {currentCycle === 1 ? "Start" : "Resume"}
                  </>
                )}
              </Button>

              <Button
                onClick={reset}
                variant="outline"
                size="lg"
                className="border-2"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Benefits */}
      <div className="glass shadow-soft rounded-2xl p-6">
        <h3 className="font-bold mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-500" />
          Benefits of {selectedTechnique.name}
        </h3>
        <ul className="space-y-2">
          {selectedTechnique.benefits.map((benefit, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <span className="text-purple-500 mt-0.5">•</span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Completion Modal */}
      <ExerciseCompletionModal
        open={showCompletionModal}
        onOpenChange={(open) => {
          setShowCompletionModal(open);
          if (!open) {
            reset(); // Reset exercise when modal closes
          }
        }}
        exerciseType="breathing"
        exerciseName={selectedTechnique.name}
        durationSeconds={exerciseDuration}
        programContext={programContext}
      />
    </div>
  );
}
