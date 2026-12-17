import { useCallback } from 'react';
import type { Choice } from '../types';
import { useLocalStorage } from './useLocalStorage';

const CHOICES_KEY = 'rc-choices';

export function useChoices() {
  const [choices, setChoices] = useLocalStorage<Choice[]>(CHOICES_KEY, []);

  const addChoice = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const choice: Choice = { id: crypto.randomUUID(), text: trimmed };
    setChoices((prev) => [...prev, choice]);
  }, [setChoices]);

  const updateChoice = useCallback((id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setChoices((prev) => prev.map((c) => (c.id === id ? { ...c, text: trimmed } : c)));
  }, [setChoices]);

  const deleteChoice = useCallback((id: string) => {
    setChoices((prev) => prev.filter((c) => c.id !== id));
  }, [setChoices]);

  const shuffleChoices = useCallback(() => {
    setChoices((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  }, [setChoices]);

  const clearChoices = useCallback(() => {
    setChoices([]);
  }, [setChoices]);

  const pickRandom = useCallback((): Choice | null => {
    if (choices.length === 0) return null;
    return choices[Math.floor(Math.random() * choices.length)];
  }, [choices]);

  return {
    choices,
    setChoices,
    addChoice,
    updateChoice,
    deleteChoice,
    shuffleChoices,
    clearChoices,
    pickRandom,
    hasChoices: choices.length > 0,
  };
}
