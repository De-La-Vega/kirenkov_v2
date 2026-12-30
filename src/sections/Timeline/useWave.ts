import { type RefObject, useLayoutEffect } from 'react';

/** Distances from the center of the screen, as a share of its height */
const FOCUS_ZONE = 0.08;
const FADE_ZONE = 0.5;

/** 0 — the element is in focus, 1 — it is completely faded out. */
export const getWave = (top: number, height: number, center: number, viewportHeight: number) => {
    const distance = Math.max(top - center, center - (top + height), 0);
    const progress = Math.min(Math.max((distance / viewportHeight - FOCUS_ZONE) / FADE_ZONE, 0), 1);

    return progress * progress * (3 - 2 * progress); // smoothstep: no jerks at both ends
};

/**
 * Sets `--wave` on every `[data-wave]` element depending on how far it is from the center of the screen.
 * An element with a `[data-wave-anchor]` child is measured by that child.
 *
 * Positions are measured only when the layout changes. While scrolling, one read and a few style writes per frame.
 */
export const useWave = (containerRef: RefObject<HTMLElement | null>, content: unknown) => {
    // biome-ignore lint/correctness/useExhaustiveDependencies: elements have to be collected again for new content
    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const targets = [...container.querySelectorAll<HTMLElement>('[data-wave]')].map((element) => ({
            element,
            anchor: element.querySelector('[data-wave-anchor]') ?? element,
            top: 0,
            height: 0,
            wave: '',
        }));
        let frame = 0;

        const update = () => {
            frame = 0;
            const viewportHeight = window.innerHeight;
            const center = viewportHeight / 2 - container.getBoundingClientRect().top;

            for (const target of targets) {
                const wave = getWave(target.top, target.height, center, viewportHeight).toFixed(3);
                if (wave === target.wave) continue;

                target.wave = wave;
                target.element.style.setProperty('--wave', wave);
            }
        };

        const scheduleUpdate = () => {
            frame ||= requestAnimationFrame(update);
        };

        const measure = () => {
            const containerTop = container.getBoundingClientRect().top;

            for (const target of targets) {
                const { top, height } = target.anchor.getBoundingClientRect();
                target.top = top - containerTop;
                target.height = height;
            }
            update();
        };

        measure();

        const resizeObserver = new ResizeObserver(measure);
        resizeObserver.observe(container);
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
        };
    }, [containerRef, content]);
};
