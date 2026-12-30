import type { TImage } from '../models';

type TVersion = 'preview' | 'previewRetina' | 'original' | 'originalRetina';
type TFile = { src: string; width: number; height: number };

const files = import.meta.glob<string>('../assets/*/**/*.webp', { eager: true, query: '?url', import: 'default' });

// ../assets/skills/blogging_1_previewRetina_400x298.webp -> skills/blogging_1, previewRetina, 400, 298
const FILE_NAME = /^\.\.\/assets\/(.+)_(preview|previewRetina|original|originalRetina)_(\d+)x(\d+)\.webp$/;

const images = new Map<string, Partial<Record<TVersion, TFile>>>();

for (const [path, src] of Object.entries(files)) {
    const match = FILE_NAME.exec(path);
    if (!match) continue;

    const [, name, version, width, height] = match;
    images.set(name, { ...images.get(name), [version]: { src, width: Number(width), height: Number(height) } });
}

/**
 * Finds an image by its path inside `src/assets`, without the version suffix.
 * To add one, drop its four `<name>_<version>_<width>x<height>.webp` files into the folder.
 */
export const getImage = (name: string, alt: string): TImage => {
    const { preview, previewRetina, original, originalRetina } = images.get(name) ?? {};

    if (!preview || !previewRetina || !original || !originalRetina) {
        throw new Error(`Image "${name}" is missing one of its versions`);
    }

    return { id: name, alt, preview, previewRetina, original, originalRetina };
};
