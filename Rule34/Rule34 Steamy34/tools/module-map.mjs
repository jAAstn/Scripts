// tools/module-map.mjs – die Aufteilung des Originals in Module.
//
// Jeder Eintrag nennt die Datei und die *erste Deklaration* ihres Bereichs im
// Original (nicht Zeilennummern: Namen überleben Versionssprünge). Der Bereich
// läuft bis zur nächsten Grenze in Tools/generate-modules.mjs. Ein Modul mit
// mehreren Bereichen (z. B. hover-preview) listet mehrere Startnamen.
//
// `topLevel: true` = kein mount()-Wrapper: der Code läuft beim Import.
export const MODULES = [
    { file: 'core/settings.js', title: 'Einstellungen, CONFIG, Parameter, Start-Helfer', ranges: ['DEFAULTS'], topLevel: true },
    // ---------------------------------------------------------------- Styles
    { file: 'styles/theme-dark.js', title: 'DARK_CSS – die Seite im dunklen Look', ranges: ['DARK_CSS'] },
    { file: 'styles/layout.js', title: 'Thumbnail-Raster, Listen-Sidebar, Werbespalten', ranges: ['GRID_CSS', 'HIDE_LIST_TAGS_CSS'] },
    { file: 'styles/core.js', title: 'CORE, BUTTON, POST_TAGS, AC – Grundstyles, Hover, Tag-Buttons', ranges: ['CORE_CSS'] },
    { file: 'styles/extras.js', title: 'EXTRA_CSS – Thumbnail-Extras, Sidebar-Panel', ranges: ['EXTRA_CSS'] },
    { file: 'styles/windows.js', title: 'WINDOWS_CSS, CONTROLS_CSS – Fenster, Schalter, Spinner', ranges: ['WINDOWS_CSS'] },
    { file: 'styles/popup.js', title: 'POPUP_SIDE, COLLECTIONS, POPUP_INFO, MISC – Popup und Fenster', ranges: ['POPUP_SIDE_CSS'] },
    { file: 'styles/phone.js', title: 'PHONE_CSS – Handy-Layout', ranges: ['PHONE_CSS'] },
    { file: 'styles/tour.js', title: 'TOUR_CSS – Willkommens-Tour', ranges: ['TOUR_CSS'] },
    { file: 'styles/pages.js', title: 'FOLLOW_CSS, ACCOUNT_CSS – Following und Konto-Seiten', ranges: ['FOLLOW_CSS'] },
    { file: 'styles/forms.js', title: 'SEARCH_CSS, SETTINGS_CSS – Suchbox und Einstellungen', ranges: ['SEARCH_CSS'] },
    // ---------------------------------------------------------------- UI
    { file: 'ui/theme.js', title: 'Farbmodi, recolorCss, injectStyles, Thumbnail-Maße und Badges', ranges: ['KEEP_DARK_RE'] },
    { file: 'core/helpers.js', title: 'Gemeinsame Helfer: Tags, Long-Strip-Zoom, Original-URL', ranges: ['getTagFromRow'] },
    { file: 'ui/tag-menu.js', title: 'Tag-Menü, Post-Edit-Formular aus dem Hash', ranges: ['TM_ICONS'] },
    { file: 'ui/toast.js', title: 'Toasts und Seiten-Ende-Karte', ranges: ['TOAST_MAX'] },
    { file: 'ui/settings-menu.js', title: 'Einstellungsfenster, Zahnrad, Sidebar-Platz', ranges: ['SETTINGS_TAB_KEY'] },
    { file: 'ui/thumb-buttons.js', title: 'Thumbnail-Buttons (♥, ⬇, 👁, Sammlung), Long-Press, Hover-Info', ranges: ['TB_DL_SVG'] },
    { file: 'ui/quick-panel.js', title: 'Sidebar-Panel, Hide-Schalter, AI-Filter', ranges: ['normalizeQuery'] },
    { file: 'ui/windows.js', title: 'Theater, Fenster-Helfer, Download-Historie, Statistik-Fenster', ranges: ['THEATER_KEY'] },
    { file: 'ui/topnav.js', title: 'Top-Menü in einer Zeile', ranges: ['TOPNAV_SUBS'] },
    { file: 'ui/popup.js', title: 'Popup-Viewer: Aufbau, Blättern, ♥, ⬇', ranges: ['popupState'] },
    { file: 'ui/phone-menu.js', title: '☰-Menü und Download-Button für Handys', ranges: ['MENU_SVG'] },
    { file: 'ui/logo.js', title: 'Eingebettetes Logo', ranges: ['logoData'] },
    // ---------------------------------------------------------------- Features
    { file: 'features/download-filename.js', title: 'Dateinamen aus Tags bauen', ranges: ['clean'] },
    { file: 'features/download-tracking.js', title: 'Gesehen / heruntergeladen merken', ranges: ['DOWNLOADED_KEY'] },
    { file: 'features/download.js', title: 'Download-Ordner und Speichern', ranges: ['DL_TIMEOUT_MS'] },
    { file: 'features/notes.js', title: 'Private Notizen auf Bildern', ranges: ['NOTES_KEY'] },
    { file: 'features/media.js', title: 'Bild an das Fenster anpassen, Autoplay, Video-Bedienleiste', ranges: ['VP_SVG'] },
    { file: 'features/blocklist.js', title: 'Blacklist: Cookie, Tag-Buttons, Zensur', ranges: ['BL_COOKIE'] },
    { file: 'features/search-actions.js', title: 'Tags zur Suche hinzufügen', ranges: ['LAST_SEARCH_KEY'] },
    { file: 'features/hover-preview.js', title: 'Hover-Vorschau: Medien, Caches, Hosts', ranges: ['mediaCache', 'fetchWithTimeout'] },
    { file: 'features/page-queue.js', title: 'Seitenlader, Cloudflare-Pause, Warteschlange', ranges: ['cfPausedUntil'] },
    { file: 'features/search-syntax.js', title: 'Suchsyntax: Ops, Datumsfilter, Mehr-Panel', ranges: ['splitQuery'] },
    { file: 'features/search-box.js', title: 'Moderne Suchbox: Chips, Filter, Vorschläge', ranges: ['POST_SEARCH_PAGE'] },
    { file: 'features/posts-page.js', title: 'Posts-Seite: Blättern, Blacklist ausblenden, Varianten', ranges: ['getNextPageUrl'] },
    { file: 'features/thumb-tags.js', title: 'Tag-Typen, Chips und Tag-Leiste auf Thumbnails', ranges: ['TAGTYPE_KEY'] },
    { file: 'features/infinite-scroll.js', title: 'Infinite Scrolling', ranges: ['infiniteState'] },
    { file: 'features/following.js', title: 'Following: Artists, Sidebar-Box, neue Post-Zahlen, Tab-Badge', ranges: ['FOLLOW_KEY'] },
    { file: 'features/censored.js', title: 'Censored Mode – Bilder für Screenshots unkenntlich', ranges: ['SFW_KEY'] },
    { file: 'features/support.js', title: 'Performance-Wache, Debug-Info, Seiten-Form-Check, Feedback', ranges: ['PROBLEMS'] },
    { file: 'features/favourites.js', title: 'Favoriten: ♥ setzen, Favoritenseite, Buttons', ranges: ['pause'] },
    { file: 'features/resume.js', title: 'Weiter, wo man aufgehört hat', ranges: ['RESUME_KEY'] },
    { file: 'features/saved-searches.js', title: 'Gespeicherte Suchen', ranges: ['SAVED_SEARCH_KEY'] },
    { file: 'features/api.js', title: 'API-Key, API-Abfragen, Batch-Auswahl, Video-Einstellungen', ranges: ['API_KEY_STORE'] },
    { file: 'features/backup.js', title: 'Backup exportieren / importieren', ranges: ['collectBackupData'] },
    { file: 'features/sync-code.js', title: 'Sync-Codes und Datenschutz-Bereich', ranges: ['SYNC_PREFIX'] },
    { file: 'features/popup-info.js', title: 'Popup: Post-Infos, Votes, Kommentare', ranges: ['absUrl'] },
    { file: 'features/auto-next.js', title: 'Popup: Auto-Weiter (Slideshow)', ranges: ['AUTO_KEY'] },
    { file: 'features/collections-sync.js', title: 'Sammlungen auf allen Geräten', ranges: ['COLLSYNC_ASKED_KEY'] },
    { file: 'features/downloads-window.js', title: 'Downloads-Fenster und Navigations-Eintrag', ranges: ['DLTHUMBS_KEY'] },
    { file: 'features/collections.js', title: 'Sammlungen: Daten, Menü, Fenster, Import aus Text', ranges: ['COLL_KEY', 'parseImportText'] },
    { file: 'features/popup-zoom.js', title: 'Popup: Vorladen, Zoom, Long-Strips', ranges: ['preloadedPosts'] },
    { file: 'features/folder-import.js', title: 'Heruntergeladene IDs aus Dateinamen einlesen', ranges: ['FI_PATTERNS'] },
    { file: 'features/look-alikes.js', title: 'Look-alikes: Bild-Hashes und Vergleich', ranges: ['LA_KEY'] },
    { file: 'features/look-alike-marks.js', title: 'Look-alike-Marken auf der Posts-Seite', ranges: ['LA_THUMB_KEY'] },
    { file: 'features/shuffle.js', title: 'Mischen und Suchen in Sammlungen und Favoriten', ranges: ['wordTest'] },
    { file: 'features/favourites-index.js', title: 'Favoriten-Index und Favoriten-Mix', ranges: ['FAVINDEX_KEY'] },
    { file: 'features/quick-tips.js', title: 'Tipps-Fenster', ranges: ['TIPS_KEY'] },
    { file: 'features/changelog.js', title: 'Changelog-Fenster', ranges: ['CHANGELOG', 'CHANGELOG_SEEN_KEY'] },
    { file: 'features/mobile-guide.js', title: 'Handy-Anleitung', ranges: ['MOBILE_ANNOUNCE_KEY'] },
    { file: 'features/welcome.js', title: 'Willkommens-Tour', ranges: ['WELCOME_KEY'] },
    { file: 'features/blacklist-manager.js', title: 'Blacklist-Fenster', ranges: ['BL_SORT_KEY'] },
    { file: 'features/following-window.js', title: 'Following-Fenster', ranges: ['FW_PAGE'] },
    { file: 'features/home.js', title: 'Startseite', ranges: ['HOME_CACHE_KEY'] },
    { file: 'features/site-menu.js', title: 'Seiten-Menü, Cookies, Video-Server', ranges: ['ACC_SVG'] },
    { file: 'features/account-home.js', title: 'My Account als Kachel-Übersicht', ranges: ['setupAccountHome'] },
    { file: 'features/versions.js', title: 'Versions-Fan und Versions-Streifen', ranges: ['versionGroupOf'] },
    { file: 'features/tag-counts.js', title: 'Tag-Zähler', ranges: ['TC_META'] },
    { file: 'features/tag-sort.js', title: 'Tag-Sortierung', ranges: ['TAG_SORT_LABEL'] },
    // ---------------------------------------------------------------- Seiten
    { file: 'pages/options.js', title: 'Options-Seite in Gruppen', ranges: ['tagKey'] },
    { file: 'pages/account.js', title: 'Konto-Seiten: eine Leiste, eine Seite', ranges: ['ACCP_ITEMS'] },
    { file: 'pages/comments.js', title: 'Kommentar-Seite', ranges: ['CMP_FOLLOW_KEY'] },
    { file: 'pages/tags.js', title: 'Tags-Seite', ranges: ['TGP_TYPES'] },
    { file: 'pages/pools.js', title: 'Pools-Seite', ranges: ['POOL_COVER_KEY'] },
    { file: 'pages/forum.js', title: 'Forum-Liste', ranges: ['setupForumList'] },
    { file: 'pages/docs.js', title: 'Hilfe-, TOS-, About-Seiten', ranges: ['sitePageKind'] },
];

// Grenze für handgeschriebenen Code: ab dieser Aussage (Haupt-Initialisierung
// bei DOMContentLoaded) entsteht src/init.js, nicht ein generiertes Modul.
export const INIT_BOUNDARY = 'onReady(() => {';

// Statements, die nicht portiert werden (Name der Deklaration).
// Leer: alles aus dem Original steht in den Modulen. CURRENT_VERSION bleibt
// bewusst die Ableitung des Originals (CHANGELOG[0].v = 'Beta 3.27.3'), weil
// compareVersions() die Stufe (alpha/beta/release) aus dem Text liest.
export const DROPPED_NAMES = new Map([]);

// ---------------------------------------------------------------------------
// Schreibzugriffe über Modulgrenzen: ESM-Importe sind nur lesbar, deshalb
// bekommt das besitzende Modul eine kleine Setter-Funktion. Der Schreibort im
// anderen Modul wird per PATCH umgestellt und importiert den Setter über
// EXTRA_IMPORTS (der Generator kennt nur Lesezugriffe).
// ---------------------------------------------------------------------------
export const EXTRA_IMPORTS = {
    'features/media.js': [['setPostStripReset', 'core/helpers.js']],
    'ui/tag-menu.js': [['setS34EditFromLink', 'core/helpers.js']],
    'features/page-queue.js': [['setLookupRunning', 'features/thumb-tags.js']],
    'features/infinite-scroll.js': [['setPageStep', 'features/posts-page.js']],
    'features/sync-code.js': [['resetDownloaded', 'features/download-tracking.js'], ['resetViewed', 'features/download-tracking.js']],
    'features/collections-sync.js': [
        ['setBatchRunning', 'features/api.js'], ['setBatchStop', 'features/api.js'], ['setBatchStatus', 'features/api.js'],
    ],
    'features/favourites-index.js': [['setFavMix', 'features/infinite-scroll.js']],
    'features/following-window.js': [['setFwState', 'features/following.js']],
};

export const PATCHES = [
    // --- Setter in den besitzenden Modulen ---
    {
        file: 'core/helpers.js',
        find: 'let postStripReset = null;',
        replace: 'let postStripReset = null;\n\n' +
            '// Setter für Module, die diesen Zustand ändern (importierte Bindings sind nur lesbar).\n' +
            'export function setS34EditFromLink(value) { s34EditFromLink = value; }\nexport function setPostStripReset(value) { postStripReset = value; }',
    },
    {
        file: 'features/thumb-tags.js',
        find: 'let lookupRunning = false;',
        replace: 'let lookupRunning = false;\n\n// Setter für den Seitenlader (Cloudflare-Pause hebt die Sperre auf).\nexport function setLookupRunning(value) { lookupRunning = value; }',
    },
    {
        file: 'features/posts-page.js',
        find: 'let pageStep = 42;',
        replace: 'let pageStep = 42;\n\n// Setter für das Infinite Scrolling (PID-Schritt aus der Paginierung).\nexport function setPageStep(value) { pageStep = value; }',
    },
    {
        file: 'features/download-tracking.js',
        find: 'let viewedUnreadable = false; // same protection as for downloads',
        replace: 'let viewedUnreadable = false; // same protection as for downloads\n\n' +
            // Setter für den Datenschutz-Bereich: nach dem Löschen neu aus dem Storage lesen.
            'export function resetDownloaded() { downloaded = null; }\nexport function resetViewed() { viewed = null; }',
    },
    {
        file: 'features/api.js',
        find: "let batchStatus = '';",
        replace: "let batchStatus = '';\n\n// Setter für Sammel-Aktionen anderer Module (Unfavourite auf der Favoritenseite).\n" +
            'export function setBatchRunning(value) { batchRunning = value; }\nexport function setBatchStop(value) { batchStop = value; }\nexport function setBatchStatus(value) { batchStatus = value; }',
    },
    {
        file: 'features/infinite-scroll.js',
        find: 'let favMix = null;',
        replace: 'let favMix = null;\n\n// Setter für den Favoriten-Mix (beendet sich selbst).\nexport function setFavMix(value) { favMix = value; }',
    },
    {
        file: 'features/following.js',
        find: 'let fwState = null;',
        replace: 'let fwState = null;\n\n// Setter für das Following-Fenster (Aufbau und Schließen liegen dort).\nexport function setFwState(value) { fwState = value; }',
    },
    // --- Schreiborte in den anderen Modulen ---
    {
        file: 'features/media.js',
        find: '\t\tpostStripReset = () => {\n\t\t\tif (onStrip()) return stripZoom() !== 1 ? () => reStrip(innerHeight / 2, () => showStripZoom(setStripZoom(1))) : null;\n\t\t\treturn postZoom !== 1 ? () => { postZoom = 1; fit(); showPictureZoom(1); } : null;\n\t\t};',
        replace: '\t\tsetPostStripReset(() => {\n\t\t\tif (onStrip()) return stripZoom() !== 1 ? () => reStrip(innerHeight / 2, () => showStripZoom(setStripZoom(1))) : null;\n\t\t\treturn postZoom !== 1 ? () => { postZoom = 1; fit(); showPictureZoom(1); } : null;\n\t\t});',
    },
    {
        file: 'ui/tag-menu.js',
        find: 's34EditFromLink = true;',
        replace: 'setS34EditFromLink(true);',
    },
    {
        file: 'features/page-queue.js',
        find: 'if (lookupQueue.length) { lookupRunning = false; runLookups(); }',
        replace: 'if (lookupQueue.length) { setLookupRunning(false); runLookups(); }',
    },
    {
        file: 'features/infinite-scroll.js',
        find: 'if (info.step) pageStep = info.step;',
        replace: 'if (info.step) setPageStep(info.step);',
    },
    {
        file: 'features/sync-code.js',
        find: "if (key === 'steamy34_downloaded') downloaded = null;",
        replace: "if (key === 'steamy34_downloaded') resetDownloaded();",
    },
    {
        file: 'features/sync-code.js',
        find: "if (key === 'steamy34_viewed') viewed = null;",
        replace: "if (key === 'steamy34_viewed') resetViewed();",
    },
    {
        file: 'features/collections-sync.js',
        find: '\tbatchRunning = true;\n\tbatchStop = false;',
        replace: '\tsetBatchRunning(true);\n\tsetBatchStop(false);',
    },
    {
        file: 'features/collections-sync.js',
        find: 'batchStatus = `Unfavouriting ${i + 1} / ${list.length}…`;',
        replace: 'setBatchStatus(`Unfavouriting ${i + 1} / ${list.length}…`);',
    },
    {
        file: 'features/collections-sync.js',
        find: "\tbatchRunning = false;\n\tbatchStatus = '';",
        replace: "\tsetBatchRunning(false);\n\tsetBatchStatus('');",
    },
    {
        file: 'features/favourites-index.js',
        find: '\t\tfavMix = null;',
        replace: '\t\tsetFavMix(null);',
    },
    {
        // verkettete Zuweisung: const mix = favMix = { … }
        file: 'features/favourites-index.js',
        find: '\tconst mix = favMix = {',
        replace: '\tconst mix = {',
    },
    {
        file: 'features/favourites-index.js',
        find: '\t};\n\n\t// The posts your search finds, in the order you picked',
        replace: '\t};\n\tsetFavMix(mix);\n\n\t// The posts your search finds, in the order you picked',
    },
    {
        file: 'features/following-window.js',
        find: "\tfwState = { overlay, key: '', order, seen: {}, views: new Map(), items: new Map(), pushedHistory: false, filters: {} };",
        replace: "\tsetFwState({ overlay, key: '', order, seen: {}, views: new Map(), items: new Map(), pushedHistory: false, filters: {} });",
    },
    {
        file: 'features/following-window.js',
        find: '\tfwState = null;',
        replace: '\tsetFwState(null);',
    },
    // --- Zugriffe auf andere Module beim Modul-Laden ---
    // SEARCH_FILTERS liegt in features/search-box.js; über die Import-Kette
    // (search-box → saved-searches → following) kann dieses Modul zuerst
    // ausgewertet werden. Ein Getter liest die Liste erst beim Rendern.
    {
        file: 'features/following-window.js',
        find: "\t{ key: 'sort', label: 'Sort', options: SEARCH_FILTERS.find(f => f.key === 'sort').options }",
        replace: "\t// get options() statt options: der Wert wird erst beim Rendern gelesen\n" +
            "\t{ key: 'sort', label: 'Sort', get options() { return SEARCH_FILTERS.find(f => f.key === 'sort').options; } }",
    },
    // THUMB_NO_HOVER (ui/thumb-buttons.js) steckt in TC_CSS. Die CSS-Zeichenkette
    // wird deshalb erst beim Einsetzen gebaut.
    {
        file: 'features/tag-counts.js',
        find: 'const TC_CSS = `',
        replace: 'const tcCss = () => `',
    },
    {
        file: 'features/tag-counts.js',
        find: '\t\tst.textContent = TC_CSS;',
        replace: '\t\tst.textContent = tcCss();',
    },
];
