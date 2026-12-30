import tags from '../content/tags.json';
import type { LANGUAGE } from '../enums';
import { localize } from './localize';

const titles = new Map(tags.map(({ id, title }) => [id, title]));

export const getTags = (ids: string[], language: LANGUAGE): string[] =>
    ids.map((id) => {
        const title = titles.get(id);
        if (!title) throw new Error(`Unknown tag "${id}"`);

        return localize(title, language);
    });
