import Link from "next/link";
import { Heart } from "lucide-react";
import { ThemeSwitcher } from "./theme-switcher";
import { AuthButton } from "./auth-button";
import { Suspense } from "react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20 dark:border-slate-700/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg group-hover:scale-110 transition-transform">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              Inner Bloom
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Suspense fallback={<div className="h-9 w-20 animate-pulse bg-muted rounded" />}>
              <AuthButton />
            </Suspense>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}
