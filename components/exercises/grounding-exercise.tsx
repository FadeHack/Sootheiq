"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, ArrowLeft } from "lucide-react";
import { ExerciseCompletionModal } from "./exercise-completion-modal";

type GroundingExerciseProps = {
  onBack: () => void;
  programContext?: {
    programId: string;
    dayNumber: number;
    activityIndex: number;
  } | null;
};

const FIVE_SENSES_STEPS = [
  {
    sense: "See",
    prompt: "Name 5 things you can see around you",
    count: 5,
    color: "from-blue-500 to-cyan-500",
  },
  {
    sense: "Touch",
    prompt: "Name 4 things you can touch",
    count: 4,
    color: "from-purple-500 to-pink-500",
  },
  {
    sense: "Hear",
    prompt: "Name 3 things you can hear",
    count: 3,
    color: "from-green-500 to-teal-500",
  },
  {
    sense: "Smell",
    prompt: "Name 2 things you can smell",
    count: 2,
    color: "from-orange-500 to-yellow-500",
  },
  {
    sense: "Taste",
    prompt: "Name 1 thing you can taste",
    count: 1,
    color: "from-pink-500 to-rose-500",
  },
];

export function GroundingExercise({ onBack, programContext }: GroundingExerciseProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [exerciseStartTime] = useState<number>(Date.now());

  const handleNext = () => {
    if (currentStep < FIVE_SENSES_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setCompleted(false);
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
          <h2 className="text-2xl font-bold mb-2">Well Done!</h2>
          <p className="text-muted-foreground mb-6">
            You've completed the 5-4-3-2-1 grounding exercise. Take a moment to
            notice how you feel.
          </p>
          <div className="flex gap-3 justify-center">
            <Button
              onClick={handleComplete}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Mark as Complete
            </Button>
            <Button onClick={handleReset} variant="outline">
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
              handleReset();
            }
          }}
          exerciseType="grounding"
          exerciseName="5-4-3-2-1 Grounding"
          durationSeconds={exerciseDuration}
          programContext={programContext}
        />
      </div>
    );
  }

  const step = FIVE_SENSES_STEPS[currentStep];

  return (
    <div className="space-y-6">
      <Button onClick={onBack} variant="ghost" className="gap-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Exercises
      </Button>

      <div className="glass shadow-soft rounded-2xl p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">5-4-3-2-1 Grounding</h2>
          <p className="text-muted-foreground">
            Use your five senses to ground yourself in the present moment
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {FIVE_SENSES_STEPS.map((_, index) => (
            <div
              key={index}
              className={`h-2 flex-1 rounded-full transition-all ${
                index <= currentStep
                  ? "bg-gradient-to-r from-purple-500 to-pink-500"
                  : "bg-slate-200 dark:bg-slate-700"
              }`}
            />
          ))}
        </div>

        {/* Current Step */}
        <div className="text-center mb-8">
          <div
            className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${step.color} text-white text-2xl font-bold mb-4`}
          >
            {step.count}
          </div>
          <h3 className="text-xl font-semibold mb-2">{step.sense}</h3>
          <p className="text-lg text-muted-foreground">{step.prompt}</p>
        </div>

        {/* Instructions */}
        <div className="glass rounded-xl p-6 mb-6">
          <h4 className="font-semibold mb-3">Instructions:</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 fill-purple-500 text-purple-500" />
              <span>Take your time to identify each item</span>
            </li>
            <li className="flex items-start gap-2">
              <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 fill-purple-500 text-purple-500" />
              <span>Say them out loud or in your mind</span>
            </li>
            <li className="flex items-start gap-2">
              <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 fill-purple-500 text-purple-500" />
              <span>Focus on the details of each thing you notice</span>
            </li>
            <li className="flex items-start gap-2">
              <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 fill-purple-500 text-purple-500" />
              <span>When ready, click Continue to move to the next sense</span>
            </li>
          </ul>
        </div>

        {/* Action Button */}
        <Button
          onClick={handleNext}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
        >
          {currentStep < FIVE_SENSES_STEPS.length - 1
            ? "Continue"
            : "Complete Exercise"}
        </Button>
      </div>

      {/* About This Exercise */}
      <div className="glass shadow-soft rounded-2xl p-6">
        <h3 className="font-bold mb-3">About This Exercise</h3>
        <p className="text-sm text-muted-foreground mb-3">
          The 5-4-3-2-1 technique is a grounding exercise that uses your five
          senses to help you stay present and reduce anxiety or overwhelming
          feelings.
        </p>
        <p className="text-sm text-muted-foreground">
          This technique is particularly helpful during panic attacks, anxiety
          episodes, or when you feel disconnected from reality.
        </p>
      </div>
    </div>
  );
}
