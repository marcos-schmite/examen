import { useCallback, useEffect, useRef, useState } from 'react';
import { shuffle } from '../utils/cards';

const EMPTY = { bag: [], history: [], index: -1, cycles: 0 };

// Mazo barajado sin repeticiones: recorre todas las cartas del pool antes de
// volver a mezclar, y guarda historial para poder volver a la anterior.
// `isExcluded(id)` permite saltear cartas (p. ej. las ya sabidas) al sacar.
// next/prev/jumpTo devuelven la carta resultante de forma sincrónica.
export function useDrawEngine(poolIds, isExcluded) {
  const [state, setState] = useState(EMPTY);
  const stateRef = useRef(EMPTY);
  const poolRef = useRef(poolIds);
  const excludedRef = useRef(isExcluded);
  const poolKey = poolIds.join('|');

  const commit = useCallback((next) => {
    stateRef.current = next;
    setState(next);
  }, []);

  // Mantener accesibles los últimos valores desde los handlers.
  useEffect(() => {
    poolRef.current = poolIds;
    excludedRef.current = isExcluded;
  });

  // Al cambiar el pool se vuelve a barajar; si la carta actual sigue en el
  // pool, se conserva como punto de partida.
  useEffect(() => {
    const pool = poolKey ? poolKey.split('|') : [];
    const s = stateRef.current;
    const current = s.history[s.index];
    if (current && pool.includes(current)) {
      commit({ bag: shuffle(pool.filter((id) => id !== current)), history: [current], index: 0, cycles: 0 });
    } else {
      commit({ bag: shuffle(pool), history: [], index: -1, cycles: 0 });
    }
  }, [poolKey, commit]);

  const next = useCallback(() => {
    const s = stateRef.current;
    if (s.index < s.history.length - 1) {
      const ns = { ...s, index: s.index + 1 };
      commit(ns);
      return { id: ns.history[ns.index], wrapped: false };
    }

    const excluded = excludedRef.current || (() => false);
    const current = s.history[s.index] ?? null;
    let bag = s.bag.filter((id) => !excluded(id));
    let wrapped = false;

    if (bag.length === 0) {
      const candidates = poolRef.current.filter((id) => !excluded(id));
      if (candidates.length === 0) return null;
      bag = shuffle(candidates);
      wrapped = s.history.length > 0;
      if (bag.length > 1 && bag[bag.length - 1] === current) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
    }

    const id = bag[bag.length - 1];
    commit({
      bag: bag.slice(0, -1),
      history: [...s.history, id],
      index: s.history.length,
      cycles: s.cycles + (wrapped ? 1 : 0),
    });
    return { id, wrapped };
  }, [commit]);

  const prev = useCallback(() => {
    const s = stateRef.current;
    if (s.index <= 0) return null;
    const ns = { ...s, index: s.index - 1 };
    commit(ns);
    return ns.history[ns.index];
  }, [commit]);

  const jumpTo = useCallback(
    (id) => {
      const s = stateRef.current;
      commit({
        ...s,
        bag: s.bag.filter((x) => x !== id),
        history: [...s.history.slice(0, s.index + 1), id],
        index: s.index + 1,
      });
      return id;
    },
    [commit],
  );

  return {
    currentId: state.history[state.index] ?? null,
    next,
    prev,
    jumpTo,
    canPrev: state.index > 0,
    canForward: state.index < state.history.length - 1,
    cycles: state.cycles,
  };
}
