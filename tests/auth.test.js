const { test, describe, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const { loadApp, unloadApp } = require('./helpers');

describe('Cuenta de demostración', () => {
    beforeEach(() => loadApp());
    afterEach(unloadApp);

    test('valida los datos del registro', () => {
        assert.strictEqual(register('', 'a@b.es', 'clave').error, t('auth.error_empty'));
        assert.strictEqual(register('ana', 'a@b.es', 'clave').error, t('auth.error_minlength'));
        assert.strictEqual(register('ana<b>', 'a@b.es', 'clave').error, t('auth.error_username_chars'));
        assert.strictEqual(register('ana_1', 'a@b.es', 'clave').ok, true);
        assert.strictEqual(register('ana_1', 'a@b.es', 'clave').error, t('auth.error_exists'));
    });

    test('inicia y cierra sesión', () => {
        register('ana_1', 'a@b.es', 'clave');
        assert.strictEqual(login('ana_1', 'otra').ok, false);
        assert.strictEqual(login('ana_1', 'clave').ok, true);
        assert.strictEqual(isLoggedIn(), true);
        logout();
        assert.strictEqual(isLoggedIn(), false);
    });

    test('eliminar la cuenta exige la contraseña correcta', () => {
        register('ana_1', 'a@b.es', 'clave');
        login('ana_1', 'clave');
        assert.strictEqual(deleteAccount('ana_1', 'otra').ok, false);
        assert.strictEqual(deleteAccount('ana_1', 'clave').ok, true);
        assert.strictEqual(login('ana_1', 'clave').ok, false);
    });
});
