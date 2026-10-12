// ui.js – Header-UI, Status-Anzeige und Chunked-Gallery-Renderer.
import { state } from './core.js';
import { idbGet, getRemovalQueue, removeFromAdditionalQueue, addToRemovalQueue, removeFromRemovalQueue } from './storage.js';
import { addFavorite } from './api.js';
import { scan, retryFailedPages } from './scan.js';

export function displayScanStatus(text) {
  const el = document.getElementById('progress');
  if (el) el.textContent = text;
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
  const imageList = document.querySelector('#content > div.image-list');
  if (!imageList) return;

  if (galleryObserver) galleryObserver.disconnect();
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
      outerSpan.style.contentVisibility    = 'auto';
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
          const resp = await fetch(`index.php?page=favorites&s=delete&id=${post.id}&return`);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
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
  const header = document.getElementById('header');
  const navbar = document.getElementById('navbar');
  if (!header || !navbar) return;

  const inputContainer = document.createElement('div');
  inputContainer.style.marginTop    = '-50px';
  inputContainer.style.marginLeft   = '0px';
  inputContainer.style.marginBottom = '-5px';

  // Score + Random (createSortButtonsInline)
  const sortContainer = document.createElement('div');
  sortContainer.style.display     = 'inline-block';
  sortContainer.style.marginRight = '10px';
  sortContainer.style.marginLeft  = '37%';
  sortContainer.style.position    = 'sticky';

  [{ label: 'Score', value: 'score' }, { label: 'Random', value: 'random' }].forEach(sort => {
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
        }

        if (!state.results || state.results.length === 0) {
          alert('Keine Ergebnisse. Bitte zuerst über Search-Button laden.');
          return;
        }
      }
      if (sort.value === 'score') {
        state.results.sort((a, b) => (parseInt(b.score, 10) || 0) - (parseInt(a.score, 10) || 0));
      } else {
        shuffleInPlace(state.results);
      }
      renderResultsToGalleryChunked(state.results);
    });
    sortContainer.appendChild(btn);
  });

  // Search Button (createSearchButton)
  const searchBtn = createActionButton({ label: 'Search', color: '#e26c5e', hoverColor: '#c45a4b', marginLeft: '-5px' });
  state.searchButton = searchBtn;
  searchBtn.onclick  = () => { scan(); };

  // Retry Button – nur sichtbar, wenn Seiten fehlgeschlagen sind
  // (Sichtbarkeit steuert scan.js via updateRetryButtonVisibility).
  const retryBtn = createActionButton({ label: 'Retry', color: '#d08a2c', hoverColor: '#b5741f', display: 'none' });
  state.retryButton = retryBtn;
  retryBtn.onclick  = () => { retryFailedPages(); };

  // Undo Button – erscheint nur nach einem fetch-Remove, stellt den
  // entfernten Post per Server-Add (addfav.php) wieder her.
  const undoBtn = createActionButton({ label: 'Undo', color: '#2e7d32', hoverColor: '#1b5e20', display: 'none' });
  state.undoButton = undoBtn;
  undoBtn.onclick  = () => { undoLastRemoved(); };

  // #progress span
  const progress = document.createElement('span');
  progress.id               = 'progress';
  progress.style.marginLeft = '0px';
  progress.style.fontSize   = '25px';

  inputContainer.appendChild(sortContainer);
  inputContainer.appendChild(searchBtn);
  inputContainer.appendChild(retryBtn);
  inputContainer.appendChild(undoBtn);
  inputContainer.appendChild(progress);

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
  }
  renderResultsToGalleryChunked(state.results);
}