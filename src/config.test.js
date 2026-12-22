import { describe, expect, it } from 'vitest';
import { CONFIG } from './config.js';

describe('CONFIG', () =>
{
  it('has three parallax layers with increasing depth', () =>
  {
    expect(CONFIG.layers).toHaveLength(3);
    const depths = CONFIG.layers.map((l) => l.depth);
    expect(depths).toEqual([...depths].sort((a, b) => a - b));
  });
  it('fall speeds are ordered snow < gift < spark', () =>
  {
    expect(CONFIG.speeds.snow[1]).toBeLessThan(CONFIG.speeds.gift[0]);
    expect(CONFIG.speeds.gift[1]).toBeLessThan(CONFIG.speeds.spark[0]);
  });
});
