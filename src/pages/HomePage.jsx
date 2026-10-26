import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Keyboard, Layers } from 'lucide-react';
import { SUBJECTS } from '../config/subjects';
import { useDeckCards } from '../hooks/useDeckCards';
import { readProgress } from '../hooks/useProgress';

function DeckCard({ subject, deck, index }) {
  const { cards, loading } = useDeckCards(subject.id, deck);
  const knownIds = new Set(readProgress(subject.id, deck.id).known);
  const total = cards.length;
  const known = cards.filter((c) => knownIds.has(c.id)).length;
  const pct = total ? Math.round((known / total) * 100) : 0;
  const DeckIcon = deck.icon || Layers;
  const accent = deck.categories[0].palette.accent;

  let summary = `${total} cartas`;
  if (loading) summary = 'Cargando…';
  else if (total === 0) summary = 'Sin cartas todavía';
  else if (known > 0) summary = `${known}/${total} sabidas`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.06 * index, duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
    >
      <Link to={`/${subject.id}/${deck.id}`} className="deck-card" style={{ '--accent': accent }}>
        <div className="deck-card__head">
          <span className="deck-card__icon">
            <DeckIcon size={20} />
          </span>
          <div className="deck-card__titles">
            <h3>{deck.title}</h3>
            <p>{deck.subtitle}</p>
          </div>
          {deck.isNew && <span className="pill pill--new">Nuevo</span>}
        </div>

        <p className="deck-card__desc">{deck.description}</p>

        <ul className="deck-card__cats">
          {deck.categories.map((cat) => {
            const n = cards.filter((c) => c.categoria === cat.id).length;
            if (!loading && n === 0) return null;
            const Icon = cat.icon;
            return (
              <li key={cat.id} style={{ '--cat': cat.palette.accent }}>
                <Icon size={12} />
                {cat.title}
                <b>{loading ? '…' : n}</b>
              </li>
            );
          })}
        </ul>

        <div className="deck-card__foot">
          <div className="progress__bar progress__bar--thin">
            <span style={{ width: `${pct}%` }} />
          </div>
          <span className="deck-card__progress">{summary}</span>
          <span className="deck-card__go">
            Practicar <ChevronRight size={16} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function HomePage() {
  let index = 0;
  return (
    <div className="home">
      <header className="home__hero">
        <span className="home__logo" aria-hidden="true">
          <Layers size={26} strokeWidth={2.2} />
        </span>
        <h1>Flashcards de estudio</h1>
        <p>Elegí un mazo, sacá una carta y practicá como en el examen.</p>
      </header>

      {SUBJECTS.map((subject) => {
        const SubjectIcon = subject.icon;
        return (
          <section key={subject.id} className="subject" aria-labelledby={`subject-${subject.id}`}>
            <header className="subject__head" style={{ '--accent': subject.accent }}>
              <span className="subject__icon">
                <SubjectIcon size={18} />
              </span>
              <div>
                <h2 id={`subject-${subject.id}`}>{subject.title}</h2>
                <p>{subject.decks.length === 1 ? '1 mazo' : `${subject.decks.length} mazos`}</p>
              </div>
            </header>
            <div className="deck-grid">
              {subject.decks.map((deck) => (
                <DeckCard key={deck.id} subject={subject} deck={deck} index={index++} />
              ))}
            </div>
          </section>
        );
      })}

      <footer className="home__foot">
        <Keyboard size={14} />
        <span>
          En la compu: <kbd>Espacio</kbd> saca carta, <kbd>F</kbd> la da vuelta, <kbd>K</kbd> la marca como
          sabida y <kbd>L</kbd> abre la lista.
        </span>
      </footer>
    </div>
  );
}
