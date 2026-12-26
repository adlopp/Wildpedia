const { test, describe, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const { loadApp, unloadApp, type, visibleAnimals } = require('./helpers');

const press = key => {
    const event = new Event('keydown', { cancelable: true });
    event.key = key;
    document.getElementById('searchInput').dispatchEvent(event);
};

describe('Buscador y filtros', () => {
    let app;
    beforeEach(() => { app = loadApp(); });
    afterEach(unloadApp);

    test('sin filtros se ven todos los animales de los datos', () => {
        assert.deepStrictEqual(visibleAnimals().sort(), Object.keys(app.animals).sort());
        assert.strictEqual(document.getElementById('resultCount').textContent, '50 animales');
    });

    test('filtrar por categoría deja solo esa categoría', () => {
        setFilter('mamiferos');
        assert.ok(visibleAnimals().length > 0);
        assert.ok(visibleAnimals().every(key => app.animals[key].category === 'mamiferos'));
    });

    test('ignora mayúsculas y tildes', () => {
        ['leon', 'LEÓN', 'león'].forEach(term => {
            type(term);
            assert.ok(visibleAnimals().includes('leon'), term);
        });
    });

    test('busca por nombre científico', () => {
        type('carcharodon');
        assert.deepStrictEqual(visibleAnimals(), ['tiburon']);
    });

    test('avisa si no hay resultados y se recupera al borrar', () => {
        type('xyz');
        assert.deepStrictEqual(visibleAnimals(), []);
        assert.strictEqual(document.getElementById('searchEmpty').hidden, false);
        document.getElementById('searchClear').click();
        assert.strictEqual(visibleAnimals().length, 50);
        assert.strictEqual(document.getElementById('searchEmpty').hidden, true);
    });

    test('las sugerencias se eligen con el teclado y abren la ficha', () => {
        type('orca');
        press('ArrowDown');
        assert.strictEqual(document.getElementById('searchInput').getAttribute('aria-activedescendant'), 'option-orca');
        press('Enter');
        assert.strictEqual(document.getElementById('animalModal').open, true);
        assert.strictEqual(document.getElementById('animalModalTitle').textContent, 'Orca');
    });

    test('navegar a una sección quita el filtro que la ocultaba', () => {
        setFilter('aves');
        document.querySelector('.nav-menu a[href="#reptiles"]').click();
        assert.strictEqual(document.getElementById('reptiles').hidden, false);
    });
});
