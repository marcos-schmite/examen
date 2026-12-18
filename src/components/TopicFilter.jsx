import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';

// Panel para elegir varios temas (secciones) a la vez: las cartas se mezclan
// solo entre los temas marcados. Sin ninguno marcado, entran todos.
function Panel({ onClose, sections, counts, selected, total, poolCount, onToggle, onClear }) {
  const filtering = selected.length > 0;

  return (
    <motion.div
      className="numsearch topics"
      role="dialog"
      aria-modal="true"
      aria-label="Elegir temas"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.18 }}
    >
      <header className="sheet__head">
        <div>
          <h2>Elegir temas</h2>
          <p>Las cartas se mezclan solo entre los temas que marques.</p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar">
          <X size={18} />
        </button>
      </header>

      <div className="topics__list" role="group" aria-label="Temas">
        {sections.map((s) => {
          const on = selected.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              className={`chip topics__chip${on ? ' is-on' : ''}`}
              aria-pressed={on}
              onClick={() => onToggle(s.id)}
            >
              <span className="topics__check" aria-hidden="true">
                {on && <Check size={11} strokeWidth={3} />}
              </span>
              {s.title} <small>{counts[s.id] || 0}</small>
            </button>
          );
        })}
      </div>

      <footer className="topics__foot">
        <span>
          {filtering ? (
            <>
              <b>{selected.length}</b> {selected.length === 1 ? 'tema' : 'temas'} · <b>{poolCount}</b> cartas
            </>
          ) : (
            <>
              Todos los temas · <b>{total}</b> cartas
            </>
          )}
        </span>
        <div className="topics__actions">
          {filtering && (
            <button type="button" className="chip chip--sm" onClick={onClear}>
              Todos
            </button>
          )}
          <button type="button" className="topics__done" onClick={onClose}>
            Listo
          </button>
        </div>
      </footer>
    </motion.div>
  );
}

export default function TopicFilter({ open, onClose, ...panelProps }) {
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
