import { useCallback, useState } from 'react';

/**
 * Syncs React state with localStorage as JSON, safely handling invalid JSON and blocked storage.
 * @param {string} key - The localStorage key to read and write.
 * @param {*} initialValue - Fallback value used when nothing is stored or parsing fails.
 * @returns {[*, Function]} Current stored value and a stable setter function.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item);
      }
    } catch {
      // Ignore blocked storage or malformed JSON and use fallback.
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  const setValue = useCallback(
    (value) => {
      setStoredValue((current) => {
        const nextValue = typeof value === 'function' ? value(current) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(nextValue));
        } catch {
          // Ignore storage write errors (e.g. private browsing / quota exceeded).
        }
        return nextValue;
      });
    },
    [key]
  );

  return [storedValue, setValue];
}
