import { ProjectsSkeleton } from '@/components/projects/ProjectsSkeleton';

export default function ProjectsLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 h-10 w-48 animate-pulse rounded bg-gray-200" />
      <ProjectsSkeleton />
    </div>
  );
}
