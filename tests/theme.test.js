const { test, describe, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const { loadApp, unloadApp } = require('./helpers');

describe('Modo oscuro', () => {
    const theme = () => document.documentElement.getAttribute('data-theme');
    const toggle = () => document.getElementById('themeToggle');

    beforeEach(() => loadApp());
    afterEach(unloadApp);

    test('el tema por defecto es claro', () => {
        assert.strictEqual(theme(), null);
        assert.strictEqual(toggle().getAttribute('aria-label'), 'Modo oscuro');
    });

    test('el botón alterna el tema, su etiqueta y lo persiste', () => {
        toggle().click();
        assert.strictEqual(theme(), 'dark');
        assert.strictEqual(toggle().getAttribute('aria-label'), 'Modo claro');
        assert.strictEqual(localStorage.getItem('theme'), 'dark');
        toggle().click();
        assert.strictEqual(theme(), 'light');
        assert.strictEqual(localStorage.getItem('theme'), 'light');
    });
});
