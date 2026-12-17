import { useCallback, useState } from 'react';
import type { HistoryEntry, Mode } from '../types';
import { useLocalStorage } from './useLocalStorage';

const HISTORY_KEY = 'rc-history';

export function useHistory() {
  const [history, setHistory] = useLocalStorage<HistoryEntry[]>(HISTORY_KEY, []);

  const addEntry = useCallback(
    (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
      const newEntry: HistoryEntry = {
        ...entry,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
      };
      setHistory((prev) => [newEntry, ...prev].slice(0, 100));
    },
    [setHistory]
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, [setHistory]);

  const removeEntry = useCallback((id: string) => {
    setHistory((prev) => prev.filter((h) => h.id !== id));
  }, [setHistory]);

  return { history, addEntry, clearHistory, removeEntry };
}

export function useMode() {
  const [mode, setMode] = useState<Mode>('choice');
  return { mode, setMode };
}
