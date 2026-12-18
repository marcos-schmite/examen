import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Keyboard, Layers } from 'lucide-react';
import { SUBJECTS } from '../config/subjects';
import { useDeckCards } from '../hooks/useDeckCards';
import { readProgress } from '../hooks/useProgress';
import Brand from '../components/Brand';

function DeckCard({ subject, deck, index }) {
  const { cards, loading } = useDeckCards(subject.id, deck);
  const knownIds = new Set(readProgress(subject.id, deck.id).known);
  const total = cards.length;
  const known = cards.filter((c) => knownIds.has(c.id)).length;
  const pct = total ? Math.round((known / total) * 100) : 0;
  const DeckIcon = deck.icon || Layers;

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
      <Link to={`/${subject.id}/${deck.id}`} className="deck-card" style={{ '--accent': subject.accent }}>
        <div className="deck-card__head">
          <span className="deck-card__icon">
            <DeckIcon size={20} />
          </span>
          <div className="deck-card__titles">
            <h3>{deck.title}</h3>
            <p>{deck.subtitle}</p>
          </div>
          {deck.tag && <span className="pill pill--new">{deck.tag}</span>}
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

// Cartel destacado: los mazos que traen `highlight` en la configuración.
function Highlight({ subject, deck }) {
  const { eyebrow, title, text, stats } = deck.highlight;
  return (
    <motion.section
      className="promo"
      aria-label={`${eyebrow}: ${title}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="promo__body">
        <span className="promo__tag">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <ul className="promo__stats">
        {stats.map((s) => (
          <li key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
      <Link to={`/${subject.id}/${deck.id}`} className="promo__cta">
        Practicar para diciembre <ChevronRight size={18} />
      </Link>
    </motion.section>
  );
}

export default function HomePage() {
  let index = 0;
  const highlights = SUBJECTS.flatMap((subject) =>
    subject.decks.filter((deck) => deck.highlight).map((deck) => ({ subject, deck })),
  );

  return (
    <div className="home">
      <div className="home__top">
        <Brand />
        <span className="home__when">Mesa de diciembre</span>
      </div>

      <header className="home__hero">
        <span className="home__eyebrow">SRV // CARTAS_</span>
        <h1>
          Cartas de <em>examen</em>
        </h1>
        <p>Elegí un mazo, sacá una carta y practicá como en el examen: consigna, 30 minutos y a programar.</p>
      </header>

      {highlights.map(({ subject, deck }) => (
        <Highlight key={`${subject.id}/${deck.id}`} subject={subject} deck={deck} />
      ))}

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
        <p className="home__keys">
          <Keyboard size={14} />
          <span>
            En la compu: <kbd>Espacio</kbd> saca carta, <kbd>F</kbd> la da vuelta, <kbd>K</kbd> la marca como
            sabida, <kbd>L</kbd> abre la lista, <kbd>N</kbd> busca una carta por su número y <kbd>T</kbd> elige los temas.
          </span>
        </p>
        <p className="home__sign">
          <Brand size="sm" />
          <span>Somos Revolución</span>
          <a href="https://www.wearesrv.com" target="_blank" rel="noreferrer">
            wearesrv.com
          </a>
        </p>
      </footer>
    </div>
  );
}
