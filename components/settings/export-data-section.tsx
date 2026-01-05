"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Download, Check, FileJson } from "lucide-react";
import { exportUserData } from "@/app/actions/account-actions";

export function ExportDataSection() {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    setError(null);
    setSuccess(false);

    const { data, error: exportError } = await exportUserData();

    if (exportError) {
      setError(exportError);
      setIsExporting(false);
      return;
    }

    if (data) {
      // Create a blob from the JSON data
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });
      const url = URL.createObjectURL(blob);

      // Create a download link and trigger it
      const link = document.createElement("a");
      link.href = url;
      link.download = `sootheiq-data-export-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setSuccess(true);
      setIsExporting(false);

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold mb-2">Export Your Data</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Download a copy of all your data including your profile, chat sessions,
          mood entries, and journal entries in JSON format. This data is yours and
          you can keep a backup anytime.
        </p>
      </div>

      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-3">
          <FileJson className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800 dark:text-blue-300">
            <p className="font-medium mb-1">What's included in the export:</p>
            <ul className="space-y-1 list-disc list-inside text-xs">
              <li>Your profile information (display name, preferences)</li>
              <li>All chat sessions and messages</li>
              <li>All mood tracking entries with timestamps</li>
              <li>All journal entries with prompts and content</li>
              <li>Account metadata (email, join date)</li>
            </ul>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {success && (
        <div className="p-3 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-2">
          <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
          <p className="text-sm text-green-600 dark:text-green-400">
            Data exported successfully! Check your downloads folder.
          </p>
        </div>
      )}

      <Button
        onClick={handleExport}
        disabled={isExporting}
        className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
      >
        {isExporting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Exporting Data...
          </>
        ) : (
          <>
            <Download className="w-4 h-4 mr-2" />
            Export All Data
          </>
        )}
      </Button>
    </div>
  );
}
