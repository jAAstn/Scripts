// drive.js – optionale Google-Drive-Anbindung für Export/Import.
//
// Warum ein Token-Client und kein Authorization-Code-Fluss?
// Ein Userscript läuft im Browser einer fremden Seite (rule34.xxx) und hat
// keinen Server, der ein Client-Secret halten könnte. Google Identity Services
// (GIS) liefert das Access-Token deshalb direkt an den Browser – der Nutzer legt
// einmalig eine eigene, öffentliche OAuth-Client-ID an, ein Secret gibt es nicht.
//
// Scope `drive.file` = nur Dateien, die dieses Script selbst angelegt hat. Das
// ist ein nicht-sensitiver Scope (keine Google-Verification nötig) und bedeutet
// gleichzeitig: Der Import sieht keine beliebigen JSON-Dateien im Drive.
//
// Das Access-Token lebt ausschließlich im Modul (nie localStorage, nie Logs).
// Die Client-ID ist öffentlich und wird in localStorage gespeichert.

export const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
export const DRIVE_CLIENT_ID_KEY = 'driveClientId';
// Drive erlaubt einfache Uploads (Multipart/Media) nur bis 5 MB. 4 MB je
// Resumable-Chunk ist ein Vielfaches von 256 KB, wie Drive es verlangt.
export const UPLOAD_CHUNK_BYTES = 4 * 1024 * 1024;
// Reserve für den Multipart-Rahmen (Boundary + Metadaten) unter der 5-MB-Grenze.
export const MULTIPART_UPLOAD_LIMIT_BYTES = 4.5 * 1024 * 1024;

const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD_BASE = 'https://www.googleapis.com/upload/drive/v3/files';
const GIS_SRC = 'https://accounts.google.com/gsi/client';
const EXPORT_NAME_PREFIX = 'r34-favorites-';
const LIST_PAGE_SIZE = 1000;
const MAX_LIST_PAGES = 5;
const TOKEN_SAFETY_MS = 60_000;
const GIS_LOAD_TIMEOUT_MS = 15_000;
const TOKEN_WATCHDOG_MS = 90_000;
const REQUEST_TIMEOUT_MS = 60_000;
const UPLOAD_TIMEOUT_MS = 120_000;
const MAX_UPLOAD_RETRIES = 3;

export class DriveError extends Error {
  constructor(message, kind = 'drive', status = 0) {
    super(message);
    this.name = 'DriveError';
    this.kind = kind;
    this.status = status;
  }
}

// ── Token (nur im Speicher) ─────────────────────────────────────────────────
let driveToken = '';
let driveTokenExpiresAt = 0;
let pendingTokenRequest = null;
let gisLoadPromise = null;

export function isDriveTokenValid() {
  return Boolean(driveToken) && Date.now() < driveTokenExpiresAt;
}

export function resetDriveToken() {
  driveToken = '';
  driveTokenExpiresAt = 0;
}

// ── Pure Helfer (testbar ohne Netzwerk und ohne DOM) ────────────────────────
export function normalizeClientId(value) {
  const trimmed = String(value ?? '').trim().replace(/^['"]|['"]$/g, '').trim();
  return /^[A-Za-z0-9._-]+\.apps\.googleusercontent\.com$/.test(trimmed) ? trimmed : '';
}

export function loadDriveClientId() {
  try {
    return normalizeClientId(localStorage.getItem(DRIVE_CLIENT_ID_KEY));
  } catch {
    return '';
  }
}

// Ungültige Eingaben überschreiben einen bereits gespeicherten Wert nicht.
// Ein leerer Wert entfernt die Client-ID (Drive damit deaktiviert).
export function saveDriveClientId(value) {
  const normalized = normalizeClientId(value);
  try {
    if (normalized) {
      localStorage.setItem(DRIVE_CLIENT_ID_KEY, normalized);
      return normalized;
    }
    if (!String(value ?? '').trim()) {
      localStorage.removeItem(DRIVE_CLIENT_ID_KEY);
      return '';
    }
    return loadDriveClientId();
  } catch {
    return '';
  }
}

export function escapeDriveQueryValue(value) {
  return String(value ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function clampPageSize(value) {
  const size = Math.floor(Number(value));
  if (!Number.isSafeInteger(size) || size < 1) return LIST_PAGE_SIZE;
  return Math.min(size, 1000);
}

export function buildDriveListUrl({ name = '', nameContains = '', pageSize = LIST_PAGE_SIZE, pageToken = '' } = {}) {
  const conditions = ['trashed = false'];
  if (name) {
    conditions.push(`name = '${escapeDriveQueryValue(name)}'`);
  } else if (nameContains) {
    conditions.push(`name contains '${escapeDriveQueryValue(nameContains)}'`);
  }
  const params = new URLSearchParams();
  params.set('q', conditions.join(' and '));
  params.set('fields', 'files(id,name,modifiedTime,size),nextPageToken');
  params.set('orderBy', 'modifiedTime desc');
  params.set('pageSize', String(clampPageSize(pageSize)));
  if (pageToken) params.set('pageToken', String(pageToken));
  return `${DRIVE_API_BASE}?${params.toString()}`;
}

export function buildDriveDownloadUrl(fileId) {
  if (!fileId) throw new DriveError('Download ohne Datei-ID.', 'config');
  return `${DRIVE_API_BASE}/${encodeURIComponent(String(fileId))}?alt=media`;
}

export function buildDriveUploadUrl({ fileId = '', uploadType = 'multipart' } = {}) {
  if (!['multipart', 'resumable', 'media'].includes(uploadType)) {
    throw new DriveError(`Unbekannter Upload-Typ: ${uploadType}`, 'config');
  }
  const base = fileId ? `${DRIVE_UPLOAD_BASE}/${encodeURIComponent(String(fileId))}` : DRIVE_UPLOAD_BASE;
  const params = new URLSearchParams({
    uploadType,
    fields: 'id,name,size,modifiedTime',
  });
  return `${base}?${params.toString()}`;
}

export function buildMultipartBody({ metadata, json, boundary } = {}) {
  const safeBoundary = String(boundary ?? '').trim();
  if (!safeBoundary) throw new DriveError('Multipart-Upload ohne Boundary.', 'config');
  const meta = typeof metadata === 'string' ? metadata : JSON.stringify(metadata ?? {});
  const payload = typeof json === 'string' ? json : JSON.stringify(json ?? {});
  const delimiter = `--${safeBoundary}`;
  const body = [
    delimiter,
    'Content-Type: application/json; charset=UTF-8',
    '',
    meta,
    delimiter,
    'Content-Type: application/json; charset=UTF-8',
    '',
    payload,
    `${delimiter}--`,
    '',
  ].join('\r\n');
  return { body, contentType: `multipart/related; boundary=${safeBoundary}` };
}

// `r34-favorites-<userId>-<YYYY-MM-DD>.json` – datiert und sortierbar.
export function buildExportFileName(userId, date = new Date()) {
  const safeUser = String(userId ?? '').replace(/[^A-Za-z0-9_-]/g, '') || 'export';
  let day;
  if (date instanceof Date && !Number.isNaN(date.getTime())) {
    day = date.toISOString().slice(0, 10);
  } else {
    const raw = String(date ?? '');
    day = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : new Date().toISOString().slice(0, 10);
  }
  return `${EXPORT_NAME_PREFIX}${safeUser}-${day}.json`;
}

// Dateiname für Drive: Pfadtrenner und von Drive verbotene Zeichen ersetzen,
// `.json` erzwingen. Leer ⇒ Aufrufer entscheidet über einen Fallback.
export function normalizeExportName(name) {
  const base = String(name ?? '')
    .trim()
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, ' ');
  if (!base) return '';
  const withSuffix = /\.json$/i.test(base) ? base : `${base}.json`;
  return withSuffix.slice(0, 240);
}

// Chunk-Grenzen für einen Upload: `end` ist exklusiv.
export function chunkRanges(total, size = UPLOAD_CHUNK_BYTES) {
  const count = Math.floor(Number(total));
  const step = Math.floor(Number(size));
  if (!Number.isSafeInteger(count) || !Number.isSafeInteger(step) || count <= 0 || step <= 0) return [];
  const ranges = [];
  for (let start = 0; start < count; start += step) {
    ranges.push({ start, end: Math.min(start + step, count) });
  }
  return ranges;
}

// `Range: bytes=0-1048575` ⇒ Offset 1048576. Fehlt der Header (CORS), bleibt
// der vom Client erwartete Offset als Fallback.
export function resumeOffsetFromRange(rangeHeader, fallback = 0) {
  const match = String(rangeHeader ?? '').match(/bytes=(\d+)-(\d+)/);
  if (!match) return fallback;
  const end = Number(match[2]);
  return Number.isSafeInteger(end) && end >= 0 ? end + 1 : fallback;
}

// ── Google Identity Services laden (lazy) ───────────────────────────────────
function getGoogleOAuth2() {
  const pageWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : null;
  const fromPage = pageWindow?.google?.accounts?.oauth2;
  if (fromPage) return fromPage;
  const localWindow = typeof window !== 'undefined' ? window : null;
  return localWindow?.google?.accounts?.oauth2 || null;
}

function tokenErrorMessage(type) {
  switch (String(type || '')) {
    case 'popup_closed':
      return 'Das Google-Fenster wurde geschlossen, bevor die Anmeldung fertig war.';
    case 'popup_failed_to_open':
      return 'Das Google-Anmeldefenster konnte nicht geöffnet werden – blockiert eine Popup-Sperre oder eine COOP-Regel der Seite?';
    case 'access_denied':
      return 'Der Zugriff auf Google Drive wurde nicht erlaubt.';
    case 'interaction_required':
    case 'immediate_failed':
      return 'Google verlangt eine erneute Bestätigung – bitte den Dialog noch einmal öffnen und den Zugriff erlauben.';
    case 'invalid_client':
      return 'Die gespeicherte Google-Client-ID wird nicht akzeptiert.';
    case 'origin_mismatch':
      return 'Die Client-ID passt nicht zu dieser Seite: Trage https://rule34.xxx als autorisierte JavaScript-Quelle ein.';
    default:
      return `Google-Anmeldung fehlgeschlagen (${type || 'unbekannter Fehler'}).`;
  }
}

// Wird erst geladen, wenn Drive tatsächlich benutzt wird – kein Google-Request
// bei jedem Seitenaufbau von rule34.
export function loadGoogleIdentity() {
  const existing = getGoogleOAuth2();
  if (existing) return Promise.resolve(existing);
  if (gisLoadPromise) return gisLoadPromise;

  gisLoadPromise = new Promise((resolve, reject) => {
    const fail = (message) => {
      gisLoadPromise = null;
      reject(new DriveError(message, 'csp'));
    };
    const timer = setTimeout(
      () => fail('Das Google-Script wurde nicht innerhalb von 15 s geladen – blockiert eine CSP-Regel accounts.google.com?'),
      GIS_LOAD_TIMEOUT_MS,
    );
    const script = document.createElement('script');
    script.src = GIS_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      clearTimeout(timer);
      const oauth2 = getGoogleOAuth2();
      if (oauth2) {
        resolve(oauth2);
        return;
      }
      fail('Das Google-Script wurde geladen, stellt aber keine Anmeldung bereit – blockiert eine CSP-/Erweiterungs-Regel die Ausführung?');
    };
    script.onerror = () => {
      clearTimeout(timer);
      script.remove?.();
      fail('Das Google-Script konnte nicht geladen werden – blockiert eine CSP-, Adblock- oder Netzwerk-Regel accounts.google.com?');
    };
    (document.head || document.documentElement).appendChild(script);
  });
  return gisLoadPromise;
}

export function preloadGoogleIdentity() {
  if (!loadDriveClientId()) return;
  loadGoogleIdentity().catch(() => {
    // Der eigentliche Versuch zeigt die deutsche Fehlermeldung im Dialog.
  });
}

export function requestDriveToken({ force = false } = {}) {
  if (!force && isDriveTokenValid()) return Promise.resolve(driveToken);
  if (pendingTokenRequest) return pendingTokenRequest;

  const clientId = loadDriveClientId();
  if (!clientId) {
    return Promise.reject(new DriveError(
      'Keine Google-Client-ID gespeichert – bitte im Dialog unter „Google Drive einrichten“ eintragen.',
      'config',
    ));
  }

  pendingTokenRequest = new Promise((resolve, reject) => {
    let settled = false;
    const watchdog = setTimeout(() => {
      finish(() => {
        resetDriveToken();
        reject(new DriveError(
          'Google hat nicht geantwortet (90 s). Blockiert eine COOP-/CSP-Regel der Seite das Anmeldefenster?',
          'popup',
        ));
      });
    }, TOKEN_WATCHDOG_MS);

    function finish(callback) {
      if (settled) return;
      settled = true;
      clearTimeout(watchdog);
      callback();
    }

    const failWithType = (type) => finish(() => {
      resetDriveToken();
      reject(new DriveError(tokenErrorMessage(type), 'auth'));
    });
    let consentRetried = false;

    loadGoogleIdentity().then((oauth2) => {
      if (settled) return;
      try {
        const client = oauth2.initTokenClient({
          client_id: clientId,
          scope: DRIVE_SCOPE,
          // Erlaubt das stille Mitnehmen bereits erteilter Scopes (Default).
          include_granted_scopes: true,
          // GIS würde sonst bei JEDEM Token `select_account` zeigen. Der leere
          // Prompt fragt nur beim ersten Mal und danach still nach einem Token.
          prompt: '',
          callback: (response) => finish(() => {
            const token = String(response?.access_token || '');
            if (!token) {
              reject(new DriveError('Google hat kein Zugriffstoken geliefert.', 'auth'));
              return;
            }
            const granted = String(response?.scope || '').split(/\s+/).filter(Boolean);
            if (!granted.includes(DRIVE_SCOPE)) {
              resetDriveToken();
              reject(new DriveError(
                'Google hat den Drive-Zugriff (Scope drive.file) nicht erteilt. Bitte den Zugriff im Dialog erlauben.',
                'scope',
              ));
              return;
            }
            const expiresIn = Number(response?.expires_in);
            driveToken = token;
            driveTokenExpiresAt = Date.now()
              + Math.max(0, (Number.isFinite(expiresIn) ? expiresIn : 3600) * 1000 - TOKEN_SAFETY_MS);
            resolve(token);
          }),
          error_callback: (error) => {
            const type = error?.type || error?.message || 'unknown';
            // Mit prompt:'' kann Google nach einem Widerruf eine neue
            // Zustimmung verlangen. Einmal mit Consent-Prompt nachfassen,
            // statt den Nutzer in einer Sackgasse stehen zu lassen.
            if (!consentRetried && (type === 'interaction_required' || type === 'immediate_failed')) {
              consentRetried = true;
              try {
                client.requestAccessToken({ prompt: 'consent' });
                return;
              } catch {
                // Fällt unten auf die normale Fehlermeldung zurück.
              }
            }
            failWithType(type);
          },
        });
        client.requestAccessToken();
      } catch (error) {
        finish(() => reject(new DriveError(
          `Google-Anmeldung konnte nicht gestartet werden: ${error?.message || error}`,
          'auth',
        )));
      }
    }).catch((error) => finish(() => reject(error)));
  }).finally(() => {
    pendingTokenRequest = null;
  });

  return pendingTokenRequest;
}

// ── Netzwerk ────────────────────────────────────────────────────────────────
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readHeader(response, name) {
  const headers = response?.headers;
  if (!headers || typeof headers.get !== 'function') return null;
  return headers.get(name) ?? headers.get(String(name).toLowerCase()) ?? null;
}

function isDriveNetworkError(error) {
  return error instanceof DriveError && (error.kind === 'network' || error.kind === 'timeout');
}

// 429 und 5xx sind transient; 401 wird genau einmal mit frischem Token
// wiederholt; 4xx sonst nicht.
function isRetryableDriveStatus(status) {
  return status === 429 || status >= 500;
}

export async function driveErrorFromResponse(response, context = 'Google-Drive-Anfrage') {
  const status = Number(response?.status) || 0;
  let detail = '';
  try {
    const raw = await response?.text?.();
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        detail = String(parsed?.error?.message || parsed?.error_description || '').slice(0, 200);
      } catch {
        // Kein JSON – der Status reicht für die Meldung.
      }
    }
  } catch {
    // Body nicht lesbar – ebenfalls unkritisch.
  }

  const hints = {
    400: 'Die Anfrage wurde von Google abgelehnt.',
    401: 'Die Google-Anmeldung ist abgelaufen oder ungültig.',
    403: 'Zugriff verweigert. Ist die Drive API im Google-Cloud-Projekt aktiviert und der Scope drive.file erlaubt?',
    404: 'Die Datei wurde nicht gefunden (evtl. gelöscht).',
    429: 'Google Drive drosselt die Anfragen (Rate-Limit).',
  };
  const hint = hints[status]
    || (status >= 500 ? 'Google Drive ist gerade nicht erreichbar.' : 'Unerwartete Antwort von Google Drive.');
  const suffix = detail ? ` – ${detail}` : '';
  return new DriveError(`${context} fehlgeschlagen (HTTP ${status}): ${hint}${suffix}`, 'http', status);
}

export async function driveFetchRaw(url, {
  method = 'GET',
  headers = {},
  body,
  timeoutMs = REQUEST_TIMEOUT_MS,
  signal,
} = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const forwardAbort = () => controller.abort();

  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', forwardAbort, { once: true });
  }

  try {
    return await fetch(url, {
      method,
      headers,
      body,
      // Keine rule34- oder Google-Cookies mitsenden – nur das Bearer-Token.
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      signal: controller.signal,
    });
  } catch (error) {
    if (controller.signal.aborted) {
      throw new DriveError(
        `Google Drive hat nicht innerhalb von ${Math.round(timeoutMs / 1000)} s geantwortet.`,
        'timeout',
      );
    }
    throw new DriveError(
      `Google Drive ist nicht erreichbar (Netzwerk, CORS oder Offline): ${error?.message || error}`,
      'network',
    );
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', forwardAbort);
  }
}

async function ensureDriveToken() {
  return isDriveTokenValid() ? driveToken : requestDriveToken();
}

// Wrapper um fetch + Authorization, Retry und deutsche Fehlermeldungen.
// `retryable` ist bewusst opt-in: einen Multipart-Upload darf man nicht blind
// wiederholen, sonst entstehen Duplikate in Drive.
export async function driveRequest(url, {
  method = 'GET',
  headers = {},
  body,
  retryable = false,
  retries = 2,
  context = 'Google-Drive-Anfrage',
  timeoutMs = REQUEST_TIMEOUT_MS,
} = {}) {
  let authRetried = false;
  let attempt = 0;

  while (attempt <= retries) {
    const token = await ensureDriveToken();
    let response;
    try {
      response = await driveFetchRaw(url, {
        method,
        headers: { ...headers, Authorization: `Bearer ${token}` },
        body,
        timeoutMs,
      });
    } catch (error) {
      if (!isDriveNetworkError(error) || !retryable || attempt >= retries) throw error;
      attempt += 1;
      await sleep(500 * attempt);
      continue;
    }

    if (response.status === 401 && !authRetried) {
      // Genau ein frischer Token-Versuch, ohne das Retry-Budget zu verbrauchen.
      authRetried = true;
      resetDriveToken();
      continue;
    }
    // 308 ist der reguläre Zwischenstand eines Resumable-Uploads, kein Fehler.
    if (response.status === 308 || response.ok) return response;

    if (retryable && isRetryableDriveStatus(response.status) && attempt < retries) {
      attempt += 1;
      await sleep(500 * attempt);
      continue;
    }
    throw await driveErrorFromResponse(response, context);
  }

  throw new DriveError(`${context} fehlgeschlagen: keine Antwort von Google Drive.`, 'network');
}

// ── Öffentliche Drive-Operationen (von ui.js genutzt) ───────────────────────
async function findDriveExportByName(name) {
  const response = await driveRequest(buildDriveListUrl({ name, pageSize: 10 }), {
    retryable: true,
    context: 'Vorhandenen Export suchen',
  });
  const data = await response.json().catch(() => null);
  const files = Array.isArray(data?.files) ? data.files : [];
  return files.length ? files[0] : null;
}

export async function listDriveExports() {
  const files = [];
  const seenIds = new Set();
  const seenTokens = new Set();
  let pageToken = '';

  for (let page = 0; page < MAX_LIST_PAGES; page += 1) {
    const response = await driveRequest(buildDriveListUrl({
      nameContains: EXPORT_NAME_PREFIX,
      pageSize: LIST_PAGE_SIZE,
      pageToken,
    }), {
      retryable: true,
      context: 'Exporte auflisten',
    });
    const data = await response.json().catch(() => null);
    if (!data || !Array.isArray(data.files)) {
      throw new DriveError('Google Drive hat eine unerwartete Dateiliste geliefert.', 'format');
    }

    for (const file of data.files) {
      if (!file?.id || seenIds.has(String(file.id))) continue;
      seenIds.add(String(file.id));
      const size = Number(file.size);
      files.push({
        id: String(file.id),
        name: String(file.name || ''),
        modifiedTime: file.modifiedTime || null,
        size: Number.isFinite(size) ? size : null,
      });
    }

    const next = data.nextPageToken ? String(data.nextPageToken) : '';
    // Ein wiederholter oder fehlender Token beendet die Pagination – sonst
    // würden Seiten doppelt geladen oder die Schleife endlos laufen.
    if (!next || seenTokens.has(next)) break;
    seenTokens.add(next);
    pageToken = next;
  }

  return files;
}

export async function downloadDriveExport(fileId) {
  const response = await driveRequest(buildDriveDownloadUrl(fileId), {
    retryable: true,
    context: 'Export herunterladen',
  });
  let raw;
  try {
    raw = await response.text();
  } catch (error) {
    throw new DriveError(`Der Download brach ab: ${error?.message || error}`, 'network');
  }
  try {
    return JSON.parse(raw);
  } catch {
    throw new DriveError('Die Datei in Google Drive ist kein gültiges JSON. Wurde sie außerhalb des Scripts verändert?', 'format');
  }
}

async function readUploadedFile(response, expectedName = '') {
  let data = null;
  try {
    data = await response.json();
  } catch {
    // unten behandelt
  }
  if (!data || !data.id) {
    throw new DriveError(
      'Google Drive hat den Upload nicht bestätigt (keine Datei-ID in der Antwort) – die Datei ist möglicherweise unvollständig.',
      'upload',
    );
  }
  const size = Number(data.size);
  return {
    id: String(data.id),
    name: String(data.name || expectedName || ''),
    size: Number.isFinite(size) ? size : null,
  };
}

async function createDriveFile(name, text) {
  const boundary = `r34fav_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
  const { body, contentType } = buildMultipartBody({
    metadata: { name, mimeType: 'application/json' },
    json: text,
    boundary,
  });
  const response = await driveRequest(buildDriveUploadUrl({ uploadType: 'multipart' }), {
    method: 'POST',
    headers: { 'Content-Type': contentType },
    body,
    context: 'Export hochladen',
  });
  return readUploadedFile(response, name);
}

async function replaceDriveFileContent(fileId, text) {
  const response = await driveRequest(buildDriveUploadUrl({ fileId, uploadType: 'media' }), {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: text,
    context: 'Export aktualisieren',
  });
  return readUploadedFile(response, '');
}

// Chunk-PUT mit eigenem 401-Handling (die Session-URL bleibt dieselbe).
async function putUploadChunk(sessionUrl, contentRange, body) {
  let authRetried = false;
  for (;;) {
    const token = await ensureDriveToken();
    const response = await driveFetchRaw(sessionUrl, {
      method: 'PUT',
      headers: {
        'Content-Range': contentRange,
        Authorization: `Bearer ${token}`,
      },
      body,
      timeoutMs: UPLOAD_TIMEOUT_MS,
    });
    if (response.status === 401 && !authRetried) {
      authRetried = true;
      resetDriveToken();
      continue;
    }
    return response;
  }
}

// Nach einem Netzwerkfehler weiß der Client nicht, ob der Chunk ankam. Der
// Status-Request fragt den vom Server bestätigten Offset ab, statt blind zu
// wiederholen.
async function queryUploadOffset(sessionUrl, total) {
  const response = await putUploadChunk(sessionUrl, `bytes */${total}`, undefined);
  if (response.status === 308) {
    const offset = resumeOffsetFromRange(readHeader(response, 'Range'), 0);
    return { complete: false, offset: Number.isFinite(offset) ? offset : 0 };
  }
  if (response.ok) return { complete: true, response };
  if (response.status === 404) {
    throw new DriveError('Die Upload-Session ist abgelaufen – bitte den Export erneut starten.', 'upload');
  }
  throw await driveErrorFromResponse(response, 'Upload-Status prüfen');
}

async function uploadDriveExportResumable(text, { name, fileId = '', onProgress } = {}) {
  const bytes = new TextEncoder().encode(text);
  const total = bytes.length;

  const response = await driveRequest(buildDriveUploadUrl({ fileId, uploadType: 'resumable' }), {
    method: fileId ? 'PATCH' : 'POST',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      'X-Upload-Content-Type': 'application/json',
      'X-Upload-Content-Length': String(total),
    },
    body: JSON.stringify({ name, mimeType: 'application/json' }),
    // Die Session allein legt noch keine Datei an; ein erneutes Init ist
    // gefahrlos, ein erneuter Multipart-Upload wäre es nicht.
    retryable: true,
    context: 'Upload-Session starten',
  });

  const sessionUrl = readHeader(response, 'Location');
  if (!sessionUrl) {
    throw new DriveError(
      'Google Drive hat keine Upload-URL geliefert (Location-Header fehlt – evtl. von CORS verdeckt). Bitte den Export erneut starten.',
      'upload',
    );
  }

  const chunks = chunkRanges(total, UPLOAD_CHUNK_BYTES);
  let offset = 0;
  let cursor = 0;
  let failures = 0;
  onProgress?.({ loaded: 0, total });

  while (offset < total) {
    while (cursor < chunks.length && chunks[cursor].end <= offset) cursor += 1;
    if (cursor >= chunks.length) break;

    const chunk = chunks[cursor];
    const start = Math.max(offset, chunk.start);
    const end = chunk.end;
    const contentRange = `bytes ${start}-${end - 1}/${total}`;

    let chunkResponse;
    try {
      chunkResponse = await putUploadChunk(sessionUrl, contentRange, bytes.subarray(start, end));
    } catch (error) {
      if (!isDriveNetworkError(error) || failures >= MAX_UPLOAD_RETRIES) throw error;
      failures += 1;
      let status;
      try {
        status = await queryUploadOffset(sessionUrl, total);
      } catch (statusError) {
        // Auch die Statusabfrage kann am Netz scheitern: den Chunk vom selben
        // Offset erneut senden, solange Retry-Budget übrig ist.
        if (!isDriveNetworkError(statusError) || failures >= MAX_UPLOAD_RETRIES) throw statusError;
        failures += 1;
        await sleep(500 * failures);
        continue;
      }
      if (status.complete) return readUploadedFile(status.response, name);
      if (status.offset < offset) cursor = 0;
      offset = status.offset;
      continue;
    }

    if (chunkResponse.ok) {
      onProgress?.({ loaded: total, total });
      return readUploadedFile(chunkResponse, name);
    }

    if (chunkResponse.status === 308) {
      const rangeHeader = readHeader(chunkResponse, 'Range');
      let next;
      if (rangeHeader) {
        next = resumeOffsetFromRange(rangeHeader, end);
      } else {
        // Ohne Range-Header (CORS) nicht raten, sondern den vom Server
        // bestätigten Offset erfragen – sonst könnten Bytes übersprungen werden.
        const status = await queryUploadOffset(sessionUrl, total);
        if (status.complete) {
          onProgress?.({ loaded: total, total });
          return readUploadedFile(status.response, name);
        }
        next = status.offset;
        if (next < offset) cursor = 0;
      }
      if (!Number.isFinite(next) || next <= start) {
        throw new DriveError('Google Drive hat beim Upload keinen Fortschritt bestätigt – bitte erneut exportieren.', 'upload');
      }
      offset = next;
      failures = 0;
      onProgress?.({ loaded: Math.min(offset, total), total });
      continue;
    }

    if ((chunkResponse.status === 429 || chunkResponse.status >= 500) && failures < MAX_UPLOAD_RETRIES) {
      failures += 1;
      await sleep(500 * failures);
      let status;
      try {
        status = await queryUploadOffset(sessionUrl, total);
      } catch (statusError) {
        if (!isDriveNetworkError(statusError) || failures >= MAX_UPLOAD_RETRIES) throw statusError;
        failures += 1;
        continue;
      }
      if (status.complete) return readUploadedFile(status.response, name);
      if (status.offset < offset) cursor = 0;
      offset = status.offset;
      continue;
    }

    if (chunkResponse.status === 404) {
      throw new DriveError('Die Upload-Session ist abgelaufen – bitte den Export erneut starten.', 'upload');
    }
    throw await driveErrorFromResponse(chunkResponse, 'Export hochladen');
  }

  throw new DriveError(
    'Der Upload wurde von Google Drive nicht als abgeschlossen bestätigt – die Datei ist möglicherweise unvollständig. Bitte erneut exportieren.',
    'upload',
  );
}

// Öffentlicher Einstieg: entscheidet zwischen Multipart (klein) und Resumable
// (groß) und aktualisiert eine vorhandene Datei mit gleichem Namen, statt sie
// zu duplizieren.
export async function uploadDriveExport(json, { name, onProgress } = {}) {
  const text = typeof json === 'string' ? json : JSON.stringify(json);
  if (!text) throw new DriveError('Leerer Export – nichts hochzuladen.', 'config');
  const fileName = normalizeExportName(name) || buildExportFileName('export');
  const total = new TextEncoder().encode(text).length;

  let existing = null;
  try {
    existing = await findDriveExportByName(fileName);
  } catch (error) {
    // Kein harter Abbruch: ohne Treffer wird einfach eine neue Datei angelegt.
    console.warn('Drive: vorhandene Datei konnte nicht geprüft werden:', error?.message || error);
  }

  if (total <= MULTIPART_UPLOAD_LIMIT_BYTES) {
    return existing
      ? replaceDriveFileContent(String(existing.id), text)
      : createDriveFile(fileName, text);
  }
  return uploadDriveExportResumable(text, {
    name: fileName,
    fileId: existing?.id ? String(existing.id) : '',
    onProgress,
  });
}
