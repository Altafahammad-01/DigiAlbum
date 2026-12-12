export interface Size {
  width: number;
  height: number;
}

/**
 * Scale a size down so its longest side is at most `maxSide`.
 * Never scales up. Always returns whole pixels of at least 1.
 */
export function fitWithin(width: number, height: number, maxSide: number): Size {
  if (!(width > 0) || !(height > 0) || !(maxSide > 0)) {
    throw new RangeError('width, height and maxSide must be positive numbers');
  }
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
