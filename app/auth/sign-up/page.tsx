import { SignUpForm } from "@/components/sign-up-form";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen gradient-calm flex flex-col">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />
      </div>

      {/* Header */}
      <div className="relative z-10 p-6">
        <Link href="/" className="flex items-center gap-2 group w-fit">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg group-hover:scale-110 transition-transform">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Inner Bloom
          </span>
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md">
          <div className="glass shadow-soft rounded-3xl p-8 md:p-10">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Begin Your Journey
              </h1>
              <p className="text-muted-foreground">
                Create an account to start your path to emotional well-being
              </p>
            </div>
            <SignUpForm />
          </div>
        </div>
      </div>
    </div>
  );
}
