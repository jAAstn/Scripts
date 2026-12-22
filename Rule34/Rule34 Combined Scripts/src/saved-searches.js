// src/saved-searches.js – gespeicherte Suchen (End-Karte + Kontrollpanel).
// Speichert die aktuelle Such-URL ohne pid-Parameter in localStorage
// (`r34_saved_searches`), damit sie später über das Panel wieder geöffnet
// werden kann. Reine Helfer (normalizeSearchUrl, parseSavedSearches,
// labelForSavedSearch) sind unit-testbar.
import { getRoute, safeStorageGet, safeStorageSet } from './core.js';

const STORAGE_KEY = 'r34_saved_searches';
const MAX_SAVED = 50;

export const normalizeSearchUrl = (href) => {
    try {
        const url = new URL(href, typeof location !== 'undefined' ? location.href : undefined);
        url.searchParams.delete('pid');
        url.hash = '';
        return url.href;
    } catch { return ''; }
};

export const parseSavedSearches = (raw) => {
    let value = raw;
    if (typeof raw === 'string') {
        try { value = JSON.parse(raw); } catch { return []; }
    }
    if (!Array.isArray(value)) return [];
    return value
        .filter(item => item && typeof item.url === 'string')
        .map(item => ({
            url: normalizeSearchUrl(item.url),
            tags: typeof item.tags === 'string' ? item.tags : '',
            at: Number(item.at) || 0,
        }))
        .filter(item => item.url)
        .slice(-MAX_SAVED);
};

export const labelForSavedSearch = (entry) => {
    if (!entry || typeof entry.url !== 'string') return '';
    try {
        const url = new URL(entry.url);
        const tags = (url.searchParams.get('tags') || '').trim();
        if (tags) return tags;
        if (url.searchParams.get('page') === 'favorites') return 'Favorites';
        return 'All posts';
    } catch {
        return entry.tags || entry.url;
    }
};

export const currentSearchUrl = () => {
    const route = getRoute();
    if (!(route.page === 'post' && route.section === 'list')) return '';
    return normalizeSearchUrl(location.href);
};

export const getSavedSearches = () => parseSavedSearches(safeStorageGet(STORAGE_KEY));

export const notifySavedSearchesChanged = () => {
    try { window.dispatchEvent(new CustomEvent('r34th:saved-searches')); } catch { /* ignore */ }
};

export const isSearchSaved = (url) => {
    const normalized = normalizeSearchUrl(url);
    if (!normalized) return false;
    return getSavedSearches().some(entry => entry.url === normalized);
};

export const saveSearch = (url, tags = '') => {
    const normalized = normalizeSearchUrl(url);
    if (!normalized) return false;
    const list = getSavedSearches().filter(entry => entry.url !== normalized);
    let labelTags = tags;
    if (!labelTags) {
        try { labelTags = new URL(normalized).searchParams.get('tags') || ''; } catch { /* ignore */ }
    }
    list.push({ url: normalized, tags: labelTags, at: Date.now() });
    while (list.length > MAX_SAVED) list.shift();
    safeStorageSet(STORAGE_KEY, JSON.stringify(list));
    notifySavedSearchesChanged();
    return true;
};

export const removeSavedSearch = (url) => {
    const normalized = normalizeSearchUrl(url);
    const before = getSavedSearches();
    const after = before.filter(entry => entry.url !== normalized);
    if (after.length === before.length) return false;
    safeStorageSet(STORAGE_KEY, JSON.stringify(after));
    notifySavedSearchesChanged();
    return true;
};

export const saveCurrentSearch = () => {
    const url = currentSearchUrl();
    if (!url) return false;
    return saveSearch(url);
};
