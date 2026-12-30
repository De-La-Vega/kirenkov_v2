import classNames from 'classnames';

import { getSrcSet } from '../../data/media';
import type { TImage } from '../../models';

type TProps = {
    image: TImage;
    /** Fill the parent and crop the picture instead of keeping its aspect ratio */
    cover?: boolean;
    /** Width on the page, lets the browser pick a sharper file than the default small preview */
    sizes?: string;
};

/** Preview picture. The `group` class on the parent zooms it on hover, use it only when a click opens the full size. */
export const Image = ({ image, cover = false, sizes }: TProps) => (
    <img
        src={image.preview.src}
        srcSet={sizes ? getSrcSet(image) : `${image.preview.src} 1x, ${image.previewRetina.src} 2x`}
        sizes={sizes}
        alt={image.alt}
        width={image.preview.width}
        height={image.preview.height}
        loading="lazy"
        className={classNames(
            'transition-transform ease-out group-hover:scale-110',
            cover ? 'size-full object-cover object-left' : 'h-auto max-w-full',
        )}
    />
);
