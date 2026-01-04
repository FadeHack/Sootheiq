import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div className="min-h-screen gradient-calm">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Header Skeleton */}
        <div className="mb-16 text-center animate-fadeIn">
          <Skeleton className="h-16 w-96 mx-auto mb-4" />
          <Skeleton className="h-8 w-64 mx-auto" />
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="glass shadow-soft rounded-3xl p-10 md:p-12">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <Skeleton className="w-16 h-16 rounded-2xl" />
                <Skeleton className="h-8 w-48" />
              </div>
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-3/4" />
            </div>
          </div>

          <div className="glass shadow-soft rounded-3xl p-10 md:p-12">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <Skeleton className="w-16 h-16 rounded-2xl" />
                <Skeleton className="h-8 w-48" />
              </div>
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-3/4" />
            </div>
          </div>
        </div>

        {/* Features Grid Skeleton */}
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass shadow-soft rounded-2xl p-8">
              <Skeleton className="w-14 h-14 rounded-xl mb-5" />
              <Skeleton className="h-6 w-32 mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
