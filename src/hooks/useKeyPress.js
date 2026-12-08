import { useEffect } from 'react';

/**
 * Runs a callback when a specific key is pressed outside form inputs.
 * @param {string} targetKey - The key name (e.g. 'n') to listen for.
 * @param {(event: KeyboardEvent) => void} handler - Stable callback invoked on key match.
 * @returns {void}
 */
export function useKeyPress(targetKey, handler) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const tag = event.target?.tagName;
      const isEditable =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        event.target?.isContentEditable;

      if (isEditable || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (event.key.toLowerCase() === targetKey.toLowerCase()) {
        event.preventDefault();
        handler(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [targetKey, handler]);
}
