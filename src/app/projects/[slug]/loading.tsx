export default function ProjectDetailLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="h-5 w-32 animate-pulse rounded bg-gray-200" />
      <div className="mt-8 h-10 w-3/4 animate-pulse rounded bg-gray-200" />
      <div className="mt-6 space-y-3">
        <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
        <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200" />
      </div>
      <div className="mt-8 h-8 w-48 animate-pulse rounded bg-gray-200" />
      <div className="mt-3 h-10 w-40 animate-pulse rounded bg-gray-200" />
    </div>
  );
}
