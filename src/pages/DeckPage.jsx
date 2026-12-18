import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Volume2, VolumeX, Shuffle, ChevronLeft, Check, List, ListFilter, Hash, SlidersHorizontal } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BRAND, findDeck } from '../config/subjects';
import { useDeckCards } from '../hooks/useDeckCards';
import { useDrawEngine } from '../hooks/useDrawEngine';
import { useProgress } from '../hooks/useProgress';
import { useStoredState } from '../hooks/useStoredState';
import { useToast } from '../hooks/useToast';
import { playSound } from '../utils/audio';
import Flashcard from '../components/Flashcard';
import CategoryTabs from '../components/CategoryTabs';
import CardListSheet from '../components/CardListSheet';
import NumberSearch from '../components/NumberSearch';
import TopicFilter from '../components/TopicFilter';
import ExamTimer from '../components/ExamTimer';
import Toast from '../components/Toast';
import Brand from '../components/Brand';

export default function DeckPage() {
  const { subjectId, deckId } = useParams();
  const { subject, deck } = findDeck(subjectId, deckId);

  if (!deck) return <Navigate to={subject ? `/${subject.id}` : '/'} replace />;

  // `key` remonta la práctica al cambiar de mazo: estado y progreso limpios.
  return <DeckPractice key={`${subject.id}/${deck.id}`} subject={subject} deck={deck} />;
}

function DeckPractice({ subject, deck }) {
  const { cards, loading, error } = useDeckCards(subject.id, deck);
  const progress = useProgress(subject.id, deck.id);
  const [soundEnabled, setSoundEnabled] = useStoredState('prefs:sound', true);
  const [onlyPending, setOnlyPending] = useStoredState('prefs:onlyPending', false);
  const [categoryId, setCategoryId] = useState(deck.categories[0].id);
  // Temas elegidos por pestaña (varios a la vez). Vacío = todos los temas.
  const [topicsByCategory, setTopicsByCategory] = useState({});
  const [flippedId, setFlippedId] = useState(null);
  const [listOpen, setListOpen] = useState(false);
  const [numberOpen, setNumberOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);
  const { toast, showToast } = useToast();

  // Categorías que realmente tienen cartas
  const countsByCategory = useMemo(() => {
    const m = {};
    cards.forEach((c) => {
      m[c.categoria] = (m[c.categoria] || 0) + 1;
    });
    return m;
  }, [cards]);
  const visibleCategories = useMemo(
    () => deck.categories.filter((c) => (countsByCategory[c.id] || 0) > 0),
    [deck, countsByCategory],
  );

  // Si la elegida no tiene cartas, se usa la primera disponible.
  const chosen = deck.categories.find((c) => c.id === categoryId);
  const category =
    chosen && (visibleCategories.length === 0 || visibleCategories.some((c) => c.id === chosen.id))
      ? chosen
      : (visibleCategories[0] ?? deck.categories[0]);

  const categoryCards = useMemo(() => cards.filter((c) => c.categoria === category.id), [cards, category.id]);
  const sections = useMemo(() => category.sections ?? [], [category]);
  const countsBySection = useMemo(() => {
    const m = {};
    categoryCards.forEach((c) => {
      m[c.seccion] = (m[c.seccion] || 0) + 1;
    });
    return m;
  }, [categoryCards]);
  const selectedTopics = useMemo(
    () => (topicsByCategory[category.id] ?? []).filter((id) => sections.some((s) => s.id === id)),
    [topicsByCategory, category.id, sections],
  );
  const poolCards = useMemo(
    () => (selectedTopics.length === 0 ? categoryCards : categoryCards.filter((c) => selectedTopics.includes(c.seccion))),
    [categoryCards, selectedTopics],
  );
  const poolIds = useMemo(() => poolCards.map((c) => c.id), [poolCards]);
  const cardsById = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);

  const isExcluded = useCallback((id) => onlyPending && progress.known.has(id), [onlyPending, progress.known]);
  const engine = useDrawEngine(poolIds, isExcluded);
  const currentCard = engine.currentId ? (cardsById.get(engine.currentId) ?? null) : null;
  const flipped = currentCard != null && flippedId === currentCard.id;

  const pendingCount = poolCards.filter((c) => !progress.known.has(c.id)).length;
  const knownInCategory = categoryCards.filter((c) => progress.known.has(c.id)).length;
  const seenInCategory = categoryCards.filter((c) => progress.seen.has(c.id)).length;
  const isKnown = currentCard ? progress.known.has(currentCard.id) : false;
  const sectionTitle = category.sections?.find((s) => s.id === currentCard?.seccion)?.title;
  const progressPct = categoryCards.length ? Math.round((knownInCategory / categoryCards.length) * 100) : 0;
  const pal = category.palette;

  useEffect(() => {
    document.title = `${deck.title} · ${subject.short} · WEARESRV`;
    return () => {
      document.title = 'WEARESRV · Cartas de examen';
    };
  }, [deck.title, subject.short]);

  const burst = (opts = {}) =>
    confetti({
      particleCount: 24,
      spread: 55,
      startVelocity: 28,
      origin: { y: 0.72 },
      colors: [pal.accent, '#ffffff', BRAND.azul, BRAND.naranja],
      disableForReducedMotion: true,
      ...opts,
    });

  const drawNext = () => {
    if (loading || poolIds.length === 0) return;
    if (onlyPending && pendingCount === 0 && !engine.canForward) {
      showToast('Ya marcaste todas estas cartas como sabidas 🎉', { tone: 'success' });
      return;
    }
    const drawn = engine.next();
    if (!drawn) return;
    progress.markSeen(drawn.id);
    playSound('flip', soundEnabled);
    if (drawn.wrapped) showToast(`Pasaste por las ${poolIds.length} cartas. Barajando de nuevo…`, { tone: 'info' });
    if (category.confetti) burst({ particleCount: 16, spread: 45 });
  };

  const goPrev = () => {
    engine.prev();
  };

  const handleCardTap = () => {
    if (currentCard?.hasBack) {
      setFlippedId((id) => (id === currentCard.id ? null : currentCard.id));
      playSound('reveal', soundEnabled);
    } else {
      drawNext();
    }
  };

  const toggleKnown = () => {
    if (!currentCard) return;
    const willKnow = !progress.known.has(currentCard.id);
    progress.toggleKnown(currentCard.id);
    if (!willKnow) return;
    playSound('success', soundEnabled);
    if (knownInCategory + 1 === categoryCards.length) {
      burst({ particleCount: 120, spread: 100, startVelocity: 40, origin: { y: 0.6 } });
      showToast(`¡Dominaste las ${categoryCards.length} cartas de ${category.title}! 🏆`, { tone: 'success' });
    } else {
      burst({ particleCount: 40, spread: 70 });
    }
  };

  const setTopics = (categoryKey, ids) => setTopicsByCategory((m) => ({ ...m, [categoryKey]: ids }));

  // Se calcula sobre el último estado (no sobre el del render) para que dos
  // toques seguidos no se pisen. Marcar todos los temas equivale a no filtrar.
  const toggleTopic = (id) =>
    setTopicsByCategory((m) => {
      const current = m[category.id] ?? [];
      const next = current.includes(id) ? current.filter((t) => t !== id) : [...current, id];
      return { ...m, [category.id]: next.length === sections.length ? [] : next };
    });

  // Si se elige una carta de un tema que no está marcado, se suma ese tema al filtro.
  const includeTopicOf = (card) =>
    setTopicsByCategory((m) => {
      const current = m[card.categoria] ?? [];
      if (current.length === 0 || current.includes(card.seccion)) return m;
      return { ...m, [card.categoria]: [...current, card.seccion] };
    });

  const changeCategory = (id) => {
    if (id === category.id) return;
    setCategoryId(id);
    const next = deck.categories.find((c) => c.id === id);
    if (next) playSound(next.sound, soundEnabled);
  };

  const pickFromList = (id) => {
    const card = cardsById.get(id);
    if (card) includeTopicOf(card);
    engine.jumpTo(id);
    progress.markSeen(id);
    setListOpen(false);
  };

  // Buscador por número: si la carta está en otra pestaña, cambia a esa pestaña.
  // jumpTo va antes del cambio de pool, así el mazo nuevo arranca desde esta carta.
  const pickByNumber = (id) => {
    const card = cardsById.get(id);
    if (!card) return;
    if (card.categoria !== category.id) setCategoryId(card.categoria);
    includeTopicOf(card);
    engine.jumpTo(id);
    progress.markSeen(id);
    setFlippedId(null);
    setNumberOpen(false);
    playSound('flip', soundEnabled);
  };

  // Atajos de teclado (escritorio)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setListOpen(false);
        setNumberOpen(false);
        setTopicsOpen(false);
        return;
      }
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || listOpen || numberOpen || topicsOpen) return;
      const onControl = tag === 'BUTTON' || tag === 'A' || e.target?.getAttribute?.('role') === 'button';
      switch (e.key) {
        case ' ':
        case 'ArrowRight':
          if (e.key === ' ' && onControl) return; // el botón ya dispara su click
          e.preventDefault();
          drawNext();
          break;
        case 'ArrowLeft':
          goPrev();
          break;
        case 'f':
        case 'F':
          handleCardTap();
          break;
        case 'k':
        case 'K':
          toggleKnown();
          break;
        case 'l':
        case 'L':
          setListOpen(true);
          break;
        case 'n':
        case 'N':
        case '#':
          e.preventDefault();
          setNumberOpen(true);
          break;
        case 't':
        case 'T':
          if (sections.length > 0) setTopicsOpen(true);
          break;
        default:
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div
      className="deck-page"
      style={{ '--bg': pal.bg, '--accent': pal.accent, '--accent-text': pal.accentText }}
    >
      <div className="deck-page__glow" aria-hidden="true" />

      <header className="topbar col">
        <Link to="/" className="icon-btn" aria-label="Volver al inicio">
          <ArrowLeft size={18} />
        </Link>
        <div className="topbar__title">
          <span className="topbar__eyebrow">
            {subject.short} · {deck.title}
          </span>
          <strong>{deck.subtitle}</strong>
        </div>
        <div className="topbar__actions">
          <ExamTimer
            minutes={deck.timerMinutes || 30}
            onFinish={() => {
              playSound('alarm', soundEnabled);
              showToast(`¡Se terminaron los ${deck.timerMinutes || 30} minutos!`, { tone: 'warn' });
            }}
          />
          <button
            type="button"
            className="icon-btn"
            onClick={() => setNumberOpen(true)}
            disabled={loading}
            aria-label="Buscar carta por número"
            title="Buscar por número (N)"
          >
            <Hash size={18} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setListOpen(true)}
            aria-label="Ver todas las cartas"
            title="Lista de cartas (L)"
          >
            <List size={18} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label={soundEnabled ? 'Silenciar' : 'Activar sonido'}
            aria-pressed={!soundEnabled}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
      </header>

      {visibleCategories.length > 1 && (
        <CategoryTabs
          categories={visibleCategories}
          active={category.id}
          counts={countsByCategory}
          onChange={changeCategory}
        />
      )}

      {sections.length > 0 && (
        <div className="chips col" role="group" aria-label="Temas">
          <button
            type="button"
            className={`chip chip--topics${selectedTopics.length > 0 ? ' is-on' : ''}`}
            onClick={() => setTopicsOpen(true)}
            title="Elegir varios temas (T)"
          >
            <SlidersHorizontal size={13} />
            Temas{selectedTopics.length > 0 ? ` · ${selectedTopics.length}` : ''}
          </button>
          <button
            type="button"
            aria-pressed={selectedTopics.length === 0}
            className={`chip${selectedTopics.length === 0 ? ' is-on' : ''}`}
            onClick={() => setTopics(category.id, [])}
          >
            Todas <small>{categoryCards.length}</small>
          </button>
          {sections.map((s) => {
            const on = selectedTopics.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                className={`chip${on ? ' is-on' : ''}`}
                onClick={() => toggleTopic(s.id)}
                title={s.hint ? `Cartas ${s.hint}` : undefined}
              >
                {s.title} <small>{countsBySection[s.id] || 0}</small>
              </button>
            );
          })}
        </div>
      )}

      <main className="stage col">
        {loading ? (
          <div className="stage__status">
            <span className="spinner" /> Cargando cartas…
          </div>
        ) : error ? (
          <div className="stage__status stage__status--error">
            No se pudieron cargar las cartas. {String(error.message || error)}
          </div>
        ) : (
          <Flashcard
            card={currentCard}
            category={category}
            flipped={flipped}
            onTap={handleCardTap}
            poolCount={poolCards.length}
            isKnown={isKnown}
            sectionTitle={sectionTitle}
          />
        )}
      </main>

      <div className="actions col">
        <button
          type="button"
          className="icon-btn icon-btn--lg"
          onClick={goPrev}
          disabled={!engine.canPrev}
          aria-label="Carta anterior"
          title="Anterior (←)"
        >
          <ChevronLeft size={22} />
        </button>
        <motion.button
          type="button"
          className="draw-btn"
          whileTap={{ scale: 0.96 }}
          onClick={drawNext}
          disabled={loading || poolIds.length === 0}
          title="Sacar carta (Espacio)"
        >
          <Shuffle size={18} />
          {currentCard ? 'Otra carta' : 'Sacar carta'}
        </motion.button>
        <button
          type="button"
          className={`icon-btn icon-btn--lg${isKnown ? ' is-on' : ''}`}
          onClick={toggleKnown}
          disabled={!currentCard}
          aria-pressed={isKnown}
          aria-label={isKnown ? 'Marcar como pendiente' : 'Marcar como sabida'}
          title="Ya la sé (K)"
        >
          <Check size={22} strokeWidth={2.75} />
        </button>
      </div>

      <footer className="progress col">
        <div
          className="progress__bar"
          role="progressbar"
          aria-label="Cartas sabidas"
          aria-valuemin={0}
          aria-valuenow={knownInCategory}
          aria-valuemax={categoryCards.length}
        >
          <span style={{ width: `${progressPct}%` }} />
        </div>
        <div className="progress__meta">
          <span>
            <strong>{knownInCategory}</strong>/{categoryCards.length} sabidas
          </span>
          <span className="progress__dot">·</span>
          <span>{seenInCategory} vistas</span>
          <button
            type="button"
            className={`chip chip--sm${onlyPending ? ' is-on' : ''}`}
            onClick={() => setOnlyPending((v) => !v)}
            aria-pressed={onlyPending}
            title="Sacar solo las cartas que todavía no marcaste como sabidas"
          >
            <ListFilter size={12} /> Solo pendientes{onlyPending ? ` (${pendingCount})` : ''}
          </button>
        </div>
        <div className="progress__brand">
          <Brand size="sm" />
        </div>
      </footer>

      <CardListSheet
        open={listOpen}
        onClose={() => setListOpen(false)}
        cards={categoryCards}
        category={category}
        currentId={engine.currentId}
        known={progress.known}
        seen={progress.seen}
        onPick={pickFromList}
        onToggleKnown={progress.toggleKnown}
        onReset={() => {
          progress.reset();
          showToast('Progreso del mazo reiniciado');
        }}
      />
      <NumberSearch
        open={numberOpen}
        onClose={() => setNumberOpen(false)}
        cards={cards}
        categories={visibleCategories}
        activeCategoryId={category.id}
        onPick={pickByNumber}
      />
      <TopicFilter
        open={topicsOpen}
        onClose={() => setTopicsOpen(false)}
        sections={sections}
        counts={countsBySection}
        selected={selectedTopics}
        total={categoryCards.length}
        poolCount={poolCards.length}
        onToggle={toggleTopic}
        onClear={() => setTopics(category.id, [])}
      />
      <Toast toast={toast} />
    </div>
  );
}
