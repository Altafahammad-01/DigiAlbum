import { describe, expect, it } from 'vitest';
import { fitWithin } from '../src/core/size';

describe('fitWithin', () => {
  it('scales the long edge down to the limit', () => {
    expect(fitWithin(4000, 3000, 1600)).toEqual({ width: 1600, height: 1200 });
    expect(fitWithin(3000, 4000, 1600)).toEqual({ width: 1200, height: 1600 });
  });
  it('never scales up', () => {
    expect(fitWithin(800, 600, 1600)).toEqual({ width: 800, height: 600 });
  });
  it('keeps at least one pixel', () => {
    expect(fitWithin(10000, 1, 100)).toEqual({ width: 100, height: 1 });
  });
  it('rejects invalid input', () => {
    expect(() => fitWithin(0, 10, 100)).toThrow(RangeError);
    expect(() => fitWithin(10, 10, -1)).toThrow(RangeError);
  });
});
