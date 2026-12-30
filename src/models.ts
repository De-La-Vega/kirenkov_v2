import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';

import type { LANGUAGE, SKILLS_TYPE, TIMELINE_KIND, TIMELINE_SIDE } from './enums';

export type TVideo = {
    id: string;
    thumbnail?: string;
    width: number;
    height: number;
};

export type TTimelineItem = {
    id: string;
    from: number;
    /** Same as `from` for a single event */
    to: number | 'now';
    side: `${TIMELINE_SIDE}`;
    /** Distance of the bracket from the axis, for overlapping periods on the left side */
    level?: 0 | 1 | 2;
    kind?: `${TIMELINE_KIND}`;
    icon?: IconDefinition;
    image?: TImage;
    video?: TVideo;
    heading?: string;
    subheading?: string;
    description: string;
};

export type TProject = {
    id: string;
    label: string;
    role: string;
    goal: string;
    team: string;
    completedObjectives: string[];
    technologies: string[];
    tools: string[];
    classification: string[];
    images: TImage[];
};

type TItemCommon = {
    type: `${SKILLS_TYPE}`;
    label: string;
    image?: TImage;
    icon: IconDefinition;
};

export type TContentItem = {
    label: string;
    /** May contain **bold**, [links](https://…) and blank lines between paragraphs */
    text: string;
};

export type TSkillsItem = {
    content: TContentItem[];
    imageGallery?: TImage[];
} & TItemCommon;

export type TPortfolioItem = {
    projects?: TProject[];
    content?: TContentItem[];
    videoGallery?: TVideo[];
    video?: TVideo;
} & TItemCommon;

export type TViewsAndIdeasItem = {
    link: string;
    image: TImage;
    label: string;
    tags: string[];
};

export type TArticle = {
    slug: string;
    link: string;
    lang: `${LANGUAGE}`;
    /** YYYY-MM-DD */
    date: string;
    label: string;
    description: string;
    image: TImage;
    tags: string[];
    linkedin?: string;
};

export type TImageFile = {
    src: string;
    width: number;
    height: number;
};

export type TImage = {
    id: string;
    alt: string;
    preview: TImageFile;
    previewRetina: TImageFile;
    /** Full-size version opened in the lightbox */
    original: TImageFile;
    originalRetina: TImageFile;
};
