import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, TrendingUp, Trophy, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getExerciseHistory, getExerciseStats } from "@/app/actions/exercise-actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Exercise History | SootheIQ",
  description: "View your exercise completion history and stats",
};

function getMoodEmoji(mood: number | null) {
  if (!mood) return "—";
  if (mood === 1) return "😟";
  if (mood === 2) return "😐";
  if (mood === 3) return "🙂";
  if (mood === 4) return "😊";
  if (mood === 5) return "😄";
  return "—";
}

function getMoodLabel(mood: number | null) {
  if (!mood) return "Not rated";
  if (mood === 1) return "Very Low";
  if (mood === 2) return "Low";
  if (mood === 3) return "Neutral";
  if (mood === 4) return "Good";
  if (mood === 5) return "Excellent";
  return "Not rated";
}

function getExerciseTypeLabel(type: string) {
  if (type === "breathing") return "Breathing";
  if (type === "grounding") return "Grounding";
  if (type === "muscle-relaxation") return "Muscle Relaxation";
  return type;
}

function getExerciseTypeBadge(type: string) {
  if (type === "breathing") return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
  if (type === "grounding") return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
  if (type === "muscle-relaxation") return "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300";
  return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300";
}

function formatDuration(seconds: number | null) {
  if (!seconds) return "—";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins > 0) {
    return `${mins}m ${secs}s`;
  }
  return `${secs}s`;
}

function formatDate(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
}

async function ExerciseHistoryContent() {
  const [statsResult, historyResult] = await Promise.all([
    getExerciseStats(),
    getExerciseHistory(100),
  ]);

  const stats = statsResult.success ? statsResult.data : null;
  const history = historyResult.success ? historyResult.data : [];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      {stats && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Completions</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total_completions}</div>
              <p className="text-xs text-muted-foreground">
                {stats.this_week_completions} this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.current_streak} days</div>
              <p className="text-xs text-muted-foreground">
                Best: {stats.longest_streak} days
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Favorite Exercise</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold truncate">
                {stats.favorite_exercise || "—"}
              </div>
              <p className="text-xs text-muted-foreground">Most practiced</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Mood Boost</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.average_mood_improvement
                  ? `+${stats.average_mood_improvement.toFixed(1)}`
                  : "—"}
              </div>
              <p className="text-xs text-muted-foreground">Points on average</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Exercise Type Breakdown */}
      {stats && (
        <Card>
          <CardHeader>
            <CardTitle>Exercise Breakdown</CardTitle>
            <CardDescription>Completions by exercise type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-32 font-medium">Breathing</div>
                <div className="flex-1">
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500"
                      style={{
                        width: `${
                          stats.total_completions > 0
                            ? (stats.by_type.breathing / stats.total_completions) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
                <div className="w-12 text-right text-sm text-muted-foreground">
                  {stats.by_type.breathing}
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-32 font-medium">Grounding</div>
                <div className="flex-1">
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500"
                      style={{
                        width: `${
                          stats.total_completions > 0
                            ? (stats.by_type.grounding / stats.total_completions) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
                <div className="w-12 text-right text-sm text-muted-foreground">
                  {stats.by_type.grounding}
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-32 font-medium">Muscle Relaxation</div>
                <div className="flex-1">
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-500"
                      style={{
                        width: `${
                          stats.total_completions > 0
                            ? (stats.by_type["muscle-relaxation"] / stats.total_completions) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
                <div className="w-12 text-right text-sm text-muted-foreground">
                  {stats.by_type["muscle-relaxation"]}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* History List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Completions</CardTitle>
          <CardDescription>Your exercise history</CardDescription>
        </CardHeader>
        <CardContent>
          {history && history.length > 0 ? (
            <div className="space-y-4">
              {history.map((completion) => (
                <div
                  key={completion.id}
                  className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={getExerciseTypeBadge(completion.exercise_type)}>
                        {getExerciseTypeLabel(completion.exercise_type)}
                      </Badge>
                      <span className="font-medium">{completion.exercise_name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(completion.completed_at)}
                      </div>
                      {completion.duration_seconds && (
                        <div>Duration: {formatDuration(completion.duration_seconds)}</div>
                      )}
                    </div>
                    {completion.notes && (
                      <p className="text-sm text-muted-foreground mt-2 italic">
                        "{completion.notes}"
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="text-center">
                      <div className="text-2xl">{getMoodEmoji(completion.mood_before)}</div>
                      <div className="text-xs text-muted-foreground">Before</div>
                    </div>
                    <div className="text-muted-foreground">→</div>
                    <div className="text-center">
                      <div className="text-2xl">{getMoodEmoji(completion.mood_after)}</div>
                      <div className="text-xs text-muted-foreground">After</div>
                    </div>
                    {completion.mood_before && completion.mood_after && (
                      <div className="ml-2">
                        {completion.mood_after > completion.mood_before && (
                          <span className="text-green-600 dark:text-green-400 font-medium">
                            +{completion.mood_after - completion.mood_before}
                          </span>
                        )}
                        {completion.mood_after === completion.mood_before && (
                          <span className="text-muted-foreground font-medium">=</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No exercise completions yet.</p>
              <p className="text-sm mt-2">Complete your first exercise to see it here!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function ExerciseHistoryPage() {
  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-6">
        <Link href="/protected/exercises">
          <Button variant="ghost" className="gap-2 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Exercises
          </Button>
        </Link>
        <h1 className="text-3xl font-bold mb-2">Exercise History</h1>
        <p className="text-muted-foreground">
          Track your progress and see how exercises impact your mood
        </p>
      </div>

      <Suspense
        fallback={
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600" />
          </div>
        }
      >
        <ExerciseHistoryContent />
      </Suspense>
    </div>
  );
}
