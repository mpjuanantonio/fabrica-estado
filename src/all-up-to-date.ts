import { projectStatus, type Project } from './project-status.ts';

export function allUpToDate(projects: Project[]): boolean {
  return projects.every((project) => projectStatus(project) === 'al día');
}
