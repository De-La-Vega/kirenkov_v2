import { TIMELINE_SIDE } from '../../enums';
import type { TTimelineItem } from '../../models';

/**
 * The timeline is one CSS grid. Every year takes two rows: the badge with the year and the gap below it.
 *
 *     line 1 ┬ badge 1988
 *     line 2 ┼ gap after 1988
 *     line 3 ┼ badge 1989
 *     line 4 ┼ gap after 1989 ...
 *
 * Gaps have a minimum height and grow with their content, so nothing has to be measured in JavaScript.
 */
const BADGE_HEIGHT = 52;
const DEFAULT_GAP = 160;

/** Minimum gap after a year, applied up to the next listed one. Quiet years are denser. */
const GAPS: [fromYear: number, gap: number][] = [
    [2005, 100],
    [2007, 120],
    [2010, 160],
    [2011, 200],
    [2013, 220],
    [2015, 180],
    [2018, 320],
    [2019, 200],
    [2021, DEFAULT_GAP],
];

export const getYearGap = (year: number) => {
    // Childhood: 20px in 1988, 2px more every year
    if (year < 2005) return Math.max(20 + (year - 1988) * 2, 20);

    return GAPS.findLast(([fromYear]) => year >= fromYear)?.[1] ?? DEFAULT_GAP;
};

export type TTimelineRow = {
    item: TTimelineItem;
    isPoint: boolean;
    /** Rows covered by the whole period */
    gridRow: string;
    /** Rows available for the text and photo */
    contentGridRow: string;
};

export type TTimelineLayout = {
    /** `isNow` marks the closing badge of ongoing periods */
    years: { year: number; isNow: boolean; gridRow: number }[];
    gridTemplateRows: string;
    rows: TTimelineRow[];
};

export const getTimelineLayout = (timeline: TTimelineItem[], currentYear: number): TTimelineLayout => {
    // An ongoing period covers the current year completely and ends at the "now" badge after it
    const nowYear = Math.max(currentYear, ...timeline.map(({ from }) => from)) + 1;
    const getEnd = ({ to }: TTimelineItem) => (to === 'now' ? nowYear : to);

    const items = timeline.toSorted((a, b) => a.from - b.from);
    const covered = new Set(
        items.flatMap((item) => Array.from({ length: getEnd(item) - item.from + 1 }, (_, index) => item.from + index)),
    );
    const years = [...covered].sort((a, b) => a - b);
    const hasNow = items.some(({ to }) => to === 'now');

    const badgeLine = new Map(years.map((year, index) => [year, index * 2 + 1]));
    const getBadgeLine = (year: number) => badgeLine.get(year) ?? 1;
    const lastLine = years.length * 2 + 1;

    const rows = items.map((item, index) => {
        const isPoint = item.from === item.to;
        const start = getBadgeLine(item.from) + (isPoint ? 0 : 1);
        const end = isPoint ? start + 1 : getBadgeLine(getEnd(item));

        // Periods on the left overlap, so a text may only use the space before the next one starts
        const next = items.slice(index + 1).find(({ side, from }) => side === item.side && from > item.from);
        // A single event sits next to the badge, a period starts below it
        const nextStart = next ? getBadgeLine(next.from) + (next.from === next.to ? 0 : 1) : lastLine;
        const contentEnd = item.side === TIMELINE_SIDE.LEFT && !isPoint ? nextStart : end;

        return { item, isPoint, gridRow: `${start} / ${end}`, contentGridRow: `${start} / ${contentEnd}` };
    });

    const yearsWithPoints = new Set(rows.filter(({ isPoint }) => isPoint).map(({ item }) => item.from));
    const gridTemplateRows = years
        .flatMap((year, index) => [
            yearsWithPoints.has(year) ? `minmax(${BADGE_HEIGHT}px, auto)` : `${BADGE_HEIGHT}px`,
            `minmax(${index === years.length - 1 ? 0 : getYearGap(year)}px, auto)`,
        ])
        .join(' ');

    return {
        years: years.map((year) => ({ year, isNow: hasNow && year === nowYear, gridRow: getBadgeLine(year) })),
        gridTemplateRows,
        rows,
    };
};
