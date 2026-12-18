import { useEffect, useState } from 'react';
import { parseCSV } from '../utils/csvParser';
import { normalizeCard } from '../utils/cards';

// Caché por mazo: cada CSV se descarga una sola vez por sesión.
const cache = new Map();

const keyOf = (subjectId, deck) => `${subjectId}/${deck.id}`;

// Solo quedan las cartas de las categorías que muestra el mazo: así una categoría
// oculta (por ejemplo, la teoría del CSV de PI2) tampoco suma en los contadores.
function finalize(rawCards, deck) {
  const visible = new Set(deck.categories.map((c) => c.id));
  const seen = new Set();
  return rawCards
    .map((raw, i) => {
      const card = normalizeCard(raw, deck.id, i);
      if (seen.has(card.id)) card.id = `${card.id}-${i}`;
      seen.add(card.id);
      return card;
    })
    .filter((card) => visible.has(card.categoria));
}

export function loadDeckCards(subjectId, deck) {
  const key = keyOf(subjectId, deck);
  let entry = cache.get(key);
  if (entry) return entry.promise;

  entry = {};
  const { source } = deck;
  if (source.type === 'static') {
    entry.cards = finalize(source.cards, deck);
    entry.promise = Promise.resolve(entry.cards);
  } else {
    entry.promise = fetch(source.path)
      .then((res) => {
        if (!res.ok) throw new Error(`No se pudo cargar ${source.path} (HTTP ${res.status})`);
        return res.text();
      })
      .then((text) => {
        entry.cards = finalize(parseCSV(text), deck);
        return entry.cards;
      });
    entry.promise.catch(() => cache.delete(key));
  }
  cache.set(key, entry);
  return entry.promise;
}

// Cartas ya disponibles (los mazos estáticos se resuelven al instante).
export function peekDeckCards(subjectId, deck) {
  if (deck.source.type === 'static') loadDeckCards(subjectId, deck);
  return cache.get(keyOf(subjectId, deck))?.cards ?? null;
}

export function useDeckCards(subjectId, deck) {
  const key = keyOf(subjectId, deck);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (peekDeckCards(subjectId, deck)) return undefined;
    let alive = true;
    loadDeckCards(subjectId, deck)
      .then((cards) => {
        if (alive) setResult({ key, cards, error: null });
      })
      .catch((error) => {
        console.error(error);
        if (alive) setResult({ key, cards: [], error });
      });
    return () => {
      alive = false;
    };
  }, [subjectId, deck, key]);

  const cached = peekDeckCards(subjectId, deck);
  if (cached) return { cards: cached, loading: false, error: null };
  if (result && result.key === key) return { cards: result.cards, loading: false, error: result.error };
  return { cards: [], loading: true, error: null };
}
