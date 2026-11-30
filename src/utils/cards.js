// Normaliza las cartas de cualquier origen (CSV o módulo JS) a una misma forma.

const LAYER_KINDS = [
  { re: /^(base de datos|bd|modelo(?:\s+\w+)?)$/i, kind: 'db', label: 'Base de datos' },
  { re: /^(api|back|backend|endpoint)$/i, kind: 'api', label: 'API' },
  { re: /^middleware$/i, kind: 'middleware', label: 'Middleware' },
  { re: /^(front|frontend)$/i, kind: 'front', label: 'Front' },
];

const LABEL_RE =
  /(?:^|\s)((?:Modelo(?:\s+\w+)?|Base de datos|BD|API|Backend|Back|Middleware|Frontend|Front)):\s*/g;

function kindFor(rawLabel) {
  const label = rawLabel.trim();
  const found = LAYER_KINDS.find((k) => k.re.test(label));
  if (!found) return { kind: 'other', label };
  const keepOriginal = found.kind === 'db' && /^modelo/i.test(label);
  return { kind: found.kind, label: keepOriginal ? label : found.label };
}

// "Modelo User: ... API: ... Frontend: ..." → [{ kind, label, text }, ...]
export function detectLayers(text) {
  if (!text) return null;
  const matches = [...text.matchAll(LABEL_RE)];
  if (matches.length < 2 || matches[0].index !== 0) return null;

  const layers = matches.map((m, i) => {
    const start = m.index + m[0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    return { ...kindFor(m[1]), text: text.slice(start, end).trim() };
  });
  return layers.every((l) => l.text) ? layers : null;
}

export function normalizeCard(raw, deckId, index) {
  const categoria = String(raw.categoria ?? '').trim().toLowerCase();
  const numeroRaw = raw.numero;
  const numero =
    numeroRaw !== undefined && numeroRaw !== '' && !Number.isNaN(Number(numeroRaw))
      ? Number(numeroRaw)
      : index + 1;
  const titulo = String(raw.titulo ?? '').trim() || null;
  const enunciado = String(raw.enunciado ?? '').trim() || null;
  const respuesta = String(raw.respuesta ?? '').trim() || null;

  let layers = null;
  if (raw.clase || raw.metodos || raw.program) {
    // Ejercicios de consola (POO 1.º y 2.º bimestre): clases, métodos y Program.cs
    layers = [
      raw.clase && { kind: 'clase', label: 'Clases', text: String(raw.clase).trim() },
      raw.metodos && { kind: 'metodos', label: 'Métodos', text: String(raw.metodos).trim() },
      raw.program && { kind: 'program', label: 'Program.cs', text: String(raw.program).trim() },
    ].filter(Boolean);
  } else if (raw.bd || raw.modelo || raw.api || raw.mw || raw.front) {
    // bd = SQL a mano (POO) · modelo = Sequelize (PI2) · mw = middleware (opcional)
    layers = [
      raw.bd && { kind: 'db', label: 'Base de datos', text: String(raw.bd).trim() },
      raw.modelo && { kind: 'db', label: 'Modelo', text: String(raw.modelo).trim() },
      raw.api && { kind: 'api', label: 'API', text: String(raw.api).trim() },
      raw.mw && { kind: 'middleware', label: 'Middleware', text: String(raw.mw).trim() },
      raw.front && { kind: 'front', label: 'Front', text: String(raw.front).trim() },
    ].filter(Boolean);
  } else if (respuesta) {
    layers = [{ kind: 'answer', label: 'Respuesta', text: respuesta }];
  } else {
    layers = detectLayers(enunciado);
  }

  const rawId = raw.id !== undefined && raw.id !== '' ? String(raw.id) : `i${index}`;
  const id = rawId.startsWith(`${deckId}-`) ? rawId : `${deckId}-${rawId}`;
  const frontText = titulo || enunciado || '';

  return {
    id,
    numero,
    categoria,
    seccion: raw.seccion || null,
    titulo,
    enunciado,
    layers,
    frontText,
    backTitle: titulo || enunciado || '',
    backKind: respuesta ? 'answer' : 'detail',
    hasBack: Boolean(layers && layers.length && (titulo || respuesta)),
    searchText: [numero, titulo, enunciado, ...(layers || []).map((l) => l.text)]
      .filter(Boolean)
      .join(' ')
      .toLowerCase(),
  };
}

// Tamaño de letra del frente según el largo del texto.
export function fitFontSize(text = '') {
  const n = text.length;
  if (n <= 40) return 23;
  if (n <= 90) return 19;
  if (n <= 160) return 16;
  if (n <= 260) return 14;
  if (n <= 400) return 13;
  return 12;
}

export function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
