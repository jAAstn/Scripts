// ui.js – Header-UI, Status-Anzeige und Chunked-Gallery-Renderer.
// v4.29: Tag-Filter entfernt (Feld + Awesomplete + Tags im Cache) – geblieben
// sind Sortierung, Scan, Diff-Modus, Export/Import und Cache-Panel/Auto-Scan.
import { state, CACHE_VERSION, parseStoredJson } from './fav-core.js';
import { getRoute, FAV_GALLERY_EVENT } from './core.js';
import { idbGet, idbSet, idbDelete, getRemovalQueue, removeFromAdditionalQueue, addToRemovalQueue, removeFromRemovalQueue, collectStorageSnapshot, restoreStorageSnapshot, clearPartialScan } from './fav-storage.js';
import { addFavorite, removeFavorite } from './fav-api.js';
import { scan, retryFailedPages, applyAutoScanSetting, cancelScan } from './fav-scan.js';
import {
  listDriveExports,
  downloadDriveExport,
  uploadDriveExport,
  loadDriveClientId,
  saveDriveClientId,
  normalizeClientId,
  buildExportFileName,
  preloadGoogleIdentity,
} from './fav-drive.js';

export function displayScanStatus(text) {
  const el = document.getElementById('progress');
  if (el) el.textContent = text;
}

// ── Filter-Pipeline (4a): Diff-Modus ────────────────────────────────────────
// Läuft über state.results; das Ergebnis wird gerendert. Sortierungen
// (Score/Random) mutieren state.results und werden danach erneut gefiltert.
export function getFilteredResults() {
  let items = state.results || [];
  if (state.showOnlyNew && state.newSinceLastScan.size > 0) {
    items = items.filter(post => state.newSinceLastScan.has(String(post.id)));
  }
  return items;
}

export function applyCurrentFiltersAndRender() {
  renderResultsToGalleryChunked(getFilteredResults());
}

// ── Button-Factory (dedupliziert die identischen Style-Blöcke) ──────────────
function createActionButton({ label, color = '#808080', hoverColor = null, marginRight = '10px', marginLeft = null, display = 'inline-block' }) {
  const btn = document.createElement('button');
  btn.textContent           = label;
  btn.style.color           = 'white';
  btn.style.backgroundColor = color;
  if (marginRight !== null) btn.style.marginRight = marginRight;
  if (marginLeft !== null)  btn.style.marginLeft  = marginLeft;
  btn.style.padding         = '5px 10px';
  btn.style.border          = '1px solid #ccc';
  btn.style.borderRadius    = '3px';
  btn.style.cursor          = 'pointer';
  btn.style.fontSize        = '30px';
  btn.style.display         = display;
  if (hoverColor) {
    btn.onmouseover = () => { btn.style.backgroundColor = hoverColor; };
    btn.onmouseout  = () => { btn.style.backgroundColor = color; };
  }
  return btn;
}

// Unbefangenes Fisher-Yates statt sort(() => 0.5 - Math.random()):
// das alte Vorgehen ist statistisch verzerrt und unnötig O(n log n).
function shuffleInPlace(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// Ein module-level IntersectionObserver statt einem pro Render-Aufruf:
// alter Observer wird vor jedem Re-Render disconnectet (Memory-Leak-Fix),
// am Listenende disconnectet er sich selbst.
let galleryObserver = null;

// Rendert Favoriten in die existierende rule34-Gallery (#content > div.image-list)
export function renderResultsToGalleryChunked(items = state.results, batchSize = 50) {
  // Die Enhancer-Galerie gehört nur auf die eigene Favoriten-Seite – auf
  // Suchlisten darf ein Import/Scan die Regel34-Ergebnisse nicht ersetzen.
  // Gleiche Routen-Erkennung wie Infinite Scroll/Panel (getRoute).
  if (!getRoute().isFavoritesView) return;
  const imageList = document.querySelector('#content > div.image-list');
  if (!imageList) return;

  if (galleryObserver) galleryObserver.disconnect();
  // Infinite Scroll darüber informieren, dass die Enhancer-Galerie die Liste
  // übernommen hat (stoppt das Nachladen für diese Seite, kein Doppel-Append).
  try { window.dispatchEvent(new CustomEvent(FAV_GALLERY_EVENT)); } catch { /* ignore */ }
  imageList.innerHTML = '';
  let index       = 0;
  let isRendering = false;

  const sentinel = document.createElement('div');
  sentinel.id           = 'lazy-sentinel';
  sentinel.style.height = '1px';
  sentinel.style.margin = '30px auto';
  imageList.appendChild(sentinel);

  function renderChunk() {
    if (isRendering) return;
    isRendering = true;

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < batchSize && index < items.length; i++, index++) {
      const post = items[index];

      const outerSpan = document.createElement('span');
      outerSpan.style.alignSelf        = 'flex-start';
      outerSpan.style.display          = 'grid';
      outerSpan.style.gridTemplateRows = 'auto 10px';
      // SKILL.md „Virtualize long lists": der Browser überspringt Layout/Paint
      // von Off-Screen-Items komplett (progressive Enhancement, ältere
      // Browser ignorieren es einfach).
      //outerSpan.style.contentVisibility    = 'auto';
      outerSpan.style.containIntrinsicSize = 'auto 240px';

      const thumb = document.createElement('span');
      thumb.className = 'thumb';

      const a = document.createElement('a');
      a.href    = post.link;
      a.id      = `p${post.id}`;
      a.onclick = function () { document.location = post.link; return false; };

      const img = document.createElement('img');
      img.src            = post.src;
      img.alt            = 'image_thumb';
      img.title          = `Score: ${post.score || 0}`;
      img.border         = '0';
      img.loading        = 'lazy';
      img.decoding       = 'async';
      img.referrerPolicy = 'no-referrer';

      a.appendChild(img);
      thumb.appendChild(a);

      const remove = document.createElement('a');
      remove.href    = '#';
      remove.onclick = async function () {
        // Remove per fetch ohne Seiten-Reload: Post direkt aus der Galerie
        // entfernen und Removal-Queue pflegen, damit er auch aus dem Cache
        // (IndexedDB) verschwindet.
        try {
          await removeFavorite(post.id);
          removeFromAdditionalQueue(post.id);
          addToRemovalQueue(post.id);
          // BUGFIX: Post auch aus state.results/resultIds entfernen – vorher
          // blieb er in der Liste und kam bei Score/Random-Sort oder Re-Render
          // wieder zurück. splice (statt filter) hält `items` konsistent,
          // wenn items === state.results während eines laufenden Renders.
          const idx = state.results.indexOf(post);
          if (idx !== -1) state.results.splice(idx, 1);
          state.resultIds.delete(post.id);
          outerSpan.remove();
          // Post für Undo merken (Server-Add möglich – verifizierter Endpoint).
          // Hinweis: nur die LETZTE Entfernung ist undo-bar (by design).
          state.lastRemoved = post;
          if (state.undoButton) state.undoButton.style.display = 'inline-block';
        } catch (e) {
          console.error('Remove failed:', e);
        }
        return false;
      };
      const removeText = document.createElement('b');
      removeText.textContent = 'Remove';
      remove.appendChild(removeText);

      outerSpan.appendChild(thumb);
      outerSpan.appendChild(document.createElement('br'));
      outerSpan.appendChild(remove);
      fragment.appendChild(outerSpan);
    }

    imageList.insertBefore(fragment, sentinel);
    isRendering = false;

    if (index >= items.length) { galleryObserver.disconnect(); sentinel.remove(); }
  }

  galleryObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !isRendering) renderChunk();
  });
  galleryObserver.observe(sentinel);
  renderChunk();
}

// Identisch zum Original: Score+Random Buttons, Search-Button und #progress
// werden per header.insertBefore(inputContainer, navbar.nextSibling) eingebaut.
export function createHeaderUI() {
  if (document.getElementById('r34-fav-toolbar')) return;
  const header = document.getElementById('header');
  const navbar = document.getElementById('navbar');
  if (!header || !navbar) return;

  const inputContainer = document.createElement('div');
  inputContainer.id = 'r34-fav-toolbar';
  inputContainer.style.marginTop    = '-50px';
  inputContainer.style.marginLeft   = '0px';
  inputContainer.style.marginBottom = '-5px';

  // Score + Random (createSortButtonsInline)
  const sortContainer = document.createElement('div');
  sortContainer.style.display     = 'inline-block';
  sortContainer.style.marginRight = '10px';
  sortContainer.style.marginLeft  = '37%';
  sortContainer.style.position    = 'sticky';

  [{ label: 'Original', value: 'original' }, { label: 'Score', value: 'score' }, { label: 'Random', value: 'random' }].forEach(sort => {
    const btn = createActionButton({ label: sort.label, marginRight: null, marginLeft: '5px' });
    btn.addEventListener('click', async () => {
      if (!state.results || state.results.length === 0) {
        // Direkter Zugriff auf IndexedDB statt LZString/LocalStorage
        const payload = await idbGet('allImagesPayload');

        if (payload && payload.images) {
          // Removal-Queue anwenden – sonst tauchen Posts aus dem Cache wieder
          // auf, die (auch in einem anderen Tab) entfernt wurden.
          const removed = new Set(getRemovalQueue());
          state.results   = payload.images.filter(img => img?.id && !removed.has(String(img.id)));
          state.resultIds = new Set(state.results.map(result => String(result.id)));
          state.baseResults = [...state.results]; // Cache-Reihenfolge = Original
        }

        if (!state.results || state.results.length === 0) {
          alert('Keine Ergebnisse. Bitte zuerst über Search-Button laden.');
          return;
        }
      }
      if (sort.value === 'score') {
        state.results.sort((a, b) => (parseInt(b.score, 10) || 0) - (parseInt(a.score, 10) || 0));
      } else if (sort.value === 'random') {
        shuffleInPlace(state.results);
      } else if (state.baseResults) {
        // Original = Reihenfolge des letzten Scans/Cache-Loads wiederherstellen.
        state.results = [...state.baseResults];
      }
      applyCurrentFiltersAndRender();
    });
    sortContainer.appendChild(btn);
  });

  // Search Button (createSearchButton)
  const searchBtn = createActionButton({ label: 'Search', color: '#e26c5e', hoverColor: '#c45a4b', marginLeft: '-5px' });
  state.searchButton = searchBtn;
  searchBtn.style.position = "sticky";
  searchBtn.onclick  = () => { scan(); };

  // Retry Button – nur sichtbar, wenn Seiten fehlgeschlagen sind
  // (Sichtbarkeit steuert scan.js via updateRetryButtonVisibility).
  const retryBtn = createActionButton({ label: 'Retry', color: '#d08a2c', hoverColor: '#b5741f', display: 'none' });
  state.retryButton = retryBtn;
  retryBtn.style.position = "sticky";
  retryBtn.onclick  = () => { retryFailedPages(); };

  // Undo Button – erscheint nur nach einem fetch-Remove, stellt den
  // entfernten Post per Server-Add (addfav.php) wieder her.
  const undoBtn = createActionButton({ label: 'Undo', color: '#2e7d32', hoverColor: '#1b5e20', display: 'none' });
  state.undoButton = undoBtn;
  undoBtn.onclick  = () => { undoLastRemoved(); };

  // Cancel Button (v4.31) – bricht einen laufenden Scan über dessen
  // AbortController ab. Sichtbarkeit steuert setScanInProgress().
  const cancelBtn = createActionButton({ label: 'Cancel', color: '#8a3a3a', hoverColor: '#6e2e2e', display: 'none' });
  state.cancelButton = cancelBtn;
  cancelBtn.title    = 'Laufenden Scan abbrechen (bereits geladene Seiten bleiben im Cache unangetastet)';
  cancelBtn.style.fontSize     = '14px';
  cancelBtn.style.padding      = '2px 6px';
  cancelBtn.style.verticalAlign = 'middle';
  cancelBtn.onclick = () => { cancelScan(); };

  // ── Progress: Text-Status (wie in v4.21) ─────────────────────────────────
  const progress = document.createElement('span');
  progress.id               = 'progress';
  progress.style.marginLeft = '0px';
  progress.style.fontSize   = '25px';

  // ── Diff-Modus (4a): "New"-Toggle ───────────────────────────────────────────
  const newBtn = createActionButton({ label: 'New', color: '#6b5a8a', hoverColor: '#584873', marginRight: null, marginLeft: '8px', display: 'none' });
  state.newButton = newBtn;
  newBtn.title = 'Nur Favoriten anzeigen, die beim letzten Scan neu hinzukamen (Ein/Aus)';
  newBtn.style.fontSize = '14px';
  newBtn.style.padding  = '2px 6px';
  newBtn.style.verticalAlign = 'middle';
  newBtn.onclick = () => {
    state.showOnlyNew = !state.showOnlyNew;
    updateNewButtonState();
    applyCurrentFiltersAndRender();
  };

  inputContainer.appendChild(sortContainer);
  inputContainer.appendChild(searchBtn);
  inputContainer.appendChild(retryBtn);
  inputContainer.appendChild(cancelBtn);
  inputContainer.appendChild(undoBtn);
  inputContainer.appendChild(progress);
  inputContainer.appendChild(newBtn);

  // ── Zweite Zeile: Export/Import (3a), Cache-Panel (2b/1b) ─────────────────
  // Im Combined-Script fließt die Zeile unter der Sortier-Zeile mit (statt
  // absolut oben links), damit sie nicht mit dem schwebenden Panel-Knopf
  // kollidiert und auf jeder Header-Höhe sichtbar bleibt.
  const secondRow = document.createElement('div');
  secondRow.id = 'r34-fav-toolbar-actions';
  secondRow.style.marginLeft = '37%';
  secondRow.style.marginTop = '4px';

  // Export (3a): Dialog mit „lokal herunterladen“ und optional Google Drive.
  const exportBtn = createActionButton({ label: 'Export', color: '#3f8a54', hoverColor: '#336e44', marginRight: null, marginLeft: '0', display: 'inline-block' });
  exportBtn.title = 'Favoriten-Cache als JSON exportieren – lokal herunterladen oder in Google Drive speichern';
  exportBtn.style.fontSize = '14px';
  exportBtn.style.padding  = '2px 6px';
  exportBtn.onclick = () => {
    openExportDialog().catch(error => alert('Export fehlgeschlagen: ' + (error?.message || error)));
  };

  // Import (3a): Dialog mit lokaler Datei oder Google Drive.
  const importBtn = createActionButton({ label: 'Import', color: '#3f8a54', hoverColor: '#336e44', marginRight: null, marginLeft: '6px', display: 'inline-block' });
  importBtn.title = 'Favoriten-Cache importieren – aus einer lokalen Datei oder aus Google Drive (ersetzt den Cache)';
  importBtn.style.fontSize = '14px';
  importBtn.style.padding  = '2px 6px';
  importBtn.onclick = () => { openImportDialog(); };

  // Cache-Info (2b): Anzeige von updatedAt + Bildanzahl, dazu Auto-Scan (1b).
  const cacheInfoBtn = createActionButton({ label: 'ⓘ Cache', color: '#666', hoverColor: '#555', marginRight: null, marginLeft: '6px', display: 'inline-block' });
  cacheInfoBtn.title = 'Cache-Status anzeigen';
  cacheInfoBtn.style.fontSize = '14px';
  cacheInfoBtn.style.padding  = '2px 6px';
  cacheInfoBtn.onclick = () => { toggleCachePanel(); };

  secondRow.appendChild(exportBtn);
  secondRow.appendChild(importBtn);
  secondRow.appendChild(cacheInfoBtn);

  inputContainer.appendChild(secondRow);

  // Cache-Panel (eigene Zeile, ein-/ausklappbar)
  const cachePanel = document.createElement('div');
  cachePanel.id = 'r34-cache-panel';
  cachePanel.style.cssText = "display:none;padding:6px 10px;border:1px solid #888;border-radius:4px;font-size:14px;background:rgb(0 0 0);max-width:640px;margin-left:37%;margin-top:6px";
  inputContainer.appendChild(cachePanel);

  // In Header einfügen – identisch zum Original
  header.insertBefore(inputContainer, navbar.nextSibling);
}

// Stellt den zuletzt entfernten Post wieder her: Server-Add via addfav.php,
// Removal-Queue bereinigen und den Post in die Galerie zurückholen.
async function undoLastRemoved() {
  const post = state.lastRemoved;
  if (!post) return;
  const ok = await addFavorite(post.id);
  if (!ok) {
    console.error('Undo failed: Server-Add fehlgeschlagen');
    return;
  }
  removeFromRemovalQueue(post.id);
  state.lastRemoved = null;
  if (state.undoButton) state.undoButton.style.display = 'none';
  // Post wieder in die Ergebnisliste aufnehmen und Galerie aktualisieren
  if (!state.resultIds.has(post.id)) {
    state.resultIds.add(post.id);
    state.results.unshift(post);
    if (state.baseResults) state.baseResults.unshift(post);
  }
  applyCurrentFiltersAndRender();
}

// ── Cache-Info-Panel (2b) + Auto-Scan-Einstellung (1b) ──────────────────────
export function toggleCachePanel() {
  const panel = document.getElementById('r34-cache-panel');
  if (!panel) return;
  const visible = panel.style.display !== 'none';
  panel.style.display = visible ? 'none' : 'block';
  if (!visible) buildCachePanelContent(panel);
}

async function buildCachePanelContent(panel) {
  panel.textContent = 'Lade Cache-Info…';
  let payload = null;
  try { payload = await idbGet('allImagesPayload'); } catch { /* unten behandelt */ }

  panel.textContent = '';
  const lines = document.createElement('div');

  const count = payload?.images?.length ?? 0;
  const updated = payload?.updatedAt ? new Date(payload.updatedAt).toLocaleString() : 'nie';
  const line1 = document.createElement('div');
  line1.textContent = `Cache: ${count} Bilder · letzter Scan: ${updated}`;
  lines.appendChild(line1);

  // Diagnose (v4.35): Woher kommt der Count, wie weit ist der Scan, was war
  // der letzte Fehler? Bisher stand das nur in der Konsole.
  // Bei geschätztem Count wäre die gerundete Seitengrenze (84800) irreführend –
  // dann lieber die Seitenzahl zeigen, die tatsächlich gescannt wird.
  const countLine = document.createElement('div');
  if (state.favCountEstimated && Number.isFinite(state.actualFavCount) && state.actualFavCount > 0) {
    countLine.textContent = `Favoriten: ${Math.round(state.actualFavCount / 50)} Seiten (Count geschätzt aus Pagination)`;
  } else {
    countLine.textContent = `Favoriten: ${Number.isFinite(state.actualFavCount) ? state.actualFavCount : '–'} (exakt)`;
  }
  lines.appendChild(countLine);

  const progressLine = document.createElement('div');
  if (state.scanProgress) {
    progressLine.textContent = `Scan läuft: ${state.scanProgress.loaded} / ${state.scanProgress.total} Seiten`;
  } else if (state.partialScanInfo) {
    progressLine.textContent = `Unterbrochen: ${state.partialScanInfo.loaded} / ${state.partialScanInfo.total} Seiten (Search setzt fort)`;
  } else {
    progressLine.textContent = 'Scan: bereit';
  }
  lines.appendChild(progressLine);

  if (state.lastScanError) {
    const errorLine = document.createElement('div');
    errorLine.textContent = `Letzter Fehler: ${state.lastScanError}`;
    lines.appendChild(errorLine);
  }


  // Auto-Scan (1b)
  const line2 = document.createElement('div');
  line2.style.marginTop = '4px';
  const label = document.createElement('span');
  label.textContent = 'Auto-Scan: ';
  line2.appendChild(label);
  const sel = document.createElement('select');
  sel.style.cssText = 'font-size:14px;vertical-align:middle';
  [['off', 'Aus'], ['5min', 'Alle 5 Minuten'], ['15min', 'Alle 15 Minuten']].forEach(([v, text]) => {
    const opt = document.createElement('option');
    opt.value = v; opt.textContent = text;
    sel.appendChild(opt);
  });
  sel.value = state.autoScanInterval || 'off';
  sel.onchange = () => {
    state.autoScanInterval = sel.value;
    localStorage.setItem('autoScan', sel.value);
    applyAutoScanSetting();
  };
  line2.appendChild(sel);
  lines.appendChild(line2);


  // Cache-Aktionen (2b)
  const line3 = document.createElement('div');
  line3.style.marginTop = '6px';
  const mkSmall = (labelText, title, onClick) => {
    const b = document.createElement('button');
    b.textContent = labelText; b.title = title;
    b.style.cssText = 'font-size:13px;padding:2px 8px;margin-right:6px;cursor:pointer';
    b.onclick = onClick;
    return b;
  };
  line3.appendChild(mkSmall('Cache neu scannen', 'Erzwingt einen Voll-Scan (Search)', () => {
    state.needScan = true;
    state.fullScan = true;
    scan();
  }));
  line3.appendChild(mkSmall('Cache löschen', 'Leert den Favoriten-Cache und lädt die Seite neu', async () => {
    if (!confirm('Cache wirklich löschen? Alle gespeicherten Favoriten-Daten gehen verloren.')) return;
    try {
      await idbDelete('allImagesPayload');
      await clearPartialScan();
    } catch (e) { console.error('Cache löschen fehlgeschlagen:', e); }
    ['prevFavCount', 'userId', 'fromBack', 'removalQueue', 'additionalQueue'].forEach(k => localStorage.removeItem(k));
    state.indexedDbImagesPromise = null;
    location.reload();
  }));
  lines.appendChild(line3);

  panel.appendChild(lines);
}

// Wird nach Scan-Ende / init aufgerufen, damit die Cache-Anzeige aktuell bleibt.
export function refreshCacheInfo() {
  const panel = document.getElementById('r34-cache-panel');
  if (panel && panel.style.display !== 'none') buildCachePanelContent(panel);
}

// Diff-Modus-Button (4a): sichtbar nur, wenn es neue Favoriten gibt.
export function updateNewButtonState() {
  const btn = state.newButton;
  if (!btn) return;
  const count = state.newSinceLastScan.size;
  if (count === 0 && !state.showOnlyNew) {
    btn.style.display = 'none';
    return;
  }
  btn.style.display = 'inline-block';
  btn.textContent = state.showOnlyNew ? `New (${count}) ✕` : `New (${count})`;
  btn.style.backgroundColor = state.showOnlyNew ? '#4a3d63' : '#6b5a8a';
}

// ── Export-/Import-Dialoge (v4.36) ─────────────────────────────────────────
// Ein Dialog pro Aktion statt confirm()-Ketten. Lokaler Weg und Google Drive
// laufen beim Import durch dieselbe Routine importFavoritesData().

function createModal({ title }) {
  const overlay = document.createElement('div');
  overlay.className = 'r34-fav-modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#1b1b1b;color:#eee;border:1px solid #666;border-radius:6px;padding:16px 18px;width:100%;max-width:560px;max-height:85vh;overflow:auto;font-size:15px;box-sizing:border-box;';

  const heading = document.createElement('h3');
  heading.textContent = title;
  heading.style.cssText = 'margin:0 0 12px;font-size:18px;';
  box.appendChild(heading);
  overlay.appendChild(box);

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('keydown', onKeyDown);
    }
    overlay.remove();
  };
  function onKeyDown(event) {
    if (event.key !== 'Escape') return;
    if (typeof event.stopPropagation === 'function') event.stopPropagation();
    close();
  }
  overlay.onclick = (event) => { if (event.target === overlay) close(); };
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('keydown', onKeyDown);
  }

  document.body.appendChild(overlay);
  return { overlay, box, close };
}

function modalButton(label, { color = '#3f8a54', hoverColor = null, title = '', onClick = null } = {}) {
  const button = document.createElement('button');
  button.textContent = label;
  button.style.cssText = `color:#fff;background:${color};border:1px solid #bbb;border-radius:3px;padding:7px 12px;font-size:14px;cursor:pointer;`;
  if (title) button.title = title;
  if (hoverColor) {
    button.onmouseover = () => { button.style.background = hoverColor; };
    button.onmouseout  = () => { button.style.background = color; };
  }
  if (onClick) button.onclick = onClick;
  return button;
}

function downloadJsonFile(text, fileName) {
  const blob = new Blob([text], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href     = url;
  link.download = fileName;
  link.click();
  setTimeout(() => {
    try { URL.revokeObjectURL(url); } catch { /* Blob-URL ist bereits weg */ }
  }, 5000);
}

function formatFileSize(bytes) {
  const value = Number(bytes);
  if (!Number.isFinite(value) || value < 0) return '?';
  if (value < 1024) return `${value} B`;
  const units = ['KB', 'MB', 'GB'];
  let size = value / 1024;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size.toFixed(size >= 100 ? 0 : 1).replace('.', ',')} ${units[unit]}`;
}

function createStatusLine() {
  const element = document.createElement('div');
  element.style.cssText = 'font-size:13px;min-height:18px;margin-top:10px;color:#cfcfcf;';
  const setStatus = (message, isError = false) => {
    element.textContent = message;
    element.style.color = isError ? '#ff9a9a' : '#cfcfcf';
  };
  return { element, setStatus };
}

function formatDriveDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString();
}

// Einrichten-Form: Client-ID, Anleitung und Validierung direkt im Dialog.
// Zurückgegeben wird das <details>, damit der Aufrufer es bei Bedarf öffnen kann.
function appendDriveSetup(container, { onSaved } = {}) {
  const details = document.createElement('details');
  details.style.cssText = 'margin-top:14px;border-top:1px solid #444;padding-top:10px;';

  const summary = document.createElement('summary');
  summary.textContent = 'Google Drive einrichten (einmalig)';
  summary.style.cssText = 'cursor:pointer;font-weight:bold;font-size:14px;';
  details.appendChild(summary);

  const steps = document.createElement('div');
  steps.style.cssText = 'font-size:13px;line-height:1.5;opacity:.85;margin:8px 0;';
  steps.innerHTML = [
    '<ol style="margin:0;padding-left:18px">',
    '<li>In der Google Cloud Console ein Projekt auswählen oder anlegen.</li>',
    '<li>„APIs &amp; Dienste“ → „Bibliothek“ → <b>Google Drive API</b> aktivieren.</li>',
    '<li>„OAuth consent screen“ einrichten (External) und den Scope <code>…/auth/drive.file</code> eintragen. Eigenes Konto als Testnutzer hinzufügen.</li>',
    '<li>„Credentials“ → <b>OAuth-Client-ID</b> (Typ „Webanwendung“) anlegen und <code>https://rule34.xxx</code> als autorisierte JavaScript-Quelle eintragen.</li>',
    '<li>Die angezeigte Client-ID hier einfügen und speichern.</li>',
    '</ol>',
  ].join('');
  details.appendChild(steps);

  const note = document.createElement('div');
  note.textContent = 'Die Client-ID ist öffentlich. Ein Client-Secret wird nicht gebraucht und darf hier nicht eingetragen werden. Das Script sieht nur Dateien, die es selbst angelegt hat (Scope drive.file).';
  note.style.cssText = 'font-size:12px;opacity:.7;margin:6px 0 8px;';
  details.appendChild(note);

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = '1234567890-abc.apps.googleusercontent.com';
  input.value = loadDriveClientId();
  input.style.cssText = 'width:100%;box-sizing:border-box;margin:2px 0 8px;padding:6px;font-size:13px;background:#111;color:#eee;border:1px solid #555;border-radius:3px;';
  details.appendChild(input);

  const error = document.createElement('div');
  error.style.cssText = 'font-size:12px;color:#ff9a9a;min-height:16px;margin-bottom:6px;';
  details.appendChild(error);

  const save = modalButton('Client-ID speichern', { color: '#555', hoverColor: '#444' });
  save.style.fontSize = '12px';
  save.style.padding = '3px 8px';
  save.onclick = () => {
    const normalized = normalizeClientId(input.value);
    if (!normalized) {
      error.textContent = 'Ungültige Client-ID – sie muss auf „.apps.googleusercontent.com“ enden.';
      return;
    }
    saveDriveClientId(normalized);
    input.value = normalized;
    error.textContent = '';
    if (onSaved) onSaved(normalized);
  };
  details.appendChild(save);

  container.appendChild(details);
  return details;
}

export async function openExportDialog() {
  let payload;
  try {
    payload = await idbGet('allImagesPayload');
  } catch (error) {
    alert('Cache konnte nicht gelesen werden: ' + (error?.message || error));
    return;
  }
  if (!payload || !Array.isArray(payload.images) || payload.images.length === 0) {
    alert('Cache ist leer – nichts zu exportieren.');
    return;
  }

  // GIS erst laden, wenn jemand Drive tatsächlich benutzt (Client-ID nötig).
  preloadGoogleIdentity();

  const data = { ...payload, storage: collectStorageSnapshot() };
  const text = JSON.stringify(data, null, 2);
  const fileName = buildExportFileName(payload.userId || state.userId, new Date());

  const modal = createModal({ title: 'Favoriten exportieren' });

  const intro = document.createElement('p');
  intro.textContent = `${payload.images.length} Favoriten · ${fileName}`;
  intro.style.cssText = 'margin:0 0 12px;opacity:.8;font-size:13px;word-break:break-all;';
  modal.box.appendChild(intro);

  const { element: status, setStatus } = createStatusLine();

  // Wird unten befüllt; der Drive-Knopf öffnet es, wenn noch keine ID da ist.
  let setup = null;

  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

  const localButton = modalButton('Lokal herunterladen', {
    color: '#3f8a54',
    hoverColor: '#336e44',
    title: 'JSON-Datei wie bisher im Browser herunterladen',
    onClick: () => {
      downloadJsonFile(text, fileName);
      setStatus(`Heruntergeladen: ${fileName}`);
    },
  });

  const driveButton = modalButton('In Google Drive speichern', {
    color: '#2a6fb0',
    hoverColor: '#23598f',
    title: 'Export in Google Drive ablegen (aktualisiert den Export desselben Tages)',
    onClick: async () => {
      if (!loadDriveClientId()) {
        setup.open = true;
        setStatus('Bitte zuerst die Google-Client-ID eintragen und speichern (siehe unten).', true);
        return;
      }
      driveButton.disabled = true;
      localButton.disabled = true;
      setStatus('Verbinde mit Google …');
      try {
        const result = await uploadDriveExport(text, {
          name: fileName,
          onProgress: ({ loaded, total }) => setStatus(`Lade hoch: ${formatFileSize(loaded)} / ${formatFileSize(total)}`),
        });
        setStatus(`In Google Drive gespeichert: ${result.name} (${formatFileSize(result.size)})`);
      } catch (error) {
        setStatus(`Drive-Export fehlgeschlagen: ${error?.message || error}`, true);
      } finally {
        driveButton.disabled = false;
        localButton.disabled = false;
      }
    },
  });

  actions.appendChild(localButton);
  actions.appendChild(driveButton);
  modal.box.appendChild(actions);
  modal.box.appendChild(status);

  setup = appendDriveSetup(modal.box, {
    onSaved: () => setStatus('Client-ID gespeichert – „In Google Drive speichern“ ist jetzt verfügbar.'),
  });

  const footer = document.createElement('div');
  footer.style.cssText = 'margin-top:14px;text-align:right;';
  footer.appendChild(modalButton('Schließen', { color: '#555', hoverColor: '#444', onClick: modal.close }));
  modal.box.appendChild(footer);
}

export function openImportDialog() {
  preloadGoogleIdentity();
  const modal = createModal({ title: 'Favoriten importieren' });

  const intro = document.createElement('p');
  intro.textContent = 'Der Import ersetzt den bestehenden Cache. Lokale Datei und Google Drive verhalten sich identisch.';
  intro.style.cssText = 'margin:0 0 6px;opacity:.8;font-size:13px;';
  modal.box.appendChild(intro);

  const scopeHint = document.createElement('p');
  scopeHint.textContent = 'Aus Google Drive erscheinen nur Exporte, die dieses Script selbst angelegt hat (Scope drive.file).';
  scopeHint.style.cssText = 'margin:0 0 12px;opacity:.6;font-size:12px;';
  modal.box.appendChild(scopeHint);

  const { element: status, setStatus } = createStatusLine();

  const driveBox = document.createElement('div');
  driveBox.style.display = 'none';
  driveBox.style.marginTop = '12px';

  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

  const localButton = modalButton('Lokale Datei', {
    color: '#3f8a54',
    hoverColor: '#336e44',
    title: 'Export-Datei vom Computer auswählen',
  });
  localButton.onclick = () => pickLocalImportFile(async (content, name) => {
    setStatus(`Lese „${name}“ …`);
    let data;
    try {
      data = JSON.parse(content);
    } catch {
      setStatus(`„${name}“ ist keine gültige JSON-Datei.`, true);
      return;
    }
    try {
      const imported = await importFavoritesData(data);
      if (imported === null) setStatus('Import abgebrochen.');
      else setStatus(`Importiert: ${imported} Favoriten aus „${name}“.`);
    } catch (error) {
      setStatus(`Import fehlgeschlagen: ${error?.message || error}`, true);
    }
  });

  const driveButton = modalButton('Aus Google Drive', {
    color: '#2a6fb0',
    hoverColor: '#23598f',
    title: 'Exporte aus Google Drive auflisten und importieren',
    onClick: () => {
      driveBox.style.display = 'block';
      renderDriveFileList(driveBox, { setStatus });
    },
  });

  actions.appendChild(localButton);
  actions.appendChild(driveButton);
  modal.box.appendChild(actions);
  modal.box.appendChild(status);
  modal.box.appendChild(driveBox);

  appendDriveSetup(modal.box, {
    onSaved: () => setStatus('Client-ID gespeichert – „Aus Google Drive“ ist jetzt verfügbar.'),
  });

  const footer = document.createElement('div');
  footer.style.cssText = 'margin-top:14px;text-align:right;';
  footer.appendChild(modalButton('Schließen', { color: '#555', hoverColor: '#444', onClick: modal.close }));
  modal.box.appendChild(footer);
}

// Öffnet den Dateiauswahl-Dialog und reicht Inhalt + Namen an den Aufrufer.
function pickLocalImportFile(onFile) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json,.json';
  input.style.display = 'none';
  input.onchange = async () => {
    try {
      const file = input.files && input.files[0];
      if (!file) return;
      let content;
      try {
        content = await file.text();
      } catch (error) {
        alert('Datei konnte nicht gelesen werden: ' + (error?.message || error));
        return;
      }
      await onFile(content, file.name || 'Export');
    } finally {
      input.remove();
    }
  };
  document.body.appendChild(input);
  input.click();
}

async function renderDriveFileList(container, { setStatus } = {}) {
  container.textContent = '';

  if (!loadDriveClientId()) {
    const note = document.createElement('div');
    note.textContent = 'Google Drive ist noch nicht eingerichtet: Client-ID unten eintragen, speichern und „Aus Google Drive“ erneut öffnen.';
    note.style.cssText = 'font-size:13px;color:#ffcf7a;';
    container.appendChild(note);
    return;
  }

  const loading = document.createElement('div');
  loading.textContent = 'Lade Exporte aus Google Drive …';
  loading.style.cssText = 'font-size:13px;opacity:.8;';
  container.appendChild(loading);

  const refresh = () => {
    const button = modalButton('Aktualisieren', {
      color: '#555',
      hoverColor: '#444',
      onClick: () => renderDriveFileList(container, { setStatus }),
    });
    button.style.fontSize = '12px';
    button.style.padding = '3px 8px';
    return button;
  };

  let files;
  try {
    files = await listDriveExports();
  } catch (error) {
    container.textContent = '';
    const failure = document.createElement('div');
    failure.textContent = `Drive-Liste fehlgeschlagen: ${error?.message || error}`;
    failure.style.cssText = 'font-size:13px;color:#ff9a9a;margin-bottom:8px;';
    container.appendChild(failure);
    container.appendChild(refresh());
    return;
  }

  container.textContent = '';

  const toolbar = document.createElement('div');
  toolbar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;';
  const caption = document.createElement('span');
  caption.textContent = files.length
    ? `${files.length} Export${files.length === 1 ? '' : 'e'} in Google Drive`
    : 'Keine Exporte in Google Drive gefunden';
  caption.style.cssText = 'font-size:13px;opacity:.8;';
  toolbar.appendChild(caption);
  toolbar.appendChild(refresh());
  container.appendChild(toolbar);

  for (const file of files) {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:6px 0;border-top:1px solid #333;';

    const info = document.createElement('div');
    info.style.cssText = 'flex:1;min-width:0;';
    const title = document.createElement('div');
    title.textContent = file.name;
    title.style.cssText = 'font-size:13px;word-break:break-all;';
    const meta = document.createElement('div');
    meta.textContent = [formatDriveDate(file.modifiedTime), formatFileSize(file.size)].filter(Boolean).join(' · ');
    meta.style.cssText = 'font-size:12px;opacity:.65;';
    info.appendChild(title);
    info.appendChild(meta);

    const importButton = modalButton('Importieren', { color: '#3f8a54', hoverColor: '#336e44' });
    importButton.style.fontSize = '12px';
    importButton.style.padding = '3px 8px';
    importButton.onclick = async () => {
      const original = importButton.textContent;
      importButton.disabled = true;
      importButton.textContent = 'Lade …';
      try {
        const data = await downloadDriveExport(file.id);
        const imported = await importFavoritesData(data);
        if (imported === null) {
          importButton.textContent = original;
          if (setStatus) setStatus('Import abgebrochen.');
        } else {
          importButton.textContent = 'Importiert ✓';
          if (setStatus) setStatus(`Importiert: ${imported} Favoriten aus „${file.name}“.`);
        }
      } catch (error) {
        importButton.textContent = original;
        if (setStatus) setStatus(`Drive-Import fehlgeschlagen: ${error?.message || error}`, true);
      } finally {
        importButton.disabled = false;
      }
    };

    row.appendChild(info);
    row.appendChild(importButton);
    container.appendChild(row);
  }
}

// Gemeinsame Import-Routine für beide Wege: Cache ersetzen, Storage-Snapshot
// restaurieren, State direkt laden und rendern (kein erneuter Scan nötig).
// Rückgabe: Anzahl importierter Favoriten oder null bei Abbruch.
export async function importFavoritesData(data) {
  const images = Array.isArray(data) ? data : data?.images;
  if (!Array.isArray(images) || images.length === 0 || !images.every(img => img && img.id)) {
    throw new Error('Ungültige Datei: erwartet wird ein Export mit einem nicht-leeren images-Array.');
  }
  if (!confirm(`${images.length} Favoriten importieren? Der bestehende Cache wird ersetzt.`)) return null;

  // Ein laufender Scan darf den frisch importierten Cache nicht überschreiben:
  // abbrechen, auf sein Ende warten und den Scan-Reststatus vollständig verwerfen.
  if (state.scanInProgress) {
    displayScanStatus('stopping scan …');
    cancelScan();
    const deadline = Date.now() + 5000;
    while (state.scanInProgress && Date.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    if (state.scanInProgress) {
      // Lieber abbrechen als einen Cache schreiben, den der alte Scan danach
      // wieder überschreibt.
      throw new Error('Ein Scan läuft noch und ließ sich nicht beenden. Bitte über „Cancel“ abbrechen und den Import erneut starten.');
    }
  }
  state.scanIncomplete = false;
  state.failedScanPages = new Set();
  state.partialScanInfo = null;
  state.lastScanError = null;
  state.scanProgress = null;
  if (state.retryButton) state.retryButton.style.display = 'none';
  await clearPartialScan();

  const normalized = images
    .filter(img => img && img.id)
    .map(img => ({ ...img, id: String(img.id) }));

  const payload = {
    version:   CACHE_VERSION,
    userId:    (Array.isArray(data) ? null : data?.userId) || state.userId,
    updatedAt: Date.now(),
    images:    normalized,
  };
  await idbSet('allImagesPayload', payload);
  state.indexedDbImagesPromise = null; // Cache-Promise invalidieren

  restoreStorageSnapshot(Array.isArray(data) ? null : data?.storage);

  // Cache direkt in den State laden + rendern – KEIN erneuter Scan nötig.
  state.loadedImages = normalized;
  state.allImages    = normalized;
  state.allImageIds  = new Set(normalized.map(img => img.id));
  state.results      = normalized.map(img => ({ ...img }));
  state.resultIds    = new Set(state.results.map(p => p.id));
  state.baseResults  = [...state.results];

  // Ein Diff aus dem alten Scan passt nicht mehr zum neuen Cache: ohne Reset
  // würde die Galerie nach dem Import gegen alte IDs gefiltert (leer).
  state.showOnlyNew = false;
  state.newSinceLastScan = new Set();

  // Scan-Status zurücksetzen: Die Daten sind vollständig, nichts zu scannen.
  const removalSet = new Set(getRemovalQueue());
  const stored = parseStoredJson(localStorage.getItem('prevFavCount'), null);
  state.actualFavCount = Number.isFinite(stored) ? stored : normalized.length;
  state.needScan  = false;
  state.fullScan  = false;
  localStorage.setItem('prevFavCount', JSON.stringify(state.actualFavCount));
  if (state.userId) localStorage.setItem('userId', JSON.stringify(state.userId));

  // Entfernte Posts (aus der Queue) nicht anzeigen.
  state.results     = state.results.filter(p => !removalSet.has(p.id));
  state.baseResults = state.baseResults.filter(p => !removalSet.has(p.id));
  state.resultIds   = new Set(state.results.map(p => p.id));

  displayScanStatus(`imported ${normalized.length} favorites`);
  updateNewButtonState();
  refreshCacheInfo();
  applyCurrentFiltersAndRender();
  return normalized.length;
}
