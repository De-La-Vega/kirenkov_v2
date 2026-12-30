import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

import { GalleryWrapper } from '../../components/GalleryWrapper';
import { YouTubePreview } from '../../components/YouTubePreview';
import { getImage } from '../../data/images';
import { TIMELINE_SIDE } from '../../enums';
import type { TTimelineContent, TTimelineItem } from '../../models';
import { translateObject } from '../../utils/translateObject';

import type { TTimelineRow } from './layout';

type TContentProps = {
    item: TTimelineItem;
    className?: string;
};

const Text = ({ item, className }: TContentProps) => {
    const { t } = useTranslation();
    const { heading, subheading, description } = translateObject<TTimelineContent>(t, `timeline.list.${item.id}`);

    return (
        <div data-wave-anchor className={classNames('min-w-0 flex-1 wrap-break-word', className)}>
            {heading && (
                <h3 className="text-xs leading-normal font-semibold lg:text-md lg:leading-[1.15]">{heading}</h3>
            )}
            {subheading && (
                <p className="mt-1 text-2xs leading-normal text-gray lg:text-sm lg:leading-[1.15]">{subheading}</p>
            )}
            <p className="text-2xs leading-normal not-first:mt-2 lg:text-sm lg:leading-normal">{description}</p>
        </div>
    );
};

const Media = ({ item, className }: TContentProps) => {
    const { t } = useTranslation();
    const mediaClassName = classNames('max-w-2/5 max-md:hidden', className);

    if (item.video) return <YouTubePreview video={item.video} className={mediaClassName} />;
    if (!item.hasImage) return null;

    const image = getImage(`timeline-photos/${item.id.replaceAll('-', '_')}`, t(`timeline.list.${item.id}.heading`));

    return <GalleryWrapper images={[image]} itemClassName={mediaClassName} />;
};

/** Offsets of the bracket and of the text next to it, by level */
const LEVEL_CLASS = {
    0: { bracket: '', text: 'mr-7' },
    1: { bracket: 'mr-4', text: 'mr-11' },
    2: { bracket: 'mr-8', text: 'mr-15' },
};

export const TimelineItem = ({ item, isPoint, gridRow, contentGridRow }: TTimelineRow) => {
    if (item.side === TIMELINE_SIDE.LEFT && isPoint) {
        return (
            <div
                data-wave
                data-timeline-item
                className="fade-wave z-5 col-start-1 flex items-center gap-5 pr-2 max-md:py-1"
                style={{ gridRow }}
            >
                <Text item={item} className="text-right" />
                {item.icon && <FontAwesomeIcon icon={item.icon} />}
            </div>
        );
    }

    if (item.side === TIMELINE_SIDE.LEFT) {
        const level = LEVEL_CLASS[item.level ?? 0];

        return (
            <>
                <div
                    data-wave
                    data-timeline-item
                    className={classNames(
                        'fade-wave col-start-1 w-2 justify-self-end border-2 border-r-0 border-primary',
                        level.bracket,
                    )}
                    style={{ gridRow }}
                />
                <div
                    data-wave
                    data-timeline-item
                    className="fade-wave col-start-1 flex gap-5 self-start"
                    style={{ gridRow: contentGridRow }}
                >
                    <Media item={item} className="self-start" />
                    <Text item={item} className={level.text} />
                </div>
            </>
        );
    }

    return (
        <div
            data-wave
            data-timeline-item
            className={classNames('fade-wave slide-wave col-start-3 flex items-center gap-5', {
                'z-5 pl-2 max-md:py-1': isPoint,
            })}
            style={{ gridRow }}
        >
            {isPoint && item.icon && <FontAwesomeIcon icon={item.icon} />}
            {!isPoint && (
                <div className="relative w-2 self-stretch border-2 border-l-0 border-primary before:absolute before:top-1/2 before:right-[-0.354rem] before:size-2 before:-translate-y-1/2 before:rotate-45 before:border-t-2 before:border-r-2 before:border-primary before:bg-surface-0" />
            )}
            <Text item={item} />
            <Media item={item} className="self-center" />
        </div>
    );
};
