import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { CompanionChat } from "@/components/companion/companion-chat";
import { getRecentSession } from "@/app/actions/session-actions";

export const dynamic = 'force-dynamic';

async function AuthCheck() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return null;
}

async function SessionLoader() {
  // Fetch the most recent active session (if any)
  const { data: recentSession } = await getRecentSession();
  return <CompanionChat initialSession={recentSession} />;
}

export default function CompanionPage() {
  return (
    <main className="h-screen gradient-calm relative overflow-hidden">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe animation-delay-2000" />
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-pink-300/15 dark:bg-pink-500/10 rounded-full blur-3xl animate-breathe animation-delay-4000" />
      </div>

      <div className="relative z-10 h-screen">
        <Suspense
          fallback={
            <div className="h-screen flex items-center justify-center">
              <div className="glass rounded-2xl p-8 shadow-soft animate-pulse">
                <p className="text-muted-foreground">Loading your space...</p>
              </div>
            </div>
          }
        >
          <AuthCheck />
          <SessionLoader />
        </Suspense>
      </div>
    </main>
  );
}
