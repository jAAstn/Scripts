// ui/quick-panel.js – Sidebar-Panel, Hide-Schalter, AI-Filter
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 14736–14883.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, isPostView, params, saveSettingsNow, thumbSizeKeys } from '../core/settings.js';
import { markCollectionThumbs } from './thumb-buttons.js';
import { thumbPostId } from '../features/download-tracking.js';
import { selectMode, setSelectMode } from '../features/api.js';
import { scanPageLookAlikes } from '../features/look-alike-marks.js';

// ---- Helpers for searches (Recent, Continue, Following visits) ----
export function normalizeQuery(q) {
    return String(q || '').toLowerCase().split(/\s+/).filter(Boolean).sort().join(' ');
}


export function pageMaxPostId(root = document) {
    let max = 0;
    root.querySelectorAll('span.thumb').forEach(t => {
        const n = parseInt(thumbPostId(t), 10);
        if (n > max) max = n;
    });
    return max;
}


export function onFirstResultsPage() {
    return !isPostView && !(parseInt(params.get('pid') || '0', 10) > 0);
}





// ---- Sidebar switches: hide viewed / downloaded, thumbnail size ----
// ((4.0) a pool is an ordered set - a comic, a series: nothing in it is hidden;
// a seen pool with one post looked empty. The viewed / downloaded marks stay.)
const HIDE_HERE = params.get('page') !== 'pool';

function applyHideClasses() {
    document.documentElement.classList.toggle('s34-hide-viewed', HIDE_HERE && !!CONFIG.hideViewed);
    document.documentElement.classList.toggle('s34-hide-downloaded', HIDE_HERE && !!CONFIG.hideDownloaded);
    document.documentElement.classList.toggle('s34-hide-coll', HIDE_HERE && !!CONFIG.hideInCollections);
    document.documentElement.classList.toggle('s34-hide-dim', CONFIG.hideStyle === 'dim'); // (3.19)
    document.documentElement.classList.toggle('s34-dim-la', HIDE_HERE && !!CONFIG.dimLookAlikes && !!CONFIG.lookAlikeMarks); // (3.26)
    setTimeout(() => markCollectionThumbs(), 0); // (after the whole script has started - the collections part comes later)
    window.dispatchEvent(new CustomEvent('s34-layout-changed')); // infinite scroll may need more
}


// The Hide switches (the View panel, and (3.26, a Discord bug report) the
// favourites page, which has no View panel but still hid what they say)
export function hideSwitchesHtml() {
    return `<label class="s34-q-switch"><input type="checkbox" data-k="hideViewed"><span class="s34-q-track"></span>Hide viewed</label>
            <label class="s34-q-switch"><input type="checkbox" data-k="hideDownloaded"><span class="s34-q-track"></span>Hide downloaded</label>
            <label class="s34-q-switch" title="Hide posts that are in one of your collections (Watch later too)"><input type="checkbox" data-k="hideInCollections"><span class="s34-q-track"></span>Hide collected</label>
            <label class="s34-q-switch" title="Grey out posts that look the same as an older post or one you already have – it can be wrong, so they're only greyed out, never hidden"><input type="checkbox" data-k="dimLookAlikes"><span class="s34-q-track"></span>Grey out look-alikes</label>`;
}

export function wireHideSwitches(root) {
    root.querySelectorAll('input[type="checkbox"][data-k]').forEach(cb => {
        const k = cb.dataset.k;
        cb.checked = !!CONFIG[k];
        cb.addEventListener('change', () => {
            saveSettingsNow({ [k]: cb.checked });
            document.querySelectorAll(`input[type="checkbox"][data-k="${k}"]`).forEach(o => { if (o !== cb) o.checked = cb.checked; });
            applyHideClasses();
            if (k === 'dimLookAlikes' && cb.checked && typeof scanPageLookAlikes === 'function') scanPageLookAlikes();
        });
    });
    const drop = k => { const el = root.querySelector(`[data-k="${k}"]`); if (el) el.closest('label').remove(); };
    if (!CONFIG.trackViewed) drop('hideViewed');
    if (!CONFIG.trackDownloads) drop('hideDownloaded');
    if (!CONFIG.lookAlikeMarks) drop('dimLookAlikes');
}


export function setupQuickPanel() {
    if (isPostView || !document.querySelector('.image-list')) return;
    if (document.querySelector('.s34-quick')) return;

    const panel = document.createElement('div');
    panel.className = 's34-quick';
    const justified = CONFIG.thumbLayout === 'justified';
    const sizeKey = thumbSizeKeys()[justified ? 0 : 1]; // (phones: their own size)
    const sizeVar = justified ? '--s34-row' : '--s34-tile';
    // (The White / Dark / OLED picker lived here until Beta 3.3 - it's in
    // Settings → Look and the welcome tour now: you set it once.)
    panel.innerHTML = `
            <div class="s34-q-head">View</div>
            ${hideSwitchesHtml()}
            <label class="s34-q-size" title="Thumbnail size">
                <span>Size</span>
                <input type="range" min="100" max="500" step="10">
            </label>
            <button type="button" class="s34-q-select" title="Pick posts, then download them all at once">⬇ Batch download</button>`;

    wireHideSwitches(panel);

    const range = panel.querySelector('input[type="range"]');
    range.value = CONFIG[sizeKey];
    let saveTimer = null;
    range.addEventListener('input', () => {
        document.documentElement.style.setProperty(sizeVar, range.value + 'px');
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => saveSettingsNow({ [sizeKey]: parseInt(range.value, 10) }), 400);
    });

    panel.querySelector('.s34-q-select').addEventListener('click', () => setSelectMode(!selectMode));

    // Under the search, above the settings button
    const gear = document.querySelector('.s34-gear.s34-inline');
    const form = (document.querySelector('textarea.s34-search') || {}).form;
    if (gear) gear.before(panel);
    else if (form) form.after(panel);
    else {
        const sidebar = document.querySelector('.sidebar, #sidebar');
        if (sidebar) sidebar.appendChild(panel); else return;
    }
    adoptAiFilter(panel);
}


// The site's own "Filter AI posts" switch, shown as a steamy34 switch at
// the top of the sidebar panel. The original stays in the page (hidden)
// and is clicked for you, so the site handles it exactly as before.
function findAiFilterBox() {
    const sidebar = document.querySelector('.sidebar, #sidebar') || document.body;
    const walker = document.createTreeWalker(sidebar, NodeFilter.SHOW_TEXT, {
        acceptNode: n => /filter\s+ai/i.test(n.textContent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
    });
    const textNode = walker.nextNode();
    if (!textNode) return null;
    // Climb a few levels until the box holds the checkbox too
    let box = textNode.parentElement;
    for (let i = 0; i < 4 && box && !box.querySelector('input[type="checkbox"]'); i++) box = box.parentElement;
    const input = box && box.querySelector('input[type="checkbox"]');
    if (!input || box.contains(panelOrNull()) || box.querySelector('.s34-sb, #tag-sidebar, .image-list')) return null;
    return { box, input };
}

const panelOrNull = () => document.querySelector('.s34-quick');


function adoptAiFilter(panel) {
    const found = findAiFilterBox();
    if (!found) return;
    const { box, input } = found;
    const row = document.createElement('label');
    row.className = 's34-q-switch s34-q-ai';
    row.title = 'The site\'s own AI filter: hides posts tagged as AI-generated';
    row.innerHTML = '<input type="checkbox"><span class="s34-q-track"></span>Filter AI posts';
    const mine = row.querySelector('input');
    const sync = () => { mine.checked = input.checked; };
    sync();
    mine.addEventListener('change', () => {
        if (input.checked !== mine.checked) input.click(); // the site does the rest
        setTimeout(sync, 50);
    });
    input.addEventListener('change', sync);
    // Hide the list around it too when the switch is all it holds
    // (the site's <ul id="displayOptions"><li> would leave an empty bullet)
    let hide = box;
    while (hide.parentElement && hide.parentElement.children.length === 1 && /^(LI|UL|OL)$/.test(hide.parentElement.tagName)) hide = hide.parentElement;
    hide.classList.add('s34-ai-original');
    const head = panel.querySelector('.s34-q-head');
    if (head) head.after(row); else panel.prepend(row);
}

// Startcode: läuft beim Import von src/init.js (im Original an dieser Stelle
// im IIFE-Rumpf, in derselben Reihenfolge).
export function mount() {
    applyHideClasses();
}
