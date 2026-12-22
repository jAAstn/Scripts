// src/tuning.js – justierbare Werte für den Infinite-Scroll.
// Das Panel (Sektion „Infinite scroll“) schreibt sie nach localStorage
// (r34_scroll_tuning); infinite-scroll.js liest sie beim Start.
// Zahlen werden auf sinnvolle Grenzen begrenzt, Booleans nur als echte
// Booleans übernommen (gleiches Muster wie loadConfig() in core.js).
import { readJson, safeStorageSet } from './core.js';

export const TUNING_KEY = 'r34_scroll_tuning';

export const TUNING_DEFAULTS = {
    loadDistance: 600,      // px vor dem Seitenende: nächste Seite laden
    preloadDistance: 2200,  // px vor dem Seitenende: nächste Seite vorladen
    parkDistance: 4000,     // px außerhalb des Fensters: Seite parken (entladen)
    parkEnabled: true,      // weit entfernte Seiten parken
    pageDividers: true,     // „Page N“-Trenner zwischen den Seiten
};

export const TUNING_LIMITS = {
    loadDistance: { min: 0, max: 5000, step: 50 },
    preloadDistance: { min: 0, max: 10000, step: 50 },
    parkDistance: { min: 0, max: 20000, step: 50 },
};

const clampInt = (value, fallback, { min, max }) => {
    if (value === undefined || value === null || value === '') return fallback;
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
};

export const normalizeTuning = (input) => {
    const src = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const out = { ...TUNING_DEFAULTS };
    Object.keys(TUNING_LIMITS).forEach(key => {
        out[key] = clampInt(src[key], TUNING_DEFAULTS[key], TUNING_LIMITS[key]);
    });
    ['parkEnabled', 'pageDividers'].forEach(key => {
        if (typeof src[key] === 'boolean') out[key] = src[key];
    });
    return out;
};

export const loadTuning = () => normalizeTuning(readJson(TUNING_KEY, {}));

export const saveTuning = (input) => {
    const next = normalizeTuning(input);
    safeStorageSet(TUNING_KEY, JSON.stringify(next));
    return next;
};
