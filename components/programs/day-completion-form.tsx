"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { completeProgramDay } from "@/app/actions/program-actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface DayCompletionFormProps {
  progressId: string;
  dayNumber: number;
  programId: string;
  totalDays: number;
  onComplete?: () => void;
}

export function DayCompletionForm({
  progressId,
  dayNumber,
  programId,
  totalDays,
  onComplete,
}: DayCompletionFormProps) {
  const router = useRouter();
  const [moodRating, setMoodRating] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [timeSpent, setTimeSpent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!moodRating) {
      toast.error("Please rate your mood");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await completeProgramDay(
        progressId,
        dayNumber,
        notes || undefined,
        moodRating,
        timeSpent ? parseInt(timeSpent) : undefined
      );

      if (result.success) {
        if (result.isLastDay) {
          toast.success("Congratulations! You've completed the program!");
        } else {
          toast.success(`Day ${dayNumber} completed! Moving to day ${dayNumber + 1}`);
        }

        if (onComplete) {
          onComplete();
        }

        // Navigate based on completion
        if (result.isLastDay) {
          router.push(`/protected/programs/${programId}`);
        } else {
          router.push(`/protected/programs/${programId}/day/${dayNumber + 1}`);
        }
      }
    } catch (error) {
      console.error("Error completing day:", error);
      toast.error(error instanceof Error ? error.message : "Failed to complete day");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Complete Day {dayNumber}</CardTitle>
        <CardDescription>
          Reflect on your progress and mark this day as complete
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Mood Rating */}
        <div className="space-y-2">
          <Label>How are you feeling after today's activities?</Label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => setMoodRating(rating)}
                className={`
                  p-2 rounded-lg border-2 transition-all
                  ${
                    moodRating === rating
                      ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20"
                      : "border-gray-200 hover:border-yellow-300 dark:border-gray-700"
                  }
                `}
                title={`Rate ${rating} out of 5`}
              >
                <Star
                  className={`h-6 w-6 ${
                    moodRating && rating <= moodRating
                      ? "fill-yellow-500 text-yellow-500"
                      : "text-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            {moodRating === 1 && "Very difficult"}
            {moodRating === 2 && "Somewhat difficult"}
            {moodRating === 3 && "Neutral"}
            {moodRating === 4 && "Pretty good"}
            {moodRating === 5 && "Excellent"}
          </p>
        </div>

        {/* Time Spent */}
        <div className="space-y-2">
          <Label htmlFor="time-spent">Time spent (minutes) - Optional</Label>
          <input
            id="time-spent"
            type="number"
            min="0"
            max="300"
            value={timeSpent}
            onChange={(e) => setTimeSpent(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="e.g., 30"
          />
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes">Notes or reflections - Optional</Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How did today's activities go? What did you learn? Any challenges or insights?"
            rows={4}
            maxLength={1000}
          />
          <p className="text-xs text-muted-foreground">
            {notes.length}/1000 characters
          </p>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting || !moodRating}
          className="w-full"
          size="lg"
        >
          {isSubmitting
            ? "Completing..."
            : dayNumber === totalDays
            ? "Complete Program"
            : "Complete Day & Continue"}
        </Button>

        {!moodRating && (
          <p className="text-sm text-muted-foreground text-center">
            Please rate your mood to continue
          </p>
        )}
      </CardContent>
    </Card>
  );
}
