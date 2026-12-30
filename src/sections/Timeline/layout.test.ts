import { describe, expect, it } from 'vitest';

import { getTimelineData } from '../../data/timeline';
import { LANGUAGE, TIMELINE_SIDE } from '../../enums';
import type { TTimelineItem } from '../../models';

import { getTimelineLayout } from './layout';

const item = (from: number, to: TTimelineItem['to'], side = TIMELINE_SIDE.RIGHT): TTimelineItem => ({
    id: `${side}-${from}-${to}`,
    from,
    to,
    side,
    description: '',
});

const getYears = (items: TTimelineItem[], currentYear = 2026) =>
    getTimelineLayout(items, currentYear).years.map(({ year }) => year);

describe('getTimelineLayout', () => {
    it('lists only the years covered by items', () => {
        expect(getYears([item(2015, 2015), item(2010, 2012)])).toEqual([2010, 2011, 2012, 2015]);
    });

    it('stretches a period from the badge of its first year to the badge of the last one', () => {
        const { rows } = getTimelineLayout([item(2010, 2012)], 2026);

        // 1: badge 2010, 2: gap, 3: badge 2011, 4: gap, 5: badge 2012
        expect(rows[0]).toMatchObject({ isPoint: false, gridRow: '2 / 5', contentGridRow: '2 / 5' });
    });

    it('puts a single event next to the badge and lets its row grow', () => {
        const { rows, gridTemplateRows } = getTimelineLayout([item(2010, 2011), item(2011, 2011)], 2026);

        expect(rows[1]).toMatchObject({ isPoint: true, gridRow: '3 / 4' });
        expect(gridTemplateRows).toBe('52px minmax(160px, auto) minmax(52px, auto) minmax(0px, auto)');
    });

    it('ends texts on the left before the next period starts', () => {
        const { rows } = getTimelineLayout(
            [item(2015, 2020, TIMELINE_SIDE.LEFT), item(2017, 2018, TIMELINE_SIDE.LEFT), item(2016, 2017)],
            2026,
        );

        expect(rows[0]).toMatchObject({ gridRow: '2 / 11', contentGridRow: '2 / 6' });
    });

    it('keeps texts on the left clear of a single event', () => {
        const { rows } = getTimelineLayout(
            [item(2015, 2017, TIMELINE_SIDE.LEFT), item(2017, 2017, TIMELINE_SIDE.LEFT)],
            2026,
        );

        expect(rows[0]).toMatchObject({ contentGridRow: '2 / 5' });
        expect(rows[1]).toMatchObject({ isPoint: true, gridRow: '5 / 6', contentGridRow: '5 / 6' });
    });

    it('extends ongoing periods every year', () => {
        const items = [item(2024, 'now')];

        expect(getYears(items, 2026)).toEqual([2024, 2025, 2026, 2027]);
        expect(getYears(items, 2028)).toEqual([2024, 2025, 2026, 2027, 2028, 2029]);
        expect(getTimelineLayout(items, 2026).years.filter(({ isNow }) => isNow)).toEqual([
            { year: 2027, isNow: true, gridRow: 7 },
        ]);
    });

    it('shows a period that has started this year', () => {
        expect(getTimelineLayout([item(2026, 'now')], 2026).rows[0]).toMatchObject({
            isPoint: false,
            gridRow: '2 / 3',
        });
    });

    it('does not mutate the data', () => {
        const items = [item(2015, 2016), item(2010, 2011)];
        getTimelineLayout(items, 2026);

        expect(items[0].from).toBe(2015);
    });

    it('has no overlapping items on the right side of the real timeline', () => {
        const right = getTimelineLayout(getTimelineData(LANGUAGE.EN), 2026).rows.filter(
            ({ item }) => item.side === TIMELINE_SIDE.RIGHT,
        );
        const spans = right.map(({ gridRow }) => gridRow.split(' / ').map(Number)).sort(([a], [b]) => a - b);

        for (const [index, [start]] of spans.entries()) {
            expect(start).toBeGreaterThanOrEqual(spans[index - 1]?.[1] ?? 0);
        }
    });
});
