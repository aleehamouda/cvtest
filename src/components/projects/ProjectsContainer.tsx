import { getProjects } from '@/services/projectService';
import { ProjectsGrid } from './ProjectsGrid';

export async function ProjectsContainer() {
  const projects = await getProjects();

  if (projects.length === 0) {
    return (
      <p className="text-gray-600">No projects available at the moment.</p>
    );
  }

  return <ProjectsGrid projects={projects} />;
}
