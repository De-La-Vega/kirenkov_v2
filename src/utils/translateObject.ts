import type { TFunction } from 'i18next';

/** Reads a nested object or array from the translation files. */
export const translateObject = <T>(t: TFunction, key: string): T => t(key, { returnObjects: true }) as T;
