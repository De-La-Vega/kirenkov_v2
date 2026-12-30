import { z } from 'zod';

/**
 * Shape of the content files, shared by the types of the app and the test that checks the files.
 * The app only imports types from here, so the validator is not shipped to visitors.
 *
 * The timeline, projects, external links and articles are folders with one file per entry.
 * Optional fields accept `null` and empty strings, because an editor form may save a blank field that way.
 */
const text = z.string().trim().min(1);
const year = z.int().min(1988).max(2100);
const media = z.string().regex(/^\/media\/.+\.\w+$/, 'must be a path like /media/skills/photo.webp');
/** Smaller numbers come first */
const order = z.number();
const area = z.enum(['management', 'programming', 'blogging', 'consulting']);

/** One value per language, e.g. { "en": "Work", "ru": "Работа" } */
const localized = <T extends z.ZodType>(value: T) => z.strictObject({ en: value, ru: value });
const optionalText = localized(z.string().nullish()).nullish();

const video = z.strictObject({ youtubeId: text, thumbnail: media });
const captionedImage = z.strictObject({ title: text, image: media });
/** `text` may contain **bold**, [links](https://…) and blank lines between paragraphs */
const section = z.strictObject({ title: localized(text), text: localized(text) });

const crosspost = z.strictObject({ url: z.url(), publishes: z.iso.date().nullish() });

export const timelineSchema = z
    .strictObject({
        title: optionalText,
        subtitle: optionalText,
        text: localized(text),
        from: year,
        /** Same as `from` for a single event */
        to: year.nullish(),
        /** Lasts until now, `to` stays empty */
        ongoing: z.boolean().nullish(),
        side: z.enum(['left', 'right']),
        /** Moves the bracket of overlapping periods on the left side away from the axis */
        level: z.union([z.literal(0), z.literal(1), z.literal(2)]).nullish(),
        kind: z.enum(['work', 'education', 'hobby']).or(z.literal('')).nullish(),
        /** Shown for single events only */
        icon: z.enum(['route', 'friends', 'vacation', 'injury']).or(z.literal('')).nullish(),
        image: media.or(z.literal('')).nullish(),
        video: video.nullish(),
    })
    .refine(({ to, ongoing }) => Boolean(ongoing) !== Boolean(to), 'needs either "to" or "ongoing"')
    .refine(({ from, to }) => !to || to >= from, '"to" is earlier than "from"');

export const skillsSchema = z.array(
    z.strictObject({
        type: area,
        title: localized(text),
        image: media,
        sections: z.array(section).min(1),
        certificates: z.array(captionedImage).nullish(),
    }),
);

export const portfolioSchema = z.array(
    z.strictObject({
        type: area,
        title: localized(text),
        image: media.or(z.literal('')).nullish(),
        video: video.nullish(),
        sections: z.array(section).nullish(),
        clips: z.array(media).nullish(),
    }),
);

export const projectSchema = z.strictObject({
    area,
    order,
    title: localized(text),
    role: localized(text),
    goal: localized(text),
    team: localized(text),
    objectives: z.array(localized(text)).min(1),
    technologies: z.array(text),
    tools: z.array(text),
    tags: z.array(text),
    gallery: z.array(captionedImage).nullish(),
});

export const viewsAndIdeasSchema = z.strictObject({
    title: localized(text),
    order,
    link: z.url(),
    image: media,
    tags: z.array(text),
});

export const tagsSchema = z.array(z.strictObject({ id: text, title: localized(text) }));

export const profileSchema = z.strictObject({
    positions: z.array(localized(text)).min(1),
    careerStart: year,
});

/** Front matter of `articles/<slug>.md`, the text of the article goes below it */
export const articleSchema = z.strictObject({
    title: text,
    /** Address of the page: /articles/<slug>/, same as the file name */
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'only a-z, 0-9 and single dashes'),
    date: z.iso.date(),
    lang: z.enum(['en', 'ru']),
    /** For the list, search engines and link previews */
    description: text,
    cover: media.startsWith('/media/articles/'),
    tags: z.array(text),
    /** Only `true` puts the article on the site */
    published: z.boolean().nullish(),
    /** Slug of the same article in the other language */
    translationOf: z.string().nullish(),
    original: z.strictObject({ linkedin: z.url().or(z.literal('')).nullish() }).nullish(),
    /** Copies on other platforms, not shown on the site */
    crossposts: z.strictObject({ devto: crosspost.nullish(), medium: crosspost.nullish() }).nullish(),
});

export type TArticleRecord = z.infer<typeof articleSchema>;
export type TTimelineRecord = z.infer<typeof timelineSchema>;
export type TSkillsRecord = z.infer<typeof skillsSchema>[number];
export type TPortfolioRecord = z.infer<typeof portfolioSchema>[number];
export type TProjectRecord = z.infer<typeof projectSchema>;
export type TViewsAndIdeasRecord = z.infer<typeof viewsAndIdeasSchema>;
export type TSectionRecord = z.infer<typeof section>;
export type TVideoRecord = z.infer<typeof video>;
