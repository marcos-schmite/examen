import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hash, X, CornerDownLeft } from 'lucide-react';

// "1, 2, 3, 4, 7, 8" → "1–4, 7–8"
function rangesText(numbers) {
  const sorted = [...new Set(numbers)].sort((a, b) => a - b);
  const parts = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (const n of sorted.slice(1)) {
    if (n === prev + 1) {
      prev = n;
      continue;
    }
    parts.push(start === prev ? `${start}` : `${start}–${prev}`);
    start = n;
    prev = n;
  }
  if (start !== undefined) parts.push(start === prev ? `${start}` : `${start}–${prev}`);
  return parts.join(', ');
}

// El panel se monta cada vez que se abre, así el campo arranca vacío.
function Panel({ onClose, cards, categories, activeCategoryId, onPick }) {
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
    return () => clearTimeout(t);
  }, []);

  const catById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);
  const numero = value === '' ? null : Number(value);

  // Los números se repiten entre pestañas (por ejemplo, la 37 amarilla y la 37
  // de teoría): primero va la de la pestaña abierta.
  const matches = useMemo(() => {
    if (numero === null) return [];
    return cards
      .filter((c) => c.numero === numero && catById.has(c.categoria))
      .sort((a, b) => (b.categoria === activeCategoryId) - (a.categoria === activeCategoryId));
  }, [cards, numero, catById, activeCategoryId]);

  const ranges = useMemo(
    () =>
      categories.map((cat) => ({
        cat,
        text: rangesText(cards.filter((c) => c.categoria === cat.id).map((c) => c.numero)),
      })),
    [cards, categories],
  );

  const sectionOf = (card) =>
    catById.get(card.categoria)?.sections?.find((s) => s.id === card.seccion)?.title;

  return (
    <motion.div
      className="numsearch"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar carta por número"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.18 }}
    >
      <header className="sheet__head">
        <div>
          <h2>Buscar por número</h2>
          <p>Te lleva directo a la carta, en cualquier pestaña.</p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar">
          <X size={18} />
        </button>
      </header>

      <label className="search numsearch__field">
        <Hash size={16} />
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={4}
          placeholder="Número de carta"
          aria-label="Número de carta"
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/\D/g, ''))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && matches[0]) onPick(matches[0].id);
          }}
        />
        {matches.length > 0 && (
          <span className="numsearch__enter">
            <CornerDownLeft size={12} /> Enter
          </span>
        )}
      </label>

      {numero === null ? (
        <ul className="numsearch__ranges">
          {ranges.map(({ cat, text }) => (
            <li key={cat.id}>
              <span>{cat.title}</span>
              <b>{text}</b>
            </li>
          ))}
        </ul>
      ) : matches.length > 0 ? (
        <ul className="card-list">
          {matches.map((c) => {
            const section = sectionOf(c);
            return (
              <li key={c.id} className="card-list__item">
                <button type="button" className="card-list__main" onClick={() => onPick(c.id)}>
                  <span className="card-list__num">{c.numero}</span>
                  <span className="card-list__text">
                    <span className="card-list__title">{c.frontText}</span>
                    <span className="card-list__meta">
                      {catById.get(c.categoria)?.title}
                      {section ? ` · ${section}` : ''}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="numsearch__empty">No hay ninguna carta con el número {numero} en este mazo.</p>
      )}
    </motion.div>
  );
}

export default function NumberSearch({ open, onClose, ...panelProps }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className="sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <Panel key="panel" onClose={onClose} {...panelProps} />
        </>
      )}
    </AnimatePresence>
  );
}
