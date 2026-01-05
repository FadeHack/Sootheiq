"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, AlertTriangle, X } from "lucide-react";
import { deleteAccount } from "@/app/actions/account-actions";

export function DeleteAccountSection() {
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const CONFIRM_TEXT = "DELETE MY ACCOUNT";

  const handleDelete = async () => {
    if (confirmText !== CONFIRM_TEXT) {
      setError("Please type the confirmation text exactly as shown");
      return;
    }

    setIsDeleting(true);
    setError(null);

    const { success, error: deleteError } = await deleteAccount();

    if (deleteError) {
      setError(deleteError);
      setIsDeleting(false);
      return;
    }

    if (success) {
      // Redirect to home page after successful deletion
      router.push("/");
    }
  };

  return (
    <>
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-red-600 dark:text-red-400 mb-2">
            Delete Account
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Once you delete your account, there is no going back. This will
            permanently delete your profile, all your sessions, mood entries,
            journal entries, and all associated data.
          </p>
        </div>

        <Button
          onClick={() => setShowDialog(true)}
          variant="outline"
          className="border-red-500 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
        >
          <AlertTriangle className="w-4 h-4 mr-2" />
          Delete My Account
        </Button>
      </div>

      {/* Confirmation Dialog */}
      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass shadow-soft rounded-2xl p-6 max-w-md w-full border-2 border-red-200 dark:border-red-900/50">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-red-600 dark:text-red-400">
                  Delete Account
                </h3>
              </div>
              <button
                onClick={() => {
                  setShowDialog(false);
                  setConfirmText("");
                  setError(null);
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <p className="text-sm text-red-800 dark:text-red-300 font-medium mb-2">
                  This action cannot be undone!
                </p>
                <ul className="text-xs text-red-700 dark:text-red-400 space-y-1 list-disc list-inside">
                  <li>All your personal data will be permanently deleted</li>
                  <li>All your chat sessions will be lost</li>
                  <li>All your mood entries will be removed</li>
                  <li>All your journal entries will be deleted</li>
                  <li>You will be logged out immediately</li>
                </ul>
              </div>

              <div>
                <Label htmlFor="confirmText" className="text-sm font-medium">
                  Type <span className="font-mono font-bold">{CONFIRM_TEXT}</span> to
                  confirm:
                </Label>
                <Input
                  id="confirmText"
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={CONFIRM_TEXT}
                  className="mt-2 font-mono"
                  disabled={isDeleting}
                />
              </div>

              {error && (
                <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  onClick={() => {
                    setShowDialog(false);
                    setConfirmText("");
                    setError(null);
                  }}
                  variant="outline"
                  className="flex-1"
                  disabled={isDeleting}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleDelete}
                  disabled={isDeleting || confirmText !== CONFIRM_TEXT}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Delete Forever
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
