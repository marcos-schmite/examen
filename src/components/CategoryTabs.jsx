import React from 'react';
import { motion } from 'framer-motion';

export default function CategoryTabs({ categories, active, counts, onChange }) {
  return (
    <div className="tabs col" role="tablist" aria-label="Tipo de carta">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = cat.id === active;
        const count = counts?.[cat.id];
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`tab${isActive ? ' is-active' : ''}`}
            onClick={() => onChange(cat.id)}
            style={{ '--tab-accent': cat.palette.accent, '--tab-accent-text': cat.palette.accentText }}
          >
            {isActive && (
              <motion.span
                layoutId="tab-indicator"
                className="tab__bg"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <span className="tab__icon">
              <Icon size={16} />
            </span>
            <span className="tab__title">{cat.title}</span>
            <span className="tab__sub">
              {cat.subtitle}
              {count != null ? ` · ${count}` : ''}
            </span>
          </button>
        );
      })}
    </div>
  );
}
