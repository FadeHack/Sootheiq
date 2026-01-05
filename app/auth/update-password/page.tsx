import Link from "next/link";
import Image from "next/image";
import { UpdatePasswordForm } from "@/components/update-password-form";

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
            <UpdatePasswordForm />
          </div>
        </div>
      </div>
    </div>
  );
}
