import Link from 'next/link';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      {project.featured && (
        <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          Featured
        </span>
      )}
      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span className="sr-only">View details for {project.name}</span>
      </Link>
      <h3 className="pr-20 text-xl font-semibold text-gray-900">
        {project.name}
      </h3>
      <p className="mt-2 flex-grow text-gray-600">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {project.techStack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700"
          >
            {tech}
          </li>
        ))}
      </ul>
      <div className="relative z-10 mt-4 flex flex-wrap gap-4">
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Repository
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}
