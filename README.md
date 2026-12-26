[English](README.md) | [Español](README.es.md)

# Wildpedia

An illustrated guide to 50 animals: mammals, birds, reptiles and aquatic life. Built with HTML, CSS and JavaScript, with no frameworks and no build step.

**Live site:** [adlopp.github.io/Wildpedia](https://adlopp.github.io/Wildpedia/)

## What it does

- Search by common or scientific name, ignoring accents, with keyboard-friendly suggestions.
- Category filters and a favorites section.
- An entry for each animal with habitat, diet, lifespan, a Wikipedia link and the photo credit.
- Spanish and English, light and dark mode.
- A random animal and a random Wikipedia article.
- A demo account for saving favorites.

Data is kept in the browser's `localStorage`. **The account is a demo: the password is stored unencrypted.** Do not use a real one.

## Run it locally

```sh
npx serve .
```

You can also open `index.html` directly in a browser.

## Structure

```
index.html      Structure, metadata and Spanish copy
styles.css      Styles, dark theme and responsive layout
i18n.js         Interface copy in Spanish and English
animals.js      Data for the 50 entries, with photo credits
script.js       Catalog, search, filters, favorites and dialogs
img/            Photos in WebP, three sizes per animal
fonts/          Figtree typeface
tests/          Tests with node --test and linkedom
```

## Tests

```sh
npm install
npm test
npm run check   # script syntax
```

## Licenses

The code is released under the MIT license. Photographs come from Wikimedia Commons and keep their own licenses, credited in each entry. The Figtree typeface uses the [OFL](fonts/OFL.txt) license.
