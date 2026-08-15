export function CvSkeleton() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-12 animate-pulse">
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="w-24 h-24 rounded-full bg-gray-200" />
        <div className="flex-1 space-y-3">
          <div className="h-8 w-48 bg-gray-200 rounded" />
          <div className="h-5 w-40 bg-gray-200 rounded" />
          <div className="h-4 w-28 bg-gray-200 rounded" />
          <div className="h-16 w-full bg-gray-200 rounded" />
          <div className="flex flex-wrap gap-3 pt-1">
            <div className="h-8 w-20 bg-gray-200 rounded-full" />
            <div className="h-8 w-24 bg-gray-200 rounded-full" />
            <div className="h-8 w-20 bg-gray-200 rounded-full" />
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div className="h-7 w-24 bg-gray-200 rounded" />
        <div className="space-y-6">
          <div>
            <div className="h-4 w-24 bg-gray-200 rounded mb-3" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="h-12 bg-gray-200 rounded" />
              <div className="h-12 bg-gray-200 rounded" />
              <div className="h-12 bg-gray-200 rounded" />
            </div>
          </div>
          <div>
            <div className="h-4 w-24 bg-gray-200 rounded mb-3" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="h-12 bg-gray-200 rounded" />
              <div className="h-12 bg-gray-200 rounded" />
              <div className="h-12 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
