import { faYoutube } from '@fortawesome/free-brands-svg-icons/faYoutube';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

import type { TVideo } from '../../models';

type TProps = {
    video: TVideo;
    className?: string;
};

export const YouTubePreview = ({ video, className }: TProps) => {
    const { t } = useTranslation();

    return (
        <a
            href={`https://youtu.be/${video.id}`}
            target="_blank"
            rel="noreferrer"
            aria-label={t('a11y.playVideo')}
            className={classNames(
                'group relative overflow-hidden before:absolute before:inset-0 before:z-1 before:bg-black/38',
                className,
            )}
        >
            <img
                src={video.thumbnail}
                width={video.width}
                height={video.height}
                alt=""
                loading="lazy"
                className="h-auto max-w-full transition-transform ease-out group-hover:scale-110"
            />
            <FontAwesomeIcon
                icon={faYoutube}
                className="absolute top-1/2 left-1/2 z-2 -translate-1/2 text-[48px] text-youtube"
            />
        </a>
    );
};
