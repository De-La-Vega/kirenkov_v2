import { faRoute } from '@fortawesome/free-solid-svg-icons/faRoute';
import { faUmbrellaBeach } from '@fortawesome/free-solid-svg-icons/faUmbrellaBeach';
import { faUserFriends } from '@fortawesome/free-solid-svg-icons/faUserFriends';
import { faWheelchair } from '@fortawesome/free-solid-svg-icons/faWheelchair';

import defaThumbnail from '../assets/timeline-photos/thumbnail-defa.jpeg';
import { TIMELINE_KIND as KIND, TIMELINE_SIDE as SIDE } from '../enums';
import type { TTimelineItem } from '../models';

/**
 * Texts live in `timeline.list.<id>` of the translation files, photos in
 * `assets/timeline-photos/<id with underscores>_*.webp`.
 *
 * - `from === to` is a single event with an icon next to the year;
 * - `to: 'now'` is an ongoing period that always lasts until the current year;
 * - `level` moves the bracket of overlapping periods on the left side away from the axis.
 */
export const TIMELINE: TTimelineItem[] = [
    // Left: education, hobbies and stages of the career
    { id: 'timeline-id-1', from: 1988, to: 1994, side: SIDE.LEFT, hasImage: true },
    { id: 'timeline-id-2', from: 1994, to: 2005, side: SIDE.LEFT, kind: KIND.EDUCATION, hasImage: true },
    { id: 'timeline-id-36', from: 1998, to: 2000, side: SIDE.LEFT, level: 1, kind: KIND.HOBBY, hasImage: true },
    { id: 'timeline-id-37', from: 2002, to: 2004, side: SIDE.LEFT, level: 1, kind: KIND.HOBBY, hasImage: true },
    { id: 'timeline-id-3', from: 2005, to: 2010, side: SIDE.LEFT, kind: KIND.EDUCATION, hasImage: true },
    { id: 'timeline-id-4', from: 2007, to: 2015, side: SIDE.LEFT, level: 1, kind: KIND.WORK },
    { id: 'timeline-id-5', from: 2010, to: 2015, side: SIDE.LEFT, kind: KIND.WORK },
    { id: 'timeline-id-34', from: 2011, to: 2012, side: SIDE.LEFT, level: 2, kind: KIND.HOBBY },
    { id: 'timeline-id-6', from: 2015, to: 2024, side: SIDE.LEFT, kind: KIND.WORK, hasImage: true },
    { id: 'timeline-id-7', from: 2017, to: 2018, side: SIDE.LEFT, level: 1, kind: KIND.EDUCATION, hasImage: true },
    { id: 'timeline-id-8', from: 2018, to: 2021, side: SIDE.LEFT, level: 1, kind: KIND.HOBBY, hasImage: true },
    { id: 'timeline-id-35', from: 2019, to: 2023, side: SIDE.LEFT, level: 2, kind: KIND.HOBBY },
    { id: 'timeline-id-9', from: 2021, to: 2022, side: SIDE.LEFT, level: 1, kind: KIND.HOBBY, hasImage: true },
    { id: 'timeline-id-10', from: 2022, to: 2024, side: SIDE.LEFT, level: 1, kind: KIND.HOBBY, hasImage: true },
    { id: 'timeline-id-11', from: 2023, to: 2024, side: SIDE.LEFT, level: 2, kind: KIND.EDUCATION },

    // Right: life events and jobs
    { id: 'timeline-id-12', from: 1988, to: 1994, side: SIDE.RIGHT, hasImage: true },
    { id: 'timeline-id-13', from: 1994, to: 1998, side: SIDE.RIGHT, kind: KIND.EDUCATION, hasImage: true },
    { id: 'timeline-id-14', from: 1998, to: 2003, side: SIDE.RIGHT, kind: KIND.EDUCATION, hasImage: true },
    { id: 'timeline-id-15', from: 2003, to: 2005, side: SIDE.RIGHT, kind: KIND.EDUCATION, hasImage: true },
    { id: 'timeline-id-16', from: 2005, to: 2007, side: SIDE.RIGHT },
    { id: 'timeline-id-17', from: 2007, to: 2007, side: SIDE.RIGHT, icon: faUserFriends },
    { id: 'timeline-id-18', from: 2007, to: 2010, side: SIDE.RIGHT, kind: KIND.WORK, hasImage: true },
    { id: 'timeline-id-32', from: 2010, to: 2010, side: SIDE.RIGHT, icon: faRoute },
    { id: 'timeline-id-19', from: 2010, to: 2011, side: SIDE.RIGHT, kind: KIND.WORK },
    {
        id: 'timeline-id-20',
        from: 2011,
        to: 2013,
        side: SIDE.RIGHT,
        kind: KIND.WORK,
        video: { id: 'IeStuiaomis', width: 250, height: 200, thumbnail: defaThumbnail },
    },
    { id: 'timeline-id-21', from: 2013, to: 2014, side: SIDE.RIGHT, kind: KIND.WORK },
    { id: 'timeline-id-33', from: 2014, to: 2014, side: SIDE.RIGHT, icon: faWheelchair },
    { id: 'timeline-id-22', from: 2014, to: 2015, side: SIDE.RIGHT, kind: KIND.WORK, hasImage: true },
    { id: 'timeline-id-23', from: 2015, to: 2015, side: SIDE.RIGHT, icon: faRoute },
    { id: 'timeline-id-24', from: 2015, to: 2018, side: SIDE.RIGHT, kind: KIND.WORK, hasImage: true },
    { id: 'timeline-id-25', from: 2018, to: 2018, side: SIDE.RIGHT, icon: faRoute },
    { id: 'timeline-id-26', from: 2018, to: 2019, side: SIDE.RIGHT, kind: KIND.WORK, hasImage: true },
    { id: 'timeline-id-27', from: 2019, to: 2019, side: SIDE.RIGHT, icon: faRoute },
    { id: 'timeline-id-28', from: 2019, to: 2021, side: SIDE.RIGHT, kind: KIND.WORK, hasImage: true },
    { id: 'timeline-id-29', from: 2021, to: 2021, side: SIDE.RIGHT, icon: faUmbrellaBeach },
    { id: 'timeline-id-30', from: 2021, to: 2024, side: SIDE.RIGHT, kind: KIND.WORK, hasImage: true },
    { id: 'timeline-id-38', from: 2024, to: 2024, side: SIDE.RIGHT, icon: faRoute },
    { id: 'timeline-id-31', from: 2024, to: 2026, side: SIDE.RIGHT, kind: KIND.WORK },
    { id: 'timeline-id-39', from: 2026, to: 2026, side: SIDE.RIGHT, icon: faRoute },
    { id: 'timeline-id-40', from: 2026, to: 'now', side: SIDE.RIGHT, kind: KIND.WORK, hasImage: true },
];
