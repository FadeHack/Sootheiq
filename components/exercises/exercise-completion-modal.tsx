"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star } from "lucide-react";
import { logExerciseCompletion, ExerciseType } from "@/app/actions/exercise-actions";
import { toast } from "sonner";

interface ExerciseCompletionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  exerciseType: ExerciseType;
  exerciseName: string;
  durationSeconds?: number;
  programContext?: {
    programId: string;
    dayNumber: number;
    activityIndex: number;
  } | null;
}

export function ExerciseCompletionModal({
  open,
  onOpenChange,
  exerciseType,
  exerciseName,
  durationSeconds,
  programContext,
}: ExerciseCompletionModalProps) {
  const [moodBefore, setMoodBefore] = useState<number | null>(null);
  const [moodAfter, setMoodAfter] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const result = await logExerciseCompletion(
        exerciseType,
        exerciseName,
        durationSeconds || null,
        moodBefore,
        moodAfter,
        notes || null,
        programContext || undefined
      );

      if (result.success) {
        toast.success("Exercise Completed!", {
          description: `Great job completing the ${exerciseName} exercise.`,
        });

        // Reset form
        setMoodBefore(null);
        setMoodAfter(null);
        setNotes("");
        onOpenChange(false);

        // If this was a program exercise, redirect back to program
        if (programContext) {
          setTimeout(() => {
            window.location.href = `/protected/programs/${programContext.programId}/day/${programContext.dayNumber}`;
          }, 1500);
        }
      } else {
        toast.error("Error", {
          description: result.error || "Failed to log exercise completion",
        });
      }
    } catch (error) {
      console.error("Error submitting exercise completion:", error);
      toast.error("Error", {
        description: "An unexpected error occurred",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStarRating = (
    label: string,
    value: number | null,
    onChange: (value: number) => void
  ) => {
    return (
      <div className="space-y-2">
        <Label>{label}</Label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              className="transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-purple-500 rounded"
            >
              <Star
                className={`w-8 h-8 ${
                  value && star <= value
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            </button>
          ))}
        </div>
        {value && (
          <p className="text-sm text-muted-foreground">
            {value === 1 && "Very Low"}
            {value === 2 && "Low"}
            {value === 3 && "Neutral"}
            {value === 4 && "Good"}
            {value === 5 && "Excellent"}
          </p>
        )}
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Complete Exercise</DialogTitle>
          <DialogDescription>
            How did you feel before and after the {exerciseName} exercise?
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {renderStarRating("How did you feel before?", moodBefore, setMoodBefore)}
          {renderStarRating("How do you feel now?", moodAfter, setMoodAfter)}

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any thoughts or observations about this exercise?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Skip
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save Completion"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
