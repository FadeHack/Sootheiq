import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Heart, MessageCircle, Sparkles, Clock, History, ArrowRight, TrendingUp, Wind, BookOpen, Activity, Trophy, Target, CheckCircle2 } from "lucide-react";
import { getUserSessions, getUserStats, getRecentSession } from "@/app/actions/session-actions";
import { getMoodEntries, getMoodStats } from "@/app/actions/mood-actions";
import { getJournalEntries } from "@/app/actions/journal-actions";
import { getUserProfile } from "@/app/actions/profile-actions";
import { getExerciseStats } from "@/app/actions/exercise-actions";
import { getUserPrograms, getProgramStats } from "@/app/actions/program-actions";
import { formatDistanceToNow } from "date-fns";

export const dynamic = 'force-dynamic';

async function getUserEmail() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return data.claims.email as string;
}

export default async function ProtectedPage() {
  const email = await getUserEmail();

  // Get user profile for display name
  const { data: userProfile } = await getUserProfile();
  const displayName = userProfile?.display_name || email?.split("@")[0] || "there";

  // Check if there's an active session
  const { data: activeSession } = await getRecentSession();

  // Fetch only 3 recent sessions for preview
  const { data: recentSessions } = await getUserSessions({ limit: 3 });

  // Get accurate stats (total sessions count + total messages across all sessions)
  const { totalSessions, totalMessages } = await getUserStats();

  // Get mood stats for last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const { data: recentMoods } = await getMoodEntries({
    limit: 2,
    startDate: sevenDaysAgo.toISOString(),
  });
  const { averageMood, totalEntries: totalMoodEntries } = await getMoodStats({
    startDate: sevenDaysAgo.toISOString(),
  });

  // Get recent journal entries
  const { data: recentJournalEntries } = await getJournalEntries({ limit: 2 });

  // Get exercise stats
  const exerciseStatsResult = await getExerciseStats();
  const exerciseStats = exerciseStatsResult.success ? exerciseStatsResult.data : null;

  // Get program stats
  const [activePrograms, pausedPrograms, programStats] = await Promise.all([
    getUserPrograms("active").catch(() => []),
    getUserPrograms("paused").catch(() => []),
    getProgramStats().catch(() => ({ total_programs: 0, active_programs: 0, paused_programs: 0, completed_programs: 0, total_days_completed: 0, current_streaks: [] })),
  ]);

  const lastSessionDate = recentSessions?.[0]?.started_at
    ? formatDistanceToNow(new Date(recentSessions[0].started_at), { addSuffix: true })
    : null;

  const hasActiveSession = !!activeSession;

  const moodEmojis: Record<string, string> = {
    very_bad: "😢",
    bad: "😕",
    neutral: "😐",
    good: "🙂",
    great: "😄",
  };

  return (
    <div className="min-h-screen gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Compact Welcome Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Welcome back, {displayName}
          </h1>
          <p className="text-lg text-muted-foreground">
            Your safe space for emotional well-being
          </p>
        </div>

        {/* Main CTA - Compact */}
        <Link href="/companion" className="group block mb-8">
          <div className="glass shadow-soft rounded-2xl p-8 text-center transition-all duration-300 hover:scale-[1.01] hover:shadow-lg">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl group-hover:scale-110 transition-transform shadow-lg">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                {hasActiveSession ? "Continue your conversation" : "Ready to talk?"}
              </h2>
            </div>
            <p className="text-base text-muted-foreground mb-4 max-w-2xl mx-auto">
              {hasActiveSession
                ? "Pick up where you left off"
                : "Your companion is here to listen with empathy and understanding"}
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-semibold transition-all group-hover:gap-3 shadow-lg">
              {hasActiveSession ? "Continue Session" : "Start a Conversation"}
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </Link>

        {/* First Row: Mood, Exercises, Journal */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {/* Mood Tracking Card */}
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold">Mood Tracker</h3>
              </div>
              <Link href="/protected/mood" className="text-sm text-primary hover:underline">
                Track
              </Link>
            </div>

            {totalMoodEntries > 0 ? (
              <div className="space-y-4">
                <div className="glass rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">7-Day Average</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-400 dark:to-rose-400 bg-clip-text text-transparent">
                      {averageMood.toFixed(1)}
                    </span>
                    <span className="text-lg text-muted-foreground">/5</span>
                  </div>
                </div>

                {recentMoods && recentMoods.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground font-medium">Recent Check-ins</p>
                    {recentMoods.slice(0, 2).map((mood) => (
                      <div
                        key={mood.id}
                        className="flex items-center justify-between glass rounded-lg p-2"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{moodEmojis[mood.mood_label]}</span>
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(mood.created_at), {
                              addSuffix: true,
                            })}
                          </span>
                        </div>
                        <span className="text-sm font-medium">{mood.mood_level}/5</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-pink-500" />
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Start tracking your mood
                </p>
                <Link href="/protected/mood">
                  <button className="text-xs px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white rounded-full font-medium transition-all">
                    Log Your Mood
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Wellness Exercises Card */}
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold">Exercises</h3>
              </div>
              <Link href="/protected/exercises" className="text-sm text-primary hover:underline">
                {exerciseStats && exerciseStats.total_completions > 0 ? "Browse" : "Start"}
              </Link>
            </div>

            {exerciseStats && exerciseStats.total_completions > 0 ? (
              <div className="space-y-4">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass rounded-lg p-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                      <Trophy className="w-3 h-3" />
                      Streak
                    </div>
                    <div className="text-2xl font-bold">{exerciseStats.current_streak}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Best: {exerciseStats.longest_streak}
                    </div>
                  </div>
                  <div className="glass rounded-lg p-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                      <Activity className="w-3 h-3" />
                      Total
                    </div>
                    <div className="text-2xl font-bold">{exerciseStats.total_completions}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {exerciseStats.this_week_completions} this week
                    </div>
                  </div>
                </div>

                {/* Mood Improvement */}
                {exerciseStats.average_mood_improvement !== null && exerciseStats.average_mood_improvement > 0 && (
                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                      <div className="text-xs">
                        <span className="font-medium text-green-900 dark:text-green-100">
                          +{exerciseStats.average_mood_improvement.toFixed(1)} avg boost
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* View History */}
                <Link href="/protected/exercises/history" className="block mt-1">
                  <button className="w-full text-xs px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white rounded-full font-medium transition-all">
                    View History
                  </button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-2 animate-breathe">
                  <Wind className="w-6 h-6 text-teal-500" />
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Breathing, grounding & relaxation
                </p>
                <Link href="/protected/exercises">
                  <button className="text-xs px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white rounded-full font-medium transition-all">
                    View Exercises
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Journal Card */}
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold">Journal</h3>
              </div>
              <Link href="/protected/journal" className="text-sm text-primary hover:underline">
                {recentJournalEntries && recentJournalEntries.length > 0 ? "View All" : "Write"}
              </Link>
            </div>

            {recentJournalEntries && recentJournalEntries.length > 0 ? (
              <div className="space-y-3">
                {recentJournalEntries.map((entry) => (
                  <div key={entry.id} className="p-3 bg-white/40 dark:bg-slate-800/40 rounded-xl hover:bg-white/60 dark:hover:bg-slate-800/60 transition-colors">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="text-sm font-medium line-clamp-1">
                        {entry.prompt_text || "Free Writing"}
                      </p>
                      {entry.mood_after && (
                        <span className="text-base flex-shrink-0">{moodEmojis[entry.mood_after]}</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-1">
                      {entry.content}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(entry.created_at), { addSuffix: true })}
                    </p>
                  </div>
                ))}
                <Link href="/protected/journal" className="block mt-4">
                  <button className="w-full text-xs px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full font-medium transition-all">
                    Write New Entry
                  </button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-8 h-8 text-indigo-500" />
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Reflect and explore through writing
                </p>
                <Link href="/protected/journal">
                  <button className="text-xs px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full font-medium transition-all">
                    Start Journaling
                  </button>
                </Link>
              </div>
            )}
          </div>

        </div>

        {/* Programs Section - Horizontal Layout */}
        <div className="glass shadow-soft rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold">Programs</h3>
            </div>
            <Link href="/protected/programs" className="text-sm text-primary hover:underline">
              {programStats.active_programs > 0 || programStats.paused_programs > 0 ? "View All" : "Browse"}
            </Link>
          </div>

          {programStats.active_programs > 0 ? (
            <div className="space-y-4">
              {/* Show most recent active program progress */}
              {(() => {
                // Sort by most recent activity
                const sortedActive = [...activePrograms].sort(
                  (a, b) =>
                    new Date(b.last_activity_at).getTime() -
                    new Date(a.last_activity_at).getTime()
                );
                const currentProgram = sortedActive[0];
                const programData = currentProgram.program as any;
                const totalDays = programData?.duration_days || 1;
                const currentDay = currentProgram.current_day;
                const completedDays = currentProgram.completions?.length || 0;
                const progress = Math.round((completedDays / totalDays) * 100);

                return (
                  <>
                    {/* Header with count */}
                    {programStats.active_programs > 1 && (
                      <div className="text-xs text-muted-foreground mb-2">
                        {programStats.active_programs} Active Programs • Showing most recent
                      </div>
                    )}

                    {/* Horizontal Layout */}
                    <div className="grid md:grid-cols-3 gap-4">
                      {/* Current Program Card */}
                      <div className="md:col-span-2 glass rounded-lg p-4">
                        <div className="mb-3">
                          <h4 className="font-semibold text-base mb-1">
                            {programData?.name || "Current Program"}
                          </h4>
                          <div className="text-sm text-muted-foreground">
                            Day {currentDay} of {totalDays}
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-3">
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                            <div
                              className="bg-gradient-to-r from-amber-500 to-orange-500 h-2.5 rounded-full transition-all"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-amber-900 dark:text-amber-100">
                            {progress}% Complete
                          </span>
                          <Link
                            href={`/protected/programs/${currentProgram.program_id}/day/${currentDay}`}
                            className="text-sm text-primary hover:underline flex items-center gap-1"
                          >
                            Continue <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>

                        {/* Paused Programs Notice */}
                        {programStats.paused_programs > 0 && (
                          <div className="mt-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-medium text-amber-900 dark:text-amber-100">
                                {programStats.paused_programs} paused program{programStats.paused_programs > 1 ? 's' : ''}
                              </span>
                              <Link href="/protected/programs" className="text-xs text-amber-600 dark:text-amber-400 hover:underline ml-auto">
                                Resume →
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Stats Column */}
                      <div className="space-y-3">
                        <div className="glass rounded-lg p-4">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                            <CheckCircle2 className="w-4 h-4" />
                            Completed
                          </div>
                          <div className="text-2xl font-bold">{programStats.completed_programs}</div>
                          <div className="text-xs text-muted-foreground mt-1">programs</div>
                        </div>
                        <div className="glass rounded-lg p-4">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                            <Activity className="w-4 h-4" />
                            Total Days
                          </div>
                          <div className="text-2xl font-bold">{programStats.total_days_completed}</div>
                          <div className="text-xs text-muted-foreground mt-1">completed</div>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          ) : programStats.paused_programs > 0 ? (
            <div className="flex items-center justify-between glass rounded-lg p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <p className="text-base font-medium mb-1">
                    {programStats.paused_programs} Paused Program{programStats.paused_programs > 1 ? 's' : ''}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Resume to continue your journey
                  </p>
                  {programStats.completed_programs > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {programStats.completed_programs} program{programStats.completed_programs > 1 ? 's' : ''} completed ✓
                    </p>
                  )}
                </div>
              </div>
              <Link href="/protected/programs">
                <button className="px-6 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-full font-medium transition-all flex items-center gap-2">
                  View Programs <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          ) : (
            <div className="flex items-center justify-between glass rounded-lg p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <p className="text-base font-medium mb-1">
                    Structured programs for growth
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Start a guided journey toward your goals
                  </p>
                  {programStats.completed_programs > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {programStats.completed_programs} program{programStats.completed_programs > 1 ? 's' : ''} completed ✓
                    </p>
                  )}
                </div>
              </div>
              <Link href="/protected/programs">
                <button className="px-6 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-full font-medium transition-all flex items-center gap-2">
                  Browse Programs <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Second Row: Sessions and Journey Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Session History Card - Compact */}
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                  <History className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold">Recent Sessions</h3>
              </div>
              {recentSessions && recentSessions.length > 0 && (
                <Link href="/protected/history" className="text-sm text-primary hover:underline">
                  View All
                </Link>
              )}
            </div>

            {recentSessions && recentSessions.length > 0 ? (
              <div className="space-y-2">
                {recentSessions.map((session) => {
                  const startedAt = new Date(session.started_at);
                  return (
                    <Link
                      key={session.id}
                      href={`/protected/history/${session.id}`}
                      className="block group"
                    >
                      <div className="glass rounded-lg p-3 hover:scale-[1.01] transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                            <span className="text-sm text-muted-foreground truncate">
                              {formatDistanceToNow(startedAt, { addSuffix: true })}
                            </span>
                            <span className="text-sm font-medium text-foreground flex-shrink-0">
                              {session.message_count || 0} msgs
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-primary transition-all flex-shrink-0 ml-2" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6">
                <History className="w-10 h-10 text-muted-foreground/50 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Your history will appear here
                </p>
              </div>
            )}
          </div>

          {/* Stats Card - Useful Info */}
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold">Your Journey</h3>
            </div>

            <div className="space-y-3">
              <div className="glass rounded-lg p-3">
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                  {totalSessions}
                </div>
                <div className="text-xs text-muted-foreground">Total Sessions</div>
              </div>

              <div className="glass rounded-lg p-3">
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  {totalMessages}
                </div>
                <div className="text-xs text-muted-foreground">Messages Shared</div>
              </div>

              <div className="glass rounded-lg p-3">
                <div className="text-sm font-medium text-foreground">
                  {lastSessionDate ? `Active ${lastSessionDate}` : "Start your journey"}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {totalSessions > 0 ? "Keep going! 💜" : "We're here for you"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="glass shadow-soft rounded-2xl p-8 animate-fadeIn hover:scale-[1.02] transition-all" style={{ animationDelay: "0.1s" }}>
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-5 shadow-soft">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg font-bold mb-3">AI-Powered Support</h4>
            <p className="text-muted-foreground leading-relaxed">
              Compassionate responses powered by advanced AI trained in empathy
            </p>
          </div>

          <div className="glass shadow-soft rounded-2xl p-8 animate-fadeIn hover:scale-[1.02] transition-all" style={{ animationDelay: "0.2s" }}>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-5 shadow-soft">
              <Clock className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg font-bold mb-3">24/7 Availability</h4>
            <p className="text-muted-foreground leading-relaxed">
              Support whenever you need it, day or night
            </p>
          </div>

          <div className="glass shadow-soft rounded-2xl p-8 animate-fadeIn hover:scale-[1.02] transition-all" style={{ animationDelay: "0.3s" }}>
            <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mb-5 shadow-soft">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg font-bold mb-3">Safe & Private</h4>
            <p className="text-muted-foreground leading-relaxed">
              Your conversations are confidential and secure
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="glass shadow-soft rounded-3xl p-12 md:p-16 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            {hasActiveSession
              ? "Continue your conversation"
              : totalSessions > 0
              ? "Continue your journey"
              : "Ready to begin your healing journey?"}
          </h3>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            {hasActiveSession
              ? "Pick up where you left off in your ongoing conversation"
              : totalSessions > 0
              ? "Your companion is always here when you need to talk"
              : "Take the first step towards emotional well-being. Your companion is ready to listen with empathy and understanding."}
          </p>
          <Link href="/companion">
            <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-semibold transition-all hover:scale-105 shadow-lg text-lg">
              {hasActiveSession
                ? "Continue Session"
                : totalSessions > 0
                ? "Start a New Session"
                : "Start Your First Session"}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
