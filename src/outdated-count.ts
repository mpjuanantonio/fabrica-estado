import { projectStatus, type Project } from './project-status.ts';

export function outdatedCount(projects: Project[]): number {
  return projects.filter((project) => projectStatus(project) === 'atrasado').length;
}
