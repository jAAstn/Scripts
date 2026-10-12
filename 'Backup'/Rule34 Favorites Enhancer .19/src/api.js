// api.js – Netzwerk: Favoriten-Zähler + Favoriten-Seiten mit Retry/Backoff.
import { state, parseFavoriteCount } from './core.js';

const MAX_RETRIES       = 5;
const BACKOFF_BASE_MS   = 2000;
const MAX_BACKOFF_MS    = 30000;

// ── Rate-Limiting (zentral statt fixer Delays) ───────────────────────────────
// Nach dem Vorbild des Favorites-Search-Gallery-Scripts: ein zentraler
// RateLimiter mit konfigurierbarer Concurrency + Requests/Sekunde begrenzt
// alle Seiten-Fetches an einer Stelle, statt dass jede Schleife eigene
// FETCH_DELAY/POLL_DELAY/MAX_IN_FLIGHT-Konstanten mitführt.
class RateLimiter {
  constructor({ concurrency, ratePerSecond }) {
    this.concurrency = concurrency;
    this.delayMs = Math.round(1000 / ratePerSecond);
    this.active = 0;
    this.queue = [];
  }

  async run(fn) {
    if (this.active >= this.concurrency) {
      await new Promise(resolve => this.queue.push(resolve));
    }
    this.active += 1;
    try {
      await this.#tick();
      return await fn();
    } finally {
      this.active -= 1;
      const next = this.queue.shift();
      if (next) next();
    }
  }

  async #tick() {
    const last = this.lastRunAt || 0;
    const wait = Math.max(0, this.delayMs - (Date.now() - last));
    if (wait > 0) await new Promise(r => setTimeout(r, wait));
    this.lastRunAt = Date.now();
  }
}

export const pageRequestLimiter = new RateLimiter({ concurrency: 5, ratePerSecond: 1 });

// Robuster Count-Parser (wie im Favorites-Search-Gallery-Script): die
// Favoriten-Anzahl steht im Text des „Favorites“-Links im Profil – unabhängig
// von der tr/td-Tabellen-Struktur, die sich bei Layout-Änderungen verschiebt.
export async function getFavoritesCount(uid) {
  try {
    const resp = await fetch(`https://rule34.xxx/index.php?page=account&s=profile&id=${uid}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const doc = new DOMParser().parseFromString(await resp.text(), 'text/html');
    const favLink = Array.from(doc.querySelectorAll('a'))
    .find(a => a.href.includes('page=favorites&s=view'));
    if (!favLink || favLink.textContent === null) throw new Error('Favorites link not found');
    return parseFavoriteCount(favLink.textContent);
  } catch (e) {
    console.error('Error fetching favorites count:', e);
    return null;
  }
}

// Server-Add über den addfav.php-Endpoint (verifiziert im Favorites-Search-
// Gallery-Script). Antwort ist ein Status-Code: 0=error, 1=alreadyAdded,
// 2=loggedOut, 3=success. Liefert true nur bei 3 (erfolgreich hinzugefügt).
export async function addFavorite(id) {
  try {
    const resp = await fetch(`https://rule34.xxx/public/addfav.php?id=${id}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const status = parseInt(await resp.text(), 10);
    return status === 3;
  } catch (e) {
    console.error('Add favorite failed:', e);
    return false;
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
    // Alle Seiten-Fetches laufen durch den zentralen RateLimiter
    const response = await pageRequestLimiter.run(() => fetch(url));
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
