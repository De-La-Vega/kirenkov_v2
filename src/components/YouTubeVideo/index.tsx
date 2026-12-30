import { faYoutube } from '@fortawesome/free-brands-svg-icons/faYoutube';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { TVideo } from '../../models';

/** Loads the YouTube player only after a click on the thumbnail. */
export const YouTubeVideo = ({ video }: { video: TVideo }) => {
    const { t } = useTranslation();
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div
            className="relative float-right mb-5 ml-5 overflow-hidden border-2 border-text max-lg:h-auto! max-lg:w-auto! max-lg:max-w-1/2"
            style={{ width: video.width, height: video.height }}
        >
            {isLoaded ? (
                <iframe
                    className="block size-full max-lg:h-auto"
                    width={video.width}
                    height={video.height}
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            ) : (
                <button
                    type="button"
                    aria-label={t('a11y.playVideo')}
                    className="block w-full bg-black before:absolute before:inset-0 before:bg-black/38"
                    onClick={() => setIsLoaded(true)}
                >
                    <img
                        src={video.thumbnail}
                        alt=""
                        width={video.width}
                        height={video.height}
                        className="size-full object-cover"
                    />
                    <FontAwesomeIcon
                        icon={faYoutube}
                        className="absolute top-1/2 left-1/2 -translate-1/2 text-[48px] text-youtube"
                    />
                </button>
            )}
        </div>
    );
};
