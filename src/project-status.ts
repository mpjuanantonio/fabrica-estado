export interface Project {
  deployed: string | null;
  latest: string;
}

export type ProjectStatus = 'al día' | 'atrasado' | 'sin desplegar';

export function projectStatus({ deployed, latest }: Project): ProjectStatus {
  if (latest === '') throw new Error('Falta la última versión');
  if (deployed === null) return 'sin desplegar';
  return deployed === latest ? 'al día' : 'atrasado';
}
