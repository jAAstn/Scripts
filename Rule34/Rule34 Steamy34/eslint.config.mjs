import js from '@eslint/js';
import globals from 'globals';

// Userscript-Globals (Tampermonkey/Greasemonkey): die GM_*-Funktionen aus dem
// @grant-Block und unsafeWindow.
const gmGlobals = {
    GM_xmlhttpRequest: 'readonly',
    GM_getValue: 'readonly',
    GM_setValue: 'readonly',
    GM_deleteValue: 'readonly',
    GM_listValues: 'readonly',
    GM_download: 'readonly',
    GM_info: 'readonly',
    unsafeWindow: 'readonly',
};

export default [
    {
        ignores: [
            'node_modules/**',
            'Steamy34.js', // gebautes Bundle – nicht linten
            '.Basis/**', // Original-Einzeldatei (Referenz)
        ],
    },
    js.configs.recommended,
    {
        files: ['src/**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.browser, ...gmGlobals },
        },
        rules: {
            // Importierte Bindings sind nur lesbar – ein Schreibzugriff ist ein
            // Fehler (die Setter in den Modulen sind die Lösung).
            'no-import-assign': 'error',
            // Der Originalcode hat einzelne unbenutzte Variablen; das soll den
            // Build nicht blockieren, aber sichtbar bleiben.
            'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none' }],
            'no-empty': ['warn', { allowEmptyCatch: true }],
            // Stil des Originals: Zuweisung in der Bedingung, bewusst gesetzte
            // Startwerte und Fehler ohne cause-Kette bleiben so.
            'no-cond-assign': 'off',
            'no-useless-assignment': 'off',
            'preserve-caught-error': 'off',
            // Dateinamen werden bewusst von Steuerzeichen befreit.
            'no-control-regex': 'off',
            'no-useless-escape': 'off',
        },
    },
    {
        files: ['build.js', 'eslint.config.mjs'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.node },
        },
    },
    {
        // Umbau-Werkzeuge: Node-Skripte, bewusst werkzeugnah geschrieben
        // (Textmuster mit Escapes, Absichtsvariablen in Debug-Ausgaben).
        files: ['tools/**/*.mjs'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.node },
        },
        rules: {
            'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none' }],
            'no-empty': ['warn', { allowEmptyCatch: true }],
            'no-useless-escape': 'off',
        },
    },
];
