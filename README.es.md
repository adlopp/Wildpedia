[English](README.md) | [Español](README.es.md)

# Wildpedia

Guía ilustrada de 50 animales: mamíferos, aves, reptiles y fauna acuática. Hecha con HTML, CSS y JavaScript, sin frameworks ni proceso de compilación.

**Web:** [adlopp.github.io/Wildpedia](https://adlopp.github.io/Wildpedia/)

## Qué incluye

- Buscador por nombre común o científico, sin distinguir tildes, con sugerencias manejables con teclado.
- Filtros por categoría y sección de favoritos.
- Ficha de cada animal con hábitat, dieta, esperanza de vida, enlace a Wikipedia y crédito de la foto.
- Español e inglés, modo claro y oscuro.
- Animal al azar y artículo al azar de Wikipedia.
- Cuenta de demostración para guardar favoritos.

Los datos se guardan en el `localStorage` del navegador. **La cuenta es una demostración: la contraseña se guarda sin cifrar.** No uses una real.

## Verla en local

```sh
npx serve .
```

También puedes abrir `index.html` directamente en el navegador.

## Estructura

```
index.html      Estructura, metadatos y textos en español
styles.css      Estilos, tema oscuro y responsive
i18n.js         Textos de interfaz en español e inglés
animals.js      Datos de las 50 fichas y créditos de las fotos
script.js       Catálogo, buscador, filtros, favoritos y diálogos
img/            Fotos en WebP, tres tamaños por animal
fonts/          Tipografía Figtree
tests/          Tests con node --test y linkedom
```

## Tests

```sh
npm install
npm test
npm run check   # sintaxis de los scripts
```

## Licencias

El código se publica con licencia MIT. Las fotografías proceden de Wikimedia Commons y conservan su propia licencia, indicada en cada ficha. La tipografía Figtree usa la licencia [OFL](fonts/OFL.txt).
