import type { TVideoRecord } from '../content/schema';
import type { TImage, TImageFile, TVideo } from '../models';

// The build cuts every picture to these widths, smaller originals are not enlarged
const images = import.meta.glob<TImageFile[]>('../media/**/*.{webp,jpg,jpeg,png}', {
    eager: true,
    query: '?w=200;400;600;1200&format=webp&as=metadata:src;width;height',
    import: 'default',
});
const videos = import.meta.glob<string>('../media/**/*.mp4', { eager: true, query: '?url', import: 'default' });

/** Content files refer to `src/media` as `/media`. */
const find = <T>(files: Record<string, T>, path: string): T => {
    const file = files[`..${path}`];
    if (!file) throw new Error(`File "${path}" is missing in src/media`);

    return file;
};

export const getImage = (path: string, alt: string): TImage => {
    const [preview, previewRetina = preview, original = previewRetina, originalRetina = original] = find(images, path);

    return { id: path, alt, preview, previewRetina, original, originalRetina };
};

/** All widths of the picture, for `srcset` together with `sizes` */
export const getSrcSet = ({ preview, previewRetina, original, originalRetina }: TImage): string =>
    [preview, previewRetina, original, originalRetina].map(({ src, width }) => `${src} ${width}w`).join(', ');

export const getClip = (path: string): string => find(videos, path);

export const getVideo = ({ youtubeId, thumbnail }: TVideoRecord, width: number, height: number): TVideo => ({
    id: youtubeId,
    thumbnail: getImage(thumbnail, '').originalRetina.src,
    width,
    height,
});
