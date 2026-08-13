import { describe, expect, it } from 'vitest';

describe('mixed suite', () => {
  it('has a passing case', () => {
    expect([1, 2, 3].length).toBe(3);
  });

  it('has an intentional failure', () => {
    expect('code').toBe('runner');
  });

  it.skip('has a skipped case', () => {
    expect(true).toBe(false);
  });
});
