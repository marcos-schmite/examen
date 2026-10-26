import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          className={`toast${toast.tone ? ` toast--${toast.tone}` : ''}`}
          role="status"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={{ duration: 0.22 }}
        >
          {toast.text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
