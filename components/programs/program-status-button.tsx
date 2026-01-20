"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { pauseProgram, resumeProgram } from "@/app/actions/program-actions";
import { Pause, Play, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface ProgramStatusButtonProps {
  progressId: string;
  currentStatus: "active" | "paused" | "completed" | "abandoned";
  programName: string;
}

export function ProgramStatusButton({
  progressId,
  currentStatus,
  programName,
}: ProgramStatusButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handlePause = async () => {
    setIsLoading(true);
    try {
      await pauseProgram(progressId);
      toast.success(`"${programName}" has been paused`);
      router.refresh();
    } catch (error) {
      toast.error("Failed to pause program");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResume = async () => {
    setIsLoading(true);
    try {
      await resumeProgram(progressId);
      toast.success(`"${programName}" has been resumed`);
      router.refresh();
    } catch (error) {
      toast.error("Failed to resume program");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Don't show button for completed programs
  if (currentStatus === "completed" || currentStatus === "abandoned") {
    return null;
  }

  if (currentStatus === "paused") {
    return (
      <Button
        onClick={handleResume}
        disabled={isLoading}
        variant="outline"
        className="gap-2"
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Play className="h-4 w-4" />
        )}
        Resume Program
      </Button>
    );
  }

  // Active status - show pause button
  return (
    <Button
      onClick={handlePause}
      disabled={isLoading}
      variant="outline"
      className="gap-2"
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Pause className="h-4 w-4" />
      )}
      Pause Program
    </Button>
  );
}
