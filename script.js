const FAVORITES_KEY = 'wildpedia_favorites';
const LANG_KEY = 'wildpedia_lang';
const USERS_KEY = 'wildpedia_users';
const SESSION_KEY = 'wildpedia_session';
const THEME_KEY = 'theme';
const LEGACY_KEYS = { animalia_favorites: FAVORITES_KEY, animalia_lang: LANG_KEY };

const THUMB_WIDTHS = [330, 500, 960, 1280, 1920];
const MAX_ORIGINAL_WIDTH = 1300;
const MAX_SUGGESTIONS = 8;
const CARD_SIZES = '300px';
const DIALOG_SIZES = '(min-width: 760px) 560px, 100vw';

const $ = id => document.getElementById(id);

const themeToggle = $('themeToggle');
const langToggle = $('langToggle');
const menuToggle = $('menuToggle');
const siteMenu = $('siteMenu');
const animalModal = $('animalModal');
const modalBody = $('modalBody');
const authModal = $('authModal');
const authModalBody = $('authModalBody');
const authBtn = $('authBtn');
const searchInput = $('searchInput');
const searchClear = $('searchClear');
const searchSuggestions = $('searchSuggestions');
const favoritesGrid = $('favoritesGrid');
const wikiFactBtn = $('wikiFactBtn');
const wikiFactBody = $('wikiFactBody');
const toast = $('toast');
const filterButtons = document.querySelectorAll('.filter');
const animalKeys = Object.keys(animals);

let currentLang = 'es';
let activeSuggestion = -1;
let toastTimer;

function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch { return []; }
}

function migrateStorage() {
    Object.entries(LEGACY_KEYS).forEach(([legacy, key]) => {
        const value = localStorage.getItem(legacy);
        if (value === null) return;
        if (localStorage.getItem(key) === null) localStorage.setItem(key, value);
        localStorage.removeItem(legacy);
    });
}

function t(key) {
    return i18n[currentLang][key] || i18n.es[key] || key;
}

function animalText(key) {
    return animals[key][currentLang];
}

function randomAnimal() {
    return animalKeys[Math.floor(Math.random() * animalKeys.length)];
}

function wikiUrl(title) {
    return `https://${currentLang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
}

function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = currentLang;
    langToggle.textContent = currentLang === 'en' ? 'ES' : 'EN';
    langToggle.setAttribute('aria-label', currentLang === 'en' ? 'Español' : 'English');
    langToggle.lang = currentLang === 'en' ? 'es' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-label]').forEach(el => { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-label'))); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.getAttribute('data-i18n-placeholder')); });
    document.querySelectorAll('.photo-link').forEach(link => {
        const { name, alt } = animalText(link.dataset.open);
        link.querySelector('img').alt = alt;
        link.querySelector('span').textContent = name;
    });

    localStorage.setItem(LANG_KEY, currentLang);
    updateThemeLabel();
    updateAuthUI();
    renderCatalog();
}

function updateThemeLabel() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('aria-label', t(isDark ? 'tools.light' : 'tools.dark'));
}

function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const theme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    updateThemeLabel();
}

function photoUrl(photo, width) {
    const file = photo.path.split('/').pop();
    return `${PHOTO_BASE}thumb/${photo.path}/${width}px-${file}`;
}

function photoHtml(key, sizes) {
    const { photo } = animals[key];
    const sources = THUMB_WIDTHS.filter(w => w < photo.width).map(w => `${photoUrl(photo, w)} ${w}w`);
    if (photo.width <= MAX_ORIGINAL_WIDTH) sources.push(`${PHOTO_BASE}${photo.path} ${photo.width}w`);
    const focus = photo.focus ? ` style="object-position: ${photo.focus}"` : '';
    return `<img src="${photoUrl(photo, 330)}" srcset="${sources.join(', ')}" sizes="${sizes}" width="${photo.width}" height="${photo.height}" alt="${animalText(key).alt}" loading="lazy" decoding="async"${focus}>`;
}

function creditHtml(photo) {
    const file = photo.path.split('/').pop();
    const license = photo.licenseUrl
        ? `<a href="${photo.licenseUrl}" target="_blank" rel="noopener">${photo.license}</a>`
        : t('photo.publicDomain');
    return `${t('photo.credit')}: <a href="https://commons.wikimedia.org/wiki/File:${file}" target="_blank" rel="noopener">${photo.author}</a>, ${license}`;
}

function buildCard(key) {
    const text = animalText(key);
    const card = document.createElement('article');
    card.className = 'animal-card';
    card.dataset.animal = key;
    card.innerHTML = `
        <div class="card-image">${photoHtml(key, CARD_SIZES)}</div>
        <div class="card-body">
            <h3><button type="button" class="card-open" data-open="${key}">${text.name}</button></h3>
            <p class="scientific" lang="la">${animals[key].scientific}</p>
            <p class="card-desc">${text.desc}</p>
        </div>
        <button type="button" class="fav-btn" data-animal="${key}" aria-pressed="false" aria-label="${t('fav.label')}: ${text.name}">
            <svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>
        </button>`;
    return card;
}

function renderCatalog() {
    document.querySelectorAll('.category-section').forEach(section => {
        const { category } = section.dataset;
        if (category === 'favorites') return;
        const cards = animalKeys
            .filter(key => animals[key].category === category)
            .map(buildCard);
        section.querySelector('.card-grid').replaceChildren(...cards);
    });
    renderFavorites();
}

function isLoggedIn() {
    return Boolean(localStorage.getItem(SESSION_KEY));
}

function getFavorites() {
    return readJson(FAVORITES_KEY).filter(key => key in animals);
}

function isFavorite(key) {
    return getFavorites().includes(key);
}

function toggleFavorite(key) {
    if (!isLoggedIn()) {
        showToast(t('toast.login_required'));
        return getFavorites();
    }
    const wasFavorite = isFavorite(key);
    const favorites = wasFavorite
        ? getFavorites().filter(favorite => favorite !== key)
        : [...getFavorites(), key];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

    const focusWasInGrid = favoritesGrid.contains(document.activeElement);
    renderFavorites();
    if (focusWasInGrid) $('favorites-title').focus();
    showToast(t(wasFavorite ? 'toast.removed' : 'toast.added'));
    return favorites;
}

function updateFavButtons() {
    const favorites = isLoggedIn() ? getFavorites() : [];
    document.querySelectorAll('.fav-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', String(favorites.includes(btn.dataset.animal)));
    });
}

function renderFavorites() {
    const loggedIn = isLoggedIn();
    const favorites = loggedIn ? getFavorites() : [];
    favoritesGrid.replaceChildren(...favorites.map(buildCard));
    $('emptyFavs').hidden = favorites.length > 0;
    $('emptyFavsText').textContent = t(loggedIn ? 'section.favoritos.empty' : 'section.favoritos.login');
    $('emptyFavsLogin').hidden = loggedIn;
    updateFavButtons();
    applyFilter();
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
}

function openModal(key) {
    const animal = animals[key];
    if (!animal) return;
    const text = animalText(key);
    modalBody.innerHTML = `
        <figure>
            ${photoHtml(key, DIALOG_SIZES)}
            <figcaption>${creditHtml(animal.photo)}</figcaption>
        </figure>
        <div class="entry">
            <h2 id="animalModalTitle">${text.name}</h2>
            <p class="scientific" lang="la">${animal.scientific}</p>
            <p class="entry-desc">${text.desc}</p>
            <dl>
                <div><dt>${t('detail.habitat')}</dt><dd>${text.habitat}</dd></div>
                <div><dt>${t('detail.diet')}</dt><dd>${text.diet}</dd></div>
                <div><dt>${t('detail.lifespan')}</dt><dd>${text.lifespan}</dd></div>
            </dl>
            <a class="button" href="${wikiUrl(text.wiki)}" target="_blank" rel="noopener">${t('wiki.link')}</a>
        </div>`;
    animalModal.showModal();
}

function normalize(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function matchScore(key, term) {
    const name = normalize(animalText(key).name);
    const scientific = normalize(animals[key].scientific);
    if (name.startsWith(term)) return 4;
    if (scientific.startsWith(term)) return 3;
    if (name.includes(term)) return 2;
    return scientific.includes(term) ? 1 : 0;
}

function getFilter() {
    return document.querySelector('.filter[aria-pressed="true"]').dataset.filter;
}

function setFilter(filter) {
    filterButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter)));
    applyFilter();
}

function applyFilter() {
    const filter = getFilter();
    const term = normalize(searchInput.value);
    let total = 0;

    document.querySelectorAll('.category-section').forEach(section => {
        const { category } = section.dataset;
        const isFavorites = category === 'favorites';
        let visible = 0;
        section.querySelectorAll('.animal-card').forEach(card => {
            const matches = !term || matchScore(card.dataset.animal, term) > 0;
            card.hidden = !matches;
            if (matches) visible++;
        });
        const inScope = filter === category || (filter === 'all' && !(isFavorites && term));
        section.hidden = !inScope || (Boolean(term) && visible === 0);
        if (inScope && (!isFavorites || filter === 'favorites')) total += visible;
    });

    $('catalogo').classList.toggle('is-grid', Boolean(term) || filter !== 'all');
    document.querySelectorAll('.carousel').forEach(updateArrows);
    $('searchEmpty').hidden = !term || total > 0;
    $('resultCount').textContent = `${total} ${t(total === 1 ? 'count.one' : 'count.many')}`;
}

function updateArrows(track) {
    const [prev, next] = track.closest('.category-section').querySelectorAll('[data-scroll]');
    const end = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= end - 1;
}

function scrollCarousel(button) {
    const track = button.closest('.category-section').querySelector('.carousel');
    track.scrollBy({ left: Number(button.dataset.scroll) * track.clientWidth });
}

function closeSuggestions() {
    searchSuggestions.hidden = true;
    activeSuggestion = -1;
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
}

function renderSuggestions() {
    const term = normalize(searchInput.value);
    const matches = !term ? [] : animalKeys
        .map(key => ({ key, score: matchScore(key, term) }))
        .filter(match => match.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_SUGGESTIONS);

    closeSuggestions();
    if (matches.length === 0) return;
    searchSuggestions.innerHTML = matches.map(({ key }) =>
        `<li role="option" id="option-${key}" data-animal="${key}" aria-selected="false">${animalText(key).name} <i lang="la">${animals[key].scientific}</i></li>`
    ).join('');
    searchSuggestions.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
}

function moveSuggestion(step) {
    const options = [...searchSuggestions.querySelectorAll('li')];
    if (searchSuggestions.hidden || options.length === 0) return;
    activeSuggestion = activeSuggestion === -1 && step < 0
        ? options.length - 1
        : (activeSuggestion + step + options.length) % options.length;
    options.forEach((option, index) => option.setAttribute('aria-selected', String(index === activeSuggestion)));
    searchInput.setAttribute('aria-activedescendant', options[activeSuggestion].id);
    options[activeSuggestion].scrollIntoView({ block: 'nearest' });
}

function chooseSuggestion(key) {
    setSearch(animalText(key).name);
    openModal(key);
}

function setSearch(value) {
    searchInput.value = value;
    searchClear.hidden = !value;
    closeSuggestions();
    applyFilter();
}

function handleSearchKey(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        moveSuggestion(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter') {
        const option = searchSuggestions.querySelectorAll('li')[activeSuggestion];
        if (option) chooseSuggestion(option.dataset.animal);
        else if (searchInput.value.trim()) {
            closeSuggestions();
            $('catalogo').scrollIntoView();
        }
    } else if (event.key === 'Escape') {
        closeSuggestions();
    }
}

function setMenu(open) {
    siteMenu.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
}

async function fetchWikiFact() {
    const { wiki } = animalText(randomAnimal());
    const lang = currentLang;
    const message = document.createElement('p');
    message.textContent = t('wiki.loading');
    wikiFactBody.replaceChildren(message);
    wikiFactBtn.disabled = true;

    try {
        const response = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wiki.replace(/ /g, '_'))}`);
        if (!response.ok) throw new Error(response.status);
        const data = await response.json();
        if (!data.extract) throw new Error('empty extract');

        const title = document.createElement('h4');
        title.textContent = data.title;
        const extract = document.createElement('p');
        extract.textContent = data.extract;
        const link = document.createElement('a');
        link.href = wikiUrl(data.title);
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = t('wiki.link');
        wikiFactBody.replaceChildren(title, extract, link);
    } catch {
        message.textContent = t('wiki.error');
        wikiFactBody.replaceChildren(message);
    } finally {
        wikiFactBtn.disabled = false;
    }
}

function register(username, email, password) {
    if (!username || !email || !password) return { ok: false, error: t('auth.error_empty') };
    if (username.length < 4 || password.length < 4) return { ok: false, error: t('auth.error_minlength') };
    if (!/^[a-zA-Z0-9_]+$/.test(username)) return { ok: false, error: t('auth.error_username_chars') };
    const users = readJson(USERS_KEY);
    if (users.some(user => user.username === username)) return { ok: false, error: t('auth.error_exists') };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, { username, email, password }]));
    return { ok: true };
}

function login(username, password) {
    if (!username || !password) return { ok: false, error: t('auth.error_empty') };
    const user = readJson(USERS_KEY).find(u => u.username === username && u.password === password);
    if (!user) return { ok: false, error: t('auth.error_credentials') };
    localStorage.setItem(SESSION_KEY, username);
    return { ok: true };
}

function deleteAccount(username, password) {
    const users = readJson(USERS_KEY);
    if (!users.some(u => u.username === username && u.password === password)) return { ok: false, error: t('auth.error_password') };
    localStorage.setItem(USERS_KEY, JSON.stringify(users.filter(u => u.username !== username)));
    localStorage.removeItem(SESSION_KEY);
    return { ok: true };
}

function updateAuthUI() {
    const username = localStorage.getItem(SESSION_KEY) || '';
    $('authName').textContent = username;
    authBtn.setAttribute('aria-label', username || t('auth.login.title'));
}

function finishAuth(message) {
    authModal.close();
    updateAuthUI();
    renderFavorites();
    showToast(message);
}

function fieldHtml(id, label, type, autocomplete) {
    const toggle = type === 'password'
        ? `<button type="button" class="password-toggle" aria-pressed="false" aria-label="${t('auth.show_label')}">${t('auth.show')}</button>`
        : '';
    return `
        <div class="field">
            <label for="${id}">${t(label)}</label>
            <div class="field-control">
                <input type="${type}" id="${id}" autocomplete="${autocomplete}" required>
                ${toggle}
            </div>
        </div>`;
}

function renderAuthForm({ title, intro, fields, submit, danger, footer, onSubmit }) {
    authModalBody.innerHTML = `
        <h2 id="authModalTitle">${t(title)}</h2>
        <p class="auth-intro">${t(intro)}</p>
        <form id="authForm">
            ${fields.map(field => fieldHtml(...field)).join('')}
            <p class="auth-error" id="authError" role="alert"></p>
            <button type="submit" class="button ${danger ? 'button-danger' : 'button-solid'}">${t(submit)}</button>
        </form>
        <p class="auth-footer">${footer}</p>`;
    $('authForm').addEventListener('submit', event => {
        event.preventDefault();
        const result = onSubmit();
        if (!result.ok) $('authError').textContent = result.error;
    });
    if (!authModal.open) authModal.showModal();
    $(fields[0][0]).focus();
}

function showLoginForm() {
    renderAuthForm({
        title: 'auth.login.title',
        intro: 'auth.notice',
        fields: [
            ['authUser', 'auth.username', 'text', 'username'],
            ['authPass', 'auth.password', 'password', 'current-password']
        ],
        submit: 'auth.login_btn',
        footer: `${t('auth.no_account')} <button type="button" class="link-button" data-auth="register">${t('auth.register_link')}</button>`,
        onSubmit() {
            const username = $('authUser').value.trim();
            const result = login(username, $('authPass').value);
            if (result.ok) finishAuth(`${t('toast.welcome')} ${username}`);
            return result;
        }
    });
}

function showRegisterForm() {
    renderAuthForm({
        title: 'auth.register.title',
        intro: 'auth.notice',
        fields: [
            ['authUser', 'auth.username', 'text', 'username'],
            ['authEmail', 'auth.email', 'email', 'email'],
            ['authPass', 'auth.password', 'password', 'new-password'],
            ['authConfirm', 'auth.confirm', 'password', 'new-password']
        ],
        submit: 'auth.register_btn',
        footer: `${t('auth.has_account')} <button type="button" class="link-button" data-auth="login">${t('auth.login_link')}</button>`,
        onSubmit() {
            const username = $('authUser').value.trim();
            const password = $('authPass').value;
            if (password !== $('authConfirm').value) return { ok: false, error: t('auth.error_passwords') };
            const result = register(username, $('authEmail').value.trim(), password);
            if (result.ok) {
                login(username, password);
                finishAuth(`${t('toast.welcome')} ${username}`);
            }
            return result;
        }
    });
}

function showDeleteForm() {
    renderAuthForm({
        title: 'auth.delete_btn',
        intro: 'auth.delete_confirm',
        fields: [['authPass', 'auth.password', 'password', 'current-password']],
        submit: 'auth.delete_btn',
        danger: true,
        footer: `<button type="button" class="link-button" data-auth="profile">${t('auth.cancel')}</button>`,
        onSubmit() {
            const result = deleteAccount(localStorage.getItem(SESSION_KEY), $('authPass').value);
            if (result.ok) finishAuth(t('toast.deleted'));
            return result;
        }
    });
}

function showProfile() {
    authModalBody.innerHTML = `
        <h2 id="authModalTitle"></h2>
        <p class="auth-intro">${t('auth.profile')}</p>
        <div class="auth-actions">
            <button type="button" class="button button-solid" data-auth="logout">${t('auth.logout_btn')}</button>
            <button type="button" class="link-button" data-auth="delete">${t('auth.delete_btn')}</button>
        </div>`;
    $('authModalTitle').textContent = localStorage.getItem(SESSION_KEY);
    if (!authModal.open) authModal.showModal();
}

function logout() {
    localStorage.removeItem(SESSION_KEY);
    finishAuth(t('toast.logout'));
}

const authActions = {
    login: showLoginForm,
    register: showRegisterForm,
    profile: showProfile,
    delete: showDeleteForm,
    logout
};

function togglePassword(button) {
    const input = button.parentElement.querySelector('input');
    const reveal = input.type === 'password';
    input.type = reveal ? 'text' : 'password';
    button.textContent = t(reveal ? 'auth.hide' : 'auth.show');
    button.setAttribute('aria-pressed', String(reveal));
}

document.addEventListener('error', event => {
    if (event.target.tagName === 'IMG') event.target.style.visibility = 'hidden';
}, true);

document.addEventListener('click', event => {
    const favButton = event.target.closest('.fav-btn');
    if (favButton) toggleFavorite(favButton.dataset.animal);

    const opener = event.target.closest('[data-open]');
    if (opener) openModal(opener.dataset.open);

    if (!event.target.closest('.search-field')) closeSuggestions();
});

document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
        if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
});

authModalBody.addEventListener('click', event => {
    const passwordToggle = event.target.closest('.password-toggle');
    if (passwordToggle) togglePassword(passwordToggle);
    const action = event.target.closest('[data-auth]');
    if (action) authActions[action.dataset.auth]();
});

document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => scrollCarousel(btn)));

document.querySelectorAll('.carousel').forEach(track => {
    track.addEventListener('scroll', () => updateArrows(track), { passive: true });
});

window.addEventListener('resize', () => document.querySelectorAll('.carousel').forEach(updateArrows));

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        setMenu(false);
        setSearch('');
        setFilter('all');
    });
});

searchSuggestions.addEventListener('click', event => {
    const option = event.target.closest('li');
    if (option) chooseSuggestion(option.dataset.animal);
});

searchInput.addEventListener('input', () => {
    searchClear.hidden = !searchInput.value;
    applyFilter();
    renderSuggestions();
});

searchClear.addEventListener('click', () => {
    setSearch('');
    searchInput.focus();
});

searchInput.addEventListener('keydown', handleSearchKey);
filterButtons.forEach(btn => btn.addEventListener('click', () => setFilter(btn.dataset.filter)));
menuToggle.addEventListener('click', () => setMenu(!siteMenu.classList.contains('open')));
langToggle.addEventListener('click', () => setLang(currentLang === 'es' ? 'en' : 'es'));
themeToggle.addEventListener('click', toggleTheme);
$('randomBtn').addEventListener('click', () => openModal(randomAnimal()));
authBtn.addEventListener('click', () => (isLoggedIn() ? showProfile() : showLoginForm()));
$('emptyFavsLogin').addEventListener('click', showLoginForm);
wikiFactBtn.addEventListener('click', fetchWikiFact);

migrateStorage();
setLang(localStorage.getItem(LANG_KEY));
