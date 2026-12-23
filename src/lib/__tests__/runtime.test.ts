import { describe, expect, it } from 'vitest';
import { isTruthyFlag } from '../runtime';

describe('runtime deployment flags', () => {
  it('accepts only explicit truthy read-only values', () => {
    expect(isTruthyFlag('true')).toBe(true);
    expect(isTruthyFlag('1')).toBe(true);
    expect(isTruthyFlag(' YES ')).toBe(true);
    expect(isTruthyFlag('false')).toBe(false);
    expect(isTruthyFlag(undefined)).toBe(false);
  });
});
