# Flashcards de estudio

App de cartas para practicar los exámenes de cartas de **POO** y **Proyecto Informático II**.
Hecha con React + Vite, framer-motion y lucide-react.

```bash
npm install
npm run dev      # abre en la red local (--host) para usarla desde el celular
npm run build    # genera dist/
```

## Mazos

Cada materia tiene uno o más mazos y cada mazo tiene categorías (pestañas).
Todo se configura en `src/config/subjects.js`.

| Materia | Mazo | Origen de las cartas |
| --- | --- | --- |
| POO | 4.º Bimestre · App Instagram (100 cambios) | `src/data/poo4b.js` |
| POO | 4.º Bimestre · Teoría (100 preguntas con respuesta) | `src/data/poo4bTeoria.js` |
| POO | 3.º Bimestre · Primera vuelta y teoría | `public/datos-poo.csv` |
| PI2 | Examen de cartas | `public/datos-pi2.csv` |

### Cartas en CSV

Columnas: `id,categoria,numero,enunciado`. Los campos con comas van entre comillas.
`categoria` tiene que coincidir con el `id` de una categoría del mazo
(`primera_vuelta`, `recuperatorio`, `teoria`). Las categorías sin cartas no se muestran.

Si el enunciado está dividido en capas con el formato `Modelo User: … API: … Middleware: … Frontend: …`,
la carta las muestra como secciones separadas.

### Cartas del 4.º bimestre

Cada carta tiene `titulo`, `bd`, `api` y `front`. El frente muestra la consigna y, al tocarla,
se da vuelta y muestra las tres capas. `categoria` es `blancas` (1–50) o `negras` (51–100) y
`seccion` agrupa de a 25 (`usuarios`, `posts`, `interaccion`, `funciones`).

Las preguntas de teoría tienen `enunciado` y `respuesta`; la respuesta aparece al dar vuelta la carta.

## Deploy (Netlify)

`public/_redirects` manda todas las rutas a `index.html` para que los links directos
como `/poo/4b` funcionen en Netlify. Build: `npm run build`, carpeta publicada: `dist`.

## Uso

- Tocá la carta (o **Espacio**) para sacar una; las cartas con detalle se dan vuelta con un toque o con **F**.
- **◀** vuelve a la carta anterior; **✓** (o **K**) la marca como sabida. "Solo pendientes" saca únicamente las que faltan.
- El mazo recorre todas las cartas antes de repetir. El progreso se guarda en el navegador.
- **L** abre la lista con buscador; el cronómetro de 30 minutos simula el tiempo del examen.
