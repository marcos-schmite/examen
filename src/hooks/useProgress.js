import { useCallback, useMemo } from 'react';
import { useStoredState } from './useStoredState';
import { loadJSON } from '../utils/storage';

const EMPTY = { known: [], seen: [] };

export const progressKey = (subjectId, deckId) => `progress:${subjectId}/${deckId}`;

export function readProgress(subjectId, deckId) {
  return loadJSON(progressKey(subjectId, deckId), EMPTY);
}

// Progreso por mazo: cartas vistas y cartas marcadas como sabidas.
export function useProgress(subjectId, deckId) {
  const [state, setState] = useStoredState(progressKey(subjectId, deckId), EMPTY);

  const known = useMemo(() => new Set(state.known), [state.known]);
  const seen = useMemo(() => new Set(state.seen), [state.seen]);

  const markSeen = useCallback(
    (id) => setState((s) => (s.seen.includes(id) ? s : { ...s, seen: [...s.seen, id] })),
    [setState],
  );

  const toggleKnown = useCallback(
    (id) =>
      setState((s) => ({
        ...s,
        known: s.known.includes(id) ? s.known.filter((x) => x !== id) : [...s.known, id],
      })),
    [setState],
  );

  const reset = useCallback(() => setState(EMPTY), [setState]);

  return { known, seen, markSeen, toggleKnown, reset };
}
