import { TAG } from './tag-hider.js';
import { readJson, safeStorageGet, safeStorageSet, DEFAULT_CONFIG, CONFIG, isTyping, getRoute } from './core.js';
import { PANEL_CSS } from './css.js';
import { getSavedSearches, removeSavedSearch, labelForSavedSearch } from './saved-searches.js';
import { parseApiKeyInput, getStoredCredentials, getStoredCredentialsSync, saveApiCredentials, removeApiCredentials, validateCredentials } from './api.js';
import { loadTuning, saveTuning, TUNING_LIMITS } from './tuning.js';
import { VERSION } from './version.js';
import { state as favState } from './fav-core.js';
import { idbGet } from './fav-storage.js';
import { scan as scanFavorites, retryFailedPages as retryFavFailedPages, cancelScan as cancelFavScan, setAutoScanInterval, getAutoScanInterval } from './fav-scan.js';
import { openExportDialog as openFavExportDialog, openImportDialog as openFavImportDialog } from './fav-ui.js';
import { loadDriveClientId, saveDriveClientId, normalizeClientId } from './fav-drive.js';

// Control panel in the style of steamy34's settings window:
// sections on the left, one section at a time on the right, switches instead
// of plain checkboxes, a search box and Save / Cancel in the footer.
// The floating button (.r34-panel-btn) stays draggable and keeps its storage
// keys (r34_button_pos / r34_button_visible). Alt+P shows or hides the button,
// a right-click on the button hides it completely.

const PANEL_TAB_KEY = 'r34_panel_tab';

const ICONS = {
    core: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    performance: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    visual: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 16l5-5 4 4 3-3 6 6" stroke-linecap="round"/></svg>',
    smartskip: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4" fill="currentColor"/></svg>',
    saved: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    scroll: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><path d="M6 12l6 6 6-6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    favorites: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    drive: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 5h7L21 15l-3.5 6h-11L3 15z"/><path d="M8.5 5l6.5 11M15.5 5L9 16M3 15h13.5"/></svg>',
    key: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2"/></svg>',
    help: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.4"/><circle cx="12" cy="17" r=".8" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
};

const FEATURE_GROUPS = [
    {
        id: 'core', title: 'Core', icon: ICONS.core,
        keys: ['favoriteOnMouse', 'removeDuplicates', 'removeAnnoyances', 'fixPaginatorLinks', 'removePidParameter', 'restoreDeletedPost', 'infiniteScroll'],
    },
    {
        id: 'performance', title: 'Performance', icon: ICONS.performance,
        keys: ['nativeLazyLoading'],
    },
    {
        id: 'visual', title: 'Visual', icon: ICONS.visual,
        keys: ['collapsibleHeader', 'hideBlacklisted', 'hideEmptyThumbSpans', 'faviconChanger', 'pageIndicator', 'removeThumbTitles', 'cleanupFavoritesArtifacts', 'favoriteMarker', 'thumbOverlay', 'fastView'],
    },
    {
        id: 'tracking', title: 'Viewed & downloaded', icon: ICONS.eye,
        keys: ['trackViewed', 'trackDownloaded', 'thumbMarks'],
    },
    {
        id: 'favorites', title: 'Favorites', icon: ICONS.favorites, custom: true,
        keys: ['favoritesEnhancer', 'favHighlight', 'favGallery'],
    },
];

const DESCRIPTIONS = {
    favoriteOnMouse: 'Favorisieren mit Seitentaste (X1)',
    removeDuplicates: 'Entfernt doppelte Thumbnails auf der Seite',
    removeAnnoyances: 'Entfernt Werbung und störende Elemente',
    fixPaginatorLinks: 'Repariert defekte Paginierungs-Links',
    removePidParameter: 'Entfernt unnötige PID-Parameter aus URLs',
    restoreDeletedPost: 'Stellt gelöschte Posts über die API wieder her',
    nativeLazyLoading: 'Aktiviert natives Lazy Loading für Bilder',
    collapsibleHeader: 'Header klappt automatisch ein/aus',
    hideBlacklisted: 'Versteckt geblacklistete Inhalte',
    hideEmptyThumbSpans: 'Entfernt leere Thumbnail-Container',
    faviconChanger: 'Ändert das Favicon je nach Seite',
    pageIndicator: 'Zeigt aktuelle Seitennummer an',
    removeThumbTitles: 'Entfernt Tooltips von Thumbnails',
    cleanupFavoritesArtifacts: 'Räumt Lücken/Reste auf Favoriten-Seiten auf',
    favoriteMarker: 'Markiert favorisierte Posts auf Suchergebnis-Seiten',
    thumbOverlay: 'Zeigt Tags beim Hovern über Thumbnails',
    infiniteScroll: 'Lädt Suchergebnis-Seiten automatisch nach (ersetzt Pagetual)',
    fastView: 'Öffnet Posts per Rechtsklick sofort im Overlay (Pfeiltasten, Mausrad)',
    trackViewed: 'Merkt sich geöffnete Posts lokal und markiert sie mit einem Auge',
    trackDownloaded: 'Merkt sich heruntergeladene Posts lokal und markiert sie mit ✓',
    thumbMarks: 'Zeigt die Viewed-/Downloaded-Markierung auf Thumbnails',
    favoritesEnhancer: 'Rule34 Favorites Enhancer: highlights favorites, loads all favorites and sorts them in the gallery',
    favHighlight: 'Red frame around favorited posts; updates live when you add a favorite',
    favGallery: 'Favorites toolbar on your favorites page: sort (Original/Score/Random), scan, search, retry, diff, export/import, cache info',
};

const LABELS = {
    fastView: 'FastView++ (instant viewer)',
    trackViewed: 'Remember viewed posts',
    trackDownloaded: 'Remember downloaded posts',
    thumbMarks: 'Viewed / downloaded marks on thumbnails',
    favoritesEnhancer: 'Favorites Enhancer',
    favHighlight: 'Highlight favorites (red frame)',
    favGallery: 'Favorites toolbar & gallery scan',
};

const featureLabel = (key) => LABELS[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());

// classList.add/remove are guarded so the minimal DOM mocks in the smoke test
// (classList only has add/contains) keep working.
const setClass = (el, cls, on) => {
    if (!el || !el.classList) return;
    if (on) {
        if (typeof el.classList.toggle === 'function') el.classList.toggle(cls, true);
        else if (typeof el.classList.add === 'function') el.classList.add(cls);
    } else if (typeof el.classList.remove === 'function') {
        el.classList.remove(cls);
    }
};

const setupControlPanel = () => {
    // Panel styles come from src/css.js (steamy34-influenced settings window).
    GM_addStyle(PANEL_CSS);

    const storedPos = readJson('r34_button_pos', {});
    const savedPos = {
        top: Number.isFinite(Number(storedPos?.top)) ? Number(storedPos.top) : 10,
        left: Number.isFinite(Number(storedPos?.left)) ? Number(storedPos.left) : 162,
    };
    const isVisible = safeStorageGet('r34_button_visible') !== 'false';

    // --- Floating trigger button (drag handle, position in r34_button_pos) ---
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'r34-panel-btn';
    toggleBtn.title = 'Open settings (Alt+P hides or shows this button)';
    toggleBtn.setAttribute('aria-label', 'Open settings');
    toggleBtn.setAttribute('aria-controls', 'r34-panel-overlay');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.innerHTML = '<span class="r34-panel-btn-gear">⚙</span><span class="r34-panel-btn-label">R34 Panel</span>';
    // Inline position uses !important so stored drag positions always win.
    const setPos = (el, left, top) => {
        el.style.setProperty('left', `${left}px`, 'important');
        el.style.setProperty('top', `${top}px`, 'important');
    };
    setPos(toggleBtn, savedPos.left, savedPos.top);

    // --- Settings window (overlay + dialog) ---
    const overlay = document.createElement('div');
    overlay.id = 'r34-panel-overlay';
    overlay.className = 'r34-panel-overlay';
    overlay.style.display = 'none';

    const panel = document.createElement('div');
    panel.className = 'r34-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', 'Rule34 Combined Scripts settings');
    panel.setAttribute('tabindex', '-1');
    panel.innerHTML = [
        '<aside class="r34-panel-nav">',
        '<div class="r34-panel-brand">',
        '<div class="r34-panel-logo">R34</div>',
        `<div><b>Rule34 Combined</b><span>Settings · v${VERSION}</span></div>`,
        '</div>',
        '<nav></nav>',
        `<div class="r34-panel-safe">${ICONS.lock}<span>Everything stays in this browser.</span></div>`,
        '</aside>',
        '<section class="r34-panel-main">',
        '<div class="r34-panel-head">',
        '<h2></h2>',
        '<input type="search" class="r34-panel-search" placeholder="Search settings…" aria-label="Search settings" autocomplete="off">',
        '<button type="button" class="r34-panel-x" title="Close (Esc)" aria-label="Close">✕</button>',
        '</div>',
        '<div class="r34-panel-body"></div>',
        '<div class="r34-panel-foot">',
        '<span class="r34-panel-dirty" style="display:none">Unsaved changes</span>',
        '<button type="button" class="r34-panel-action r34-cancel">Cancel</button>',
        '<button type="button" class="r34-panel-action r34-primary r34-save">Save &amp; reload</button>',
        '</div>',
        '</section>',
    ].join('');
    overlay.appendChild(panel);

    const nav = panel.querySelector('nav');
    const body = panel.querySelector('.r34-panel-body');
    const heading = panel.querySelector('.r34-panel-head h2');
    const searchBox = panel.querySelector('.r34-panel-search');
    const dirtyNote = panel.querySelector('.r34-panel-dirty');
    const closeBtn = panel.querySelector('.r34-panel-x');
    const cancelBtn = panel.querySelector('.r34-cancel');
    const saveBtn = panel.querySelector('.r34-save');

    const fields = {};
    const tuningFields = {};
    const pages = {};
    const navButtons = {};
    let savedHost = null;
    let apiInput = null;
    let apiStatusEl = null;
    let apiTestBtn = null;
    let apiRemoveBtn = null;
    let driveInput = null;
    let driveStatusEl = null;
    let driveRemoveBtn = null;
    let favStatusEl = null;
    let favAutoScanSel = null;
    let dirty = false;
    let discardArmed = 0;
    let dirtyTimer = null;
    let currentSection = 'core';
    let previousBodyOverflow = '';
    try {
        if (typeof sessionStorage !== 'undefined') {
            currentSection = sessionStorage.getItem(PANEL_TAB_KEY) || 'core';
        }
    } catch { /* storage can be blocked */ }

    // Keep the panel lists in one place, but never lose a feature flag: keys
    // that exist in DEFAULT_CONFIG without a group fall into Core.
    const groups = FEATURE_GROUPS.map(group => ({ ...group, keys: group.keys.slice() }));
    const groupedKeys = new Set(groups.flatMap(group => group.keys));
    const ungroupedKeys = Object.keys(DEFAULT_CONFIG).filter(key => !groupedKeys.has(key));
    if (ungroupedKeys.length) groups[0].keys.push(...ungroupedKeys);

    const clearDirtyTimer = () => {
        if (dirtyTimer !== null) {
            clearTimeout(dirtyTimer);
            dirtyTimer = null;
        }
    };

    const markDirty = () => {
        dirty = true;
        clearDirtyTimer();
        discardArmed = 0;
        dirtyNote.textContent = 'Unsaved changes';
        dirtyNote.style.display = '';
    };

    const createSwitch = (id, checked, onChange) => {
        const sw = document.createElement('label');
        sw.className = 'r34-sw';
        sw.htmlFor = id;
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.id = id;
        input.checked = !!checked;
        input.addEventListener('change', onChange);
        const track = document.createElement('span');
        track.className = 'r34-sw-track';
        sw.appendChild(input);
        sw.appendChild(track);
        return { sw, input };
    };

    const makeFeatureRow = (key) => {
        const row = document.createElement('div');
        row.className = 'r34-panel-row';
        row.dataset.key = key;
        const id = 'r34-panel-set-' + key;

        const label = document.createElement('label');
        label.className = 'r34-panel-label';
        label.htmlFor = id;
        const title = document.createElement('span');
        title.textContent = featureLabel(key);
        label.appendChild(title);
        if (DESCRIPTIONS[key]) {
            const hint = document.createElement('small');
            hint.textContent = DESCRIPTIONS[key];
            label.appendChild(hint);
        }

        const ctl = document.createElement('div');
        ctl.className = 'r34-panel-ctl';
        const { sw, input } = createSwitch(id, CONFIG[key], markDirty);
        input.name = key;
        ctl.appendChild(sw);

        row.appendChild(label);
        row.appendChild(ctl);
        fields[key] = input;
        return row;
    };

    const makeFeaturePage = (group) => {
        const page = document.createElement('div');
        page.className = 'r34-panel-page';
        const card = document.createElement('div');
        card.className = 'r34-panel-card';
        group.keys.forEach(key => card.appendChild(makeFeatureRow(key)));
        page.appendChild(card);
        return page;
    };

    const makeActionRow = (key, labelText, hintText, btnId, btnText, onClick) => {
        const row = document.createElement('div');
        row.className = 'r34-panel-row';
        row.dataset.key = key;
        const label = document.createElement('div');
        label.className = 'r34-panel-label r34-panel-plain-label';
        const title = document.createElement('span');
        title.textContent = labelText;
        label.appendChild(title);
        if (hintText) {
            const hint = document.createElement('small');
            hint.textContent = hintText;
            label.appendChild(hint);
        }
        const ctl = document.createElement('div');
        ctl.className = 'r34-panel-ctl';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = btnId;
        btn.className = 'r34-panel-pillbtn';
        btn.textContent = btnText;
        btn.addEventListener('click', onClick);
        ctl.appendChild(btn);
        row.appendChild(label);
        row.appendChild(ctl);
        return row;
    };

    const makeNumberRow = (key, labelText, hintText, limit) => {
        const row = document.createElement('div');
        row.className = 'r34-panel-row';
        row.dataset.key = key;
        const inputId = 'r34-panel-num-' + key;
        const label = document.createElement('label');
        label.className = 'r34-panel-label';
        label.htmlFor = inputId;
        const title = document.createElement('span');
        title.textContent = labelText;
        label.appendChild(title);
        if (hintText) {
            const hint = document.createElement('small');
            hint.textContent = hintText;
            label.appendChild(hint);
        }
        const ctl = document.createElement('div');
        ctl.className = 'r34-panel-ctl';
        const input = document.createElement('input');
        input.type = 'number';
        input.className = 'r34-panel-num';
        input.id = inputId;
        input.name = key;
        input.min = String(limit.min);
        input.max = String(limit.max);
        input.step = String(limit.step);
        input.inputMode = 'numeric';
        input.addEventListener('input', markDirty);
        input.addEventListener('change', markDirty);
        const unit = document.createElement('span');
        unit.className = 'r34-panel-unit';
        unit.textContent = 'px';
        ctl.appendChild(input);
        ctl.appendChild(unit);
        row.appendChild(label);
        row.appendChild(ctl);
        tuningFields[key] = input;
        return row;
    };

    const makeTuningSwitchRow = (key, labelText, hintText) => {
        const row = document.createElement('div');
        row.className = 'r34-panel-row';
        row.dataset.key = key;
        const id = 'r34-panel-tune-' + key;
        const label = document.createElement('label');
        label.className = 'r34-panel-label';
        label.htmlFor = id;
        const title = document.createElement('span');
        title.textContent = labelText;
        label.appendChild(title);
        if (hintText) {
            const hint = document.createElement('small');
            hint.textContent = hintText;
            label.appendChild(hint);
        }
        const ctl = document.createElement('div');
        ctl.className = 'r34-panel-ctl';
        const { sw, input } = createSwitch(id, loadTuning()[key], markDirty);
        input.name = key;
        ctl.appendChild(sw);
        row.appendChild(label);
        row.appendChild(ctl);
        tuningFields[key] = input;
        return row;
    };

    const makeScrollPage = () => {
        const page = document.createElement('div');
        page.className = 'r34-panel-page';
        const card = document.createElement('div');
        card.className = 'r34-panel-card';
        card.appendChild(makeNumberRow('loadDistance', 'Start loading the next page',
            'Distance before the end of the page at which the next page starts loading.', TUNING_LIMITS.loadDistance));
        card.appendChild(makeNumberRow('preloadDistance', 'Preload distance',
            'Distance before the end of the page at which the next page is preloaded in the background. Set it higher than the load distance.', TUNING_LIMITS.preloadDistance));
        card.appendChild(makeTuningSwitchRow('parkEnabled', 'Unload far-away pages',
            'Park pages far outside the window to save memory. Their height stays, so the scroll position does not jump.'));
        card.appendChild(makeNumberRow('parkDistance', 'Unload distance',
            'Distance outside the window before a page is unloaded.', TUNING_LIMITS.parkDistance));
        card.appendChild(makeTuningSwitchRow('pageDividers', '"Page N" dividers',
            'Show a small "Page N" line between the loaded pages.'));
        page.appendChild(card);
        return page;
    };

    const setApiStatus = (text, kind) => {
        if (!apiStatusEl) return;
        apiStatusEl.textContent = text;
        apiStatusEl.className = 'r34-panel-apikey-status' + (kind ? ' r34-panel-apikey-' + kind : '');
    };

    const renderApiState = () => {
        if (!apiStatusEl) return;
        const creds = getStoredCredentialsSync();
        const on = !!(creds.apiKey && creds.userId);
        if (apiTestBtn) apiTestBtn.disabled = !on;
        if (apiRemoveBtn) apiRemoveBtn.disabled = !on;
        if (on) setApiStatus('✓ A key is saved in this browser (user ID ' + creds.userId + ').', 'ok');
        else setApiStatus('No key – the script uses the normal pages, as always.', '');
    };

    const setDriveStatus = (text, kind) => {
        if (!driveStatusEl) return;
        driveStatusEl.textContent = text;
        driveStatusEl.className = 'r34-panel-apikey-status r34-panel-drive-status' + (kind ? ' r34-panel-apikey-' + kind : '');
    };

    const renderDriveState = () => {
        if (!driveInput) return;
        const id = loadDriveClientId();
        driveInput.value = id;
        if (driveRemoveBtn) driveRemoveBtn.disabled = !id;
        if (id) setDriveStatus('✓ A client ID is saved in this browser (' + id + ').', 'ok');
        else setDriveStatus('No client ID – export and import work locally without it.', '');
    };

    const makeApiPage = () => {
        const page = document.createElement('div');
        page.className = 'r34-panel-page';
        const card = document.createElement('div');
        card.className = 'r34-panel-card r34-panel-plain r34-panel-api';
        card.innerHTML = [
            '<div class="r34-panel-apihero">',
            `<div class="r34-panel-apiicon">${ICONS.key}</div>`,
            '<div><b>Optional.</b> The script works without a key – nothing is missing if you leave this empty.</div>',
            '</div>',
            '<div class="r34-panel-cardhead">What it\'s for</div>',
            '<p>rule34 offers an API: the same posts as plain data instead of whole web pages. With your key, the script uses it for FastView++ (finding the file) and for restoring deleted posts.</p>',
            '<p>That is far less for rule34 to send – fewer Cloudflare checks and quicker background work. Anything that does not work through the API uses the normal pages.</p>',
            '<div class="r34-panel-cardhead">Your key</div>',
            '<p>On rule34: <b>My Account → Options → API access</b>. Copy the whole line – it starts with <code>&amp;api_key=</code> – and paste it here.</p>',
            '<div class="r34-panel-apikey-row">',
            '<input type="password" class="r34-panel-apikey-input" placeholder="&amp;api_key=…&amp;user_id=…" autocomplete="off" spellcheck="false" aria-label="Your rule34 API key line">',
            '<button type="button" class="r34-panel-action r34-primary r34-panel-apikey-save">Save key</button>',
            '</div>',
            '<div class="r34-panel-apikey-status" role="status"></div>',
            '<div class="r34-panel-apikey-actions">',
            '<button type="button" class="r34-panel-pillbtn r34-panel-apikey-test">Test the key</button>',
            '<button type="button" class="r34-panel-pillbtn r34-panel-apikey-remove">Remove key</button>',
            '</div>',
            '<p>Your key is only sent to rule34\'s own API (api.rule34.xxx) – nowhere else. It stays in this browser; “Remove key” deletes it right away. rule34\'s API rules: one key per person, no ads or paywalls.</p>',
            '<p class="r34-panel-api-terms">FastView++ also works without a key (HTML fallback).</p>',
        ].join('');
        apiInput = card.querySelector('.r34-panel-apikey-input');
        apiStatusEl = card.querySelector('.r34-panel-apikey-status');
        apiTestBtn = card.querySelector('.r34-panel-apikey-test');
        apiRemoveBtn = card.querySelector('.r34-panel-apikey-remove');
        const saveKeyBtn = card.querySelector('.r34-panel-apikey-save');
        saveKeyBtn.addEventListener('click', async () => {
            const existing = await getStoredCredentials();
            const parsed = parseApiKeyInput(apiInput.value, existing.userId);
            if (!parsed.ok) {
                const message = parsed.error === 'empty'
                    ? 'Paste your rule34 API line first.'
                    : parsed.error === 'user'
                        ? 'The line needs a user_id – copy the whole line from Options.'
                        : 'That does not look like an API line – it must contain api_key= and user_id=.';
                setApiStatus(message, 'bad');
                return;
            }
            const saved = await saveApiCredentials(parsed.apiKey, parsed.userId);
            if (!saved) {
                setApiStatus('Could not save the key in this browser.', 'bad');
                return;
            }
            apiInput.value = '';
            const prompt = document.getElementById('r34-modal-overlay');
            if (prompt && prompt.querySelector && prompt.querySelector('#r34-credential-input')) prompt.remove();
            renderApiState();
            setApiStatus('Saved in this browser. “Test the key” checks it with rule34.', 'ok');
        });
        apiInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveKeyBtn.click();
            }
        });
        apiTestBtn.addEventListener('click', async () => {
            const creds = await getStoredCredentials();
            if (!creds.apiKey || !creds.userId) { renderApiState(); return; }
            apiTestBtn.disabled = true;
            setApiStatus('Asking rule34…', '');
            const ok = await validateCredentials(creds.apiKey, creds.userId);
            setApiStatus(ok
                ? '✓ It works – rule34 answered.'
                : 'rule34 did not accept it. Paste the line from Options again – or remove the key.', ok ? 'ok' : 'bad');
            apiTestBtn.disabled = false;
        });
        apiRemoveBtn.addEventListener('click', async () => {
            await removeApiCredentials();
            renderApiState();
            setApiStatus('Key removed. The script uses the normal pages again.', '');
        });
        page.appendChild(card);

        // --- Google Drive (optional): Client-ID für Export/Import ---
        const driveCard = document.createElement('div');
        driveCard.className = 'r34-panel-card r34-panel-plain r34-panel-api';
        driveCard.id = 'r34-panel-drive-card';
        driveCard.dataset.key = 'driveClientId';
        driveCard.innerHTML = [
            '<div class="r34-panel-apihero">',
            `<div class="r34-panel-apiicon">${ICONS.drive}</div>`,
            '<div><b>Optional.</b> Export and import of your favorites cache work locally without Google Drive. A client ID adds Google Drive as a second place to keep the export.</div>',
            '</div>',
            '<div class="r34-panel-cardhead">What it\'s for</div>',
            '<p>The Favorites Enhancer can save the favorites cache (JSON export) to your Google Drive and load it back on another computer. No server is involved; the script uses Google Identity Services with your own public OAuth client ID. A client secret is not used and must never be entered here.</p>',
            '<div class="r34-panel-cardhead">Setup (one-time)</div>',
            '<ol class="r34-panel-steps">',
            '<li>Open the <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer">Google Cloud Console</a> and select or create a project.</li>',
            '<li>Enable <b>Google Drive API</b> under APIs &amp; Services → Library.</li>',
            '<li>Configure the OAuth consent screen (External), add the scope <code>…/auth/drive.file</code> and add your account as a test user.</li>',
            '<li>Create an <b>OAuth client ID</b> (type “Web application”) and add <code>https://rule34.xxx</code> as an authorized JavaScript origin.</li>',
            '<li>Paste the client ID (ends with <code>.apps.googleusercontent.com</code>) below and save it.</li>',
            '</ol>',
            '<div class="r34-panel-cardhead">Your Google Drive client ID</div>',
            '<div class="r34-panel-apikey-row">',
            '<input type="text" class="r34-panel-apikey-input r34-panel-drive-input" placeholder="1234567890-abc.apps.googleusercontent.com" autocomplete="off" spellcheck="false" aria-label="Google Drive OAuth client ID">',
            '<button type="button" class="r34-panel-action r34-primary r34-panel-drive-save">Save client ID</button>',
            '</div>',
            '<div class="r34-panel-apikey-status r34-panel-drive-status" role="status"></div>',
            '<div class="r34-panel-apikey-actions">',
            '<button type="button" class="r34-panel-pillbtn r34-panel-drive-remove">Remove client ID</button>',
            '</div>',
            '<p>The client ID is public and stays in this browser (localStorage <code>driveClientId</code>). The access token lives in memory only. Scope <code>drive.file</code> lets the script see only exports it created itself (<code>r34-favorites-*.json</code>).</p>',
        ].join('');
        driveInput = driveCard.querySelector('.r34-panel-drive-input');
        driveStatusEl = driveCard.querySelector('.r34-panel-drive-status');
        driveRemoveBtn = driveCard.querySelector('.r34-panel-drive-remove');
        const saveDriveBtn = driveCard.querySelector('.r34-panel-drive-save');
        saveDriveBtn.addEventListener('click', () => {
            const normalized = normalizeClientId(driveInput.value);
            if (!normalized) {
                setDriveStatus('That does not look like a Google OAuth client ID – it must end with .apps.googleusercontent.com.', 'bad');
                return;
            }
            saveDriveClientId(normalized);
            driveInput.value = normalized;
            renderDriveState();
            setDriveStatus('✓ Saved in this browser. “Export favorites” and “Import favorites” can now use Google Drive.', 'ok');
        });
        driveInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveDriveBtn.click();
            }
        });
        driveRemoveBtn.addEventListener('click', () => {
            saveDriveClientId('');
            driveInput.value = '';
            renderDriveState();
            setDriveStatus('Client ID removed. Google Drive is off; local export and import still work.', '');
        });
        page.appendChild(driveCard);
        return page;
    };

    const setFavStatus = (text, kind) => {
        if (!favStatusEl) return;
        favStatusEl.textContent = text;
        favStatusEl.className = 'r34-panel-apikey-status r34-panel-fav-status' + (kind ? ' r34-panel-apikey-' + kind : '');
    };

    // setzt die Auswahl über das selected-Attribut (funktioniert auch in
    // DOM-Mocks, in denen select.value nur lesbar ist).
    const setSelectValue = (sel, value) => {
        if (!sel) return;
        Array.from(sel.querySelectorAll('option')).forEach(opt => {
            if (opt.value === value) opt.setAttribute('selected', '');
            else opt.removeAttribute('selected');
        });
    };

    const renderFavoritesState = async () => {
        if (!favStatusEl) return;
        if (favAutoScanSel) setSelectValue(favAutoScanSel, getAutoScanInterval());
        try {
            const payload = await idbGet('allImagesPayload');
            const count = Array.isArray(payload?.images) ? payload.images.length : 0;
            const when = payload?.updatedAt ? new Date(payload.updatedAt).toLocaleString() : 'never';
            if (favState.scanInProgress && favState.scanProgress) {
                setFavStatus(`Scanning: ${favState.scanProgress.loaded} / ${favState.scanProgress.total} pages`, '');
            } else if (favState.partialScanInfo) {
                setFavStatus(`Cache: ${count} favorites · last scan: ${when} · interrupted scan (${favState.partialScanInfo.loaded}/${favState.partialScanInfo.total}) – Scan resumes it`, '');
            } else if (count > 0) {
                setFavStatus(`Cache: ${count} favorites · last scan: ${when}`, 'ok');
            } else {
                setFavStatus('No favorites in the cache yet. Open your favorites page and click “Scan all favorites”.', '');
            }
        } catch {
            setFavStatus('Cache: IndexedDB is not available in this browser.', 'bad');
        }
    };

    const requireFavPage = () => {
        // userId bleibt über SPA-Routen erhalten – deshalb zählt die aktuelle
        // Route, nicht nur der gespeicherte Nutzer.
        if (favState.userId && getRoute().isFavoritesView) return true;
        setFavStatus('Open your favorites page first (page=favorites&s=view&id=…), then scan.', 'bad');
        return false;
    };

    const makeFavoritesPage = (group) => {
        const page = document.createElement('div');
        page.className = 'r34-panel-page';
        const card = document.createElement('div');
        card.className = 'r34-panel-card';
        group.keys.forEach(key => card.appendChild(makeFeatureRow(key)));
        page.appendChild(card);

        const actionCard = document.createElement('div');
        actionCard.className = 'r34-panel-card';
        actionCard.dataset.key = 'favCache';
        favStatusEl = document.createElement('div');
        favStatusEl.className = 'r34-panel-apikey-status r34-panel-fav-status';
        favStatusEl.setAttribute('role', 'status');
        actionCard.appendChild(favStatusEl);
        actionCard.appendChild(makeActionRow('favScan', 'Scan all favorites',
            'Loads every favorites page of the user into the local cache (Search button). Needs an open favorites page.',
            'r34-panel-fav-scan', 'Scan', () => {
                if (!requireFavPage()) return;
                setFavStatus('Scan started …', '');
                Promise.resolve(scanFavorites())
                    .then(renderFavoritesState)
                    .catch(() => setFavStatus('Scan failed.', 'bad'));
            }));
        actionCard.appendChild(makeActionRow('favRetry', 'Retry failed pages',
            'Loads only the pages that failed during the last scan.',
            'r34-panel-fav-retry', 'Retry', () => {
                if (!requireFavPage()) return;
                Promise.resolve(retryFavFailedPages())
                    .then(renderFavoritesState)
                    .catch(() => setFavStatus('Retry failed.', 'bad'));
            }));
        actionCard.appendChild(makeActionRow('favCancel', 'Cancel scan',
            'Stops a running scan. Pages already loaded stay in the cache.',
            'r34-panel-fav-cancel', 'Cancel', () => {
                cancelFavScan();
                setFavStatus('Scan cancelled.', '');
            }));
        actionCard.appendChild(makeActionRow('favExport', 'Export favorites',
            'Save the favorites cache as JSON – locally or to Google Drive.',
            'r34-panel-fav-export', 'Export', () => {
                openFavExportDialog().catch(error => setFavStatus('Export failed: ' + (error?.message || error), 'bad'));
            }));
        actionCard.appendChild(makeActionRow('favImport', 'Import favorites',
            'Restore the favorites cache from a local file or from Google Drive.',
            'r34-panel-fav-import', 'Import', () => {
                openFavImportDialog();
            }));

        const autoRow = document.createElement('div');
        autoRow.className = 'r34-panel-row';
        autoRow.dataset.key = 'favAutoScan';
        const autoLabel = document.createElement('label');
        autoLabel.className = 'r34-panel-label';
        autoLabel.htmlFor = 'r34-panel-fav-autoscan';
        const autoTitle = document.createElement('span');
        autoTitle.textContent = 'Auto-scan';
        autoLabel.appendChild(autoTitle);
        const autoHint = document.createElement('small');
        autoHint.textContent = 'Checks in the background for new favorites while a favorites page is open.';
        autoLabel.appendChild(autoHint);
        const autoCtl = document.createElement('div');
        autoCtl.className = 'r34-panel-ctl';
        const sel = document.createElement('select');
        sel.id = 'r34-panel-fav-autoscan';
        sel.className = 'r34-panel-select';
        sel.setAttribute('aria-label', 'Auto-scan interval');
        [['off', 'Off'], ['5min', 'Every 5 minutes'], ['15min', 'Every 15 minutes']].forEach(([value, text]) => {
            const opt = document.createElement('option');
            opt.value = value;
            opt.textContent = text;
            sel.appendChild(opt);
        });
        const autoLabels = { off: 'off', '5min': 'every 5 minutes', '15min': 'every 15 minutes' };
        sel.addEventListener('change', () => {
            const picked = typeof sel.value === 'string' && sel.value
                ? sel.value
                : (Array.from(sel.querySelectorAll('option')).find(opt => opt.hasAttribute('selected'))?.value || 'off');
            const value = setAutoScanInterval(picked);
            setFavStatus(value === 'off' ? 'Auto-scan off.' : `Auto-scan saved: ${autoLabels[value]}.`, 'ok');
        });
        autoCtl.appendChild(sel);
        autoRow.appendChild(autoLabel);
        autoRow.appendChild(autoCtl);
        actionCard.appendChild(autoRow);
        favAutoScanSel = sel;
        page.appendChild(actionCard);
        return page;
    };

    const makeSmartSkipPage = () => {
        const page = document.createElement('div');
        page.className = 'r34-panel-page';
        const card = document.createElement('div');
        card.className = 'r34-panel-card';

        const toggleRow = document.createElement('div');
        toggleRow.className = 'r34-panel-row';
        toggleRow.dataset.key = 'toggleSkip';
        const toggleLabel = document.createElement('div');
        toggleLabel.className = 'r34-panel-label r34-panel-plain-label';
        const toggleTitle = document.createElement('span');
        toggleTitle.textContent = 'SmartSkip+ (tag blacklist)';
        const toggleHint = document.createElement('small');
        toggleHint.textContent = 'Hide posts that match your blacklist rules. Applies live, no reload.';
        toggleLabel.appendChild(toggleTitle);
        toggleLabel.appendChild(toggleHint);
        const toggleCtl = document.createElement('div');
        toggleCtl.className = 'r34-panel-ctl';
        const skipToggleBtn = document.createElement('button');
        skipToggleBtn.type = 'button';
        skipToggleBtn.id = 'toggleSkip';
        skipToggleBtn.className = 'r34-panel-pillbtn';
        skipToggleBtn.textContent = TAG.getEnabled() ? 'Disable 🔴' : 'Enable 🟢';
        skipToggleBtn.addEventListener('click', () => { TAG.toggle(); });
        toggleCtl.appendChild(skipToggleBtn);
        toggleRow.appendChild(toggleLabel);
        toggleRow.appendChild(toggleCtl);
        card.appendChild(toggleRow);

        const lockedHint = document.createElement('div');
        lockedHint.id = 'skipLockedHint';
        lockedHint.className = 'r34-panel-hint';
        lockedHint.style.display = 'none';
        lockedHint.textContent = '🔒 Tag-Hider is disabled on this page (post view / your own favorites). Rules stay active on other pages.';
        card.appendChild(lockedHint);

        card.appendChild(makeActionRow('editTags', 'Blacklist rules', 'One rule per line – AND, OR, NOT and wildcards.', 'editTags', 'Edit Rules', (e) => {
            if (e && typeof e.preventDefault === 'function') e.preventDefault();
            TAG.openRules();
        }));
        card.appendChild(makeActionRow('importCookie', 'Import from cookie', 'Take tags from the site cookie tag_blacklist.', 'importCookie', 'Import Cookie', (e) => {
            if (e && typeof e.preventDefault === 'function') e.preventDefault();
            TAG.openCookie();
        }));

        page.appendChild(card);
        return page;
    };

    const makeSavedPage = () => {
        const page = document.createElement('div');
        page.className = 'r34-panel-page';
        const card = document.createElement('div');
        card.className = 'r34-panel-card';
        savedHost = document.createElement('div');
        card.appendChild(savedHost);
        page.appendChild(card);
        return page;
    };

    const renderSavedSearches = () => {
        if (!savedHost) return;
        savedHost.innerHTML = '';
        const saved = getSavedSearches();
        if (!saved.length) {
            const empty = document.createElement('div');
            empty.className = 'r34-panel-empty';
            empty.innerHTML = '<b>No saved searches yet.</b><br>Use “Save this search” on the end card at the bottom of the infinite scroll to keep a search here.';
            savedHost.appendChild(empty);
            return;
        }
        const list = document.createElement('div');
        list.className = 'r34-saved-list';
        saved.slice().reverse().forEach(entry => {
            const row = document.createElement('div');
            row.className = 'r34-saved-row';
            const link = document.createElement('a');
            link.href = entry.url;
            link.textContent = labelForSavedSearch(entry);
            link.title = entry.url;
            row.appendChild(link);
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'r34-saved-remove';
            remove.textContent = '✕';
            remove.title = 'Remove saved search';
            remove.setAttribute('aria-label', 'Remove saved search');
            remove.addEventListener('click', (e) => {
                if (e && typeof e.preventDefault === 'function') e.preventDefault();
                removeSavedSearch(entry.url);
            });
            row.appendChild(remove);
            list.appendChild(row);
        });
        savedHost.appendChild(list);
    };

    const makeHelpPage = () => {
        const page = document.createElement('div');
        page.className = 'r34-panel-page';
        const card = document.createElement('div');
        card.className = 'r34-panel-card r34-panel-plain';
        card.innerHTML = [
            '<div class="r34-panel-cardhead">About</div>',
            `<p><b>Rule34 Combined Scripts</b> v${VERSION} – SmartSkip+, infinite scroll, hover tags and page tweaks for rule34.xxx.</p>`,
            '<div class="r34-panel-cardhead">Shortcuts</div>',
            '<p><span class="r34-panel-keys"><kbd>Alt</kbd> + <kbd>P</kbd></span> shows or hides the panel button. A right-click on the button hides it completely – <span class="r34-panel-keys"><kbd>Alt</kbd> + <kbd>P</kbd></span> brings it back.</p>',
            '<div class="r34-panel-cardhead">SmartSkip+</div>',
            '<p>Turn the blacklist on or off and edit your rules in the SmartSkip+ section. Changes apply live, no reload needed.</p>',
            '<div class="r34-panel-cardhead">FastView++</div>',
            '<p>Right-click a thumbnail to open the post in the overlay. Use the arrow keys or the mouse wheel to move on; right-click or Esc closes it. The Download button marks the post as downloaded.</p>',
            '<div class="r34-panel-cardhead">Viewed &amp; downloaded</div>',
            '<p>Opened posts get an eye mark, downloaded posts a green check on the thumbnail. Both lists stay in this browser.</p>',
            '<div class="r34-panel-cardhead">Favorites</div>',
            '<p>The integrated Rule34 Favorites Enhancer highlights favorited posts with a red frame and adds a toolbar on your favorites page: sort by Original, Score or Random, scan all favorites pages into the local cache, show only new favorites, export or import the cache (local file or Google Drive) and open the cache info with auto-scan.</p>',
            '<div class="r34-panel-cardhead">API key &amp; Google Drive</div>',
            '<p>In “API key &amp; Drive” you can paste your rule34 API access line (optional; used for FastView++, restoring deleted posts and filling in missing scores) and your own Google OAuth client ID for Drive export/import. Both stay in this browser. The rule34 key is only sent to api.rule34.xxx.</p>',
            '<p class="r34-panel-ver">All settings stay in this browser.</p>',
        ].join('');
        page.appendChild(card);
        return page;
    };

    const SECTIONS = groups.map(group => ({
        id: group.id, title: group.title, icon: group.icon,
        build: () => (group.custom ? makeFavoritesPage(group) : makeFeaturePage(group)),
    })).concat([
        { id: 'scroll', title: 'Infinite scroll', icon: ICONS.scroll, build: makeScrollPage },
        { id: 'api', title: 'API key & Drive', icon: ICONS.key, build: makeApiPage },
        { id: 'smartskip', title: 'SmartSkip+', icon: ICONS.smartskip, build: makeSmartSkipPage },
        { id: 'saved', title: 'Saved searches', icon: ICONS.saved, build: makeSavedPage },
        { id: 'help', title: 'Help', icon: ICONS.help, build: makeHelpPage },
    ]);

    SECTIONS.forEach(sec => {
        pages[sec.id] = sec.build();
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.innerHTML = sec.icon + '<span></span>';
        const span = btn.querySelector('span');
        if (span) span.textContent = sec.title;
        btn.addEventListener('click', () => {
            searchBox.value = '';
            showSection(sec.id);
        });
        navButtons[sec.id] = btn;
        nav.appendChild(btn);
    });

    function showSection(id) {
        if (!pages[id]) id = 'core';
        currentSection = id;
        Object.keys(navButtons).forEach(key => setClass(navButtons[key], 'r34-on', key === id));
        body.innerHTML = '';
        body.appendChild(pages[id]);
        body.scrollTop = 0;
        const sec = SECTIONS.find(s => s.id === id);
        heading.textContent = sec ? sec.title : '';
        try {
            if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(PANEL_TAB_KEY, id);
        } catch { /* storage can be blocked */ }
        if (id === 'saved') renderSavedSearches();
        if (id === 'favorites') renderFavoritesState();
        if (id === 'api') {
            renderApiState();
            renderDriveState();
        }
        // Re-sync the SmartSkip toggle with the now-mounted page
        // (#toggleSkip lives in the page, not in the document while detached).
        TAG.updatePanelState();
    }

    // Search index: feature rows plus the most important panel actions.
    const searchIndex = [];
    groups.forEach(group => {
        group.keys.forEach(key => {
            const label = featureLabel(key);
            const hint = DESCRIPTIONS[key] || '';
            searchIndex.push({
                sec: group.id, key, label, hint,
                text: [label, hint, group.title, key].join(' ').toLowerCase(),
            });
        });
    });
    [
        { sec: 'smartskip', key: 'toggleSkip', label: 'SmartSkip+ toggle', hint: 'Turn the tag blacklist on or off' },
        { sec: 'smartskip', key: 'editTags', label: 'Edit blacklist rules', hint: 'Rules with AND / OR / NOT and wildcards' },
        { sec: 'smartskip', key: 'importCookie', label: 'Import cookie', hint: 'Import tags from your tag_blacklist cookie' },
        { sec: 'scroll', key: 'loadDistance', label: 'Start loading the next page', hint: 'Distance before the page end at which the next page starts loading (px)' },
        { sec: 'scroll', key: 'preloadDistance', label: 'Preload distance', hint: 'Distance before the page end at which the next page is preloaded (px)' },
        { sec: 'scroll', key: 'parkEnabled', label: 'Unload far-away pages', hint: 'Park pages far outside the window to save memory' },
        { sec: 'scroll', key: 'parkDistance', label: 'Unload distance', hint: 'Distance outside the window before a page is unloaded (px)' },
        { sec: 'scroll', key: 'pageDividers', label: 'Page N dividers', hint: 'Show a small Page N line between the loaded pages' },
        { sec: 'favorites', key: 'favScan', label: 'Scan all favorites', hint: 'Load all favorites pages into the cache (favorites page)' },
        { sec: 'favorites', key: 'favRetry', label: 'Retry failed pages', hint: 'Load only the favorites pages that failed' },
        { sec: 'favorites', key: 'favCancel', label: 'Cancel scan', hint: 'Stop a running favorites scan' },
        { sec: 'favorites', key: 'favExport', label: 'Export favorites', hint: 'Save the favorites cache locally or to Google Drive' },
        { sec: 'favorites', key: 'favImport', label: 'Import favorites', hint: 'Restore the favorites cache from a file or Google Drive' },
        { sec: 'favorites', key: 'favAutoScan', label: 'Auto-scan favorites', hint: 'Check for new favorites every 5 or 15 minutes' },
        { sec: 'favorites', key: 'favCache', label: 'Favorites cache', hint: 'Cache size and last scan status' },
        { sec: 'api', key: null, label: 'API key (optional)', hint: 'Save, test or remove your rule34 API key – only sent to rule34' },
        { sec: 'api', key: 'driveClientId', label: 'Google Drive client ID', hint: 'OAuth client ID for Drive export and import (optional)' },
        { sec: 'saved', key: null, label: 'Saved searches', hint: 'Open or remove saved searches' },
        { sec: 'help', key: null, label: 'Help', hint: 'Shortcuts and about this panel' },
    ].forEach(item => {
        searchIndex.push({ ...item, text: [item.label, item.hint, item.sec].join(' ').toLowerCase() });
    });

    function showSearch(query) {
        const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
        if (!words.length) {
            showSection(currentSection);
            return;
        }
        const hits = searchIndex.filter(it => words.every(w => it.text.includes(w)));
        const list = document.createElement('div');
        list.className = 'r34-panel-card r34-panel-results';
        if (!hits.length) {
            const none = document.createElement('p');
            none.className = 'r34-panel-nohit';
            none.textContent = 'Nothing found – try another word.';
            list.appendChild(none);
        }
        hits.forEach(it => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'r34-panel-hit';
            const title = document.createElement('b');
            title.textContent = it.label;
            const hint = document.createElement('small');
            hint.textContent = it.hint || '';
            const where = document.createElement('em');
            const secInfo = SECTIONS.find(s => s.id === it.sec);
            where.textContent = secInfo ? secInfo.title : it.sec;
            btn.appendChild(title);
            btn.appendChild(hint);
            btn.appendChild(where);
            btn.addEventListener('click', () => {
                searchBox.value = '';
                showSection(it.sec);
                if (!it.key) return;
                const row = body.querySelector('[data-key="' + it.key + '"]');
                if (!row) return;
                if (typeof row.scrollIntoView === 'function') {
                    try { row.scrollIntoView({ block: 'center' }); } catch { /* ignore */ }
                }
                setClass(row, 'r34-panel-flash', false);
                setClass(row, 'r34-panel-flash', true);
                const ctl = row.querySelector('input, button');
                if (ctl && typeof ctl.focus === 'function') {
                    try { ctl.focus({ preventScroll: true }); } catch { /* ignore */ }
                }
            });
            list.appendChild(btn);
        });
        heading.textContent = hits.length + (hits.length === 1 ? ' result' : ' results');
        Object.keys(navButtons).forEach(key => setClass(navButtons[key], 'r34-on', false));
        body.innerHTML = '';
        body.appendChild(list);
        body.scrollTop = 0;
    }

    const isOpen = () => overlay.style.display !== 'none';

    const resetDirtyState = () => {
        clearDirtyTimer();
        dirty = false;
        discardArmed = 0;
        dirtyNote.style.display = 'none';
        dirtyNote.textContent = 'Unsaved changes';
    };

    // Draft values come from CONFIG every time the window opens – a cancelled
    // edit never leaks into the next open.
    const syncDraft = () => {
        Object.keys(fields).forEach(key => { fields[key].checked = !!CONFIG[key]; });
        const tuning = loadTuning();
        Object.keys(tuningFields).forEach(key => {
            const input = tuningFields[key];
            if (!input) return;
            if (input.type === 'checkbox') input.checked = !!tuning[key];
            else input.value = String(tuning[key]);
        });
        if (apiInput) apiInput.value = '';
        if (driveInput) driveInput.value = loadDriveClientId();
        resetDirtyState();
        searchBox.value = '';
    };

    const closePanel = () => {
        const wasOpen = isOpen();
        overlay.style.display = 'none';
        toggleBtn.setAttribute('aria-expanded', 'false');
        if (wasOpen) document.body.style.overflow = previousBodyOverflow;
        resetDirtyState();
        if (wasOpen && document.body.contains(toggleBtn) && typeof toggleBtn.focus === 'function') {
            try { toggleBtn.focus({ preventScroll: true }); } catch { /* ignore */ }
        }
    };

    const closeAsked = () => {
        if (dirty && Date.now() - discardArmed > 4000) {
            discardArmed = Date.now();
            dirtyNote.style.display = '';
            dirtyNote.textContent = 'Unsaved changes – Save, or press Esc again to throw them away';
            clearDirtyTimer();
            const armedAt = discardArmed;
            dirtyTimer = setTimeout(() => {
                dirtyTimer = null;
                if (dirty && discardArmed === armedAt) dirtyNote.textContent = 'Unsaved changes';
            }, 4000);
            return;
        }
        closePanel();
    };

    const openPanel = () => {
        if (isOpen()) return;
        syncDraft();
        renderSavedSearches();
        previousBodyOverflow = document.body.style.overflow || '';
        document.body.style.overflow = 'hidden';
        overlay.style.display = 'flex';
        toggleBtn.setAttribute('aria-expanded', 'true');
        showSection(currentSection);
        TAG.updatePanelState();
        if (typeof panel.focus === 'function') {
            try { panel.focus({ preventScroll: true }); } catch { /* ignore */ }
        }
    };

    closeBtn.addEventListener('click', closePanel);
    cancelBtn.addEventListener('click', closePanel);
    saveBtn.addEventListener('click', () => {
        const newConfig = {};
        Object.keys(DEFAULT_CONFIG).forEach(key => {
            newConfig[key] = fields[key] ? !!fields[key].checked : !!CONFIG[key];
        });
        safeStorageSet('r34_feature_flags', JSON.stringify(newConfig));
        const nextTuning = {};
        Object.keys(tuningFields).forEach(key => {
            const input = tuningFields[key];
            if (!input) return;
            nextTuning[key] = input.type === 'checkbox' ? !!input.checked : Number(input.value);
        });
        saveTuning(nextTuning);
        try {
            if (typeof location !== 'undefined' && typeof location.reload === 'function') location.reload();
        } catch { /* ignore */ }
    });
    searchBox.addEventListener('input', () => showSearch(searchBox.value));
    searchBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const first = body.querySelector('.r34-panel-hit');
            if (first && typeof first.click === 'function') first.click();
        }
    });
    overlay.addEventListener('mousedown', (e) => {
        if (e.target === overlay) closeAsked();
    });
    window.addEventListener('r34th:saved-searches', renderSavedSearches);

    // --- Button click + drag (unchanged behaviour, new look) ---
    let suppressNextPanelClick = false;
    toggleBtn.addEventListener('click', () => {
        if (suppressNextPanelClick) {
            suppressNextPanelClick = false;
            return;
        }
        if (isOpen()) closePanel();
        else openPanel();
    });
    toggleBtn.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        const rect = toggleBtn.getBoundingClientRect();
        const shiftX = e.clientX - rect.left;
        const shiftY = e.clientY - rect.top;
        const startX = e.pageX;
        const startY = e.pageY;
        let hasMoved = false;
        const dragThreshold = 5;
        const moveAt = (pageX, pageY) => {
            setPos(toggleBtn, pageX - shiftX, pageY - shiftY);
        };
        const onMouseMove = (moveEvent) => {
            if (!hasMoved && Math.hypot(moveEvent.pageX - startX, moveEvent.pageY - startY) < dragThreshold) return;
            hasMoved = true;
            suppressNextPanelClick = true;
            moveAt(moveEvent.pageX, moveEvent.pageY);
        };
        const onMouseUp = () => {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            if (!hasMoved) {
                suppressNextPanelClick = false;
                return;
            }
            safeStorageSet('r34_button_pos', JSON.stringify({
                top: parseInt(toggleBtn.style.top, 10) || 0,
                left: parseInt(toggleBtn.style.left, 10) || 0,
            }));
            // A browser may not fire click after a drag; never swallow a later real click.
            setTimeout(() => { suppressNextPanelClick = false; }, 250);
        };
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });
    toggleBtn.ondragstart = () => false;

    // Right-click on the button hides it completely (Alt+P brings it back).
    const hidePanelCompletely = () => {
        closePanel();
        toggleBtn.remove();
        overlay.remove();
        safeStorageSet('r34_button_visible', 'false');
    };
    toggleBtn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        hidePanelCompletely();
    });

    document.addEventListener('keydown', (e) => {
        const key = typeof e.key === 'string' ? e.key : '';
        if (e.altKey && key.toLowerCase() === 'p' && !isTyping()) {
            e.preventDefault();
            const isNowVisible = document.body.contains(toggleBtn);
            if (isNowVisible) {
                closePanel();
                toggleBtn.remove();
                overlay.remove();
                safeStorageSet('r34_button_visible', 'false');
            } else {
                document.body.appendChild(toggleBtn);
                document.body.appendChild(overlay);
                safeStorageSet('r34_button_visible', 'true');
            }
            return;
        }
        if (key === 'Escape' && isOpen()) {
            // Leave Esc to an open rules / cookie / Cloudflare window first.
            if (document.querySelector('.r34-modal-overlay') || document.querySelector('#r34th-cf-overlay') || document.querySelector('.r34-fav-modal-overlay')) return;
            if (typeof e.stopPropagation === 'function') e.stopPropagation();
            const active = document.activeElement;
            if (active && active.classList && active.classList.contains('r34-panel-search') && active.value) {
                e.preventDefault();
                active.value = '';
                showSearch('');
                return;
            }
            closeAsked();
        }
    });

    if (isVisible) {
        document.body.appendChild(toggleBtn);
        document.body.appendChild(overlay);
    }
    // Initial panel state (locked hint on locked routes, toggle label).
    TAG.updatePanelState();
};

export { setupControlPanel };
