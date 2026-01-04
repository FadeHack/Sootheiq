"use client";

import { useState } from "react";
import type { DbSession } from "@/lib/types/database";
import { SessionCard } from "./session-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

type SessionListProps = {
  initialSessions: DbSession[];
};

export function SessionList({ initialSessions }: SessionListProps) {
  const [sessions] = useState(initialSessions);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter sessions by search query
  const filteredSessions = sessions.filter((session) => {
    if (!searchQuery) return true;

    const query = searchQuery.toLowerCase();
    const date = new Date(session.started_at).toLocaleDateString();
    const messageCount = session.message_count?.toString() || "0";

    return date.includes(query) || messageCount.includes(query);
  });

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="glass rounded-2xl p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by date or message count..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 glass border-white/20 dark:border-slate-700/20"
          />
        </div>
      </div>

      {/* Sessions Grid */}
      {filteredSessions.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-muted-foreground">No sessions match your search</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
}
