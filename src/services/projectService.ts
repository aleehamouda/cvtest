import type { Project } from '../types';
import { projectsFixture } from '../data/projects';

const SIMULATED_LATENCY_MS = 250;

export async function getProjects(): Promise<Project[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(projectsFixture), SIMULATED_LATENCY_MS);
  });
}
