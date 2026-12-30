import { useTranslation } from 'react-i18next';

import { GalleryWrapper } from '../../components/GalleryWrapper';
import { RichText } from '../../components/RichText';
import { YouTubeVideo } from '../../components/YouTubeVideo';
import type { TPortfolioItem } from '../../models';

export const PortfolioContent = ({ item }: { item: TPortfolioItem }) => {
    const { t } = useTranslation();
    const { label, content, image, videoGallery, video } = item;

    return (
        <div role="tabpanel" aria-label={label} className="border-t-2 border-primary pt-4 text-sm leading-normal">
            {image && <GalleryWrapper images={[image]} itemClassName="float-right mb-5 ml-5" />}
            {video && <YouTubeVideo video={video} />}

            {content && (
                <div>
                    <RichText content={content} />
                </div>
            )}

            {videoGallery && (
                <div className="mt-5 grid grid-cols-[repeat(3,30%)] gap-x-[5%] gap-y-5">
                    {videoGallery.map(({ id, width, height }) => (
                        <div key={id} className="border-2 border-text bg-primary">
                            {/* biome-ignore lint/a11y/useMediaCaption: short clips without captions */}
                            <video
                                width={width}
                                height={height}
                                controls
                                preload="metadata"
                                className="size-full object-cover"
                            >
                                <source src={`${id}#t=0.001`} type="video/mp4" />
                                {t('systemInformation.videoSupport')}
                            </video>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
