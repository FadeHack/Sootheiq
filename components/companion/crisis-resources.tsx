"use client";

import { AlertTriangle, Phone, MessageSquare, Globe } from "lucide-react";
import { CRISIS_RESOURCES } from "@/lib/companion/safety-config";

type CrisisResourcesProps = {
  onClose?: () => void;
};

export function CrisisResources({ onClose }: CrisisResourcesProps) {
  return (
    <div className="glass bg-red-50/90 dark:bg-red-950/30 border border-red-300/50 dark:border-red-800/50 rounded-2xl p-6 space-y-6 shadow-soft backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="p-2 bg-red-100 dark:bg-red-900/50 rounded-lg">
          <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-red-900 dark:text-red-100 text-lg">
            Immediate Support Available
          </h3>
          <p className="text-sm text-red-800 dark:text-red-200 mt-1">
            If you're in crisis or need immediate support, please reach out to
            these professional resources:
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200 hover:bg-red-100/50 dark:hover:bg-red-900/30 rounded-lg transition-all"
            aria-label="Close"
          >
            ✕
          </button>
        )}
      </div>

      {/* Resources */}
      <div className="space-y-3">
        {/* Suicide Prevention Lifeline */}
        <div className="flex gap-3 p-4 glass bg-white/80 dark:bg-slate-900/80 rounded-xl border border-red-200/50 dark:border-red-900/50 shadow-soft transition-all hover:scale-[1.01]">
          <div className="p-2 bg-red-50 dark:bg-red-900/30 rounded-lg h-fit">
            <Phone className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100">
              {CRISIS_RESOURCES.us.suicide_prevention.name}
            </h4>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400 my-1">
              {CRISIS_RESOURCES.us.suicide_prevention.phone}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {CRISIS_RESOURCES.us.suicide_prevention.description}
            </p>
          </div>
        </div>

        {/* Crisis Text Line */}
        <div className="flex gap-3 p-4 glass bg-white/80 dark:bg-slate-900/80 rounded-xl border border-red-200/50 dark:border-red-900/50 shadow-soft transition-all hover:scale-[1.01]">
          <div className="p-2 bg-red-50 dark:bg-red-900/30 rounded-lg h-fit">
            <MessageSquare className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100">
              {CRISIS_RESOURCES.us.crisis_text.name}
            </h4>
            <p className="text-lg font-semibold text-red-600 dark:text-red-400 my-1">
              {CRISIS_RESOURCES.us.crisis_text.text}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {CRISIS_RESOURCES.us.crisis_text.description}
            </p>
          </div>
        </div>

        {/* Emergency Services */}
        <div className="flex gap-3 p-4 glass bg-red-100/80 dark:bg-red-900/40 rounded-xl border border-red-300/50 dark:border-red-800/50 shadow-soft transition-all hover:scale-[1.01]">
          <div className="p-2 bg-red-200 dark:bg-red-800/50 rounded-lg h-fit">
            <Phone className="w-5 h-5 text-red-700 dark:text-red-300 flex-shrink-0" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100">
              {CRISIS_RESOURCES.us.emergency.name}
            </h4>
            <p className="text-2xl font-bold text-red-700 dark:text-red-300 my-1">
              {CRISIS_RESOURCES.us.emergency.phone}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {CRISIS_RESOURCES.us.emergency.description}
            </p>
          </div>
        </div>

        {/* International Resources */}
        <div className="flex gap-3 p-4 glass bg-white/80 dark:bg-slate-900/80 rounded-xl border border-red-200/50 dark:border-red-900/50 shadow-soft transition-all hover:scale-[1.01]">
          <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg h-fit">
            <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
          </div>
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100">
              {CRISIS_RESOURCES.international.name}
            </h4>
            <a
              href={CRISIS_RESOURCES.international.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline block my-1 font-medium"
            >
              {CRISIS_RESOURCES.international.url}
            </a>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {CRISIS_RESOURCES.international.description}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="text-sm text-gray-600 dark:text-gray-400 border-t border-red-300/30 dark:border-red-800/30 pt-4 text-center">
        You are not alone. These trained professionals are available 24/7 to
        provide support and help you through difficult times.
      </p>
    </div>
  );
}
