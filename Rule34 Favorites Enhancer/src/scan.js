// scan.js – Extraktion, Scan-Orchestrierung, init() und Entry-Points.
// Entry-Modul des Builds: importiert alles und startet das Script.
import { state, PageType, pageType, getIdFromUrl, getPostIdFromLink, getImageId } from './core.js';
import {
  loadSavedData, loadSavedUserId, loadAllImagesFromIndexedDB, saveAllImagesToIndexedDB,
  getRemovalQueue, clearRemovalQueue, clearAdditionalQueue, addToRemovalQueue, removeFromAdditionalQueue,
} from './storage.js';
import { getFavoritesCount, fetchFavoritesPage } from './api.js';
import { createHeaderUI, displayScanStatus, applyCurrentFiltersAndRender, updateNewButtonState, refreshCacheInfo } from './ui.js';
import { highlightFavs } from './highlight.js';

// ── Extraction ──────────────────────────────────────────────────────────────
export function extractImagesAndTags(doc, loadedImgs, pageNumber = null) {
  const postScores = new Map();

  if (loadedImgs) {
    state.images = loadedImgs;
  } else {
    doc.querySelectorAll('script').forEach(script => {
      if (!script.textContent.includes('score:')) return;
      // Scores können negativ sein (Downvotes) – daher -?\d+ statt \d+.
      const re = /posts\[(\d+)\]\s*=\s*{[\s\S]*?score:\s*['"](-?\d+)['"]/g;
      let m;
      while ((m = re.exec(script.textContent)) !== null) postScores.set(m[1], m[2]);
    });
    state.images = doc.querySelectorAll('.thumb img[src]');
  }

  state.images.forEach(image => {
    const imageId = getImageId(image); // nur EINMAL pro Bild berechnen (vorher 2×)
    if (!imageId) return;

    if (!loadedImgs) {
      if (pageNumber !== null) image.__r34Page = pageNumber;
      image.score = postScores.get(imageId) || null;
      if (!state.allImageIds.has(imageId)) {
        state.allImageIds.add(imageId);
        state.allImages.push(image);
      }
    }

    // Einheitlicher Post-Aufbau: DOM-<img> haben kein .link-Property → der
    // Fallback greift; gecachte Objekte (loadedImgs) tragen ihren Link bereits.
    const post = {
      link:  (loadedImgs && image.link) || `index.php?page=post&s=view&id=${imageId}`,
      src:   image.src,
      id:    imageId,
      score: image.score,
      page:  pageNumber
    };
    if (!state.resultIds.has(post.id)) {
      state.resultIds.add(post.id);
      state.results.push(post);
    }
  });

  if (!loadedImgs && state.images.length) {
    state.lastImageId = getImageId(state.images[state.images.length - 1]);
  }
}
export function sortScanResultsByPage() {
  const pageOf = value => Number.isFinite(value?.__r34Page) ? value.__r34Page : Number.MAX_SAFE_INTEGER;
  const resultPageOf = value => Number.isFinite(value?.page) ? value.page : Number.MAX_SAFE_INTEGER;
  state.allImages.sort((a, b) => pageOf(a) - pageOf(b));
  state.results.sort((a, b) => resultPageOf(a) - resultPageOf(b));
  if (state.allImages.length) state.lastImageId = getImageId(state.allImages[state.allImages.length - 1]);
}

// ── Scan Entry Points ───────────────────────────────────────────────────────
export function setScanInProgress(value) {
  state.scanInProgress = value;
  if (state.searchButton) {
    state.searchButton.disabled = value;
    state.searchButton.style.opacity = value ? '0.6' : '1';
    state.searchButton.style.cursor = value ? 'wait' : 'pointer';
  }
}
export function resetScanStatus() {
  state.scanIncomplete = false;
  state.failedScanPages = new Set();
  updateRetryButtonVisibility();
}
export function markScanIncomplete(page, error) {
  state.scanIncomplete = true;
  state.failedScanPages.add(page);
  console.error(`Scan page ${page} incomplete:`, error || 'page could not be loaded');
}
function updateRetryButtonVisibility() {
  if (state.retryButton) {
    state.retryButton.style.display =
      (state.scanIncomplete && state.failedScanPages.size > 0) ? 'inline-block' : 'none';
  }
}

// Lädt nur die fehlgeschlagenen Scan-Seiten erneut nach (statt den ganzen
// Scan neu zu starten) und merged die Ergebnisse in die bestehende Galerie.
export async function retryFailedPages() {
  if (state.scanInProgress) return;
  const failedPages = [...state.failedScanPages];
  if (failedPages.length === 0) return;

  setScanInProgress(true);
  try {
    let done = 0;
    for (const page of failedPages) {
      try {
        const doc = await fetchFavoritesPage(page);
        if (!doc) {
          markScanIncomplete(page); // bleibt fehlgeschlagen
        } else {
          extractImagesAndTags(doc, undefined, page);
          state.failedScanPages.delete(page);
        }
      } catch (err) {
        markScanIncomplete(page, err);
      }
      done++;
      displayScanStatus(`retrying: ${done} / ${failedPages.length}`);
    }

    // Nur wenn alle Seiten erfolgreich waren, gilt der Scan als vollständig.
    state.scanIncomplete = state.failedScanPages.size > 0;
    sortScanResultsByPage();
    await finishScanAndDisplay();
  } finally {
    // try/finally: der Search-Button darf bei einem Render-/Save-Fehler
    // nicht für immer disabled bleiben.
    setScanInProgress(false);
  }
}
export async function scan() {
  if (state.scanInProgress) return;

  if (state.needScan && !Number.isFinite(state.actualFavCount)) {
    displayScanStatus('favorites count unavailable');
    return;
  }

  setScanInProgress(true);
  resetScanStatus();
  state.results = [];
  state.resultIds = new Set();

  try {
    if (state.needScan) {
      if (state.fullScan) {
        state.allImages = [];
        state.allImageIds = new Set();
        state.appendLoadedSave = false;
      }
      if (state.fullScan) await searchAllPages();
      else await searchNewPages();
    } else {
      await loadAllPages();
    }
  } catch (e) {
    state.scanIncomplete = true;
    displayScanStatus('scan failed');
    console.error('Scan failed:', e);
  } finally {
    updateRetryButtonVisibility();
    setScanInProgress(false);
  }
}
async function loadAllPages() {
  state.results = [];
  state.resultIds = new Set();
  extractImagesAndTags(false, state.loadedImages);
  await finishScanAndDisplay();
}
// Gemeinsame Fetch-Schleife für Voll- und Teil-Scan. Die Rate-/Concurrency-
// Steuerung übernimmt der zentrale pageRequestLimiter (api.js) – hier bleibt
// nur noch die Extraktion + Status-Logik. Liefert totalPages zurück.

async function pagedFetch({ startPage = 0, maxPages = Infinity, statusSuffix = '' } = {}) {
  const totalPages = Math.min(maxPages, Math.ceil((Number(state.actualFavCount) || 0) / 50));
  let loadedCount  = Math.max(0, startPage);

  const pages = [];
  for (let page = Math.max(0, startPage); page < totalPages; page++) pages.push(page);

  await Promise.all(pages.map(async (page) => {
    try {
      const doc = await fetchFavoritesPage(page);
      if (!doc) {
        markScanIncomplete(page);
        return;
      }
      extractImagesAndTags(doc, undefined, page);
      if (state.images && state.images.length > 0) loadedCount++;
      displayScanStatus(`scanning: ${loadedCount} / ${totalPages}${statusSuffix}`);
    } catch (err) {
      markScanIncomplete(page, err);
    }
  }));
  return totalPages;
}
async function searchAllPages(startPage = 0) {
  if (startPage === 0) {
    state.allImages = [];
    state.allImageIds = new Set();
    state.results = [];
    state.resultIds = new Set();
    state.appendLoadedSave = false;
  }
  await pagedFetch({ startPage, statusSuffix: '  (full)' });
  sortScanResultsByPage();
  await finishScanAndDisplay();
}
async function searchNewPages() {
  state.allImages = [];
  state.results = [];
  state.allImageIds = new Set();
  state.resultIds = new Set();
  const totalPages = await pagedFetch({ maxPages: 10 });
  sortScanResultsByPage();
  const lastResultId = state.lastImageId;
  const indexToDelete = state.loadedImages.findIndex(item => getPostIdFromLink(item.link) === lastResultId);
  if (indexToDelete !== -1) {
    state.loadedImages.splice(0, indexToDelete + 1);
    extractImagesAndTags(false, state.loadedImages);
    state.appendLoadedSave = true;
    await finishScanAndDisplay();
  } else if (totalPages <= 10) {
    // The first pass covered every page, but the cached tail was not
    // found. Rebuild from page 0 instead of displaying a partial list.
    resetScanStatus();
    await searchAllPages(0);
  } else {
    await searchAllPages(10);
  }
}

// ── finishScanAndDisplay ────────────────────────────────────────────────────
async function finishScanAndDisplay() {
  if (state.needScan && !state.scanIncomplete) {
    try {
      // Diff-Modus (4a): VOR dem Überschreiben des Caches bestimmen, welche
      // IDs neu sind. Bei Incremental-Scans sind das die frisch gefetchten
      // Seiten, bei Voll-Scans der Unterschied zum alten Cache-Stand.
      if (state.appendLoadedSave) {
        state.newSinceLastScan = new Set(state.allImages.map(img => String(getImageId(img))).filter(Boolean));
      } else {
        const oldIds = new Set((state.loadedImages || []).map(img => String(img.id)));
        state.newSinceLastScan = new Set(state.results.map(p => String(p.id)).filter(id => !oldIds.has(id)));
      }
      await saveAllImagesToIndexedDB();
      localStorage.setItem('prevFavCount', JSON.stringify(state.actualFavCount));
      localStorage.setItem('userId', JSON.stringify(state.userId));
      clearRemovalQueue();
      clearAdditionalQueue();
    } catch {
      displayScanStatus('scan saved failed');
    }
  } else if (state.scanIncomplete) {
    displayScanStatus(`scan incomplete (${state.failedScanPages.size} page(s) failed)`);
  }
  updateRetryButtonVisibility();
  // Basisliste für die "Original"-Sortierung merken (Reihenfolge des Scans).
  state.baseResults = [...state.results];
  updateNewButtonState();
  refreshCacheInfo();
  applyCurrentFiltersAndRender();
}

// ── Visibility / Tab-Wechsel ────────────────────────────────────────────────
async function fastCheckForScanIsNeeded() {
  const savedUserId = loadSavedUserId();
  if (!savedUserId) return false;
  // String-Normalisierung: gespeicherte IDs können Number vs. String sein.
  if (String(getIdFromUrl()) !== String(savedUserId)) {
    return document.getElementById('progress')?.textContent !== 'new user';
  }
  const favCount = await getFavoritesCount(state.userId);
  if (!Number.isFinite(favCount)) return false;
  const haveNew = favCount !== state.favCountOnLastUpdate;
  if (haveNew && Number.isFinite(state.favCountOnLastUpdate)) {
    state.favCountOnLastUpdate = favCount;
    return true;
  }
  return false;
}

// Throttle + In-Flight-Guard: vorher hat jeder Tab-Wechsel einen Profil-Fetch
// ausgelöst, auch schnelles Hin-und-Her-Schalten. Jetzt max. 1 Check / 12s
// und nie zwei gleichzeitig (api.js cachet den Count zusätzlich 5s).
const VISIBILITY_CHECK_MIN_INTERVAL_MS = 12000;
let lastVisibilityCheckAt = 0;
let visibilityCheckInFlight = null;

function switchedToFavPage() {
  const now = Date.now();
  if (visibilityCheckInFlight) return;
  if (now - lastVisibilityCheckAt < VISIBILITY_CHECK_MIN_INTERVAL_MS) return;
  lastVisibilityCheckAt = now;

  visibilityCheckInFlight = fastCheckForScanIsNeeded()
    .then(result => { if (result) location.reload(); })
    .catch(err => console.error('Visibility-Check fehlgeschlagen:', err))
    .finally(() => { visibilityCheckInFlight = null; });
}
function visibilityChangeHandler() {
  if (document.visibilityState === 'visible') switchedToFavPage();
}

// ── Auto-Scan (1b): zeitgesteuertes Hintergrund-Polling ─────────────────────
// Nutzt dieselbe fastCheckForScanIsNeeded()-Routine wie der Tab-Wechsel-Check,
// macht bei neuen Favoriten aber einen Incremental-Scan (searchNewPages) statt
// eines Reloads. scanInProgress-Guard verhindert Überlagerung mit einem
// laufenden manuellen Scan. Intervall in localStorage 'autoScan':
// 'off' | '5min' | '15min' (wird über das Cache-Panel in ui.js gesetzt).
const AUTO_SCAN_INTERVALS = { '5min': 5 * 60 * 1000, '15min': 15 * 60 * 1000 };

async function autoScanCheck() {
  if (document.visibilityState !== 'visible') return;
  if (state.scanInProgress) return;
  try {
    const hasNew = await fastCheckForScanIsNeeded();
    if (hasNew && !state.scanInProgress) {
      state.needScan = true;
      state.fullScan = false;
      await searchNewPages();
    }
  } catch (err) {
    console.error('Auto-Scan fehlgeschlagen:', err);
  }
}

export function applyAutoScanSetting() {
  if (state.autoScanTimer) { clearInterval(state.autoScanTimer); state.autoScanTimer = null; }
  const ms = AUTO_SCAN_INTERVALS[state.autoScanInterval];
  if (ms) state.autoScanTimer = setInterval(autoScanCheck, ms);
}

export function initAutoScan() {
  const saved = localStorage.getItem('autoScan');
  state.autoScanInterval = (saved && AUTO_SCAN_INTERVALS[saved.replace(/"/g, '')]) ? saved.replace(/"/g, '') : 'off';
  applyAutoScanSetting();
}

// ── init ────────────────────────────────────────────────────────────────────
async function init() {
  createHeaderUI();
  initAutoScan();
  document.addEventListener('click', function (e) {
    const target = e.target.closest('a');
    if (target?.getAttribute('onclick')?.includes('favorites&s=delete')) {
      const m = target.getAttribute('onclick').match(/id=(\d+)/);
      if (m) { removeFromAdditionalQueue(m[1]); addToRemovalQueue(m[1]); }
    }
  }, true);
  document.addEventListener('visibilitychange', visibilityChangeHandler);
  try {
    const favoritesCount = await getFavoritesCount(state.userId);
    if (!Number.isFinite(favoritesCount) || favoritesCount < 0) {
      state.actualFavCount = null;
      state.needScan = true;
      state.fullScan = true;
      displayScanStatus('favorites count unavailable');
      return;
    }
    state.actualFavCount       = favoritesCount;
    state.favCountOnLastUpdate = favoritesCount;

    // Wir warten sauber mit einem Promise, bis loadAllImages fertig geladen und migriert hat
    const loadedImgs = await new Promise(resolve => loadAllImagesFromIndexedDB(resolve));

    const removalSet = new Set(getRemovalQueue());
    state.loadedImages = loadedImgs.filter(img => !removalSet.has(img.id));

    state.needScan = true;
    state.fullScan = true;

    if (state.prevUserId) {
      if (state.userId === state.prevUserId) {
        if (state.prevFavCount > 0 && state.loadedImages.length > 0) {
          state.fullScan = false;
          const loadedFirstId = state.loadedImages[0].id;

          async function getFirstIdCheck() {
            const pid = new URLSearchParams(window.location.search).get('pid');
            return (pid === '0' || pid === null)
              ? document
              : await fetchFavoritesPage(0);
          }

          const pageDoc = await getFirstIdCheck();
          const firstThumb = pageDoc?.querySelector('.thumb img');
          const actualFirstId = getPostIdFromLink(firstThumb?.parentElement?.href);
          if (!actualFirstId) {
            displayScanStatus('need scan');
            return;
          }
          if ((loadedFirstId !== actualFirstId && !state.fromBack) || (favoritesCount !== state.prevFavCount)) {
            displayScanStatus('scanned (new)');
            refreshCacheInfo();
          } else {
            state.needScan = false;
            state.allImages = state.loadedImages;
            state.allImageIds = new Set(state.loadedImages.map(img => img.id));
            displayScanStatus('scanned');
            refreshCacheInfo();
          }
        } else {
          displayScanStatus('need scan');
        }
      } else {
        displayScanStatus('new user');
      }
    } else {
      displayScanStatus('need scan');
    }
  } catch (e) {
    console.error("Fehler während der Initialisierung:", e);
  }
}

// ── Entry Points ────────────────────────────────────────────────────────────
if (pageType === PageType.FAVORITE_VIEW) {
  state.userId = getIdFromUrl();
  loadSavedData();
  highlightFavs();
  init();
} else if (pageType === PageType.POST_LIST) {
  highlightFavs();
} else if (pageType === PageType.POST_VIEW) {
  highlightFavs();
}