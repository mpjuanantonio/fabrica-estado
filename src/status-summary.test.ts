import { describe, expect, it } from 'vitest';
import { statusSummary } from './status-summary.ts';

const upToDate = { deployed: '1.2.0', latest: '1.2.0' };
const outdated = { deployed: '1.1.0', latest: '1.2.0' };
const notDeployed = { deployed: null, latest: '1.2.0' };

describe('statusSummary', () => {
  it('cuenta dos proyectos al día y uno atrasado', () => {
    expect(statusSummary([upToDate, outdated, upToDate])).toBe(
      'Al día: 2 · Atrasados: 1 · Sin desplegar: 0',
    );
  });

  it('cuenta los proyectos sin desplegar', () => {
    expect(statusSummary([notDeployed])).toBe('Al día: 0 · Atrasados: 0 · Sin desplegar: 1');
  });

  it('devuelve los tres a 0 sin proyectos', () => {
    expect(statusSummary([])).toBe('Al día: 0 · Atrasados: 0 · Sin desplegar: 0');
  });
});
