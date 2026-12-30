import classNames from 'classnames';

import type { TImage } from '../../models';

type TProps = {
    image: TImage;
    /** Fill the parent and crop the picture instead of keeping its aspect ratio */
    cover?: boolean;
};

/** Preview picture. The parent must have the `group` class to zoom it on hover. */
export const Image = ({ image: { alt, preview, previewRetina }, cover = false }: TProps) => (
    <img
        src={preview.src}
        srcSet={`${preview.src} 1x, ${previewRetina.src} 2x`}
        alt={alt}
        width={preview.width}
        height={preview.height}
        loading="lazy"
        className={classNames(
            'transition-transform ease-out group-hover:scale-110',
            cover ? 'size-full object-cover object-left' : 'h-auto max-w-full',
        )}
    />
);
