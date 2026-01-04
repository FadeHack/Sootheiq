"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function HomeCTA() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const supabase = createClient();
      const { data } = await supabase.auth.getClaims();
      setIsLoggedIn(!!data?.claims);
      setIsLoading(false);
    }
    checkAuth();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
        <div className="px-8 py-4 glass rounded-full animate-pulse w-48 h-14" />
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
      {isLoggedIn ? (
        <Link href="/protected">
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-medium transition-all hover:scale-105 shadow-lg text-lg">
            Go to Dashboard
          </button>
        </Link>
      ) : (
        <>
          <Link href="/auth/sign-up">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-medium transition-all hover:scale-105 shadow-lg text-lg">
              Start Your Journey
            </button>
          </Link>
          <Link href="/auth/login">
            <button className="px-8 py-4 glass border-purple-200/50 dark:border-purple-800/50 rounded-full font-medium transition-all hover:scale-105 shadow-soft">
              Sign In
            </button>
          </Link>
        </>
      )}
    </div>
  );
}
