import type { TArticleRecord } from '../content/schema';
import type { LANGUAGE } from '../enums';
import type { TArticle } from '../models';
import { getImage } from './media';
import { getTags } from './tags';

// The build replaces drafts with `null`
const files = import.meta.glob<TArticleRecord | null>('../content/articles/*.md', { eager: true, import: 'default' });

export const ARTICLES_URL = '/articles/';

/** Published articles, the newest first */
export const articleRecords = Object.values(files)
    .filter((record): record is TArticleRecord => Boolean(record?.published))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

type TTranslated = Pick<TArticleRecord, 'slug' | 'lang' | 'translationOf'>;

/** The article itself and its translations */
export const getVersions = <T extends TTranslated>(records: T[], { slug, translationOf }: TTranslated): T[] => {
    const original = translationOf || slug;
    return records.filter((record) => (record.translationOf || record.slug) === original);
};

/** Shows every article once: in the language of the visitor if there is such a version. */
export const pickVersions = <T extends TTranslated>(records: T[], language: LANGUAGE): T[] =>
    records.filter(
        (record) =>
            record.lang === language || !getVersions(records, record).some(({ lang }) => lang === `${language}`),
    );

export const getArticle = (record: TArticleRecord, language: LANGUAGE): TArticle => ({
    slug: record.slug,
    link: `${ARTICLES_URL}${record.slug}/`,
    lang: record.lang,
    date: record.date,
    label: record.title,
    description: record.description,
    image: getImage(record.cover, record.title),
    tags: getTags(record.tags, language),
    linkedin: record.original?.linkedin || undefined,
});

export const getArticlesData = (language: LANGUAGE): TArticle[] =>
    pickVersions(articleRecords, language).map((record) => getArticle(record, language));

export const formatDate = (date: string, language: string) =>
    new Intl.DateTimeFormat(language === 'ru' ? 'ru' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(
        new Date(date),
    );
