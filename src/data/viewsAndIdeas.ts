import content from '../content/views-and-ideas.json';
import type { LANGUAGE } from '../enums';
import type { TViewsAndIdeasItem } from '../models';
import { localize } from './localize';
import { getImage } from './media';
import { getTags } from './tags';

export const getViewsAndIdeasData = (language: LANGUAGE): TViewsAndIdeasItem[] =>
    content.map(({ title, link, image, tags }) => {
        const label = localize(title, language);

        return { link, label, image: getImage(image, label), tags: getTags(tags, language) };
    });
