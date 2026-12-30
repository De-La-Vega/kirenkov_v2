import { describe, expect, it } from 'vitest';

import i18n from '../i18n';
import en from '../locales/en/translation.json';
import ru from '../locales/ru/translation.json';
import type { TTimelineContent } from '../models';

import { getImage } from './images';
import { getPortfolioData, getProjectImages } from './portfolio';
import { getSkillsData } from './skills';
import { TIMELINE } from './timeline';
import { getViewsAndIdeasData } from './viewsAndIdeas';

const getKeys = (value: unknown, path = ''): string[] =>
    typeof value === 'object' && value !== null
        ? Object.entries(value).flatMap(([key, child]) => getKeys(child, path ? `${path}.${key}` : key))
        : [path];

describe('translations', () => {
    it('have the same keys in both languages', () => {
        expect(getKeys(ru)).toEqual(expect.arrayContaining(getKeys(en)));
        expect(getKeys(en)).toEqual(expect.arrayContaining(getKeys(ru)));
    });

    it.each([
        ['en', en],
        ['ru', ru],
    ])('describe every timeline item: %s', (_, { timeline }) => {
        const list: Record<string, TTimelineContent> = timeline.list;

        expect(Object.keys(list).sort()).toEqual(TIMELINE.map(({ id }) => id).sort());
        for (const { description } of Object.values(list)) expect(description).toBeTruthy();
    });
});

describe('images', () => {
    it('exist for every item that needs them', () => {
        // Each getter throws if a file is missing
        expect(getSkillsData(i18n.t)).toHaveLength(4);
        expect(getViewsAndIdeasData(i18n.t)).toHaveLength(6);

        for (const { projects = [] } of getPortfolioData(i18n.t)) {
            for (const { imageGalleryKeys } of projects) getProjectImages(imageGalleryKeys);
        }
        for (const { id, hasImage } of TIMELINE) {
            if (hasImage) getImage(`timeline-photos/${id.replaceAll('-', '_')}`, '');
        }
    });

    it('report unknown names', () => {
        expect(() => getImage('skills/unknown', '')).toThrow('skills/unknown');
    });
});
