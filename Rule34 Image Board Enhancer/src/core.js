// core.js – Site-Erkennung, gemeinsamer State und pure/kleine Helfer.
// Der modul-übergreifende Laufzeit-Zustand (Selektoren, Keyboard-Flag) lebt
// zentral im `state`-Objekt, damit alle Module denselben Datenstand teilen
// (Ein-Datei-Verhalten). Die Einstellungen liegen separat in settings.js.

// ── Site-Erkennung (identisch zum Original) ──────────────────────────────────
const site = document.location.hostname.toLowerCase().replace('www.', '');

// ── Shared State ─────────────────────────────────────────────────────────────
// toolbarDOM/playerDOM werden von configureSites (sites.js) gesetzt;
// changeKeyboardShortcut steuert media.js (keyboardShortcuts) ↔ toolbar.js.
export const state = {
    site,
    toolbarDOM: '.sidebar form',
    containerDOM: '#content',
    imageDOM: '#image',
    playerDOM: undefined,
    thumbnailDOM: '.thumb',
    placeSettingsAfter: true,
    tagSearchLink: '/index.php?page=post&s=list&tags=',
    changeKeyboardShortcut: false,
};

export const debugMode = false;

// ── Utils ────────────────────────────────────────────────────────────────────
export function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Injektion von CSS in EINE Style-Instanz (#ibe-custom-styles), identisch
// zum Original (addGlobalStyle hängt an bestehende Styles an).
export function addGlobalStyle(css) {
    let style = document.getElementById('ibe-custom-styles');
    if (!style) {
        style = document.createElement('style');
        style.id = 'ibe-custom-styles';
        style.setAttribute('type', 'text/css');
        document.head.appendChild(style);
    }
    style.innerHTML += css;
}

// True, wenn der Nutzer gerade in ein Eingabefeld tippt – Keyboard-Shortcuts
// sollen dann nicht feuern (v2.0.7). Gleiche Logik wie im Combined Scripts.
export function isTyping() {
    const el = document.activeElement;
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

// Escaped einen Wert für ein doppelt-quotiertes HTML-Attribut (data-*).
// Ersetzt den doppelten Inline-Replace der Favorite-Tag-Links (v2.0.7).
export function escapeAttr(value) {
    return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

// ── Pure Helfer (testbar) ────────────────────────────────────────────────────
// Extrahiert die "Basis" eines Tags für den Vergleich.
// Für Pair-Tags "(+left+~+right+)" wird der linke Teil zurückgegeben.
// Für einfache Tags wird der Tag unverändert zurückgegeben.
export function getBaseTag(tag) {
    if (/^\(\+.+\+~.+\+\)$/.test(tag)) {
        const inner = tag.slice(2, -2);
        const [left] = inner.split('+~+');
        return left.trim();
    }
    return tag;
}

// Reiner Parser: Roh-Input → Liste valider Such-Tags (ohne DOM).
// Aus getParsedTagsFromInput() des Originals extrahiert und isoliert testbar.
export function parseTagsString(rawInput) {
    const newTags = [];
    const regex = /\([^)~]+~[^)]+\)|[^\s]+/g;
    const matches = rawInput.match(regex);
    if (!matches) return null;

    for (let rawTag of matches) {
        rawTag = rawTag.trim();
        const isUserTag = rawTag.startsWith('user:');
        const isPairTag = /^\(.*~.*\)$/.test(rawTag);
        const isNegated = rawTag.startsWith('-');
        const isSpecial = !isUserTag && rawTag.includes(':');
        const isComparison = /[<>!=]/.test(rawTag);

        if (isPairTag) {
            const pairFormatted = rawTag.replace(/[()]/g, '').split('~').map(s => s.trim().replace(/\s+/g, '+')).join('+~+');
            rawTag = `(+${pairFormatted}+)`;
        }

        if ((isUserTag || isPairTag || (!isNegated && !isSpecial && !isComparison)) && rawTag !== '') {
            newTags.push(rawTag);
        }
    }
    return newTags;
}

// DOM-Wrapper: liest den Such-Input und delegiert an parseTagsString.
export function getParsedTagsFromInput() {
    const inputEl = document.querySelector('input[name="tags"]');
    if (!inputEl) return null;
    const rawInput = inputEl.value.trim();
    if (!rawInput) return null;
    return parseTagsString(rawInput);
}

// Reine Fit-Mathematik aus applyResize() (media.js): Zielbreite/-höhe bei
// gegebener Fenster- und Content-Aspect-Ratio. Verhält sich wie das Original
// inkl. des Else-Zweigs bei exakt gleichem Seitenverhältnis.
export function computeFit(windowAspect, contentAspect, windowWidth, windowHeight) {
    if (windowAspect > contentAspect) {
        return { width: windowHeight * contentAspect, height: windowHeight };
    }
    return { width: windowWidth, height: windowWidth / contentAspect };
}
