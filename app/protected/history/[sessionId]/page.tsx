import { getSessionById } from "@/app/actions/session-actions";
import { ArrowLeft, Calendar, Clock, MessageCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ sessionId: string }>;
};

export default async function SessionDetailPage({ params }: Props) {
  const { sessionId } = await params;
  const { data: session, error } = await getSessionById(sessionId);

  if (error || !session) {
    notFound();
  }

  const startedAt = new Date(session.started_at);
  const endedAt = session.ended_at ? new Date(session.ended_at) : null;
  const duration = endedAt
    ? Math.round((endedAt.getTime() - startedAt.getTime()) / 1000 / 60)
    : null;

  // Sort messages by sequence number
  const sortedMessages = [...(session.messages || [])].sort(
    (a, b) => (a.sequence_number || 0) - (b.sequence_number || 0)
  );

  return (
    <div className="min-h-screen gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/protected/history"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to History
          </Link>

          <div className="glass rounded-2xl p-6 mb-6">
            <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              Conversation Replay
            </h1>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{startedAt.toLocaleDateString()}</span>
                <span className="text-xs">at {startedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
              </div>

              {duration !== null && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{duration} minute{duration !== 1 ? "s" : ""}</span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>{session.message_count || 0} message{session.message_count !== 1 ? "s" : ""}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="glass rounded-2xl p-6 space-y-4">
          {sortedMessages.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No messages in this session</p>
            </div>
          ) : (
            sortedMessages.map((message) => {
              const isUser = message.sender_type === "user";
              const timestamp = new Date(message.created_at);

              return (
                <article
                  key={message.id}
                  className={cn(
                    "flex animate-fadeIn",
                    isUser ? "justify-end" : "justify-start"
                  )}
                  aria-label={`Message from ${isUser ? "you" : "companion"}`}
                >
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl p-4 shadow-soft transition-all hover:scale-[1.01]",
                      isUser
                        ? "glass bg-gradient-to-br from-purple-100/90 to-pink-100/90 dark:from-purple-900/40 dark:to-pink-900/40 text-purple-900 dark:text-purple-100 border border-purple-200/30 dark:border-purple-700/30"
                        : "glass bg-white/80 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 border border-slate-200/30 dark:border-slate-700/30"
                    )}
                  >
                    <p className="text-base leading-relaxed whitespace-pre-wrap break-words">
                      {message.content}
                    </p>
                    <time
                      className={cn(
                        "mt-2 block text-xs",
                        isUser
                          ? "text-purple-700/70 dark:text-purple-300/70"
                          : "text-slate-500 dark:text-slate-400"
                      )}
                      dateTime={timestamp.toISOString()}
                    >
                      {timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </time>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
