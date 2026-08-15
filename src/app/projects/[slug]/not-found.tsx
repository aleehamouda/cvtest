import Link from 'next/link';

export default function ProjectNotFound() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900">Project not found</h1>
      <p className="mt-4 text-gray-600">
        The project you are looking for does not exist.
      </p>
      <Link
        href="/projects"
        className="mt-6 inline-block font-medium text-blue-600 hover:underline"
      >
        ← Back to projects
      </Link>
    </main>
  );
}
