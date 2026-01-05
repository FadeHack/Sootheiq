import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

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
        <Link href="/" className="inline-block group">
          <Image
            src="/logo-lightmode.png"
            alt="SootheIQ"
            width={180}
            height={50}
            className="h-10 w-auto dark:hidden transition-transform group-hover:scale-105"
          />
          <Image
            src="/logo-darkmode.png"
            alt="SootheIQ"
            width={180}
            height={50}
            className="h-10 w-auto hidden dark:block transition-transform group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md">
          <div className="glass shadow-soft rounded-3xl p-8 md:p-10">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Check Your Email
              </h1>
              <p className="text-muted-foreground mb-6">
                Thank you for signing up! We've sent you a confirmation email.
                Please check your inbox and click the link to verify your account.
              </p>
              <Link href="/auth/login">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0">
                  Go to Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
