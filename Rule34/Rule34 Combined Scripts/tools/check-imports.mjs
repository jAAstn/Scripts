// Prüft für jedes src/-Modul: Wird ein Identifier aus einem ANDEREN Modul
// verwendet, ohne importiert zu sein? Kommentare, String-Literale und
// Objekt-Key-Definitionen werden entfernt, um False-Positives zu vermeiden.
// Lauf: node tools/check-imports.mjs
import fs from 'node:fs';

const EXPORTS = {
    'core.js': ['CONSTANTS', 'DEFAULT_CONFIG', 'getRoute', 'getPerPage', 'safeStorageGet', 'safeStorageSet', 'readJson', 'CONFIG', 'AD_SELECTORS', 'AD_MARKERS', 'observers', 'debounce', 'sleep', 'isTyping', 'gmRequest', 'buildApiUrl', 'API_KEY_NAME', 'USER_ID_NAME', 'REMINDER_KEY', 'FAV_GALLERY_EVENT'],
    'version.js': ['VERSION'],
    'parser.js': ['normalizeTag', 'wildcardToRegex', 'tokenizeRule', 'parseRuleLine', 'astToText', 'walkTokens', 'compileAst', 'v2ToAst', 'parseRulesInput', 'compileRules', 'anyRuleMatches'],
    'tag-hider.js': ['TAG'],
    'api.js': ['handleOptionsPage', 'checkApiKey', 'restoreDeletedPost', 'parseApiKeyInput', 'getStoredCredentials', 'getStoredCredentialsSync', 'saveApiCredentials', 'removeApiCredentials', 'validateCredentials'],
    'features.js': ['setupFavoriteOnHover', 'setupCollapsibleHeader', 'dedupeContexts', 'hideBlacklisted', 'removeAnnoyances', 'cleanupFavoritesArtifacts', 'fixPaginatorLinks', 'removePidParameter', 'setNativeLazyLoading', 'hideEmptyThumbSpans', 'removeThumbTitle', 'removeDuplicateThumbnails', 'updateFavicon', 'updatePageIndicator', 'markFavoritedThumbs'],
    'sidebar.js': ['setupSidebarIntegration', 'refreshBlacklistedSidebar'],
    'panel.js': ['setupControlPanel'],
    'overlay.js': ['setupThumbOverlay'],
    'infinite-scroll.js': ['setupInfiniteScroll', 'backoffDelay', 'createTrailingThrottle', 'fetchPageWithTimeout', 'getThumbId', 'parseThumbs', 'classifyLoadResult', 'filterNewEntries', 'parkBlock', 'unparkBlock'],
    'css.js': ['TAG_CSS', 'HEADER_CSS', 'PAGE_INDICATOR_CSS', 'BLACKLIST_CSS', 'PANEL_CSS', 'API_MODAL_CSS', 'OVERLAY_CSS', 'INFINITE_SCROLL_CSS', 'CLOUDFLARE_CSS', 'PERF_WATCH_CSS', 'FASTVIEW_CSS', 'STATS_CSS'],
    'tuning.js': ['TUNING_KEY', 'TUNING_DEFAULTS', 'TUNING_LIMITS', 'normalizeTuning', 'loadTuning', 'saveTuning'],
    'stats.js': ['VIEWED_KEY', 'DOWNLOADED_KEY', 'UNSEEN_KEY', 'STATS_REV_KEY', 'STATS_LIMIT', 'touchedNow', 'resetStatsCache', 'loadViewed', 'loadDownloaded', 'getUnseen', 'isViewed', 'isDownloaded', 'isSeen', 'saveViewed', 'flushStats', 'rememberView', 'rememberDownload', 'setViewed', 'thumbPostId', 'markThumbs', 'trackCurrentPost', 'setupStatsTracking'],
    'fastview.js': ['setupFastView', 'preferWimgForImages'],
    'page-queue.js': ['REQUEST_TIMEOUT_MS', 'BG_PER_MINUTE', 'CF_PAUSE_MS', 'CF_SLOW_MS', 'CF_FRAME_MS', 'PAGE_KINDS', 'isCloudflareCheck', 'requestHtml', 'fetchPageWithTimeout', 'loadViaFrame', 'PageQueue', 'getPageQueue', 'loadPage', 'isCloudflarePaused', 'markCloudflarePassed'],
    'cloudflare.js': ['setupCloudflareUi', 'showCloudflarePill', 'hideCloudflarePill', 'cloudflareInline', 'cloudflarePassed', 'openCloudflarePanel'],
    'saved-searches.js': ['normalizeSearchUrl', 'parseSavedSearches', 'labelForSavedSearch', 'currentSearchUrl', 'getSavedSearches', 'notifySavedSearchesChanged', 'isSearchSaved', 'saveSearch', 'removeSavedSearch', 'saveCurrentSearch'],
    'support.js': ['HEALTH_LIMITS', 'evaluateHealth', 'setupPerformanceWatch'],
    'fav-core.js': ['DB_NAME', 'STORE_NAME', 'CACHE_VERSION', 'PageType', 'getPageType', 'state', 'getIdFromUrl', 'getPostIdFromLink', 'getImageId', 'getThumbImgId', 'parseStoredJson', 'parseFavoriteCount', 'favoritePageCountFromPid', 'indexOfCachedId', 'normalizeCacheImages'],
    'fav-storage.js': ['openDB', 'idbSet', 'idbGet', 'idbDelete', 'loadAllImagesFromIndexedDB', 'saveAllImagesToIndexedDB', 'savePartialScan', 'loadPartialScan', 'clearPartialScan', 'collectStorageSnapshot', 'restoreStorageSnapshot', 'loadSavedData', 'loadSavedUserId', 'getStoredQueue', 'getRemovalQueue', 'clearRemovalQueue', 'addToRemovalQueue', 'removeFromRemovalQueue', 'getAdditionalQueue', 'clearAdditionalQueue', 'addToAdditionalQueue', 'removeFromAdditionalQueue', 'saveQueuesDebounced'],
    'fav-api.js': ['RequestError', 'AbortError', 'RateLimiter', 'pageRequestLimiter', 'metadataRequestLimiter', 'isRetryableStatus', 'isRetryableError', 'isAbortError', 'parseRetryAfter', 'getRetryDelayMs', 'getFavoritesCount', 'addFavorite', 'removeFavorite', 'fetchFavoritesPage', 'API_CONFIG', 'buildOfficialPostUrl', 'pickPostMetadata', 'selectEnrichmentCandidates', 'fetchPostMetadata', 'enrichPostMetadata'],
    'fav-drive.js': ['DRIVE_SCOPE', 'DRIVE_CLIENT_ID_KEY', 'normalizeClientId', 'loadDriveClientId', 'saveDriveClientId', 'buildExportFileName', 'loadGoogleIdentity', 'preloadGoogleIdentity', 'requestDriveToken', 'listDriveExports', 'downloadDriveExport', 'uploadDriveExport', 'normalizeExportName'],
    'fav-highlight.js': ['highlightFavs', 'refreshFavoriteHighlights'],
    'fav-ui.js': ['displayScanStatus', 'getFilteredResults', 'applyCurrentFiltersAndRender', 'renderResultsToGalleryChunked', 'createHeaderUI', 'refreshCacheInfo', 'updateNewButtonState', 'openExportDialog', 'openImportDialog', 'importFavoritesData', 'toggleCachePanel'],
    'fav-scan.js': ['extractImagesAndTags', 'sortScanResultsByPage', 'setScanInProgress', 'resetScanStatus', 'markScanIncomplete', 'retryFailedPages', 'scan', 'cancelScan', 'applyAutoScanSetting', 'initAutoScan', 'setupFavoritesEnhancer', 'refreshFavoritesRoute', 'setAutoScanInterval', 'getAutoScanInterval'],
};

const files = Object.keys(EXPORTS);
let problems = 0;

for (const f of files) {
    let code = fs.readFileSync('src/' + f, 'utf8');
    // 1) Kommentare entfernen
    code = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
    // 2) String-Literale (single/double quote) entfernen – enthalten keinen Code
    code = code.replace(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g, '""');
    // 3) Objekt-Key-Definitionen entfernen (z.B. "hideBlacklisted: true" → " true")
    code = code.replace(/\b[A-Za-z_$][\w$]*\s*:/g, '');

    const imported = new Set(
        [...code.matchAll(/import\s*\{([^}]+)\}\s*from/g)]
            .flatMap(m => m[1].split(',').map(x => x.trim().split(/\s+as\s+/)[0].trim()))
    );
    const definedLocally = new Set(
        [...code.matchAll(/(?:const|function|let|var)\s+([A-Za-z_$][\w$]*)/g)]
            .map(m => m[1])
    );

    for (const [other, names] of Object.entries(EXPORTS)) {
        if (other === f) continue;
        for (const name of names) {
            if (definedLocally.has(name) || imported.has(name)) continue;
            if (new RegExp('\\b' + name + '\\b').test(code)) {
                console.log(`FEHLT: ${f} verwendet "${name}" (aus ${other}), aber importiert es nicht`);
                problems++;
            }
        }
    }
}

console.log(problems === 0 ? 'ALLE IMPORTS VOLLSTÄNDIG' : problems + ' fehlende Imports!');
process.exit(problems === 0 ? 0 : 1);
