import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  Server,
  ShieldCheck,
  MonitorSmartphone,
  Layers,
  Lightbulb,
  Box,
  Code,
  Terminal,
} from 'lucide-react';
import { FRAMES } from '../config/subjects';
import { fitFontSize } from '../utils/cards';

const LAYER_ICONS = {
  db: Database,
  api: Server,
  middleware: ShieldCheck,
  front: MonitorSmartphone,
  answer: Lightbulb,
  clase: Box,
  metodos: Code,
  program: Terminal,
  other: Layers,
};

function LayerList({ layers, compact = false }) {
  return (
    <ul className={`layers${compact ? ' layers--compact' : ''}`}>
      {layers.map((layer, i) => {
        const Icon = LAYER_ICONS[layer.kind] || Layers;
        return (
          <li key={`${layer.kind}-${i}`} className={`layer layer--${layer.kind}`}>
            <span className="layer__label">
              <Icon size={12} strokeWidth={2.5} />
              {layer.label}
            </span>
            <p className="layer__text">{layer.text}</p>
          </li>
        );
      })}
    </ul>
  );
}

export default function Flashcard({ card, category, flipped, onTap, poolCount, isKnown, sectionTitle }) {
  const frame = FRAMES[category.frame];
  const Icon = category.icon;
  const showBack = Boolean(card?.hasBack);
  const backWord = card?.backKind === 'answer' ? 'la respuesta' : 'el detalle';

  const handleKey = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onTap();
    }
  };

  return (
    <div className="card-wrap">
      <motion.div
        className={`card card--${frame.face}`}
        role="button"
        tabIndex={0}
        aria-label={card ? `Carta ${card.numero}: ${card.frontText}` : 'Sacar una carta'}
        onClick={onTap}
        onKeyDown={handleKey}
        whileTap={{ scale: 0.975 }}
        style={{ '--ink': category.palette.ink, '--ink-muted': category.palette.inkMuted }}
      >
        <motion.div
          className="card__inner"
          animate={{ rotateY: flipped && showBack ? 180 : 0 }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Frente: el marco ilustrado con la consigna */}
          <div className="card__face card__face--front">
            <img className="card__frame" src={frame.image} alt="" draggable={false} />
            <div className="card__content" style={{ inset: frame.inset }}>
              <AnimatePresence mode="wait" initial={false}>
                {card ? (
                  <motion.div
                    key={card.id}
                    className="card__front"
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="card__top">
                      <span className="card__num">#{card.numero}</span>
                      <span className="card__badge">{category.badge}</span>
                    </div>

                    <div className="card__body">
                      {card.layers && !card.hasBack ? (
                        <LayerList layers={card.layers} compact />
                      ) : (
                        <>
                          <p className="card__text" style={{ fontSize: fitFontSize(card.frontText) }}>
                            {card.frontText}
                          </p>
                          {sectionTitle && <span className="card__section">{sectionTitle}</span>}
                        </>
                      )}
                    </div>

                    <div className="card__hint">
                      {isKnown && <span className="card__known">✓ Ya la sabés</span>}
                      <span>{showBack ? `Tocá para ver ${backWord}` : 'Tocá para sacar otra'}</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    className="card__empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <span className="card__empty-icon">
                      <Icon size={28} strokeWidth={1.8} />
                    </span>
                    <h3>Tocá para sacar una carta</h3>
                    <p>
                      {poolCount} {poolCount === 1 ? 'carta' : 'cartas'} · {category.title}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Dorso: ficha con las tres capas (solo cartas con detalle) */}
          {showBack && (
            <div className="card__face card__face--back">
              <div className="card__back-head">
                <span className="card__num">#{card.numero}</span>
                <span className="card__badge">{category.badge}</span>
              </div>
              <h3 className={`card__back-title${card.titulo ? '' : ' card__back-title--question'}`}>
                {card.backTitle}
              </h3>
              <div className="card__back-body">
                <LayerList layers={card.layers} />
              </div>
              <div className="card__hint">
                <span>Tocá para volver</span>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
