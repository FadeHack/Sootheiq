import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft, Settings, Shield, Mail, Lock, Download, AlertTriangle, Music } from "lucide-react";
import { ChangePasswordForm } from "@/components/settings/change-password-form";
import { UpdateEmailForm } from "@/components/settings/update-email-form";
import { DeleteAccountSection } from "@/components/settings/delete-account-section";
import { ExportDataSection } from "@/components/settings/export-data-section";
import { AudioPreferencesSection } from "@/components/settings/audio-preferences-section";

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

export default async function SettingsPage() {
  const user = await getUserData();

  return (
    <div className="min-h-screen gradient-calm">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/protected/profile"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Profile
          </Link>

          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Account Settings
              </h1>
              <p className="text-lg text-muted-foreground mt-1">
                Manage your account security and data
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Security Settings */}
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">Security</h2>
            </div>

            <div className="space-y-6">
              {/* Change Password */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                  <h3 className="font-semibold">Change Password</h3>
                </div>
                <ChangePasswordForm />
              </div>

              {/* Update Email */}
              <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <h3 className="font-semibold">Update Email Address</h3>
                </div>
                <UpdateEmailForm currentEmail={user.email || ""} />
              </div>
            </div>
          </div>

          {/* Audio Preferences */}
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Music className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">Experience</h2>
            </div>

            <AudioPreferencesSection />
          </div>

          {/* Data Management */}
          <div className="glass shadow-soft rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Download className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-xl font-bold">Your Data</h2>
            </div>

            <ExportDataSection />
          </div>

          {/* Danger Zone */}
          <div className="glass shadow-soft rounded-2xl p-6 border-2 border-red-200 dark:border-red-900/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="text-xl font-bold text-red-600 dark:text-red-400">Danger Zone</h2>
            </div>

            <DeleteAccountSection />
          </div>
        </div>
      </div>
    </div>
  );
}
