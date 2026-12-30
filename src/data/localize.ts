import type { TSectionRecord } from '../content/schema';
import type { LANGUAGE } from '../enums';
import type { TContentItem } from '../models';

/** Picks the value of the language from a field of the content files. */
export const localize = <T>(value: Record<`${LANGUAGE}`, T>, language: LANGUAGE): T => value[language];

export const getSections = (sections: TSectionRecord[], language: LANGUAGE): TContentItem[] =>
    sections.map(({ title, text }) => ({ label: localize(title, language), text: localize(text, language) }));
