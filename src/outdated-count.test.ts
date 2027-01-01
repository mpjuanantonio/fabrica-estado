import { describe, expect, it } from 'vitest';
import { outdatedCount } from './outdated-count.ts';

const upToDate = { deployed: '1.2.0', latest: '1.2.0' };
const outdated = { deployed: '1.1.0', latest: '1.2.0' };

describe('outdatedCount', () => {
  it('cuenta solo los atrasados', () => {
    expect(outdatedCount([outdated, upToDate, outdated])).toBe(2);
  });

  it('devuelve 0 sin proyectos', () => {
    expect(outdatedCount([])).toBe(0);
  });
});
