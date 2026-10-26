import { Sparkles, Skull, BookOpen, Braces, Globe, Camera } from 'lucide-react';
import frameAngel from '../assets/3.png';
import frameSkull from '../assets/2.png';
import frameTheory from '../assets/1.png';
import { POO_4B_CARDS } from '../data/poo4b';
import { POO_4B_TEORIA, POO_4B_TEORIA_SECTIONS } from '../data/poo4bTeoria';

// Marcos de carta (imágenes) y la zona interior donde va el texto,
// expresada como "arriba derecha abajo izquierda" en porcentaje.
export const FRAMES = {
  angel: { image: frameAngel, face: 'light', inset: '14% 12% 14% 12%' },
  skull: { image: frameSkull, face: 'dark', inset: '23% 14% 21% 14%' },
  theory: { image: frameTheory, face: 'light', inset: '13% 15% 12% 15%' },
};

// bg: fondo de pantalla · accent: botones/pestañas · ink: texto sobre la carta
const PALETTES = {
  amber: { bg: '#1f1706', accent: '#f5b324', accentText: '#1a1203', ink: '#6b4a0b', inkMuted: 'rgba(107,74,11,0.55)' },
  crimson: { bg: '#1a0607', accent: '#ef4444', accentText: '#ffffff', ink: '#fde2e2', inkMuted: 'rgba(253,226,226,0.55)' },
  emerald: { bg: '#052e24', accent: '#10b981', accentText: '#03160f', ink: '#064e3b', inkMuted: 'rgba(6,78,59,0.55)' },
  rose: { bg: '#2a0a0f', accent: '#f43f5e', accentText: '#ffffff', ink: '#ffe4e6', inkMuted: 'rgba(255,228,230,0.55)' },
  blue: { bg: '#0b1630', accent: '#3b82f6', accentText: '#ffffff', ink: '#1e3a8a', inkMuted: 'rgba(30,58,138,0.55)' },
  indigo: { bg: '#171a3d', accent: '#6366f1', accentText: '#ffffff', ink: '#312e81', inkMuted: 'rgba(49,46,129,0.55)' },
  fuchsia: { bg: '#2a0d2e', accent: '#d946ef', accentText: '#ffffff', ink: '#fae8ff', inkMuted: 'rgba(250,232,255,0.55)' },
  teal: { bg: '#0a2a28', accent: '#14b8a6', accentText: '#041716', ink: '#134e4a', inkMuted: 'rgba(19,78,74,0.55)' },
};

// Categorías de los mazos "clásicos" (CSV con columnas id,categoria,numero,enunciado).
const legacyCategories = (easy, hard, theory) => [
  {
    id: 'primera_vuelta',
    title: 'Primera vuelta',
    subtitle: 'Fácil',
    icon: Sparkles,
    frame: 'angel',
    palette: PALETTES[easy],
    sound: 'easy',
    confetti: true,
    badge: 'Primera vuelta',
  },
  {
    id: 'recuperatorio',
    title: 'Recuperatorio',
    subtitle: 'Difícil',
    icon: Skull,
    frame: 'skull',
    palette: PALETTES[hard],
    sound: 'hard',
    badge: 'Recuperatorio',
  },
  {
    id: 'teoria',
    title: 'Teoría',
    subtitle: 'Conceptos',
    icon: BookOpen,
    frame: 'theory',
    palette: PALETTES[theory],
    sound: 'theory',
    badge: 'Teoría',
  },
];

export const SUBJECTS = [
  {
    id: 'poo',
    title: 'Programación Orientada a Objetos',
    short: 'POO',
    icon: Braces,
    accent: '#f5b324',
    decks: [
      {
        id: '4b',
        title: '4.º Bimestre',
        subtitle: 'Examen de cartas · App Instagram',
        description:
          '100 cambios sobre el mini Instagram (50 cartas blancas = aprobar, 50 negras = +1 punto de bono) y 100 preguntas de teoría con la respuesta en el dorso. Cada cambio toca base de datos, API y front, y está pensado para 30 minutos.',
        icon: Camera,
        isNew: true,
        timerMinutes: 30,
        source: { type: 'static', cards: [...POO_4B_CARDS, ...POO_4B_TEORIA] },
        categories: [
          {
            id: 'blancas',
            title: 'Blancas',
            subtitle: 'Aprobar',
            icon: Sparkles,
            frame: 'angel',
            palette: PALETTES.amber,
            sound: 'easy',
            confetti: true,
            badge: 'Blanca · Aprobar',
            description:
              'Agregan un campo nuevo a una tabla existente y piden usarlo en un endpoint y mostrarlo o editarlo en el front.',
            sections: [
              { id: 'usuarios', title: 'Usuarios y perfil', hint: '1–25' },
              { id: 'posts', title: 'Posts y feed', hint: '26–50' },
            ],
          },
          {
            id: 'negras',
            title: 'Negras',
            subtitle: '+1 bono',
            icon: Skull,
            frame: 'skull',
            palette: PALETTES.crimson,
            sound: 'hard',
            badge: 'Negra · +1 bono',
            description:
              'Crean al menos una tabla nueva con su relación, endpoints nuevos, una pantalla o componente y casi siempre una regla de negocio con excepción personalizada.',
            sections: [
              { id: 'interaccion', title: 'Interacción entre usuarios', hint: '51–75' },
              { id: 'funciones', title: 'Funciones nuevas', hint: '76–100' },
            ],
          },
          {
            id: 'teoria',
            title: 'Teoría',
            subtitle: 'Conceptos',
            icon: BookOpen,
            frame: 'theory',
            palette: PALETTES.blue,
            sound: 'theory',
            badge: 'Teoría',
            description:
              'Preguntas de POO en C#, Minimal API, PostgreSQL y React. Tocá la carta para ver la respuesta.',
            sections: POO_4B_TEORIA_SECTIONS,
          },
        ],
      },
      {
        id: '3b',
        title: '3.º Bimestre',
        subtitle: 'Primera vuelta y teoría',
        description:
          'Las cartas del examen anterior: consignas de primera vuelta sobre la red social y preguntas de teoría de C#, .NET y React.',
        icon: BookOpen,
        timerMinutes: 30,
        source: { type: 'csv', path: '/datos-poo.csv' },
        categories: legacyCategories('emerald', 'rose', 'blue'),
      },
    ],
  },
  {
    id: 'pi2',
    title: 'Proyecto Informático II',
    short: 'PI2',
    icon: Globe,
    accent: '#6366f1',
    decks: [
      {
        id: 'examen',
        title: 'Examen de cartas',
        subtitle: 'Primera vuelta y teoría',
        description:
          'Consignas full stack (modelo, API, middleware y front) y preguntas de teoría de Node, React y JWT.',
        icon: Globe,
        timerMinutes: 30,
        source: { type: 'csv', path: '/datos-pi2.csv' },
        categories: legacyCategories('indigo', 'fuchsia', 'teal'),
      },
    ],
  },
];

export const SUBJECTS_BY_ID = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));

export function findDeck(subjectId, deckId) {
  const subject = SUBJECTS_BY_ID[subjectId] ?? null;
  if (!subject) return { subject: null, deck: null };
  const deck = subject.decks.find((d) => d.id === deckId) ?? null;
  return { subject, deck };
}
