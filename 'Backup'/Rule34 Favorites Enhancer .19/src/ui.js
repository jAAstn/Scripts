// ui.js – Header-UI, Status-Anzeige und Chunked-Gallery-Renderer.
import { state } from './core.js';
import { idbGet, removeFromAdditionalQueue, addToRemovalQueue, removeFromRemovalQueue } from './storage.js';
import { addFavorite } from './api.js';
import { scan, retryFailedPages } from './scan.js';

export function displayScanStatus(text) {
  const el = document.getElementById('progress');
  if (el) el.textContent = text;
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
    const btn = document.createElement('button');
    btn.textContent           = sort.label;
    btn.style.marginLeft      = '5px';
    btn.style.padding         = '5px 10px';
    btn.style.backgroundColor = '#808080';
    btn.style.color           = '#fff';
    btn.style.border          = '1px solid rgb(204, 204, 204)';
    btn.style.borderRadius    = '3px';
    btn.style.cursor          = 'pointer';
    btn.style.fontSize        = '30px';

    btn.addEventListener('click', async () => {
      if (!state.results || state.results.length === 0) {
        // Direkter Zugriff auf IndexedDB statt LZString/LocalStorage
        const payload = await idbGet('allImagesPayload');

        if (payload && payload.images) {
          state.results = payload.images;
          state.resultIds = new Set(state.results.map(result => result.id));
        }

        if (!state.results || state.results.length === 0) {
          alert('Keine Ergebnisse. Bitte zuerst über Search-Button laden.');
          return;
        }
      }
      if (sort.value === 'score') {
        state.results.sort((a, b) => (parseInt(b.score, 10) || 0) - (parseInt(a.score, 10) || 0));
      } else {
        state.results.sort(() => 0.5 - Math.random());
      }
      renderResultsToGalleryChunked(state.results);
    });
    sortContainer.appendChild(btn);
  });

  // Search Button (createSearchButton)
  const searchBtn = document.createElement('button');
  searchBtn.textContent           = 'Search';
  searchBtn.style.color           = 'white';
  searchBtn.style.backgroundColor = '#e26c5e';
  searchBtn.style.marginRight     = '10px';
  searchBtn.style.padding         = '5px 10px';
  searchBtn.style.border          = '1px solid #ccc';
  searchBtn.style.borderRadius    = '3px';
  searchBtn.style.cursor          = 'pointer';
  searchBtn.style.fontSize        = '30px';
  searchBtn.style.marginLeft      = '-5px';
  searchBtn.style.position        = 'sticky';
  searchBtn.onmouseover = () => { searchBtn.style.backgroundColor = '#c45a4b'; };
  searchBtn.onmouseout  = () => { searchBtn.style.backgroundColor = '#e26c5e'; };
  state.searchButton    = searchBtn;
  searchBtn.onclick     = () => { scan(); };

  // Retry Button – nur sichtbar, wenn Seiten fehlgeschlagen sind
  // (Sichtbarkeit steuert scan.js via updateRetryButtonVisibility).
  const retryBtn = document.createElement('button');
  retryBtn.textContent           = 'Retry';
  retryBtn.style.color           = 'white';
  retryBtn.style.backgroundColor = '#d08a2c';
  retryBtn.style.marginRight     = '10px';
  retryBtn.style.padding         = '5px 10px';
  retryBtn.style.border          = '1px solid #ccc';
  retryBtn.style.borderRadius    = '3px';
  retryBtn.style.cursor          = 'pointer';
  retryBtn.style.fontSize        = '30px';
  retryBtn.style.display         = 'none';
  retryBtn.onmouseover = () => { retryBtn.style.backgroundColor = '#b5741f'; };
  retryBtn.onmouseout  = () => { retryBtn.style.backgroundColor = '#d08a2c'; };
  state.retryButton     = retryBtn;
  retryBtn.onclick      = () => { retryFailedPages(); };

  // Undo Button – erscheint nur nach einem fetch-Remove, stellt den
  // entfernten Post per Server-Add (addfav.php) wieder her.
  const undoBtn = document.createElement('button');
  undoBtn.textContent           = 'Undo';
  undoBtn.style.color           = 'white';
  undoBtn.style.backgroundColor = '#2e7d32';
  undoBtn.style.marginRight     = '10px';
  undoBtn.style.padding         = '5px 10px';
  undoBtn.style.border          = '1px solid #ccc';
  undoBtn.style.borderRadius    = '3px';
  undoBtn.style.cursor          = 'pointer';
  undoBtn.style.fontSize        = '30px';
  undoBtn.style.display         = 'none';
  undoBtn.onmouseover = () => { undoBtn.style.backgroundColor = '#1b5e20'; };
  undoBtn.onmouseout  = () => { undoBtn.style.backgroundColor = '#2e7d32'; };
  state.undoButton      = undoBtn;
  undoBtn.onclick       = () => { undoLastRemoved(); };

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

// Rendert Favoriten in die existierende rule34-Gallery (#content > div.image-list)
export function renderResultsToGalleryChunked(items = state.results, batchSize = 50) {
  const imageList = document.querySelector('#content > div.image-list');
  if (!imageList) return;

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
          outerSpan.remove();
          // Post für Undo merken (Server-Add möglich – verifizierter Endpoint)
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

    if (index >= items.length) { observer.disconnect(); sentinel.remove(); }
  }

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !isRendering) renderChunk();
  });
  observer.observe(sentinel);
  renderChunk();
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
