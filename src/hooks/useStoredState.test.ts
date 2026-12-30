import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { useStoredState } from './useStoredState';

const ALLOWED = ['a', 'b'] as const;
const render = () => renderHook(() => useStoredState<'a' | 'b'>('key', 'a', ALLOWED));

describe('useStoredState', () => {
    beforeEach(() => localStorage.clear());

    it('starts with the initial value and does not store it', () => {
        expect(render().result.current[0]).toBe('a');
        expect(localStorage.getItem('key')).toBeNull();
    });

    it('restores and saves the value', () => {
        localStorage.setItem('key', 'b');
        const { result } = render();
        expect(result.current[0]).toBe('b');

        act(() => result.current[1]('a'));
        expect(result.current[0]).toBe('a');
        expect(localStorage.getItem('key')).toBe('a');
    });

    it('ignores unknown stored values', () => {
        localStorage.setItem('key', 'broken');
        expect(render().result.current[0]).toBe('a');
    });
});
