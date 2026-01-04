import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Suspense } from "react";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col gradient-calm">
      <Navbar />
      <div className="flex-1 pt-16">
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="glass rounded-2xl p-8 shadow-soft animate-pulse">
                <p className="text-muted-foreground">Loading your space...</p>
              </div>
            </div>
          }
        >
          {children}
        </Suspense>
      </div>
      <Suspense fallback={<div className="h-20" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
