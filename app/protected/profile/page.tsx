import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft, User, Mail, Calendar } from "lucide-react";
import { getUserProfile, ensureUserProfile } from "@/app/actions/profile-actions";
import { getUserStats } from "@/app/actions/session-actions";
import { ProfileForm } from "@/components/profile/profile-form";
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

export default async function ProfilePage() {
  const user = await getUserData();

  // Ensure profile exists, create if not
  await ensureUserProfile();

  // Fetch profile data
  const { data: profile } = await getUserProfile();
  const { totalSessions, totalMessages } = await getUserStats();

  const joinedDate = new Date(user.created_at);
  const memberSince = formatDistanceToNow(joinedDate, { addSuffix: true });

  return (
    <div className="min-h-screen gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/protected"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Your Profile
              </h1>
              <p className="text-lg text-muted-foreground mt-1">
                Manage your account and preferences
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Info - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Form */}
            <div className="glass shadow-soft rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Profile Information</h2>
              <ProfileForm profile={profile} userEmail={user.email || ""} />
            </div>

            {/* Account Info */}
            <div className="glass shadow-soft rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Account Details</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email Address</p>
                    <p className="font-medium">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Member Since</p>
                    <p className="font-medium">
                      {joinedDate.toLocaleDateString()} ({memberSince})
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Sidebar - 1 column */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="glass shadow-soft rounded-2xl p-6">
              <h2 className="text-lg font-bold mb-4">Your Activity</h2>
              <div className="space-y-4">
                <div className="glass rounded-lg p-4">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                    {totalSessions}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Sessions</div>
                </div>

                <div className="glass rounded-lg p-4">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                    {totalMessages}
                  </div>
                  <div className="text-sm text-muted-foreground">Messages Shared</div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="glass shadow-soft rounded-2xl p-6">
              <h2 className="text-lg font-bold mb-4">Quick Links</h2>
              <div className="space-y-2">
                <Link
                  href="/protected/settings"
                  className="block p-3 glass rounded-lg hover:scale-[1.02] transition-all text-sm font-medium"
                >
                  Account Settings
                </Link>
                <Link
                  href="/protected/history"
                  className="block p-3 glass rounded-lg hover:scale-[1.02] transition-all text-sm font-medium"
                >
                  View Session History
                </Link>
                <Link
                  href="/companion"
                  className="block p-3 glass rounded-lg hover:scale-[1.02] transition-all text-sm font-medium"
                >
                  Start New Session
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
