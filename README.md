# WEARESRV · Cartas de examen

App de cartas para practicar los exámenes de cartas de **POO** y **Proyecto Informático II**,
con el branding de WEARESRV. Hecha con React + Vite, framer-motion y lucide-react.

```bash
npm install
npm run dev      # abre en la red local (--host) para usarla desde el celular
npm run build    # genera dist/
```

## Mazos

Cada materia tiene uno o más mazos y cada mazo tiene categorías (pestañas).
Todo se configura en `src/config/subjects.js`.

| Materia | Mazo | Cartas | Origen |
| --- | --- | --- | --- |
| POO | 4.º Bimestre · App Instagram | 60 blancas + 60 negras | `src/data/poo4b.js` (100 originales) y `src/data/poo4bNuevas.js` (20 nuevas) |
| POO | 4.º Bimestre · Teoría | 200 preguntas con respuesta (101–200 agregadas en diciembre) | `src/data/poo4bTeoria.js` |
| POO | 3.º Bimestre · Primera vuelta y teoría | 130 | `public/datos-poo.csv` |
| POO | 2.º Bimestre · Herencia, interfaces y excepciones | 50 blancas + 50 negras + 100 teoría | `src/data/poo2b.js` |
| POO | 1.º Bimestre · Clases y objetos | 50 blancas + 50 negras + 100 teoría | `src/data/poo1b.js` |
| PI2 | Diciembre · Login y Register | 110 amarillas + 100 negras | `src/data/pi2Dic.js` |
| PI2 | Diciembre · Teoría (16 temas de la materia) | 200 preguntas con respuesta | `src/data/pi2DicTeoriaSeguridad.js` |
| PI2 | 3.º Bimestre · Primera vuelta | 30 (la teoría del CSV está oculta) | `public/datos-pi2.csv` |

**Teoría oculta de PI2.** Las 300 preguntas originales de diciembre siguen en
`src/data/pi2DicTeoria.js`, pero no se importan. Las 100 de teoría del CSV del 3.º bimestre
siguen en el archivo, pero ese mazo filtra la categoría `teoria`. Para volver a mostrarlas,
hay que sumarlas de nuevo en `src/config/subjects.js`. Las cartas de una categoría que el mazo
no muestra tampoco cuentan en el inicio.

Un mazo puede traer `tag` (la etiqueta naranja de la tarjeta, por ejemplo "Nuevo") y
`highlight` (el cartel destacado del inicio, como el de la mesa de diciembre).

### Cartas en CSV

Columnas: `id,categoria,numero,enunciado`. Los campos con comas van entre comillas.
`categoria` tiene que coincidir con el `id` de una categoría del mazo
(`primera_vuelta`, `recuperatorio`, `teoria`). Las categorías sin cartas no se muestran.

Si el enunciado está dividido en capas con el formato `Modelo User: … API: … Middleware: … Frontend: …`,
la carta las muestra como secciones separadas.

### Cartas de POO (App Instagram)

Cada carta tiene `titulo`, `bd`, `api` y `front`. El frente muestra la consigna y, al tocarla,
se da vuelta y muestra las tres capas. `categoria` es `blancas` o `negras` y `seccion` agrupa
de a 25 (`usuarios`, `posts`, `interaccion`, `funciones`); las agregadas después van en `nuevas`
(101–110 blancas, 111–120 negras).

### Cartas de POO · 1.º y 2.º bimestre (C# por consola)

En `src/data/poo1b.js` y `src/data/poo2b.js` cada carta es una fila
`[seccion, titulo, clases, métodos, Program.cs]`. Son ejercicios de consola sin API, así que
el dorso muestra esas tres capas en vez de base de datos, API y front.
Blancas (1–50) = fáciles; negras (51–100) = difíciles. La teoría va en el mismo archivo.

### Cartas de PI2 · Diciembre (Login y Register)

En `src/data/pi2Dic.js` cada carta es una fila `[seccion, titulo, modelo, api, middleware, front]`.
Una capa vacía (`''`) no se muestra. Amarillas (1–100) = fáciles; negras (101–200) = difíciles.
Las amarillas 201–210 (sección `nuevas`, en `AMARILLAS_NUEVAS`) son un poco más complicadas:
un bot de respuestas automáticas (modelo IA con palabras clave) y un middleware que revisa el
plan del usuario logueado. Van en un array aparte para no correr la numeración de las negras.
Para sumar cartas alcanza con agregar filas: el número se calcula solo por la posición.

Las preguntas de teoría (de cualquier materia) tienen `enunciado` y `respuesta`; la respuesta
aparece al dar vuelta la carta.

## Filtrar por temas

Las secciones de cada pestaña funcionan como temas y se pueden marcar varios a la vez:
las cartas se mezclan solo entre los temas marcados (sin ninguno marcado, entran todos).
El botón **Temas** de la fila de chips (o la tecla <kbd>T</kbd>) abre un panel con todos los temas
y cuántas cartas tiene cada uno. Si se busca por número una carta de un tema que no está
marcado, ese tema se suma al filtro. La teoría de PI2 usa los 16 temas de la materia que
pasó el profe (el objeto `S` de `pi2DicTeoriaSeguridad.js`).

## Buscar una carta por número

En cualquier mazo, el botón `#` de arriba (o la tecla <kbd>N</kbd>) abre un buscador: se escribe
el número y <kbd>Enter</kbd> lleva directo a esa carta, aunque esté en otra pestaña. Como la teoría
empieza de nuevo en 1, si un número aparece en dos pestañas se listan las dos, primero la actual.

## Marca

Los colores (azul `#0077FF`, naranja `#FF9C00`, verde `#00A86B`, navy `#101B3F`) están como
variables `--srv-*` al principio de `src/index.css` y en `BRAND` dentro de `src/config/subjects.js`.
Tipografías: Poppins (títulos), Inter (texto) y JetBrains Mono (números), cargadas desde Google Fonts
en `index.html`. El isotipo está en `src/assets/srv-logo.png` y el componente `Brand` arma el wordmark.

## Deploy (Netlify)

`public/_redirects` manda todas las rutas a `index.html` para que los links directos
como `/pi2/diciembre` funcionen en Netlify. Build: `npm run build`, carpeta publicada: `dist`.

## Uso

- Tocá la carta (o **Espacio**) para sacar una; las cartas con detalle se dan vuelta con un toque o con **F**.
- **◀** vuelve a la carta anterior; **✓** (o **K**) la marca como sabida. "Solo pendientes" saca únicamente las que faltan.
- El mazo recorre todas las cartas antes de repetir. El progreso se guarda en el navegador.
- **L** abre la lista con buscador; el cronómetro de 30 minutos simula el tiempo del examen.
