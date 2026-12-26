# AGENTS

Eres un **programador senior**. Actúa como tal en todo momento.

## Proyecto

Web estática vanilla (HTML + CSS + JS). Sin build tools. Tests con `node --test` + linkedom.

## Comandos

```sh
# Vista previa
npx serve .          # servidor local
explorer.exe index.html  # abrir directo (WSL)

# Tests
npm test             # ejecutar tests (Node test runner + linkedom)
```

## Arquitectura

- `index.html` — estructura semántica, metadatos SEO/Open Graph y textos en español
- `i18n.js` — textos de interfaz en español e inglés
- `animals.js` — objeto `animals`: 50 fichas (categoría, nombre científico, foto con crédito y textos en ambos idiomas). El orden define el del catálogo
- `script.js` — render de tarjetas, buscador, filtros, favoritos, diálogos, cuenta demo y artículo de Wikipedia
- `styles.css` — variables CSS, tema oscuro (`[data-theme="dark"]`), responsive (960 y 640 px)
- `fonts/` — Figtree variable (licencia OFL)

Los scripts se cargan con `defer` y en este orden: `i18n.js`, `animals.js`, `script.js`.

## Características clave

- **Buscador** — por nombre común o científico, sin distinguir tildes; sugerencias manejables con teclado
- **Filtros** — Todos / Mamíferos / Aves / Reptiles / Acuáticos / Favoritos
- **Favoritos** — requieren sesión (cuenta demo), persisten en localStorage
- **Animal al azar** — abre la ficha de cualquier animal
- **Idioma** — español/inglés, persiste en localStorage y traduce también las fichas
- **Diálogos** — `<dialog>` nativo

## Convenciones

- Fotos de Wikimedia Commons con autor y licencia obligatorios en `animals.js`. Comprobar siempre que la foto corresponde al animal.
- Fotos servidas en local, en WebP: `img/<clave>-300|600|900.webp` y `img/portada-<clave>-240|480.webp`. `path` en `animals.js` solo sirve para enlazar la ficha de Commons
- Si una foto falla se oculta y queda el fondo plano de `--tint`
- Cada `article.animal-card` y cada `.fav-btn` llevan `data-animal`, que es la clave en `animals`
- Textos nuevos: clave en `es` y `en` de `i18n.js`, y `data-i18n` o `data-i18n-label` en el HTML. Los tests comproban que coinciden
- Claves de localStorage con prefijo `wildpedia_`, salvo `theme`
- Estilo: verde de marca, tarjetas redondeadas con sombra suave, píldoras y botones redondos. Iconos en el sprite SVG de `index.html`, sin emojis
- Catálogo en carrusel por categoría; al filtrar o buscar pasa a cuadrícula (`.is-grid`)
- Sin comentarios en código. Código limpio, modular, mantenible.
