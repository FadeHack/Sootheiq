import { getUserSessions } from "@/app/actions/session-actions";
import { SessionList } from "@/components/history/session-list";
import { History, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { SessionListSkeleton } from "@/components/skeletons/session-skeleton";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Session History",
  description: "View your past conversation sessions",
};

async function SessionContent() {
  const { data: sessions, error } = await getUserSessions({ limit: 50 });

  if (error) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <p className="text-red-500">Error loading sessions: {error}</p>
      </div>
    );
  }

  if (!sessions || sessions.length === 0) {
    return (
      <div className="glass rounded-3xl p-12 text-center">
        <History className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-2xl font-semibold mb-2">No sessions yet</h3>
        <p className="text-muted-foreground mb-6">
          Start your first conversation to begin your healing journey
        </p>
        <Link
          href="/companion"
          className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-medium transition-all hover:scale-105 shadow-lg"
        >
          Start a Conversation
        </Link>
      </div>
    );
  }

  return <SessionList initialSessions={sessions} />;
}

export default function HistoryPage() {
  return (
    <div className="min-h-screen gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/protected"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg">
              <History className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Your Journey
              </h1>
              <p className="text-lg text-muted-foreground mt-1">
                Reflect on your past conversations and progress
              </p>
            </div>
          </div>
        </div>

        {/* Session List with Loading State */}
        <Suspense fallback={<SessionListSkeleton />}>
          <SessionContent />
        </Suspense>
      </div>
    </div>
  );
}
