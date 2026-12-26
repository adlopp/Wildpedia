const { test, describe, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp, unloadApp } = require('./helpers');

describe('Fichas y contenido', () => {
    let app;
    afterEach(unloadApp);
    beforeEach(() => { app = loadApp(); });

    test('cada animal tiene textos en los dos idiomas y foto acreditada', () => {
        const fields = ['name', 'desc', 'habitat', 'diet', 'lifespan', 'wiki', 'alt'];
        Object.entries(app.animals).forEach(([key, animal]) => {
            ['es', 'en'].forEach(lang => fields.forEach(field => assert.ok(animal[lang][field], `${key}.${lang}.${field}`)));
            const { path, width, height, author, license, licenseUrl } = animal.photo;
            assert.ok(path && width && height && author && license, key);
            assert.ok(licenseUrl || license === 'Public domain', key);
        });
    });

    test('todas las fichas se abren con su nombre, enlace y crédito', () => {
        Object.entries(app.animals).forEach(([key, animal]) => {
            openModal(key);
            assert.strictEqual(document.getElementById('animalModalTitle').textContent, animal.es.name);
            assert.ok(document.querySelector('#modalBody figcaption').textContent.includes(animal.photo.author.split('&')[0]));
            assert.ok(document.querySelector('.entry > a').href.startsWith('https://es.wikipedia.org/wiki/'));
        });
    });

    test('todas las fotos que usa la página existen en local', () => {
        const files = [...document.querySelectorAll('img')].flatMap(img => [
            img.getAttribute('src'),
            ...img.getAttribute('srcset').split(', ').map(source => source.split(' ')[0])
        ]);
        assert.ok(files.length > 200);
        assert.deepStrictEqual(files.filter(file => !fs.existsSync(path.join(__dirname, '..', file))), []);
    });

    test('los encabezados no saltan niveles', () => {
        const levels = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].map(el => Number(el.tagName[1]));
        assert.strictEqual(levels.filter(level => level === 1).length, 1);
        levels.reduce((previous, level) => {
            assert.ok(level <= previous + 1);
            return level;
        });
    });
});

describe('Artículo de Wikipedia', () => {
    afterEach(unloadApp);

    test('inserta la respuesta como texto, no como HTML', async () => {
        loadApp({ fetch: async () => ({ ok: true, json: async () => ({ title: 'Orca', extract: '<img src=x>' }) }) });
        await fetchWikiFact();
        const body = document.getElementById('wikiFactBody');
        assert.strictEqual(body.querySelector('img'), null);
        assert.ok(body.textContent.includes('<img src=x>'));
    });

    test('muestra un error y permite reintentar si falla la red', async () => {
        loadApp();
        await fetchWikiFact();
        assert.ok(document.getElementById('wikiFactBody').textContent.includes('Wikipedia no ha respondido'));
        assert.strictEqual(document.getElementById('wikiFactBtn').disabled, false);
    });
});
