import Link from "next/link";
import Image from "next/image";
import { ThemeSwitcher } from "./theme-switcher";
import { AuthButton } from "./auth-button";
import { Suspense } from "react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20 dark:border-slate-700/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */} 
          <Link href="/" className="flex items-center group">
            <Image
              src="/logo-lightmode.png"
              alt="SootheIQ"
              width={220}
              height={70}
              className="h-14 w-auto dark:hidden transition-transform group-hover:scale-105"
              priority
            />
            <Image
              src="/logo-darkmode.png"
              alt="SootheIQ"
              width={220}
              height={70}
              className="h-14 w-auto hidden dark:block transition-transform group-hover:scale-105"
              priority
            />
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
