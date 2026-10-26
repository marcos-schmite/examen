import React from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { SUBJECTS_BY_ID } from './config/subjects';
import HomePage from './pages/HomePage';
import DeckPage from './pages/DeckPage';

// /poo → /poo/4b (primer mazo de la materia). Mantiene los links viejos.
function SubjectRedirect() {
  const { subjectId } = useParams();
  const subject = SUBJECTS_BY_ID[subjectId];
  return <Navigate to={subject ? `/${subject.id}/${subject.decks[0].id}` : '/'} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:subjectId" element={<SubjectRedirect />} />
      <Route path="/:subjectId/:deckId" element={<DeckPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
