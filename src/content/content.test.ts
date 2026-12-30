import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { getPortfolioData } from '../data/portfolio';
import { getSkillsData } from '../data/skills';
import { getTimelineData } from '../data/timeline';
import { getViewsAndIdeasData } from '../data/viewsAndIdeas';
import { LANGUAGE, SKILLS_TYPE } from '../enums';
import en from '../locales/en/translation.json';
import ru from '../locales/ru/translation.json';

import portfolio from './portfolio.json';
import profile from './profile.json';
import projects from './projects.json';
import {
    portfolioSchema,
    profileSchema,
    projectsSchema,
    skillsSchema,
    tagsSchema,
    timelineSchema,
    viewsAndIdeasSchema,
} from './schema';
import skills from './skills.json';
import tags from './tags.json';
import timeline from './timeline.json';
import viewsAndIdeas from './views-and-ideas.json';

const getKeys = (value: unknown, path = ''): string[] =>
    typeof value === 'object' && value !== null
        ? Object.entries(value).flatMap(([key, child]) => getKeys(child, path ? `${path}.${key}` : key))
        : [path];

const expectValid = (schema: z.ZodType, data: unknown) => {
    const { error } = schema.safeParse(data);
    expect(error ? z.prettifyError(error) : '').toBe('');
};

describe('content files', () => {
    it.each([
        ['timeline', timelineSchema, timeline],
        ['skills', skillsSchema, skills],
        ['portfolio', portfolioSchema, portfolio],
        ['projects', projectsSchema, projects],
        ['views-and-ideas', viewsAndIdeasSchema, viewsAndIdeas],
        ['tags', tagsSchema, tags],
        ['profile', profileSchema, profile],
    ])('%s.json has the expected shape', (_, schema, data) => {
        expectValid(schema, data);
    });

    it.each([
        ['projects', projects.map(({ id }) => id)],
        ['tags', tags.map(({ id }) => id)],
        ['views and ideas', viewsAndIdeas.map(({ link }) => link)],
    ])('%s have unique keys', (_, keys) => {
        expect(keys).toEqual([...new Set(keys)]);
    });

    it.each([
        ['skills', skills],
        ['portfolio', portfolio],
    ])('%s.json describes every area once', (_, areas) => {
        expect(areas.map(({ type }) => type).sort()).toEqual(Object.values(SKILLS_TYPE).sort());
    });

    // The getters throw when a tag or a file is missing
    it.each(Object.values(LANGUAGE))('refer to existing tags and media: %s', (language) => {
        for (const getData of [getTimelineData, getSkillsData, getPortfolioData, getViewsAndIdeasData]) {
            expect(getData(language)).not.toHaveLength(0);
        }
    });
});

describe('timeline schema', () => {
    const item = { text: { en: 'Text', ru: 'Текст' }, from: 2020, side: 'left' };

    it.each([
        ['a period', { to: 2021 }, true],
        ['an ongoing period', { ongoing: true }, true],
        ['blank optional fields', { to: 2021, title: { en: '', ru: null }, kind: '', image: null }, true],
        ['no end', {}, false],
        ['two ends', { to: 2021, ongoing: true }, false],
        ['an end before the start', { to: 2019 }, false],
        ['a missing translation', { to: 2021, text: { en: 'Text', ru: '' } }, false],
        ['an unknown field', { to: 2021, foo: 1 }, false],
    ])('%s', (_, fields, isValid) => {
        expect(timelineSchema.safeParse([{ ...item, ...fields }]).success).toBe(isValid);
    });
});

describe('interface translations', () => {
    it('have the same keys in both languages', () => {
        expect(getKeys(ru).sort()).toEqual(getKeys(en).sort());
    });
});
