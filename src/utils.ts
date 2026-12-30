import type { TFunction } from 'i18next';
import scrollToElement from 'scroll-to-element';

/**
 * Scroll to item.
 *
 * @param {string} className - class
 */
export function scrollTo (className: string): void {
    scrollToElement('.' + className, {
        duration: 200,
        ease: 'linear',
        offset: 0,
    });
}

/** Reads a nested object or array from the translation files. */
export const translateObject = <T>(t: TFunction, key: string): T => t(key, { returnObjects: true }) as T;
