import type { TPublicationRecord } from '../content/schema';
import type { LANGUAGE } from '../enums';
import type { TPublication } from '../models';
import { localize } from './localize';
import { getImage } from './media';
import { getTags } from './tags';

const files = import.meta.glob<TPublicationRecord>('../content/publications/*.json', {
    eager: true,
    import: 'default',
});
const records = Object.values(files).sort((a, b) => a.order - b.order);

export const getPublicationsData = (language: LANGUAGE): TPublication[] =>
    records.map(({ title, link, image, tags }) => {
        const label = localize(title, language);

        return { link, label, image: getImage(image, label), tags: getTags(tags, language) };
    });
