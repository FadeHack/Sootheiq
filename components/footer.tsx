"use client";

import { Heart } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full glass border-t border-white/20 dark:border-slate-700/20 backdrop-blur-xl mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Inner Bloom
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your safe space for emotional well-being and healing.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="https://988lifeline.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  Crisis Helpline
                </a>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Notice */}
          <div>
            <h3 className="font-semibold mb-4">Important Notice</h3>
            <p className="text-xs text-muted-foreground">
              This is a support companion, not a replacement for professional mental health care.
              If you're experiencing a crisis, please contact emergency services or a crisis helpline immediately.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/10 dark:border-slate-700/10 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Inner Bloom. Built with care for those who need support.</p>
        </div>
      </div>
    </footer>
  );
}
