import { describe, expect, it } from 'vitest';

import { parseArticle } from './articles.ts';

describe('parseArticle', () => {
    it('splits the properties and the text', () => {
        expect(parseArticle('---\ntitle: A\ndate: 2026-01-02\n---\n\nText\n\n---\n\nMore\n')).toEqual({
            meta: { title: 'A', date: '2026-01-02' },
            body: 'Text\n\n---\n\nMore',
        });
    });

    it('rejects a file without properties', () => {
        expect(() => parseArticle('Text')).toThrow('front matter');
    });
});
