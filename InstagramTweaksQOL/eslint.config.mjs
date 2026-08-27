import js from '@eslint/js';
import globals from 'globals';

// Userscript-Globals (Tampermonkey/Greasemonkey). `GM_addStyle` kommt aus
// @grant GM_addStyle im Userscript-Header; `GM` (Objekt-API) wird hier
// deklariert, falls später wieder genutzt (z. B. GM.download).
const gmGlobals = {
    GM: 'readonly',
    GM_addStyle: 'readonly',
    GM_getValue: 'readonly',
    GM_setValue: 'readonly',
    GM_deleteValue: 'readonly',
    unsafeWindow: 'readonly',
};

export default [
    {
        ignores: [
            'node_modules/**',
            'InstagramTweaksQOL.js', // gebautes Bundle – nicht linten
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
            eqeqeq: ['error', 'always'],
        },
    },
    {
        files: ['build.js', 'tools/**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.node },
        },
        rules: {
            eqeqeq: ['error', 'always'],
        },
    },
];
