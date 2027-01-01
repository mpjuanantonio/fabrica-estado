import { projectStatus, type Project, type ProjectStatus } from './project-status.ts';

export function statusSummary(projects: Project[]): string {
  const statuses = projects.map(projectStatus);
  const count = (wanted: ProjectStatus) =>
    String(statuses.filter((status) => status === wanted).length);
  return `Al día: ${count('al día')} · Atrasados: ${count('atrasado')} · Sin desplegar: ${count('sin desplegar')}`;
}
