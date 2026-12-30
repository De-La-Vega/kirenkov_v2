import { faRoute } from '@fortawesome/free-solid-svg-icons/faRoute';
import { faUmbrellaBeach } from '@fortawesome/free-solid-svg-icons/faUmbrellaBeach';
import { faUserFriends } from '@fortawesome/free-solid-svg-icons/faUserFriends';
import { faWheelchair } from '@fortawesome/free-solid-svg-icons/faWheelchair';

import type { TTimelineRecord } from '../content/schema';
import content from '../content/timeline.json';
import type { LANGUAGE } from '../enums';
import type { TTimelineItem } from '../models';
import { localize } from './localize';
import { getImage, getVideo } from './media';

const ICON = { route: faRoute, friends: faUserFriends, vacation: faUmbrellaBeach, injury: faWheelchair };

export const getTimelineData = (language: LANGUAGE): TTimelineItem[] =>
    (content as TTimelineRecord[]).map((item, index) => {
        const heading = item.title?.[language] || undefined;

        return {
            id: `timeline-${index}`,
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
    });
