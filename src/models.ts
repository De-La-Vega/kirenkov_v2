import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';

import type { SKILLS_TYPE, TIMELINE_KIND, TIMELINE_SIDE } from './enums';

export type TVideo = {
    id: string;
    thumbnail?: string;
    width: number;
    height: number;
};

export type TTimelineItem = {
    id: string;
    from: number;
    to: number | 'now';
    side: TIMELINE_SIDE;
    level?: 1 | 2;
    kind?: TIMELINE_KIND;
    icon?: IconDefinition;
    hasImage?: boolean;
    video?: TVideo;
};

export type TTimelineContent = {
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
    imageGalleryKeys?: string[];
    classification: string[];
};

type TItemCommon = {
    id: string;
    type: SKILLS_TYPE;
    label: string;
    image?: TImage;
    icon: IconDefinition;
};

export type TContentItem = {
    label: string;
    text: string[];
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
    id: string;
    link: string;
    image: TImage;
    label: string;
    tags: string[];
};

type TImageFile = {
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
