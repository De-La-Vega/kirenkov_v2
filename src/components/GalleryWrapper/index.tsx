import classNames from 'classnames';
import { Gallery, Item } from 'react-photoswipe-gallery';

import type { TImage } from '../../models';
import { Image } from '../Image';

type TProps = {
    images: TImage[];
    itemClassName?: string;
};

export const GalleryWrapper = ({ images, itemClassName }: TProps) => (
    <Gallery>
        {images.map((image) => (
            <Item<HTMLButtonElement>
                key={image.id}
                original={image.original.src}
                originalSrcset={`${image.original.src} 600w, ${image.originalRetina.src} 1200w`}
                thumbnail={image.preview.src}
                width={image.original.width}
                height={image.original.height}
                alt={image.alt}
            >
                {({ ref, open }) => (
                    <button
                        ref={ref}
                        type="button"
                        onClick={open}
                        className={classNames(
                            'group block overflow-hidden rounded-[4px] shadow-[0_0_20px_0_#0000ff10]',
                            itemClassName,
                        )}
                    >
                        <Image image={image} />
                    </button>
                )}
            </Item>
        ))}
    </Gallery>
);
