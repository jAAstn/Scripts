// highlight.js – exploreModule: Favoriten-Highlighting, addFav-Hook und
// MutationObserver für pagetual / Infinite-Scroll.
// Performance-Optimiert:
// - Cached Sets statt wiederholtem localStorage/IndexedDB-Parsing
// - MutationObserver markiert NUR neu von pagetual eingefügte Bilder
// - WeakSet verhindert doppelte Verarbeitung
import { state, getThumbImgId } from './fav-core.js';
import { getAdditionalQueue, getRemovalQueue, addToAdditionalQueue, loadAllImagesFromIndexedDB } from './fav-storage.js';

const BORDER_COLOR = '#ff0000';
const BORDER_WIDTH = '2.5px';
const STYLE_BOXSHADOW = `0 0 0 ${BORDER_WIDTH} ${BORDER_COLOR}`;

// In-Memory-Caches – werden einmal befüllt und danach inkrementell gepflegt,
// statt bei jedem Aufruf neu aus localStorage/IndexedDB zu lesen.
let idSet         = null; // IDs aus IndexedDB (gespeicherte Favoriten)
let additionalSet = null; // frisch hinzugefügte Favoriten (Queue)
let removalSet    = null; // entfernte Favoriten (Queue)
let cachesReady   = false;

// Bereits verarbeitete <img>-Elemente, damit der MutationObserver und
// handleUserReturn() niemals dasselbe Element zweimal anfassen.
const processedImgs = new WeakSet();

// markImage setzt IMMER den roten Rahmen, unabhängig vom processedImgs-Status.
// Die Sperre in processImg() dient nur dazu, denselben <img>-Knoten nicht
// wiederholt per MutationObserver/Vollscan neu zu BEWERTEN (teuer bei vielen
// Bildern) - sie darf die gezielte Live-Markierung per addImageBorderById()
// niemals blockieren, sonst bleibt ein nachträglich favorisierter Post in
// einem anderen Tab dauerhaft unmarkiert.
function markImage(img) {
  img.style.boxShadow = STYLE_BOXSHADOW;
  img.style.opacity   = '0.3';
  processedImgs.add(img);
}
// Nimmt die Markierung zurück (nur die Styles, die dieses Script gesetzt hat)
// und vergisst das Element, damit ein späteres Re-Add es erneut markieren darf.
function unmarkImage(img) {
  img.style.boxShadow = '';
  img.style.opacity   = '';
  processedImgs.delete(img);
}
function shouldHighlight(imgId) {
  return additionalSet.has(imgId) || (idSet.has(imgId) && !removalSet.has(imgId));
}
function processImg(img) {
  if (processedImgs.has(img)) return;
  const imgId = String(getThumbImgId(img));
  if (shouldHighlight(imgId)) markImage(img);
  else processedImgs.add(img); // auch "kein Treffer" merken, um Re-Checks zu vermeiden
}

// Verarbeitet einen ganzen Batch von Thumbnails (initial oder von pagetual nachgeladen)
function processThumbBatch(root = document) {
  if (!cachesReady) return;
  root.querySelectorAll('div.image-list span.thumb img').forEach(processImg);
}
function addImageBorderById(id) {
  // Original-rule34-Galerie nutzt <span id="s{id}">, die eigene Chunked-
  // Galerie (ui.js) rendert <a id="p{id}"> – beide Formate finden.
  const el = document.getElementById(`s${id}`) || document.getElementById(`p${id}`);
  const img = el?.querySelector('img');
  if (img) markImage(img);
}
function removeImageHighlightById(id) {
  const el = document.getElementById(`s${id}`) || document.getElementById(`p${id}`);
  const img = el?.querySelector('img');
  if (img) unmarkImage(img);
}

// Live-Update bei Tab-Wechsel: Queues sind normalerweise winzig (wenige IDs),
// daher ist ein Re-Read aus localStorage hier vernachlässigbar billig -
// im Gegensatz zum vollen Bilder-Rescan, den wir damit vermeiden.
function syncAdditionalSet() {
  additionalSet = new Set(getAdditionalQueue());
}

// Erst BEIDE Sets re-syncen, dann gezielt die betroffenen Posts im DOM anfassen.
// O(Anzahl geänderter IDs) statt O(Anzahl aller geladenen Bilder):
// - additionalQueue → in anderen Tabs neu favorisiert → markieren
// - removalQueue-Diff → in anderen Tabs entfernt → Markierung zurücknehmen
function handleUserReturn() {
  if (!cachesReady) return;
  const prevRemovalSet = removalSet;
  syncAdditionalSet();
  removalSet = new Set(getRemovalQueue());

  additionalSet.forEach(id => addImageBorderById(id));
  if (prevRemovalSet) {
    removalSet.forEach(id => {
      if (!prevRemovalSet.has(id)) removeImageHighlightById(id);
    });
  }
}

// Container, der ALLE Seitenblöcke enthält: Der Infinite Scroll hängt jede
// nachgeladene Seite als eigenen Block `div.image-list.r34th-page-block` neben
// die erste div.image-list in #content. Ein Observer nur auf der ersten Liste
// würde diese Blöcke nie sehen – deshalb den gemeinsamen Parent beobachten.
function getObserveContainer() {
  const list = document.querySelector('#content > div.image-list') || document.querySelector('div.image-list');
  return (list && list.parentElement) || document.querySelector('#content') || document.body || document.documentElement;
}

// Verarbeitet einen neu eingefügten Knoten (einzelnes Bild, span.thumb oder
// ganzer Seitenblock mit vielen Thumbs).
function processAddedNode(node) {
  if (!node || node.nodeType !== 1) return; // nur Elemente
  if (node.matches?.('span.thumb img')) {
    processImg(node);
    return;
  }
  if (node.matches?.('span.thumb')) {
    node.querySelectorAll?.('img').forEach(processImg);
    return;
  }
  node.querySelectorAll?.('span.thumb img').forEach(processImg);
}

// Beobachtet den Image-List-Container und markiert neu eingefügte Bilder
// (von pagetual / Infinite-Scroll) sofort, statt auf den nächsten Vollscan zu warten.
let thumbObserver = null;
function observeNewThumbs() {
  if (thumbObserver) {
    try { thumbObserver.disconnect(); } catch { /* war schon getrennt */ }
  }
  const mo = new MutationObserver(mutations => {
    if (!cachesReady) return;
    for (const mutation of mutations) {
      mutation.addedNodes.forEach(processAddedNode);
    }
  });
  mo.observe(getObserveContainer(), { childList: true, subtree: true });
  thumbObserver = mo;
  return mo;
}

// Nach SPA-Seitenwechseln: neuen Image-List-Container beobachten und den
// vorhandenen Bestand markieren (die Caches bleiben gültig).
export function refreshFavoriteHighlights() {
  if (!cachesReady) return;
  observeNewThumbs();
  processThumbBatch();
}

// addFav-Hook: Die Seite definiert addFav u.U. erst NACH unserem Userscript
// (Script-Order/async) – daher begrenzt nachladen statt einmal abzubrechen.
const ADD_FAV_HOOK_MAX_RETRIES = 20; // 20 × 500ms = 10s
const ADD_FAV_HOOK_RETRY_MS    = 500;

function getPageWindow() {
  if (typeof unsafeWindow !== 'undefined' && unsafeWindow) return unsafeWindow;
  if (typeof window !== 'undefined' && window) return window;
  return null;
}

function hookAddFav(attempt = 0) {
  const pageWindow = getPageWindow();
  if (!pageWindow) return;
  if (typeof pageWindow.addFav !== 'function') {
    if (attempt < ADD_FAV_HOOK_MAX_RETRIES) {
      setTimeout(() => hookAddFav(attempt + 1), ADD_FAV_HOOK_RETRY_MS);
    }
    return;
  }
  const orig = pageWindow.addFav;
  pageWindow.addFav = function (postId) {
    const cleanId = String(postId).replace(/[^0-9]/g, '');
    if (cleanId) {
      addToAdditionalQueue(cleanId);
      additionalSet?.add(cleanId); // Cache sofort mitpflegen, kein Re-Read nötig
    }
    orig.apply(this, arguments);
    if (state.borderFavs && cleanId) addImageBorderById(cleanId);
  };
}

export function highlightFavs() {
  hookAddFav();

  // Der Panel-Schalter favHighlight ist der Eigentümer des Highlights. Der alte
  // localStorage-Schalter borderFavs des Standalone-Scripts wird hier bewusst
  // ignoriert – sonst gäbe es mit favHighlight=an trotz borderFavs=false keinen Rahmen.
  state.borderFavs = true;

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') handleUserReturn();
  });

  // Caches einmalig befüllen, danach läuft alles inkrementell über den Observer.
  // Bewusst UNABHÄNGIG vom addFav-Hook: Highlighting funktioniert auch, wenn
  // der Hook (noch) nicht installiert werden konnte.
  loadAllImagesFromIndexedDB(loadedImgs => {
    idSet         = new Set(loadedImgs.map(img => String(img.id)));
    additionalSet = new Set(getAdditionalQueue());
    removalSet    = new Set(getRemovalQueue());
    cachesReady   = true;

    // Beobachter zuerst starten, damit ab jetzt eingefügte pagetual-Batches
    // sofort erfasst werden, dann den bereits vorhandenen Bestand abarbeiten.
    observeNewThumbs();
    processThumbBatch();
  });
}