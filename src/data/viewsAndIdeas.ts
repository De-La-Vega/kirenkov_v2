import type { TViewsAndIdeasRecord } from '../content/schema';
import type { LANGUAGE } from '../enums';
import type { TViewsAndIdeasItem } from '../models';
import { localize } from './localize';
import { getImage } from './media';
import { getTags } from './tags';

const files = import.meta.glob<TViewsAndIdeasRecord>('../content/views-and-ideas/*.json', {
    eager: true,
    import: 'default',
});
const records = Object.values(files).sort((a, b) => a.order - b.order);

export const getViewsAndIdeasData = (language: LANGUAGE): TViewsAndIdeasItem[] =>
    records.map(({ title, link, image, tags }) => {
        const label = localize(title, language);

        return { link, label, image: getImage(image, label), tags: getTags(tags, language) };
    });
