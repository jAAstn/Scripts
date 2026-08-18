// api.js – Netzwerk: Favoriten-Zähler + Favoriten-Seiten mit Retry/Backoff.
import { state, parseFavoriteCount } from './core.js';

const MAX_RETRIES       = 5;
const BACKOFF_BASE_MS   = 2000;
const MAX_BACKOFF_MS    = 30000;

export async function getFavoritesCount(uid) {
  try {
    const resp = await fetch(`https://rule34.xxx/index.php?page=account&s=profile&id=${uid}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const doc = new DOMParser().parseFromString(await resp.text(), 'text/html');
    const row = Array.from(doc.querySelectorAll('tr'))
    .find(r => r.querySelector('td strong')?.textContent.trim() === 'Favorites');
    if (!row) throw new Error('Favorites row not found');
    const countCell = row.querySelector('td:nth-child(2), td a');
    return parseFavoriteCount(countCell?.textContent);
  } catch (e) {
    console.error('Error fetching favorites count:', e);
    return null;
  }
}

function getRetryDelay(retryCount) {
  const exponential = BACKOFF_BASE_MS * Math.pow(2, retryCount);
  const jitter = Math.floor(Math.random() * 750);
  return Math.min(exponential + jitter, MAX_BACKOFF_MS);
}

export async function fetchFavoritesPage(page, retryCount = 0) {
  const url = `https://rule34.xxx/index.php?page=favorites&s=view&id=${state.userId}&pid=${page * 50}`;
  try {
    const response = await fetch(url);
    if (response.status === 429 || response.status === 503) {
      if (retryCount >= MAX_RETRIES) { console.error(`Page ${page}: max retries`); return null; }
      await new Promise(r => setTimeout(r, getRetryDelay(retryCount)));
      return fetchFavoritesPage(page, retryCount + 1);
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    if (!doc.querySelector('.thumb img[src]')) {
      throw new Error('Favorites page contains no thumbnails');
    }
    return doc;
  } catch (err) {
    if (retryCount < MAX_RETRIES) {
      await new Promise(r => setTimeout(r, getRetryDelay(retryCount)));
      return fetchFavoritesPage(page, retryCount + 1);
    }
    console.error(`Page ${page}: failed after ${MAX_RETRIES} retries.`, err);
    return null;
  }
}
