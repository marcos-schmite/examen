import { Sparkles, Skull, BookOpen, Braces, Globe, Camera, KeyRound } from 'lucide-react';
import frameAngel from '../assets/3.png';
import frameSkull from '../assets/2.png';
import frameTheory from '../assets/1.png';
import { POO_4B_CARDS } from '../data/poo4b';
import { POO_4B_NUEVAS } from '../data/poo4bNuevas';
import { POO_4B_TEORIA, POO_4B_TEORIA_SECTIONS } from '../data/poo4bTeoria';
import { PI2_DIC_CARDS, PI2_DIC_SECTIONS } from '../data/pi2Dic';
import { PI2_DIC_TEORIA, PI2_DIC_TEORIA_SECTIONS } from '../data/pi2DicTeoria';

// Colores de marca WEARESRV (los mismos del logo y de las guías).
export const BRAND = {
  azul: '#0077ff',
  naranja: '#ff9c00',
  verde: '#00a86b',
  navy: '#101b3f',
};

// Marcos de carta (imágenes) y la zona interior donde va el texto,
// expresada como "arriba derecha abajo izquierda" en porcentaje.
export const FRAMES = {
  angel: { image: frameAngel, face: 'light', inset: '14% 12% 14% 12%' },
  skull: { image: frameSkull, face: 'dark', inset: '23% 14% 21% 14%' },
  theory: { image: frameTheory, face: 'light', inset: '13% 15% 12% 15%' },
};

// bg: fondo de pantalla · accent: botones/pestañas · ink: texto sobre la carta
const INK_NAVY = { ink: BRAND.navy, inkMuted: 'rgba(16,27,63,0.58)' };
const PALETTES = {
  naranja: { bg: '#0c0a0d', accent: BRAND.naranja, accentText: '#1a1000', ...INK_NAVY },
  rojo: { bg: '#0d0609', accent: '#ff3b3b', accentText: '#ffffff', ink: '#ffe3e3', inkMuted: 'rgba(255,227,227,0.58)' },
  azul: { bg: '#060b1a', accent: BRAND.azul, accentText: '#ffffff', ...INK_NAVY },
  verde: { bg: '#05100d', accent: BRAND.verde, accentText: '#03130c', ...INK_NAVY },
};

// Categorías de los mazos "clásicos" (CSV con columnas id,categoria,numero,enunciado).
const legacyCategories = () => [
  {
    id: 'primera_vuelta',
    title: 'Primera vuelta',
    subtitle: 'Fácil',
    icon: Sparkles,
    frame: 'angel',
    palette: PALETTES.verde,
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
    palette: PALETTES.rojo,
    sound: 'hard',
    badge: 'Recuperatorio',
  },
  {
    id: 'teoria',
    title: 'Teoría',
    subtitle: 'Conceptos',
    icon: BookOpen,
    frame: 'theory',
    palette: PALETTES.azul,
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
    accent: BRAND.naranja,
    decks: [
      {
        id: '4b',
        title: '4.º Bimestre',
        subtitle: 'Examen de cartas · App Instagram',
        description:
          '120 cambios sobre el mini Instagram (60 cartas blancas = aprobar, 60 negras = +1 punto de bono) y 100 preguntas de teoría con la respuesta en el dorso. Cada cambio toca base de datos, API y front, y está pensado para 30 minutos.',
        icon: Camera,
        tag: '+20 nuevas',
        timerMinutes: 30,
        source: { type: 'static', cards: [...POO_4B_CARDS, ...POO_4B_NUEVAS, ...POO_4B_TEORIA] },
        categories: [
          {
            id: 'blancas',
            title: 'Blancas',
            subtitle: 'Aprobar',
            icon: Sparkles,
            frame: 'angel',
            palette: PALETTES.naranja,
            sound: 'easy',
            confetti: true,
            badge: 'Blanca · Aprobar',
            description:
              'Agregan un campo nuevo a una tabla existente y piden usarlo en un endpoint y mostrarlo o editarlo en el front.',
            sections: [
              { id: 'usuarios', title: 'Usuarios y perfil', hint: '1–25' },
              { id: 'posts', title: 'Posts y feed', hint: '26–50' },
              { id: 'nuevas', title: 'Nuevas', hint: '101–110' },
            ],
          },
          {
            id: 'negras',
            title: 'Negras',
            subtitle: '+1 bono',
            icon: Skull,
            frame: 'skull',
            palette: PALETTES.rojo,
            sound: 'hard',
            badge: 'Negra · +1 bono',
            description:
              'Crean al menos una tabla nueva con su relación, endpoints nuevos, una pantalla o componente y casi siempre una regla de negocio con excepción personalizada.',
            sections: [
              { id: 'interaccion', title: 'Interacción entre usuarios', hint: '51–75' },
              { id: 'funciones', title: 'Funciones nuevas', hint: '76–100' },
              { id: 'nuevas', title: 'Nuevas', hint: '111–120' },
            ],
          },
          {
            id: 'teoria',
            title: 'Teoría',
            subtitle: 'Conceptos',
            icon: BookOpen,
            frame: 'theory',
            palette: PALETTES.azul,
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
        categories: legacyCategories(),
      },
    ],
  },
  {
    id: 'pi2',
    title: 'Proyecto Informático II',
    short: 'PI2',
    icon: Globe,
    accent: BRAND.azul,
    decks: [
      {
        id: 'diciembre',
        title: 'Diciembre',
        subtitle: 'Mesa de examen · Login y Register',
        description:
          'Para quienes se llevaron la materia: 100 cartas amarillas (fáciles), 100 negras (difíciles) y 300 preguntas de teoría con la respuesta en el dorso. Todo sobre el proyecto base de Login y Register y los 13 temas de la guía de la cursada.',
        icon: KeyRound,
        tag: 'Nuevo',
        timerMinutes: 30,
        // Cartel destacado en el inicio.
        highlight: {
          eyebrow: 'Mesa de diciembre',
          title: 'Proyecto Informático II',
          text: 'Si te llevaste la materia, practicá con las cartas del período de diciembre: todas parten del proyecto de Login y Register que hicimos en clase.',
          stats: [
            { value: '100', label: 'Amarillas · fáciles' },
            { value: '100', label: 'Negras · difíciles' },
            { value: '300', label: 'Teoría con respuesta' },
          ],
        },
        source: { type: 'static', cards: [...PI2_DIC_CARDS, ...PI2_DIC_TEORIA] },
        categories: [
          {
            id: 'amarillas',
            title: 'Amarillas',
            subtitle: 'Fáciles',
            icon: Sparkles,
            frame: 'angel',
            palette: PALETTES.naranja,
            sound: 'easy',
            confetti: true,
            badge: 'Amarilla · Fácil',
            description:
              'Un campo nuevo en el modelo User o un endpoint simple, y mostrarlo en el front. Se resuelven con lo que ya tiene el proyecto base.',
            sections: PI2_DIC_SECTIONS.amarillas,
          },
          {
            id: 'negras',
            title: 'Negras',
            subtitle: 'Difíciles',
            icon: Skull,
            frame: 'skull',
            palette: PALETTES.rojo,
            sound: 'hard',
            badge: 'Negra · Difícil',
            description:
              'Modelos nuevos con relaciones, middlewares con reglas propias y pantallas nuevas en React.',
            sections: PI2_DIC_SECTIONS.negras,
          },
          {
            id: 'teoria',
            title: 'Teoría',
            subtitle: 'Conceptos',
            icon: BookOpen,
            frame: 'theory',
            palette: PALETTES.azul,
            sound: 'theory',
            badge: 'Teoría',
            description:
              'Preguntas de los 13 temas de la guía: de Express a Axios. Tocá la carta para ver la respuesta.',
            sections: PI2_DIC_TEORIA_SECTIONS,
          },
        ],
      },
      {
        id: 'examen',
        title: '3.º Bimestre',
        subtitle: 'Primera vuelta y teoría',
        description:
          'Las cartas del examen del 3.º bimestre: consignas full stack (modelo, API, middleware y front) y preguntas de teoría de Node, React y JWT.',
        icon: Globe,
        timerMinutes: 30,
        source: { type: 'csv', path: '/datos-pi2.csv' },
        categories: legacyCategories(),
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
