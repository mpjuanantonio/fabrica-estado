import { describe, expect, it } from 'vitest';
import { projectStatus } from './project-status.ts';

describe('projectStatus', () => {
  it('rechaza un proyecto sin última versión', () => {
    expect(() => projectStatus({ deployed: '1.2.0', latest: '' })).toThrow(
      'Falta la última versión',
    );
  });
});
