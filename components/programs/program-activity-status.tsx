"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProgramActivityStatusProps {
  isCompleted: boolean;
}

export function ProgramActivityStatus({ isCompleted }: ProgramActivityStatusProps) {
  if (isCompleted) {
    return (
      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 gap-1">
        <CheckCircle2 className="h-3 w-3" />
        Completed
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="gap-1">
      <Circle className="h-3 w-3" />
      Not Started
    </Badge>
  );
}
