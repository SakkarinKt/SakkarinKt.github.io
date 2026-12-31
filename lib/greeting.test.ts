import { describe, expect, it } from 'vitest';
import { seasonalGreetings } from './greeting';

const english = (y: number, m: number, d: number, h = 12) => seasonalGreetings(new Date(y, m - 1, d, h))?.[2] ?? null;

describe('seasonalGreetings', () => {
	it('covers New Year from Dec 31 to Jan 15, then switches itself off', () => {
		expect(english(2026, 12, 30, 23)).toBeNull();
		expect(english(2026, 12, 31, 0)).toBe('Happy New Year');
		expect(english(2027, 1, 1)).toBe('Happy New Year');
		expect(english(2027, 1, 15, 23)).toBe('Happy New Year');
		expect(english(2027, 1, 16, 0)).toBeNull();
	});

	it('covers Lunar New Year through the Lantern Festival', () => {
		expect(english(2027, 2, 5)).toBeNull();
		expect(english(2027, 2, 6)).toBe('Happy Lunar New Year');
		expect(english(2027, 2, 20)).toBe('Happy Lunar New Year');
		expect(english(2027, 2, 21)).toBeNull();
		expect(english(2028, 1, 26)).toBe('Happy Lunar New Year');
	});

	it('covers Songkran, and nothing on an ordinary day', () => {
		expect(english(2027, 4, 12)).toBeNull();
		expect(english(2027, 4, 13)).toBe('Happy Songkran');
		expect(english(2027, 4, 15)).toBe('Happy Songkran');
		expect(english(2027, 4, 16)).toBeNull();
		expect(english(2027, 9, 28)).toBeNull();
	});

	it('returns a stable reference, which useSyncExternalStore needs', () => {
		expect(seasonalGreetings(new Date(2027, 0, 1))).toBe(seasonalGreetings(new Date(2027, 0, 2)));
	});
});
