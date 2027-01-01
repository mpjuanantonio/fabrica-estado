import { projectStatus, type Project } from './project-status.ts';

export function allUpToDate(projects: Project[]): boolean {
  return projects.some((project) => projectStatus(project) === 'al día');
}
