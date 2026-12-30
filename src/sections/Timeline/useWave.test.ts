import { describe, expect, it } from 'vitest';

import { getWave } from './useWave';

const VIEWPORT = 1000;
const CENTER = 5000;
const waveAt = (distance: number) => getWave(CENTER + distance, 100, CENTER, VIEWPORT);

describe('getWave', () => {
    it('keeps an element in focus while the center of the screen is inside it', () => {
        expect(getWave(CENTER - 2000, 4000, CENTER, VIEWPORT)).toBe(0);
        expect(waveAt(50)).toBe(0);
    });

    it('fades out completely outside of the screen', () => {
        expect(waveAt(600)).toBe(1);
        expect(waveAt(5000)).toBe(1);
    });

    it('grows continuously and symmetrically', () => {
        const waves = Array.from({ length: 60 }, (_, index) => waveAt(index * 10));

        for (const [index, wave] of waves.entries()) {
            const previous = waves[index - 1] ?? 0;
            expect(wave).toBeGreaterThanOrEqual(previous);
            expect(wave - previous).toBeLessThan(0.05);
        }
        expect(getWave(CENTER - 400, 100, CENTER, VIEWPORT)).toBeCloseTo(waveAt(300));
    });
});
