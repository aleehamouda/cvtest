import { projects } from '@/data/projects';
import { Project } from '@/types';

export async function getProjects(): Promise<Project[]> {
  return Promise.resolve(
    [...projects].sort((a, b) => Number(b.featured) - Number(a.featured))
  );
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | undefined> {
  return Promise.resolve(projects.find((project) => project.slug === slug));
}
