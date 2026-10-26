import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Check, RotateCcw } from 'lucide-react';

// El panel se monta cada vez que se abre, así el buscador arranca limpio.
function SheetPanel({ onClose, cards, category, currentId, known, seen, onPick, onToggleKnown, onReset }) {
  const [query, setQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 260);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? cards.filter((c) => c.searchText.includes(q)) : cards;
    return [...list].sort((a, b) => a.numero - b.numero);
  }, [cards, query]);

  const knownCount = cards.filter((c) => known.has(c.id)).length;
  const sectionTitle = (id) => category.sections?.find((s) => s.id === id)?.title;

  return (
    <motion.aside
      className="sheet"
      role="dialog"
      aria-modal="true"
      aria-label={`Cartas de ${category.title}`}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 380, damping: 38 }}
    >
      <div className="sheet__handle" />
      <header className="sheet__head">
        <div>
          <h2>{category.title}</h2>
          <p>
            {cards.length} cartas · {knownCount} sabidas
          </p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar">
          <X size={18} />
        </button>
      </header>

      <label className="search">
        <Search size={16} />
        <input
          ref={inputRef}
          type="search"
          placeholder="Buscar por número o texto…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>

      <ul className="card-list">
        {filtered.map((c) => {
          const isKnown = known.has(c.id);
          const section = sectionTitle(c.seccion);
          const wasSeen = seen.has(c.id);
          return (
            <li
              key={c.id}
              className={`card-list__item${c.id === currentId ? ' is-current' : ''}${isKnown ? ' is-known' : ''}`}
            >
              <button type="button" className="card-list__main" onClick={() => onPick(c.id)}>
                <span className="card-list__num">{c.numero}</span>
                <span className="card-list__text">
                  <span className="card-list__title">{c.frontText}</span>
                  {(section || wasSeen) && (
                    <span className="card-list__meta">
                      {wasSeen && !isKnown && <span className="dot" title="Vista" />}
                      {section}
                    </span>
                  )}
                </span>
              </button>
              <button
                type="button"
                className={`check-btn${isKnown ? ' is-on' : ''}`}
                onClick={() => onToggleKnown(c.id)}
                aria-pressed={isKnown}
                aria-label={isKnown ? 'Marcar como pendiente' : 'Marcar como sabida'}
              >
                <Check size={14} strokeWidth={3} />
              </button>
            </li>
          );
        })}
        {filtered.length === 0 && <li className="card-list__empty">No hay cartas que coincidan con “{query}”.</li>}
      </ul>

      <footer className="sheet__foot">
        {confirmReset ? (
          <div className="confirm">
            <span>¿Borrar el progreso de todo el mazo?</span>
            <button
              type="button"
              className="chip chip--danger"
              onClick={() => {
                onReset();
                setConfirmReset(false);
              }}
            >
              Sí, borrar
            </button>
            <button type="button" className="chip" onClick={() => setConfirmReset(false)}>
              Cancelar
            </button>
          </div>
        ) : (
          <button type="button" className="chip" onClick={() => setConfirmReset(true)}>
            <RotateCcw size={14} /> Reiniciar progreso del mazo
          </button>
        )}
      </footer>
    </motion.aside>
  );
}

export default function CardListSheet({ open, onClose, ...panelProps }) {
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
          <SheetPanel key="panel" onClose={onClose} {...panelProps} />
        </>
      )}
    </AnimatePresence>
  );
}
