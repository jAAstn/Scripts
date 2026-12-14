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
    'features/sync-code.js': [
        ['resetDownloaded', 'features/download-tracking.js'], ['resetViewed', 'features/download-tracking.js'],
        ['CONFIG', 'core/settings.js'],
    ],
    'features/collections-sync.js': [
        ['setBatchRunning', 'features/api.js'], ['setBatchStop', 'features/api.js'], ['setBatchStatus', 'features/api.js'],
    ],
    'features/favourites-index.js': [['setFavMix', 'features/infinite-scroll.js']],
    'features/following-window.js': [['setFwState', 'features/following.js']],
    // Extras dieser Fassung (nicht im Original)
    'features/collections.js': [['laterOpenCount', 'features/collections-sync.js']],
    'ui/popup.js': [['markLaterDone', 'features/collections-sync.js']],
    'features/backup.js': [['LATER_DONE_KEY', 'features/collections-sync.js']],
};

// Importe aus eigenen Dateien, die es im Original nicht gibt (Extras).
// Der Generator hängt sie hinter die Importe aus MODULES.
export const EXTRA_FILE_IMPORTS = {
    'features/download.js': [
        ['checkDuplicate', './dup-guard.js'],
        ['confirmDuplicate', './dup-guard.js'],
        ['rememberHash', './dup-guard.js'],
    ],
    'features/backup.js': [['markBackupSaved', './backup-state.js']],
    'features/sync-code.js': [['lastBackupAt', './backup-state.js']],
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
    // ================================================================
    //  Extras dieser Fassung (nicht im Original 3.27.3)
    //
    //  Automatisch beim Erzeugen eingesetzt: Inbox, Doppel-Schutz,
    //  Dossier, Bibliothek-Suche und alle kleinen Haken. Quelle ist der
    //  Diff zwischen einer frischen Erzeugung und src/.
    // ================================================================
    // ---- Extras: core/settings.js (2 Haken)
    {
        file: "core/settings.js",
        find: "    favButtons: true,        // ♥ favourite button on thumbnails and in the popup\n    popupPreload: true,      // popup: load the next post in advance (once you stay on a post for a moment)\n    popupBesideCloses: true, // popup: a click on the empty bands beside the picture closes it, like Esc (3.19)\n\n    // Fit to viewport\n    padding: 10,             // px gap kept to the window edges\n    fitToScreen: true,       // single post pages: fit the picture to the window (click it for its real size)\n    allowUpscale: true,      // false -> only shrink, never enlarge",
        replace: "    favButtons: true,        // ♥ favourite button on thumbnails and in the popup\n    popupPreload: true,      // popup: load the next post in advance (once you stay on a post for a moment)\n    popupBesideCloses: true, // popup: a click on the empty bands beside the picture closes it, like Esc (3.19)\n\n    // Extras of this fork (not in the original 3.27.3)\n    extras: true,            // library check (Downloads), your notes list, Watch later progress\n    backupReminder: true,    // a calm note when the last backup is more than a month old\n    dupGuard: true,          // before saving: ask when the same file is already saved as another post\n\n    // Fit to viewport\n    padding: 10,             // px gap kept to the window edges\n    fitToScreen: true,       // single post pages: fit the picture to the window (click it for its real size)\n    allowUpscale: true,      // false -> only shrink, never enlarge",
    },
    {
        file: "core/settings.js",
        find: "        ['tagClick', 'Clicking a tag', { options: { search: 'Searches for it', menu: 'Opens the tag menu' }, hint: 'Right click on a tag (on phones: hold it) always opens the menu – search, add / exclude, follow, favourite, blacklist, hide for a while, blur, copy, wiki. Shift + right click: the browser\\'s own menu' }],\n        ['postTagChips', 'Tags as bubbles on single posts'],\n        ['reloadAfterBlock', 'Reload the page after blocking', { adv: true }]\n    ] },\n    // (Beta 3.16.1, #21) tools for screenshots - Censored mode moved here from the sidebar\n    { id: 'dev', title: 'Developer tools', icon: '<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14\"/></svg>', rows: [\n        ['censoredMode', 'Censored mode', { instant: true, hint: 'Blurs every picture and video – the bigger it is on screen, the stronger – so screenshots are safe to share. Works right away, no saving needed. Key: X' }],\n        ['censorComments', 'Censored mode also blurs comments', { hint: 'Comment texts and names too' }],",
        replace: "        ['tagClick', 'Clicking a tag', { options: { search: 'Searches for it', menu: 'Opens the tag menu' }, hint: 'Right click on a tag (on phones: hold it) always opens the menu – search, add / exclude, follow, favourite, blacklist, hide for a while, blur, copy, wiki. Shift + right click: the browser\\'s own menu' }],\n        ['postTagChips', 'Tags as bubbles on single posts'],\n        ['reloadAfterBlock', 'Reload the page after blocking', { adv: true }]\n    ] },\n    { id: 'extras', title: 'Extras', icon: '<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v18\"/><path d=\"M3 12h18\"/><circle cx=\"12\" cy=\"12\" r=\"8.5\"/></svg>', rows: [\n        ['extras', 'steamy34 extras', { hint: 'Additions to this modular version, not in the original 3.27.3: New for you, check your download folder (Downloads window), search your library, a list of all your notes, artist dossiers, progress for Watch later and the backup reminder. Off: exactly the original behaviour' }],\n        ['backupReminder', 'Remind me to back up', { hint: 'A calm note when your last backup is more than a month old – everything steamy34 knows lives only on this device. At most once a week' }],\n        ['dupGuard', 'Duplicate check before saving', { hint: 'Before a file is saved, steamy34 compares its SHA-256 with files from other posts. Same content: one calm question, not a silent second copy. Big files (over 64 MB) are not hashed' }]\n    ] },\n    // (Beta 3.16.1, #21) tools for screenshots - Censored mode moved here from the sidebar\n    { id: 'dev', title: 'Developer tools', icon: '<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14\"/></svg>', rows: [\n        ['censoredMode', 'Censored mode', { instant: true, hint: 'Blurs every picture and video – the bigger it is on screen, the stronger – so screenshots are safe to share. Works right away, no saving needed. Key: X' }],\n        ['censorComments', 'Censored mode also blurs comments', { hint: 'Comment texts and names too' }],",
    },
    // ---- Extras: features/api.js (1 Haken)
    {
        file: "features/api.js",
        find: "        character: names('character'),\n        artist: names('artist')\n    };\n    const filename = buildFilename(url, tags, readPostSize(doc), postIdFrom(a.href));\n    const ok = await saveUrlAs(url, filename, a.href, { artist: (tags.artist || [])[0] });\n    const img = thumb.querySelector('img');\n    if (ok) rememberDownload(thumbPostId(thumb), { thumb: img ? img.getAttribute('src') : '', tags });\n    return ok;\n}",
        replace: "        character: names('character'),\n        artist: names('artist')\n    };\n    const filename = buildFilename(url, tags, readPostSize(doc), postIdFrom(a.href));\n    const ok = await saveUrlAs(url, filename, a.href, { artist: (tags.artist || [])[0], postId: postIdFrom(a.href) });\n    const img = thumb.querySelector('img');\n    if (ok) rememberDownload(thumbPostId(thumb), { thumb: img ? img.getAttribute('src') : '', tags });\n    return ok;\n}",
    },
    // ---- Extras: ui/windows.js (1 Haken)
    {
        file: "ui/windows.js",
        find: "    if (!file) return false;\n    const g = readPostTags(doc);\n    const names = k => (g[k] || []).map(x => x.tag);\n    const tags = { copyright: names('copyright'), character: names('character'), artist: names('artist') };\n    const ok = await saveUrlAs(file, buildFilename(file, tags, readPostSize(doc), id), url, { artist: (tags.artist || [])[0] });\n    if (ok) rememberDownload(id, { thumb, tags });\n    return ok;\n}\n",
        replace: "    if (!file) return false;\n    const g = readPostTags(doc);\n    const names = k => (g[k] || []).map(x => x.tag);\n    const tags = { copyright: names('copyright'), character: names('character'), artist: names('artist') };\n    const ok = await saveUrlAs(file, buildFilename(file, tags, readPostSize(doc), id), url, { artist: (tags.artist || [])[0], postId: id });\n    if (ok) rememberDownload(id, { thumb, tags });\n    return ok;\n}\n",
    },
    // ---- Extras: features/folder-import.js (3 Haken)
    {
        file: "features/folder-import.js",
        find: "\nconst FI_ICON = '<svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/><path d=\"M9 13l2 2 4-4\"/></svg>';\n\n\nfunction postIdFromFileName(name) {\n    const base = String(name || '').split(/[\\\\/]/).pop();\n    for (const re of FI_PATTERNS) {\n        const m = base.match(re);\n        if (m) return String(parseInt(m[1], 10));",
        replace: "\nconst FI_ICON = '<svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/><path d=\"M9 13l2 2 4-4\"/></svg>';\n\n\nexport function postIdFromFileName(name) {\n    const base = String(name || '').split(/[\\\\/]/).pop();\n    for (const re of FI_PATTERNS) {\n        const m = base.match(re);\n        if (m) return String(parseInt(m[1], 10));",
    },
    {
        file: "features/folder-import.js",
        find: "}\n\n\n// files: File-likes ({ name, lastModified }) -> what was found\nfunction scanFileNames(files) {\n    const found = new Map();   // id -> newest file date\n    let skipped = 0;\n    for (const f of files) {\n        const id = postIdFromFileName(f.name);",
        replace: "}\n\n\n// files: File-likes ({ name, lastModified }) -> what was found\nexport function scanFileNames(files) {\n    const found = new Map();   // id -> newest file date\n    let skipped = 0;\n    for (const f of files) {\n        const id = postIdFromFileName(f.name);",
    },
    {
        file: "features/folder-import.js",
        find: "}\n\n\n// Writes the marks (with the files' dates). Resolves the ids that were new.\nfunction importDownloadedIds(found, ids) {\n    if (!CONFIG.trackDownloads || downloadedUnreadable) return [];\n    loadDownloaded();\n    const fresh = ids.filter(id => id && !downloaded[id]);\n    // (room: the limit drops the oldest marks, as with real downloads)",
        replace: "}\n\n\n// Writes the marks (with the files' dates). Resolves the ids that were new.\nexport function importDownloadedIds(found, ids) {\n    if (!CONFIG.trackDownloads || downloadedUnreadable) return [];\n    loadDownloaded();\n    const fresh = ids.filter(id => id && !downloaded[id]);\n    // (room: the limit drops the oldest marks, as with real downloads)",
    },
    // ---- Extras: features/notes.js (1 Haken)
    {
        file: "features/notes.js",
        find: "    try { GM_setValue(NOTES_KEY, all); } catch (e) {}\n    try { markNoteThumbs(); } catch (e) {}\n}\n\n\n// A small pin on thumbnails of posts you have notes on (bottom left; it makes\n// way for the tag bar while you hover)\nconst NOTE_MARK_SVG = '<svg viewBox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20h4L19 9l-4-4L4 16z\"/><path d=\"M13.5 6.5l4 4\"/></svg>';",
        replace: "    try { GM_setValue(NOTES_KEY, all); } catch (e) {}\n    try { markNoteThumbs(); } catch (e) {}\n}\n\n// Write one post's notes (the extras' notes list uses this, so the format\n// stays in this module - one owner for the storage key)\nexport function setNotes(postId, list) {\n    saveNotes(postId, Array.isArray(list) ? list : []);\n}\n\n\n// A small pin on thumbnails of posts you have notes on (bottom left; it makes\n// way for the tag bar while you hover)\nconst NOTE_MARK_SVG = '<svg viewBox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20h4L19 9l-4-4L4 16z\"/><path d=\"M13.5 6.5l4 4\"/></svg>';",
    },
    // ---- Extras: features/downloads-window.js (1 Haken)
    {
        file: "features/downloads-window.js",
        find: "            blacklistToggle(bar, blCount, showBlocked, v => { showBlocked = v; render(); });\n            w.body.appendChild(bar);\n        }\n        addFolderImport(w.body, render); // (3.23) mark a folder of saved posts as downloaded\n        // the filter: words in the known tags, or a post number\n        const q = filterText.trim().toLowerCase().replace(/^#/, '');\n        if (q) {\n            const words = q.split(/\\s+/).map(x => x.replace(/ /g, '_'));",
        replace: "            blacklistToggle(bar, blCount, showBlocked, v => { showBlocked = v; render(); });\n            w.body.appendChild(bar);\n        }\n        addFolderImport(w.body, render); // (3.23) mark a folder of saved posts as downloaded\n        // Extras (features/extras.js) hängen hier ihren Bibliothek-Check an.\n        // Über ein Event, damit downloads-window nicht extras importiert\n        // (das wäre ein Zyklus über download → look-alikes → hierher).\n        w.body.dispatchEvent(new CustomEvent('s34-downloads-rendered', { bubbles: true, detail: { body: w.body, render } }));\n        // the filter: words in the known tags, or a post number\n        const q = filterText.trim().toLowerCase().replace(/^#/, '');\n        if (q) {\n            const words = q.split(/\\s+/).map(x => x.replace(/ /g, '_'));",
    },
    // ---- Extras: features/following.js (3 Haken)
    {
        file: "features/following.js",
        find: "let fbDragClickBlock = 0;\n\nfunction setupFollowBoxDrag(box) {\n    let drag = null;\n    const rowsNow = () => Array.from(box.querySelectorAll('.s34-follow-row:not(.s34-follow-allrow)'));\n    box.addEventListener('dragstart', e => { if (e.target.closest && e.target.closest('.s34-follow-row')) e.preventDefault(); }); // (no dragging the link away)\n    box.addEventListener('pointerdown', e => {\n        if (e.button !== 0 || e.pointerType === 'touch') return; // (phones scroll with that finger)\n        const row = e.target.closest('.s34-follow-row:not(.s34-follow-allrow)');\n        if (row && rowsNow().length > 1) drag = { row, y: e.clientY, on: false };\n    });\n    window.addEventListener('pointermove', e => {\n        if (!drag) return;",
        replace: "let fbDragClickBlock = 0;\n\nfunction setupFollowBoxDrag(box) {\n    let drag = null;\n    const rowsNow = () => Array.from(box.querySelectorAll('.s34-follow-row:not(.s34-follow-allrow):not(.s34-ib-open)'));\n    box.addEventListener('dragstart', e => { if (e.target.closest && e.target.closest('.s34-follow-row')) e.preventDefault(); }); // (no dragging the link away)\n    box.addEventListener('pointerdown', e => {\n        if (e.button !== 0 || e.pointerType === 'touch') return; // (phones scroll with that finger)\n        const row = e.target.closest('.s34-follow-row:not(.s34-follow-allrow):not(.s34-ib-open)');\n        if (row && rowsNow().length > 1) drag = { row, y: e.clientY, on: false };\n    });\n    window.addEventListener('pointermove', e => {\n        if (!drag) return;",
    },
    {
        file: "features/following.js",
        find: "    const open = fwState ? fwState.key : ''; // what the Following window shows\n    const head = `<div class=\"s34-follow-head\">${BELL_SVG}<b>Following</b><a href=\"#\" data-fb=\"manage\">Manage</a></div>`;\n    if (!d.artists.length) {\n        box.innerHTML = head + `<div class=\"s34-follow-none\">Follow an artist${CONFIG.followMore ? ', a character or a series' : ''} with the ${BELL_TEXT} next to their name in a post. Their new posts show up here.</div>`;\n        return;\n    }\n    // Artists with something new first, then the rest in the order you followed them\n    // ((3.19) or your own order: as you dragged them)",
        replace: "    const open = fwState ? fwState.key : ''; // what the Following window shows\n    const head = `<div class=\"s34-follow-head\">${BELL_SVG}<b>Following</b><a href=\"#\" data-fb=\"manage\">Manage</a></div>`;\n    if (!d.artists.length) {\n        box.innerHTML = head + `<div class=\"s34-follow-none\">Follow an artist${CONFIG.followMore ? ', a character or a series' : ''} with the ${BELL_TEXT} next to their name in a post. Their new posts show up here.</div>`;\n        box.dispatchEvent(new CustomEvent('s34-followbox-rendered', { bubbles: true, detail: { box } }));\n        return;\n    }\n    // Artists with something new first, then the rest in the order you followed them\n    // ((3.19) or your own order: as you dragged them)",
    },
    {
        file: "features/following.js",
        find: "    box.innerHTML = head +\n        (d.artists.length > 1 ? row('all', followAllLabel(d), tot.text, 's34-follow-allrow', plainSearchUrl(groupQuery(followGroups(d)[0]))) : '') +\n        shown.map(x => row(x.a.tag, escapeHtml(prettyTag(x.a.tag)), newText(x.a), 's34-follow-t-' + followType(x.a), plainSearchUrl(x.a.tag))).join('') +\n        (order.length > FOLLOW_BOX_ROWS ? `<a href=\"#\" class=\"s34-follow-more\" data-fb=\"more\">${followBoxAll ? 'Show less' : 'Show all ' + order.length}</a>` : '');\n}\n\n\n// ---- A normal search for a followed artist: NEW marks + \"seen\" ----",
        replace: "    box.innerHTML = head +\n        (d.artists.length > 1 ? row('all', followAllLabel(d), tot.text, 's34-follow-allrow', plainSearchUrl(groupQuery(followGroups(d)[0]))) : '') +\n        shown.map(x => row(x.a.tag, escapeHtml(prettyTag(x.a.tag)), newText(x.a), 's34-follow-t-' + followType(x.a), plainSearchUrl(x.a.tag))).join('') +\n        (order.length > FOLLOW_BOX_ROWS ? `<a href=\"#\" class=\"s34-follow-more\" data-fb=\"more\">${followBoxAll ? 'Show less' : 'Show all ' + order.length}</a>` : '');\n    // Zusätze hängen ihren Einstieg an (extras.js), ohne Import in den Port\n    box.dispatchEvent(new CustomEvent('s34-followbox-rendered', { bubbles: true, detail: { box } }));\n}\n\n\n// ---- A normal search for a followed artist: NEW marks + \"seen\" ----",
    },
    // ---- Extras: ui/tag-menu.js (2 Haken)
    {
        file: "ui/tag-menu.js",
        find: "    const foot = document.createElement('div');\n    foot.className = 's34-tm-foot';\n    foot.textContent = '↑ ↓ and Enter · Esc closes';\n    menu.appendChild(foot);\n\n    function close() {\n        menu.remove();\n        if (tagMenuKey === onKey) tagMenuKey = null;",
        replace: "    const foot = document.createElement('div');\n    foot.className = 's34-tm-foot';\n    foot.textContent = '↑ ↓ and Enter · Esc closes';\n    menu.appendChild(foot);\n    // Einstieg für die Extras (Dossier): Ereignis statt Import, damit der Port\n    // ohne CONFIG.extras unverändert bleibt.\n    menu.addEventListener('s34-close-menu', () => close());\n\n    function close() {\n        menu.remove();\n        if (tagMenuKey === onKey) tagMenuKey = null;",
    },
    {
        file: "ui/tag-menu.js",
        find: "    function off(e) { if (!menu.contains(e.target)) close(); }\n    function onScroll(e) { if (!menu.contains(e.target)) close(); }\n\n    document.body.appendChild(menu);\n    // (a Discord report: a scrollbar on a menu that fits - a pixel of rounding at some\n    // zoom levels. It only scrolls when the window is really too short for it)\n    menu.style.overflowY = menu.scrollHeight > menu.clientHeight + 4 ? 'auto' : 'hidden';\n    const mw = menu.offsetWidth, mh = menu.offsetHeight;",
        replace: "    function off(e) { if (!menu.contains(e.target)) close(); }\n    function onScroll(e) { if (!menu.contains(e.target)) close(); }\n\n    document.body.appendChild(menu);\n    // Extras-Einstieg erst jetzt: das Ereignis steigt nur im DOM zum Dokument auf.\n    menu.dispatchEvent(new CustomEvent('s34-tag-menu', { bubbles: true, detail: { tag, type, menu } }));\n    // (a Discord report: a scrollbar on a menu that fits - a pixel of rounding at some\n    // zoom levels. It only scrolls when the window is really too short for it)\n    menu.style.overflowY = menu.scrollHeight > menu.clientHeight + 4 ? 'auto' : 'hidden';\n    const mw = menu.offsetWidth, mh = menu.offsetHeight;",
    },
    // ---- Extras: features/collections.js (1 Haken)
    {
        file: "features/collections.js",
        find: "            name.textContent = c.name;\n            const n = document.createElement('div');\n            n.className = 's34-coll-n';\n            n.textContent = c.posts.length + (c.posts.length === 1 ? ' post' : ' posts');\n            card.append(cover, name, n);\n            if (c.note) {\n                const note = document.createElement('div');\n                note.className = 's34-coll-notep';",
        replace: "            name.textContent = c.name;\n            const n = document.createElement('div');\n            n.className = 's34-coll-n';\n            n.textContent = c.posts.length + (c.posts.length === 1 ? ' post' : ' posts');\n            if (c.id === LATER_ID && CONFIG.extras !== false) {\n                const open = laterOpenCount();\n                if (open !== c.posts.length) n.textContent += ' · ' + open + ' open';\n            }\n            card.append(cover, name, n);\n            if (c.note) {\n                const note = document.createElement('div');\n                note.className = 's34-coll-notep';",
    },
    // ---- Extras: features/collections-sync.js (2 Haken)
    {
        file: "features/collections-sync.js",
        find: "export function toggleLaterFor(id, thumb, tags) {\n    const all = getCollections();\n    const c = laterCollection(all);\n    const i = c.posts.findIndex(p => String(p.id) === String(id));\n    if (i >= 0) { c.posts.splice(i, 1); showToast('Taken off Watch later.'); }\n    else { c.posts.unshift({ id, thumb: thumb || '', time: Date.now(), tags: tags || '' }); showToast('On your Watch later list – it\\'s in Collections.'); }\n    saveCollections(all);\n}\n\nexport function inWatchLater(id) { const c = getCollections().find(x => x.id === LATER_ID); return !!c && c.posts.some(p => String(p.id) === String(id)); }\n\nexport function toggleWatchLater() {\n    const st = popupState;\n    if (!st) return;\n    toggleLaterFor(postIdFrom(st.postUrl), popupThumbSrc(st), popupTagList(st).join(' '));",
        replace: "export function toggleLaterFor(id, thumb, tags) {\n    const all = getCollections();\n    const c = laterCollection(all);\n    const i = c.posts.findIndex(p => String(p.id) === String(id));\n    if (i >= 0) { c.posts.splice(i, 1); setLaterDone(id, false); showToast('Taken off Watch later.'); }\n    else { c.posts.unshift({ id, thumb: thumb || '', time: Date.now(), tags: tags || '' }); showToast('On your Watch later list – it\\'s in Collections.'); }\n    saveCollections(all);\n}\n\nexport function inWatchLater(id) { const c = getCollections().find(x => x.id === LATER_ID); return !!c && c.posts.some(p => String(p.id) === String(id)); }\n\n// ---- Watch later as a queue (extra): a \"done\" mark per post ----\n// The post stays in Watch later; only the open list shrinks.\nexport const LATER_DONE_KEY = 'steamy34_later_done';\n\nfunction laterDoneMap() {\n    try { const v = GM_getValue(LATER_DONE_KEY, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; }\n}\n\nexport function isLaterDone(id) { return !!laterDoneMap()[String(id)]; }\n\nexport function setLaterDone(id, on) {\n    const all = laterDoneMap();\n    if (on) all[String(id)] = Date.now(); else delete all[String(id)];\n    try { GM_setValue(LATER_DONE_KEY, all); } catch (e) {}\n}\n\n// Watch later posts that are not done yet, newest first (as the collection keeps them)\nexport function laterOpenPosts() {\n    const c = getCollections().find(x => x.id === LATER_ID);\n    return c ? c.posts.filter(p => !isLaterDone(p.id)) : [];\n}\n\nexport function laterOpenCount() { return laterOpenPosts().length; }\n\nexport function nextLaterId(exclude) {\n    const p = laterOpenPosts().find(x => String(x.id) !== String(exclude || ''));\n    return p ? p.id : '';\n}\n\n// The popup's \"✓ Done\" button\nexport function markLaterDone() {\n    const st = popupState;\n    if (!st || CONFIG.extras === false) return;\n    const id = postIdFrom(st.postUrl);\n    if (!id) return;\n    if (!inWatchLater(id)) { showToast('Not on Watch later – put it on the list first.'); return; }\n    if (isLaterDone(id)) {\n        setLaterDone(id, false);\n        stylePopupExtras();\n        showToast('Back on your open Watch later list.');\n        return;\n    }\n    setLaterDone(id, true);\n    stylePopupExtras();\n    const next = nextLaterId(id);\n    const n = laterOpenCount();\n    showToast(n ? `Done – ${n} still open in Watch later.` : 'Done – that was the last open post in Watch later.',\n        next ? 'Next open' : null,\n        next ? () => { location.href = location.origin + '/index.php?page=post&s=view&id=' + encodeURIComponent(next); } : null, 12000);\n}\n\nexport function toggleWatchLater() {\n    const st = popupState;\n    if (!st) return;\n    toggleLaterFor(postIdFrom(st.postUrl), popupThumbSrc(st), popupTagList(st).join(' '));",
    },
    {
        file: "features/collections-sync.js",
        find: "    try { syncPopupNotes(); } catch (e) {}\n    const id = postIdFrom(st.postUrl);\n    const later = st.overlay.querySelector('.s34-pv-later');\n    if (later) { const on = inWatchLater(id); later.classList.toggle('s34-on', on); later.title = on ? 'On your Watch later list – click to take it off' : 'Watch later – a list for posts to look at properly later'; }\n    styleICame(st.overlay.querySelector('.s34-pv-icame'), id);\n    // (Beta 3.13) the viewed / downloaded buttons\n    const marks = st.overlay.querySelector('.s34-pv-marks');\n    if (marks) {",
        replace: "    try { syncPopupNotes(); } catch (e) {}\n    const id = postIdFrom(st.postUrl);\n    const later = st.overlay.querySelector('.s34-pv-later');\n    if (later) { const on = inWatchLater(id); later.classList.toggle('s34-on', on); later.title = on ? 'On your Watch later list – click to take it off' : 'Watch later – a list for posts to look at properly later'; }\n    const laterDoneBtn = st.overlay.querySelector('.s34-pv-laterdone');\n    if (laterDoneBtn) {\n        const onList = CONFIG.extras !== false && inWatchLater(id);\n        const done = onList && isLaterDone(id);\n        laterDoneBtn.hidden = !onList;\n        laterDoneBtn.style.gridColumn = onList ? '1 / -1' : ''; // its own row in the 2-column marks grid\n        laterDoneBtn.classList.toggle('s34-on', done);\n        laterDoneBtn.style.color = done ? '#8ab4f8' : '';\n        laterDoneBtn.title = !onList ? 'Watch later: put the post on the list first'\n            : done ? 'Done – click to put it back on the open list'\n            : 'Done with this post – it leaves the open list (the post stays in Watch later)';\n    }\n    styleICame(st.overlay.querySelector('.s34-pv-icame'), id);\n    // (Beta 3.13) the viewed / downloaded buttons\n    const marks = st.overlay.querySelector('.s34-pv-marks');\n    if (marks) {",
    },
    // ---- Extras: features/backup.js (2 Haken)
    {
        file: "features/backup.js",
        find: "        following: getFollowing(),\n        savedSearches: getSavedSearches(),\n        downloadPictures: getDlThumbs(), // (Beta 3.9: the Downloads window's pictures)\n        notViewed: getUnseen(),          // (downloaded posts you switched to \"not viewed\")\n        privateNotes: getAllNotes()      // (3.18) your notes on posts\n    };\n}\n\nexport function exportBackup() {\n    const data = collectBackupData();\n    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });\n    saveBlob(blob, 'steamy34_backup_' + new Date().toISOString().slice(0, 10) + '.json');\n    showToast('Backup saved to your downloads.');\n}\n\n\n// Reload the page and show a message once it's back (instead of a\n// blocking alert box right before the reload)\nconst FLASH_KEY = 's34_flash';",
        replace: "        following: getFollowing(),\n        savedSearches: getSavedSearches(),\n        downloadPictures: getDlThumbs(), // (Beta 3.9: the Downloads window's pictures)\n        notViewed: getUnseen(),          // (downloaded posts you switched to \"not viewed\")\n        privateNotes: getAllNotes(),     // (3.18) your notes on posts\n        laterDone: GM_getValue(LATER_DONE_KEY, {}) || {} // (extras) Watch later progress\n    };\n}\n\nexport function exportBackup() {\n    const data = collectBackupData();\n    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });\n    saveBlob(blob, 'steamy34_backup_' + new Date().toISOString().slice(0, 10) + '.json');\n    markBackupSaved();\n    showToast('Backup saved to your downloads.');\n}\n\n// Extras: the backup reminder's \"Back up now\" button (features/extras.js)\nwindow.addEventListener('s34-backup-now', () => exportBackup());\n\n\n// Reload the page and show a message once it's back (instead of a\n// blocking alert box right before the reload)\nconst FLASH_KEY = 's34_flash';",
    },
    {
        file: "features/backup.js",
        find: "        const pics = getDlThumbs();\n        Object.entries(obj(d.downloadPictures)).forEach(([id, src]) => { if (!pics[id] && typeof src === 'string') pics[id] = src; });\n        GM_setValue(DLTHUMBS_KEY, pics);\n        GM_setValue(UNSEEN_KEY, Object.assign({}, obj(d.notViewed), getUnseen()));\n    } catch (e) {}\n    // (3.18) private notes: the file's notes are added, the same note isn't doubled\n    try {\n        const notes = getAllNotes();",
        replace: "        const pics = getDlThumbs();\n        Object.entries(obj(d.downloadPictures)).forEach(([id, src]) => { if (!pics[id] && typeof src === 'string') pics[id] = src; });\n        GM_setValue(DLTHUMBS_KEY, pics);\n        GM_setValue(UNSEEN_KEY, Object.assign({}, obj(d.notViewed), getUnseen()));\n        GM_setValue(LATER_DONE_KEY, Object.assign({}, obj(d.laterDone), GM_getValue(LATER_DONE_KEY, {}) || {}));\n    } catch (e) {}\n    // (3.18) private notes: the file's notes are added, the same note isn't doubled\n    try {\n        const notes = getAllNotes();",
    },
    // ---- Extras: ui/popup.js (2 Haken)
    {
        file: "ui/popup.js",
        find: "                    <button type=\"button\" class=\"s34-pv-later\" data-act=\"later\" title=\"Watch later – a list for posts to look at properly later\">${CLOCK_SVG}<span>Later</span></button>\n                    <button type=\"button\" class=\"s34-pv-icame\" data-act=\"icame\" title=\"iCame – rule34's own counter (once every 24 hours)\">${SPLASH_SVG}<span>iCame</span></button>\n                </div>\n                <div class=\"s34-pv-marks\">\n                    <button type=\"button\" data-act=\"markseen\" title=\"Viewed – click to mark as not viewed (${keyLabel(CONFIG.markViewedKey)})\">${TB_EYE_SVG}<span>Viewed</span></button>\n                    <button type=\"button\" data-act=\"markdl\" title=\"Mark as downloaded without downloading – or take the mark off (${keyLabel(CONFIG.markDlKey)})\">${TB_DL_SVG}<span>Downloaded</span></button>\n                </div>\n                <div class=\"s34-auto\">",
        replace: "                    <button type=\"button\" class=\"s34-pv-later\" data-act=\"later\" title=\"Watch later – a list for posts to look at properly later\">${CLOCK_SVG}<span>Later</span></button>\n                    <button type=\"button\" class=\"s34-pv-icame\" data-act=\"icame\" title=\"iCame – rule34's own counter (once every 24 hours)\">${SPLASH_SVG}<span>iCame</span></button>\n                </div>\n                <div class=\"s34-pv-marks\">\n                    <button type=\"button\" class=\"s34-pv-laterdone\" data-act=\"laterdone\" title=\"Done with this post – it leaves the open Watch later list\" hidden>✓<span>Done</span></button>\n                    <button type=\"button\" data-act=\"markseen\" title=\"Viewed – click to mark as not viewed (${keyLabel(CONFIG.markViewedKey)})\">${TB_EYE_SVG}<span>Viewed</span></button>\n                    <button type=\"button\" data-act=\"markdl\" title=\"Mark as downloaded without downloading – or take the mark off (${keyLabel(CONFIG.markDlKey)})\">${TB_DL_SVG}<span>Downloaded</span></button>\n                </div>\n                <div class=\"s34-auto\">",
    },
    {
        file: "ui/popup.js",
        find: "        else if (act === 'fav') popupFavourite();\n        else if (act === 'tips') openQuickTips();\n        else if (act === 'theater') setTheater(!overlay.classList.contains('s34-pv-theater'));\n        else if (act === 'later') toggleWatchLater();\n        else if (act === 'icame') sendICame(actEl);\n        else if (act === 'markseen' || act === 'markdl') popupToggleMark(act);\n        else if (act === 'collect') {\n            const s = popupState;",
        replace: "        else if (act === 'fav') popupFavourite();\n        else if (act === 'tips') openQuickTips();\n        else if (act === 'theater') setTheater(!overlay.classList.contains('s34-pv-theater'));\n        else if (act === 'later') toggleWatchLater();\n        else if (act === 'laterdone') markLaterDone();\n        else if (act === 'icame') sendICame(actEl);\n        else if (act === 'markseen' || act === 'markdl') popupToggleMark(act);\n        else if (act === 'collect') {\n            const s = popupState;",
    },
    // ---- Extras: features/sync-code.js (5 Haken)
    {
        file: "features/sync-code.js",
        find: "    ['steamy34_favtags', 'Favourite tags', 'Tags in the ★ Favourite tags area', []],\n    ['steamy34_pinned', 'Pinned filters', 'Search filters kept for every new search', {}],\n    ['steamy34_downloaded', 'Downloaded posts', 'Post numbers you downloaded (for the ⬇ mark)', {}],\n    ['steamy34_dlhistory', 'Download tags', 'Artist / character / series of each download (for Stats)', []],\n    ['steamy34_collections', 'Collections', 'Your own folders of saved posts', []],\n    ['steamy34_viewed', 'Viewed posts', 'Post numbers you opened (for the eye mark)', {}],\n    ['steamy34_favs', 'Favourite marks', 'Posts you added to favourites (the ♥ stays filled)', {}],\n    ['steamy34_favindex', 'Your favourites list', 'Post numbers, tags and thumbnail addresses of your favourites, so you can search and shuffle them – read again from rule34 when needed, never in a backup', {}],\n    ['steamy34_votes', 'Votes', 'Posts you voted for (the ▲ stays green)', {}],\n    ['steamy34_notes', 'Private notes', 'Your own notes on posts (the ✎ boxes on the picture) – only kept here and in your backup', {}],\n    ['steamy34_bl_full', 'Full blacklist', 'Your whole blacklist – also the tags that don\\'t fit into rule34\\'s own list (its cookie holds about 4,000 characters)', []],\n    ['steamy34_bl_account', 'Your account\\'s blacklist', 'What your account\\'s blacklist held the last time Options was open – for the \"not on your account yet\" marks', {}],\n    ['steamy34_bltimes', 'Blacklist dates', 'When you blacklisted each tag', {}],\n    ['steamy34_collfav_failed', 'Collections → favourites pause', 'When adding collection posts to your favourites last failed (it waits a few hours before trying again)', 0],",
        replace: "    ['steamy34_favtags', 'Favourite tags', 'Tags in the ★ Favourite tags area', []],\n    ['steamy34_pinned', 'Pinned filters', 'Search filters kept for every new search', {}],\n    ['steamy34_downloaded', 'Downloaded posts', 'Post numbers you downloaded (for the ⬇ mark)', {}],\n    ['steamy34_dlhistory', 'Download tags', 'Artist / character / series of each download (for Stats)', []],\n    ['steamy34_filehashes', 'File checksums', 'SHA-256 and size of files you saved, so steamy34 can ask before saving the same file twice (extras) – safe to delete', {}],\n    ['steamy34_collections', 'Collections', 'Your own folders of saved posts', []],\n    ['steamy34_viewed', 'Viewed posts', 'Post numbers you opened (for the eye mark)', {}],\n    ['steamy34_favs', 'Favourite marks', 'Posts you added to favourites (the ♥ stays filled)', {}],\n    ['steamy34_favindex', 'Your favourites list', 'Post numbers, tags and thumbnail addresses of your favourites, so you can search and shuffle them – read again from rule34 when needed, never in a backup', {}],\n    ['steamy34_votes', 'Votes', 'Posts you voted for (the ▲ stays green)', {}],\n    ['steamy34_notes', 'Private notes', 'Your own notes on posts (the ✎ boxes on the picture) – only kept here and in your backup', {}],\n    ['steamy34_later_done', 'Watch later progress', 'Which Watch later posts you marked as done (extras)', {}],\n    ['steamy34_bl_full', 'Full blacklist', 'Your whole blacklist – also the tags that don\\'t fit into rule34\\'s own list (its cookie holds about 4,000 characters)', []],\n    ['steamy34_bl_account', 'Your account\\'s blacklist', 'What your account\\'s blacklist held the last time Options was open – for the \"not on your account yet\" marks', {}],\n    ['steamy34_bltimes', 'Blacklist dates', 'When you blacklisted each tag', {}],\n    ['steamy34_collfav_failed', 'Collections → favourites pause', 'When adding collection posts to your favourites last failed (it waits a few hours before trying again)', 0],",
    },
    {
        file: "features/sync-code.js",
        find: "                    remembers is stored <b>only on this computer</b>, inside your browser's Tampermonkey\n                    storage – nothing is uploaded or shared.\n                </div>\n            </div>\n            <div class=\"s34-privacy-note\">\n                The script only talks to rule34.xxx itself (loading pages, pictures and tag\n                suggestions – just like browsing), and only sends something to your account when you\n                use ♥ Favourite or ▲ Vote. Your blacklist is kept here in full and, as far as it fits,",
        replace: "                    remembers is stored <b>only on this computer</b>, inside your browser's Tampermonkey\n                    storage – nothing is uploaded or shared.\n                </div>\n            </div>\n            <div class=\"s34-privacy-backup\"></div>\n            <div class=\"s34-privacy-note\">\n                The script only talks to rule34.xxx itself (loading pages, pictures and tag\n                suggestions – just like browsing), and only sends something to your account when you\n                use ♥ Favourite or ▲ Vote. Your blacklist is kept here in full and, as far as it fits,",
    },
    {
        file: "features/sync-code.js",
        find: "                <span class=\"s34-privacy-total\"></span>\n            </div>\n            <div class=\"s34-privacy-list\"></div>\n            <div class=\"s34-privacy-actions\">\n                <button type=\"button\" class=\"s34-btn\" data-pv=\"export\">⬇ Export a backup first</button>\n                <button type=\"button\" class=\"s34-btn s34-danger\" data-pv=\"all\">Delete all steamy34 data</button>\n            </div>\n            <div class=\"s34-privacy-note\">",
        replace: "                <span class=\"s34-privacy-total\"></span>\n            </div>\n            <div class=\"s34-privacy-list\"></div>\n            <div class=\"s34-privacy-actions\">\n                <button type=\"button\" class=\"s34-btn\" data-pv=\"notes\">✎ Your notes</button>\n                <button type=\"button\" class=\"s34-btn\" data-pv=\"export\">⬇ Export a backup first</button>\n                <button type=\"button\" class=\"s34-btn s34-danger\" data-pv=\"all\">Delete all steamy34 data</button>\n            </div>\n            <div class=\"s34-privacy-note\">",
    },
    {
        file: "features/sync-code.js",
        find: "                or open the Tampermonkey dashboard → steamy34 → <i>Storage</i> tab.\n                Downloaded files are normal files in your downloads folder – steamy34 never touches them.\n            </div>`;\n\n    const list = wrap.querySelector('.s34-privacy-list');\n\n    function render() {\n        list.replaceChildren();",
        replace: "                or open the Tampermonkey dashboard → steamy34 → <i>Storage</i> tab.\n                Downloaded files are normal files in your downloads folder – steamy34 never touches them.\n            </div>`;\n\n    // Extras: how old is the last backup? (one line, no extra import cycle)\n    const backupEl = wrap.querySelector('.s34-privacy-backup');\n    if (backupEl) {\n        const t = lastBackupAt();\n        const days = t ? Math.floor((Date.now() - t) / 86400000) : 0;\n        backupEl.innerHTML = t\n            ? `Last backup: <b>${new Date(t).toLocaleDateString()}</b>${days ? ` (${days} day${days === 1 ? '' : 's'} ago)` : ' (today)'} – it is the only copy of your notes, collections and marks.`\n            : 'No backup yet – your notes, collections and marks live only on this device. The button below writes one file.';\n    }\n\n    // The notes list is an extra (features/extras.js) – no dead button when off\n    const notesBtn = wrap.querySelector('[data-pv=\"notes\"]');\n    if (notesBtn && CONFIG.extras === false) notesBtn.hidden = true;\n\n    const list = wrap.querySelector('.s34-privacy-list');\n\n    function render() {\n        list.replaceChildren();",
    },
    {
        file: "features/sync-code.js",
        find: "    wrap.addEventListener('click', e => {\n        const act = e.target.closest('[data-pv]');\n        if (!act) return;\n        if (act.dataset.pv === 'export') exportBackup();\n        else if (act.dataset.pv === 'all') {\n            if (!confirm('Delete ALL steamy34 data from this computer?\\n\\nSettings, saved & recent searches, favourite tags, ' +\n                         'downloaded / viewed marks and everything else listed here will be gone. This can\\'t be undone.\\n\\n' +\n                         'Your blacklist (kept by rule34.xxx) and your downloaded files are not touched.')) return;",
        replace: "    wrap.addEventListener('click', e => {\n        const act = e.target.closest('[data-pv]');\n        if (!act) return;\n        if (act.dataset.pv === 'export') exportBackup();\n        else if (act.dataset.pv === 'notes') document.dispatchEvent(new CustomEvent('s34-open-notes'));\n        else if (act.dataset.pv === 'all') {\n            if (!confirm('Delete ALL steamy34 data from this computer?\\n\\nSettings, saved & recent searches, favourite tags, ' +\n                         'downloaded / viewed marks and everything else listed here will be gone. This can\\'t be undone.\\n\\n' +\n                         'Your blacklist (kept by rule34.xxx) and your downloaded files are not touched.')) return;",
    },
    // ---- Extras: features/download.js (5 Haken)
    {
        file: "features/download.js",
        find: "\n\n// (Beta 3.9.2) opts.artist: with \"A subfolder per artist\", files go into folder / artist /\nexport async function saveUrlAs(url, filename, referer, opts = {}) {\n    const video = /\\.(mp4|webm|mkv|mov)(\\?|$)/i.test(url);\n    const timeout = video ? DL_BIG_TIMEOUT_MS : DL_TIMEOUT_MS;\n    if (folderAsk) await folderAsk;   // (the question asked at the click)\n    const folder = await getFolderHandle().catch(() => null);",
        replace: "\n\n// (Beta 3.9.2) opts.artist: with \"A subfolder per artist\", files go into folder / artist /\nexport async function saveUrlAs(url, filename, referer, opts = {}) {\n    dupSkipped = false;\n    const video = /\\.(mp4|webm|mkv|mov)(\\?|$)/i.test(url);\n    const timeout = video ? DL_BIG_TIMEOUT_MS : DL_TIMEOUT_MS;\n    if (folderAsk) await folderAsk;   // (the question asked at the click)\n    const folder = await getFolderHandle().catch(() => null);",
    },
    {
        file: "features/download.js",
        find: "        // Ask now, while the key press still counts\n        if (await folderAllowed(folder, true)) {\n            const blob = await fetchBlob(url, referer, timeout, opts.onProgress);\n            if (!blob) return false;\n            try {\n                let dir = folder;\n                if (CONFIG.dlArtistFolders) {\n                    const sub = String(opts.artist || 'unknown artist').replace(/_/g, ' ').replace(/[\\\\/:*?\"<>|]+/g, ' ').replace(/\\s+/g, ' ').trim().slice(0, 80) || 'unknown artist';\n                    dir = await folder.getDirectoryHandle(sub, { create: true });\n                }\n                const name = await writeToFolder(dir, filename, blob);\n                console.log('[steamy34] Saved into folder \"' + folder.name + '\":', name);\n                return true;\n            } catch (e) {\n                console.error('[steamy34] Writing into the folder failed:', e);",
        replace: "        // Ask now, while the key press still counts\n        if (await folderAllowed(folder, true)) {\n            const blob = await fetchBlob(url, referer, timeout, opts.onProgress);\n            if (!blob) return false;\n            const dup = await duplicateOk(opts.postId, blob);\n            if (!dup) return false;\n            try {\n                let dir = folder;\n                if (CONFIG.dlArtistFolders) {\n                    const sub = String(opts.artist || 'unknown artist').replace(/_/g, ' ').replace(/[\\\\/:*?\"<>|]+/g, ' ').replace(/\\s+/g, ' ').trim().slice(0, 80) || 'unknown artist';\n                    dir = await folder.getDirectoryHandle(sub, { create: true });\n                }\n                const name = await writeToFolder(dir, filename, blob);\n                if (dup.hash) rememberHash(opts.postId, dup.hash, blob.size);\n                console.log('[steamy34] Saved into folder \"' + folder.name + '\":', name);\n                return true;\n            } catch (e) {\n                console.error('[steamy34] Writing into the folder failed:', e);",
    },
    {
        file: "features/download.js",
        find: "                folderAllowed(folder, true).then(ok => showToast(ok ? 'Folder allowed – the next downloads go into \"' + folder.name + '\".' : 'Not allowed – downloads keep going to Downloads.'));\n            }, 15000);\n        }\n    }\n    return saveViaBlob(url, filename, referer, timeout, opts.onProgress).then(ok => {\n        if (ok || typeof GM_download !== 'function') return ok;\n        console.log('[steamy34] Trying Tampermonkey\\'s downloader instead…');\n        if (opts.onProgress) opts.onProgress(-1);\n        return saveViaDownloader(url, filename, referer);",
        replace: "                folderAllowed(folder, true).then(ok => showToast(ok ? 'Folder allowed – the next downloads go into \"' + folder.name + '\".' : 'Not allowed – downloads keep going to Downloads.'));\n            }, 15000);\n        }\n    }\n    return saveViaBlob(url, filename, referer, timeout, opts.onProgress, opts.postId).then(ok => {\n        // 'skip' = im Doppel-Dialog abgebrochen: kein zweiter Weg darf speichern.\n        if (ok === 'skip') return false;\n        if (ok || typeof GM_download !== 'function') return ok;\n        console.log('[steamy34] Trying Tampermonkey\\'s downloader instead…');\n        if (opts.onProgress) opts.onProgress(-1);\n        return saveViaDownloader(url, filename, referer);",
    },
    {
        file: "features/download.js",
        find: "    });\n}\n\n\n// Load the whole file, then save it under our name (into Downloads)\nfunction saveViaBlob(url, filename, referer, timeout, onProgress) {\n    return fetchBlob(url, referer, timeout, onProgress).then(blob => {\n        if (!blob) return false;\n        try {\n            saveBlob(blob, filename);\n            return true;\n        } catch (e) {\n            console.error('[steamy34] Saving the file failed:', e);\n            return false;",
        replace: "    });\n}\n\n\n// Doppel-Schutz: gleicher Inhalt schon unter einer anderen Nummer?\n// Gibt {hash, other} zurück – null, wenn der Nutzer abbricht.\nlet dupSkipped = false;\nexport function dupWasSkipped() { return dupSkipped; }\n\nasync function duplicateOk(postId, blob) {\n    dupSkipped = false;\n    const dup = await checkDuplicate(postId, blob);\n    if (dup.other && !(await confirmDuplicate(dup.other))) {\n        dupSkipped = true;\n        showToast('Not saved – you already have this file as post #' + dup.other + '.');\n        return null;\n    }\n    return dup;\n}\n\n\n// Load the whole file, then save it under our name (into Downloads)\nfunction saveViaBlob(url, filename, referer, timeout, onProgress, postId) {\n    return fetchBlob(url, referer, timeout, onProgress).then(async blob => {\n        if (!blob) return false;\n        const dup = await duplicateOk(postId, blob);\n        if (!dup) return 'skip';\n        try {\n            saveBlob(blob, filename);\n            if (dup.hash) rememberHash(postId, dup.hash, blob.size);\n            return true;\n        } catch (e) {\n            console.error('[steamy34] Saving the file failed:', e);\n            return false;",
    },
    {
        file: "features/download.js",
        find: "        dlBusy.set(busyKey, p);\n        showDlBusy(busyKey);\n    };\n    let ok = false;\n    try { ok = await saveUrlAs(url, filename, location.href, { artist: ((historyInfo.tags || {}).artist || [])[0], onProgress }); }\n    finally { dlBusy.delete(busyKey); showDlBusy(busyKey); }\n    if (ok) {\n        rememberDownload(id, historyInfo);\n        if (!CONFIG.trackDownloads) showToast('Downloaded ✓');\n        console.log('[steamy34] Download complete:', filename);\n    } else {\n        showToast('Download failed – the server didn\\'t answer in time or refused it. Try again in a moment.',\n                  'Retry', () => downloadOriginal(url, historyInfo.tags, id, true, size, historyInfo.thumb), 12000);\n    }",
        replace: "        dlBusy.set(busyKey, p);\n        showDlBusy(busyKey);\n    };\n    let ok = false;\n    try { ok = await saveUrlAs(url, filename, location.href, { artist: ((historyInfo.tags || {}).artist || [])[0], onProgress, postId: id }); }\n    finally { dlBusy.delete(busyKey); showDlBusy(busyKey); }\n    if (ok) {\n        rememberDownload(id, historyInfo);\n        if (!CONFIG.trackDownloads) showToast('Downloaded ✓');\n        console.log('[steamy34] Download complete:', filename);\n    } else if (dupWasSkipped()) {\n        // duplicateOk already said why – no second, wrong error\n    } else {\n        showToast('Download failed – the server didn\\'t answer in time or refused it. Try again in a moment.',\n                  'Retry', () => downloadOriginal(url, historyInfo.tags, id, true, size, historyInfo.thumb), 12000);\n    }",
    },
    // ---- Extras: init.js (2 Haken)
    {
        file: "init.js",
        find: "import { mount as mountDocs } from './pages/docs.js';\nimport { mount as mountTagCounts } from './features/tag-counts.js';\nimport { mount as mountTagSort } from './features/tag-sort.js';\nimport { mount as mountPopup } from './ui/popup.js';\n\n// ---------------------------------------------------------------------------\n//  Startcode der Module (Original: fester Code im IIFE-Rumpf)\n// ---------------------------------------------------------------------------",
        replace: "import { mount as mountDocs } from './pages/docs.js';\nimport { mount as mountTagCounts } from './features/tag-counts.js';\nimport { mount as mountTagSort } from './features/tag-sort.js';\nimport { mount as mountPopup } from './ui/popup.js';\nimport { mount as mountExtras } from './features/extras.js';\n\n// ---------------------------------------------------------------------------\n//  Startcode der Module (Original: fester Code im IIFE-Rumpf)\n// ---------------------------------------------------------------------------",
    },
    {
        file: "init.js",
        find: "mountDocs();\nmountTagCounts();\nmountTagSort();\nmountPopup();\n\n\nonReady(() => {\n    if (isPostView && CONFIG.showDownloadButton) addDownloadButton();",
        replace: "mountDocs();\nmountTagCounts();\nmountTagSort();\nmountPopup();\nmountExtras();   // Bibliothek-Check, Notizen-Fenster, Backup-Wächter (CONFIG.extras)\n\n\nonReady(() => {\n    if (isPostView && CONFIG.showDownloadButton) addDownloadButton();",
    },

];
