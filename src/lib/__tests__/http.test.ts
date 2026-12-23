import { describe, expect, it } from 'vitest';
import { durationValue, scoreValue } from '../http';

describe('mutation input boundaries', () => {
  it('accepts only integer scores from 1 through 5', () => {
    expect(scoreValue(1)).toBe(1);
    expect(scoreValue('5')).toBe(5);
    expect(scoreValue(0)).toBeNull();
    expect(scoreValue(6)).toBeNull();
    expect(scoreValue(2.5)).toBeNull();
    expect(scoreValue('not-a-score')).toBeNull();
  });

  it('bounds simulation duration to a finite non-negative window', () => {
    expect(durationValue(undefined)).toBe(4);
    expect(durationValue(0)).toBe(0);
    expect(durationValue(168)).toBe(168);
    expect(durationValue(-1)).toBeNull();
    expect(durationValue(169)).toBeNull();
    expect(durationValue(Number.NaN)).toBeNull();
  });
});
