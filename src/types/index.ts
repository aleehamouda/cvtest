export interface Project {
  slug: string;
  name: string;
  summary: string;
  description: string;
  techStack: string[];
  repoUrl?: string;
  demoUrl?: string;
  featured: boolean;
}
