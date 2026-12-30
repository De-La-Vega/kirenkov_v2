import { useCallback, useState } from 'react';

const read = (key: string): string | null => {
    try {
        return localStorage.getItem(key);
    } catch {
        return null; // storage can be blocked by the browser
    }
};

/** String state persisted in localStorage. Stored values outside of `allowed` are ignored. */
export const useStoredState = <T extends string>(key: string, initialValue: T, allowed?: readonly T[]) => {
    const [value, setValue] = useState<T>(() => {
        const stored = read(key) as T | null;
        return stored !== null && (!allowed || allowed.includes(stored)) ? stored : initialValue;
    });

    const setStoredValue = useCallback(
        (nextValue: T) => {
            setValue(nextValue);
            try {
                localStorage.setItem(key, nextValue);
            } catch {
                // keep the in-memory value
            }
        },
        [key],
    );

    return [value, setStoredValue] as const;
};
