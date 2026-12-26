const { parseHTML } = require('linkedom');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const GLOBALS = ['window', 'document', 'Event', 'localStorage', 'fetch', 'requestAnimationFrame'];

function createStorage(initial) {
    const store = new Map(Object.entries(initial));
    return {
        getItem: key => store.get(key) ?? null,
        setItem: (key, value) => { store.set(key, String(value)); },
        removeItem: key => { store.delete(key); }
    };
}

function stubDialog(dialog) {
    dialog.open = false;
    dialog.showModal = () => { dialog.open = true; };
    dialog.close = () => { dialog.open = false; };
}

function loadApp({ storage = {}, fetch } = {}) {
    const { window, document, Event } = parseHTML(read('index.html'));
    document.querySelectorAll('dialog').forEach(stubDialog);
    window.HTMLElement.prototype.scrollIntoView = () => {};
    Object.assign(global, {
        window,
        document,
        Event,
        localStorage: createStorage(storage),
        requestAnimationFrame: callback => callback(),
        fetch: fetch || (async () => { throw new Error('offline'); })
    });
    const source = ['i18n.js', 'animals.js', 'script.js'].map(read).join('\n');
    (0, eval)(`${source}\nglobalThis.app = { animals, i18n };`);
    return global.app;
}

function unloadApp() {
    GLOBALS.forEach(name => { delete global[name]; });
    delete global.app;
}

function type(value) {
    const input = document.getElementById('searchInput');
    input.value = value;
    input.dispatchEvent(new Event('input'));
}

function visibleAnimals() {
    return [...document.querySelectorAll('.category-section')]
        .filter(section => !section.hidden)
        .flatMap(section => [...section.querySelectorAll('.animal-card')])
        .filter(card => !card.hidden)
        .map(card => card.dataset.animal);
}

module.exports = { loadApp, unloadApp, type, visibleAnimals, read };
