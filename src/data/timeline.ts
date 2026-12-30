import { faRoute } from '@fortawesome/free-solid-svg-icons/faRoute';
import { faUmbrellaBeach } from '@fortawesome/free-solid-svg-icons/faUmbrellaBeach';
import { faUserFriends } from '@fortawesome/free-solid-svg-icons/faUserFriends';
import { faWheelchair } from '@fortawesome/free-solid-svg-icons/faWheelchair';

import type { TTimelineRecord } from '../content/schema';
import type { LANGUAGE } from '../enums';
import type { TTimelineItem } from '../models';
import { localize } from './localize';
import { getImage, getVideo } from './media';

const files = import.meta.glob<TTimelineRecord>('../content/timeline/*.json', { eager: true, import: 'default' });

const ICON = { route: faRoute, friends: faUserFriends, vacation: faUmbrellaBeach, injury: faWheelchair };

/** By year, left side first, single events before the periods that start in the same year. */
const byPosition = (a: TTimelineItem, b: TTimelineItem) =>
    a.from - b.from || a.side.localeCompare(b.side) || getEnd(a) - getEnd(b);

const getEnd = ({ to }: TTimelineItem) => (to === 'now' ? Number.POSITIVE_INFINITY : to);

export const getTimelineData = (language: LANGUAGE): TTimelineItem[] =>
    Object.entries(files)
        .map(([id, item]): TTimelineItem => {
            const heading = item.title?.[language] || undefined;

            return {
                id,
                heading,
                subheading: item.subtitle?.[language] || undefined,
                description: localize(item.text, language),
                from: item.from,
                to: item.to || 'now',
                side: item.side,
                level: item.level ?? 0,
                kind: item.kind || undefined,
                icon: item.icon ? ICON[item.icon] : undefined,
                image: item.image ? getImage(item.image, heading ?? '') : undefined,
                video: item.video ? getVideo(item.video, 250, 200) : undefined,
            };
        })
        .sort(byPosition);
