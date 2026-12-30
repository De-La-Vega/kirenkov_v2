import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { getArticlesData } from '../data/articles';
import { getPortfolioData } from '../data/portfolio';
import { getSkillsData } from '../data/skills';
import { getTimelineData } from '../data/timeline';
import { getViewsAndIdeasData } from '../data/viewsAndIdeas';
import { LANGUAGE, SKILLS_TYPE } from '../enums';
import en from '../locales/en/translation.json';
import ru from '../locales/ru/translation.json';

import portfolio from './portfolio.json';
import profile from './profile.json';
import {
    articleSchema,
    portfolioSchema,
    profileSchema,
    projectSchema,
    skillsSchema,
    tagsSchema,
    timelineSchema,
    viewsAndIdeasSchema,
} from './schema';
import skills from './skills.json';
import tags from './tags.json';

const getKeys = (value: unknown, path = ''): string[] =>
    typeof value === 'object' && value !== null
        ? Object.entries(value).flatMap(([key, child]) => getKeys(child, path ? `${path}.${key}` : key))
        : [path];

const expectValid = (schema: z.ZodType, data: unknown) => {
    const { error } = schema.safeParse(data);
    expect(error ? z.prettifyError(error) : '').toBe('');
};

const entries = import.meta.glob('./*/*.json', { eager: true, import: 'default' });
const articles = import.meta.glob<Record<string, unknown>>('./articles/*.md', { eager: true, import: 'default' });
const articleTexts = import.meta.glob<string>('./articles/*.md', { eager: true, query: '?body', import: 'default' });
const ENTRY_SCHEMA: Record<string, z.ZodType> = {
    timeline: timelineSchema,
    projects: projectSchema,
    'views-and-ideas': viewsAndIdeasSchema,
};

describe('content files', () => {
    it.each([
        ['skills', skillsSchema, skills],
        ['portfolio', portfolioSchema, portfolio],
        ['tags', tagsSchema, tags],
        ['profile', profileSchema, profile],
    ])('%s.json has the expected shape', (_, schema, data) => {
        expectValid(schema, data);
    });

    it.each(Object.entries(entries))('%s has the expected shape', (path, data) => {
        expectValid(ENTRY_SCHEMA[path.split('/')[1]], data);
    });

    it.each(Object.entries(articles))('%s has the expected shape', (path, data) => {
        expectValid(articleSchema, data);
        expect(path).toBe(`./articles/${data.slug}.md`);
        expect(articleTexts[path]).not.toBe('');
    });

    it('link translations to an original in the other language', () => {
        for (const { lang, translationOf } of Object.values(articles)) {
            if (!translationOf) continue;
            const original = articles[`./articles/${translationOf}.md`];
            expect(original?.translationOf || '').toBe('');
            expect([lang, original?.lang].sort()).toEqual(['en', 'ru']);
        }
    });

    it('have unique tags and links', () => {
        const links = getViewsAndIdeasData(LANGUAGE.EN).map(({ link }) => link);

        for (const keys of [tags.map(({ id }) => id), links]) expect(keys).toEqual([...new Set(keys)]);
    });

    it.each([
        ['skills', skills],
        ['portfolio', portfolio],
    ])('%s.json describes every area once', (_, areas) => {
        expect(areas.map(({ type }) => type).sort()).toEqual(Object.values(SKILLS_TYPE).sort());
    });

    // The getters throw when a tag or a file is missing
    it.each(Object.values(LANGUAGE))('refer to existing tags and media: %s', (language) => {
        for (const getData of [
            getTimelineData,
            getSkillsData,
            getPortfolioData,
            getViewsAndIdeasData,
            getArticlesData,
        ]) {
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
        expect(timelineSchema.safeParse({ ...item, ...fields }).success).toBe(isValid);
    });
});

describe('interface translations', () => {
    it('have the same keys in both languages', () => {
        expect(getKeys(ru).sort()).toEqual(getKeys(en).sort());
    });
});
