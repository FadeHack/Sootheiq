import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft, TrendingUp, Calendar, Heart } from "lucide-react";
import { MoodCheckIn } from "@/components/mood/mood-check-in";
import { MoodTrends } from "@/components/mood/mood-trends";
import { MoodInsights } from "@/components/mood/mood-insights";
import { getMoodEntries, getMoodStats } from "@/app/actions/mood-actions";
import { formatDistanceToNow } from "date-fns";

export const dynamic = 'force-dynamic';

async function getUserData() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  return user;
}

export default async function MoodTrackingPage() {
  const user = await getUserData();

  // Get last 7 days of mood entries for quick stats
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const { data: recentMoods } = await getMoodEntries({
    limit: 7,
    startDate: sevenDaysAgo.toISOString(),
  });

  const { averageMood, totalEntries, moodDistribution } = await getMoodStats({
    startDate: sevenDaysAgo.toISOString(),
  });

  // Get last 30 days for trends and insights
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const { data: allMoods } = await getMoodEntries({
    startDate: thirtyDaysAgo.toISOString(),
  });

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
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/protected"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Mood Tracking
          </h1>
          <p className="text-lg text-muted-foreground">
            Track your emotional journey and discover patterns
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Mood Check-in - 2 columns */}
          <div className="lg:col-span-2">
            <MoodCheckIn />
          </div>

          {/* Stats Sidebar - 1 column */}
          <div className="space-y-6">
            {/* Weekly Stats */}
            <div className="glass shadow-soft rounded-2xl p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-500" />
                Last 7 Days
              </h2>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Total Check-ins
                  </p>
                  <p className="text-3xl font-bold">{totalEntries}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Average Mood
                  </p>
                  <div className="flex items-center gap-2">
                    <p className="text-3xl font-bold">
                      {totalEntries > 0 ? averageMood.toFixed(1) : "-"}
                    </p>
                    <span className="text-2xl">/5</span>
                  </div>
                </div>

                {totalEntries > 0 && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Mood Distribution
                    </p>
                    <div className="space-y-2">
                      {Object.entries(moodDistribution).map(([label, count]) => (
                        <div key={label} className="flex items-center justify-between">
                          <span className="text-sm flex items-center gap-2">
                            <span className="text-lg">{moodEmojis[label]}</span>
                            {label.replace("_", " ")}
                          </span>
                          <span className="text-sm font-medium">{count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Entries */}
            {recentMoods && recentMoods.length > 0 && (
              <div className="glass shadow-soft rounded-2xl p-6">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-pink-500" />
                  Recent Entries
                </h2>

                <div className="space-y-3">
                  {recentMoods.slice(0, 5).map((mood) => (
                    <div
                      key={mood.id}
                      className="flex items-center justify-between p-3 bg-white/30 dark:bg-slate-800/30 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{moodEmojis[mood.mood_label]}</span>
                        <div>
                          <p className="text-sm font-medium capitalize">
                            {mood.mood_label.replace("_", " ")}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(mood.created_at), {
                              addSuffix: true,
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">{mood.mood_level}/5</p>
                      </div>
                    </div>
                  ))}
                </div>

                {recentMoods.length > 5 && (
                  <Link
                    href="/protected/mood/history"
                    className="block mt-4 text-sm text-center text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    View all entries
                  </Link>
                )}
              </div>
            )}

            {/* Encouragement */}
            <div className="glass shadow-soft rounded-2xl p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
              <Heart className="w-8 h-8 text-pink-500 mb-3" />
              <h3 className="font-bold mb-2">Keep it up!</h3>
              <p className="text-sm text-muted-foreground">
                Regular mood tracking helps you understand yourself better and spot
                patterns in your emotional well-being.
              </p>
            </div>
          </div>
        </div>

        {/* Insights and Trends - Full Width */}
        {allMoods && allMoods.length > 0 && (
          <div className="mt-8 space-y-6">
            <MoodInsights entries={allMoods} />
            <MoodTrends entries={allMoods} days={30} />
          </div>
        )}
      </div>
    </div>
  );
}
