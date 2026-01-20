"use client";

import { useState } from "react";
import { enrollInProgram } from "@/app/actions/program-actions";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface EnrollButtonProps {
  programId: string;
  programName: string;
}

export function EnrollButton({ programId, programName }: EnrollButtonProps) {
  const router = useRouter();
  const [isEnrolling, setIsEnrolling] = useState(false);

  const handleEnroll = async () => {
    setIsEnrolling(true);

    try {
      await enrollInProgram(programId);
      toast.success(`Enrolled in ${programName}!`);
      router.refresh();
    } catch (error) {
      console.error("Error enrolling:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to enroll in program"
      );
    } finally {
      setIsEnrolling(false);
    }
  };

  return (
    <Button onClick={handleEnroll} disabled={isEnrolling} className="w-full">
      {isEnrolling ? "Enrolling..." : "Start Program"}
    </Button>
  );
}
