"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function HomeBottomCTA() {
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
      <div className="glass shadow-soft rounded-3xl p-12 text-center">
        <div className="h-12 glass rounded-lg animate-pulse mb-4" />
        <div className="h-6 glass rounded-lg animate-pulse mb-8 max-w-2xl mx-auto" />
        <div className="h-14 w-64 glass rounded-full animate-pulse mx-auto" />
      </div>
    );
  }

  return (
    <div className="glass shadow-soft rounded-3xl p-12 text-center">
      {isLoggedIn ? (
        <>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Welcome Back to Your Safe Space
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your companion is ready to listen and support you whenever you need.
          </p>
          <Link href="/companion">
            <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-medium transition-all hover:scale-105 shadow-lg text-lg">
              Start a Conversation
            </button>
          </Link>
        </>
      ) : (
        <>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands who have found comfort and support through Inner Bloom.
            Take the first step towards emotional well-being today.
          </p>
          <Link href="/auth/sign-up">
            <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-medium transition-all hover:scale-105 shadow-lg text-lg">
              Get Started for Free
            </button>
          </Link>
        </>
      )}
    </div>
  );
}
