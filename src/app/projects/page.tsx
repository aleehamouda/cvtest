import { Metadata } from 'next';
import { ProjectsContainer } from '@/components/projects/ProjectsContainer';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A showcase of hands-on projects and experiments.',
};

export default function ProjectsPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Projects</h1>
      <ProjectsContainer />
    </main>
  );
}
