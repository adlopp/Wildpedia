const { test, describe, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const { loadApp, unloadApp } = require('./helpers');

const session = { wildpedia_session: 'testuser' };
const favButton = key => document.querySelector(`.fav-btn[data-animal="${key}"]`);

describe('Sistema de favoritos', () => {
    beforeEach(() => loadApp({ storage: session }));
    afterEach(unloadApp);

    test('empieza vacío', () => {
        assert.deepStrictEqual(getFavorites(), []);
        assert.strictEqual(isFavorite('oso'), false);
    });

    test('toggleFavorite añade, quita y devuelve la lista actualizada', () => {
        assert.deepStrictEqual(toggleFavorite('leon'), ['leon']);
        assert.deepStrictEqual(toggleFavorite('delfin'), ['leon', 'delfin']);
        assert.strictEqual(isFavorite('delfin'), true);
        assert.deepStrictEqual(toggleFavorite('leon'), ['delfin']);
    });

    test('persiste en localStorage', () => {
        toggleFavorite('leon');
        assert.deepStrictEqual(JSON.parse(localStorage.getItem('wildpedia_favorites')), ['leon']);
    });

    test('el botón refleja el estado con aria-pressed', () => {
        assert.strictEqual(favButton('leon').getAttribute('aria-pressed'), 'false');
        toggleFavorite('leon');
        assert.strictEqual(favButton('leon').getAttribute('aria-pressed'), 'true');
    });

    test('la sección muestra las tarjetas guardadas y oculta el aviso', () => {
        toggleFavorite('leon');
        assert.strictEqual(document.querySelectorAll('#favoritesGrid .animal-card').length, 1);
        assert.strictEqual(document.getElementById('emptyFavs').hidden, true);
    });
});

describe('Favoritos sin sesión y datos heredados', () => {
    afterEach(unloadApp);

    test('sin sesión no se guarda nada', () => {
        loadApp();
        toggleFavorite('leon');
        assert.strictEqual(localStorage.getItem('wildpedia_favorites'), null);
        assert.strictEqual(document.getElementById('emptyFavsLogin').hidden, false);
    });

    test('migra las claves animalia_* sin perder datos', () => {
        loadApp({ storage: { ...session, animalia_favorites: '["orca"]', animalia_lang: 'en' } });
        assert.deepStrictEqual(getFavorites(), ['orca']);
        assert.strictEqual(document.documentElement.lang, 'en');
        assert.strictEqual(localStorage.getItem('animalia_favorites'), null);
    });
});
