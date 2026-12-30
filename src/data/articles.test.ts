import { describe, expect, it } from 'vitest';

import { LANGUAGE } from '../enums';

import { articleRecords, formatDate, pickVersions } from './articles';

const records = [
    { slug: 'both', lang: 'en' as const },
    { slug: 'oba', lang: 'ru' as const, translationOf: 'both' },
    { slug: 'only-english', lang: 'en' as const, translationOf: '' },
];
const getSlugs = (language: LANGUAGE) => pickVersions(records, language).map(({ slug }) => slug);

describe('articles', () => {
    it('are shown once, in the language of the visitor when there is a translation', () => {
        expect(getSlugs(LANGUAGE.EN)).toEqual(['both', 'only-english']);
        expect(getSlugs(LANGUAGE.RU)).toEqual(['oba', 'only-english']);
    });

    it('are sorted from the newest', () => {
        const dates = articleRecords.map(({ date }) => date);
        expect(dates).toEqual(dates.toSorted().reverse());
    });

    it('have a date in their language', () => {
        expect(formatDate('2026-12-30', 'en')).toBe('30 December 2026');
        expect(formatDate('2026-12-30', 'ru')).toMatch(/^30 декабря 2026/);
    });
});
