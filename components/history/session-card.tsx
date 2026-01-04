"use client";

import { useState } from "react";
import type { DbSession } from "@/lib/types/database";
import { formatDistanceToNow } from "date-fns";
import { Calendar, MessageCircle, Clock, Trash2 } from "lucide-react";
import Link from "next/link";
import { deleteSession } from "@/app/actions/session-actions";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

type SessionCardProps = {
  session: DbSession;
};

export function SessionCard({ session }: SessionCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const startedAt = new Date(session.started_at);
  const endedAt = session.ended_at ? new Date(session.ended_at) : null;
  const duration = endedAt
    ? Math.round((endedAt.getTime() - startedAt.getTime()) / 1000 / 60)
    : null;

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!confirm("Are you sure you want to delete this session? This cannot be undone.")) {
      return;
    }

    setIsDeleting(true);
    const { success, error } = await deleteSession(session.id);

    if (success) {
      router.refresh();
    } else {
      alert(`Failed to delete session: ${error}`);
      setIsDeleting(false);
    }
  };

  return (
    <Link href={`/protected/history/${session.id}`}>
      <div className="glass shadow-soft rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 group cursor-pointer h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 dark:from-purple-500/10 dark:to-pink-500/10 rounded-lg">
              <MessageCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="font-semibold text-sm">
                {session.session_type === "chat" ? "Chat Session" : "Guided Exercise"}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(startedAt, { addSuffix: true })}
              </p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
            className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/20"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{startedAt.toLocaleDateString()}</span>
            <span className="text-xs">at {startedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          </div>

          {duration !== null && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{duration} minute{duration !== 1 ? "s" : ""}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MessageCircle className="w-4 h-4" />
            <span>{session.message_count || 0} message{session.message_count !== 1 ? "s" : ""}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10 dark:border-slate-700/10">
          <p className="text-sm text-primary font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            View Conversation
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
