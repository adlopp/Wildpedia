const { test, describe, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const { loadApp, unloadApp, read } = require('./helpers');

describe('Internacionalización', () => {
    let app;
    beforeEach(() => { app = loadApp(); });
    afterEach(unloadApp);

    test('t() traduce según el idioma y devuelve la clave si no existe', () => {
        assert.strictEqual(t('nav.aves'), 'Aves');
        setLang('en');
        assert.strictEqual(t('nav.aves'), 'Birds');
        assert.strictEqual(t('clave.inexistente'), 'clave.inexistente');
    });

    test('cambiar idioma traduce también las tarjetas', () => {
        const name = () => document.querySelector('#mamiferos .animal-card h3').textContent;
        assert.strictEqual(name(), 'León');
        setLang('en');
        assert.strictEqual(name(), 'Lion');
    });

    test('cambiar idioma conserva los enlaces del pie', () => {
        setLang('en');
        assert.ok(document.querySelector('.colophon a[href="https://github.com/adlopp"]'));
    });

    test('persiste en localStorage', () => {
        setLang('en');
        assert.strictEqual(localStorage.getItem('wildpedia_lang'), 'en');
        setLang('es');
        assert.strictEqual(localStorage.getItem('wildpedia_lang'), 'es');
    });

    test('los dos idiomas tienen las mismas claves y cubren todo lo que se usa', () => {
        const { es, en } = app.i18n;
        assert.deepStrictEqual(Object.keys(es).sort(), Object.keys(en).sort());
        const inHtml = [...read('index.html').matchAll(/data-i18n(?:-label|-placeholder)?="([^"]+)"/g)].map(m => m[1]);
        const inScript = [...read('script.js').matchAll(/'((?:auth|toast|wiki|detail|photo|fav|section|count|tools|carousel)\.[\w.]+)'/g)].map(m => m[1]);
        const used = new Set([...inHtml, ...inScript]);
        assert.deepStrictEqual([...used].filter(key => !(key in es)), []);
        assert.deepStrictEqual(Object.keys(es).filter(key => !used.has(key)), []);
    });

    test('el texto inicial del HTML coincide con el diccionario español', () => {
        const html = require('linkedom').parseHTML(read('index.html')).document;
        html.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            assert.strictEqual(el.textContent, app.i18n.es[key], key);
        });
    });
});
