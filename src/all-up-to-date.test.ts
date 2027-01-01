import { describe, expect, it } from 'vitest';
import { allUpToDate } from './all-up-to-date.ts';

const upToDate = { deployed: '1.2.0', latest: '1.2.0' };
const outdated = { deployed: '1.1.0', latest: '1.2.0' };

describe('allUpToDate', () => {
  it('es cierto si todos están al día', () => {
    expect(allUpToDate([upToDate, upToDate])).toBe(true);
  });

  it('es falso si alguno no está al día', () => {
    expect(allUpToDate([upToDate, outdated])).toBe(false);
  });

  it('es cierto sin proyectos', () => {
    expect(allUpToDate([])).toBe(true);
  });
});
