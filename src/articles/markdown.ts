import { Marked } from 'marked';

import { getImage, getSrcSet } from '../data/media';

const escapeAttribute = (value: string) =>
    value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const marked = new Marked({
    renderer: {
        /** Pictures of the site get the sizes cut by the build */
        image({ href, text }) {
            const alt = escapeAttribute(text);
            if (!href.startsWith('/media/')) return `<img src="${escapeAttribute(href)}" alt="${alt}" loading="lazy">`;

            const image = getImage(href, text);
            const { src, width, height } = image.originalRetina;

            return `<img src="${src}" srcset="${getSrcSet(image)}" sizes="(min-width: 48rem) 46rem, 100vw" width="${width}" height="${height}" alt="${alt}" loading="lazy">`;
        },
    },
});

export const renderMarkdown = (source: string) => marked.parse(source, { async: false });
