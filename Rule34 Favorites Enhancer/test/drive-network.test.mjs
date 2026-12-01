// Netzwerk-Tests für src/drive.js gegen gemocktes fetch und gemockte
// Google Identity Services. Keine echten Google-Aufrufe, keine echten Tokens.

globalThis.localStorage = (() => {
  const store = new Map();
  return {
    getItem: key => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: key => store.delete(key),
    clear: () => store.clear(),
  };
})();

const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
let tokenRequests = 0;
let tokenScope = DRIVE_SCOPE;
let tokenClientConfig = null;
let tokenErrorQueue = [];
let lastTokenRequestOptions = null;

const oauth2 = {
  initTokenClient(config) {
    tokenClientConfig = config;
    return {
      requestAccessToken(options = {}) {
        tokenRequests += 1;
        lastTokenRequestOptions = options;
        const errorType = tokenErrorQueue.shift();
        if (errorType) {
          queueMicrotask(() => config.error_callback({ type: errorType }));
          return;
        }
        const token = `token-${tokenRequests}`;
        queueMicrotask(() => config.callback({
          access_token: token,
          expires_in: 3600,
          scope: tokenScope,
        }));
      },
    };
  },
};

// drive.js liest google.accounts.oauth2 über window/unsafeWindow.
globalThis.window = { google: { accounts: { oauth2 } } };
globalThis.localStorage.setItem('driveClientId', 'test-client.apps.googleusercontent.com');

const {
  DriveError,
  listDriveExports,
  downloadDriveExport,
  uploadDriveExport,
  resetDriveToken,
} = await import('../src/drive.js');

let pass = 0;
let fail = 0;
const eq = (actual, expected) => JSON.stringify(actual) === JSON.stringify(expected);
const check = (description, actual, expected) => {
  const ok = eq(actual, expected);
  ok ? pass++ : fail++;
  console.log(`${ok ? '  ✓ ' : '  ✗ '}${description}${ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`}`);
};

// Antwort-Mock mit case-insensitivem headers.get und wiederverwendbarem Body.
const response = ({ status = 200, body = '', jsonBody } = {}, headers = {}) => {
  const raw = jsonBody !== undefined ? JSON.stringify(jsonBody) : body;
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: {
      get: (name) => {
        const wanted = String(name).toLowerCase();
        const found = Object.keys(headers).find(key => key.toLowerCase() === wanted);
        return found ? headers[found] : null;
      },
    },
    text: async () => raw,
    json: async () => JSON.parse(raw),
  };
};

const reset = () => {
  resetDriveToken();
  tokenRequests = 0;
  tokenScope = DRIVE_SCOPE;
  tokenErrorQueue = [];
  lastTokenRequestOptions = null;
};

console.log('Liste mit Pagination:');
reset();
let calls = [];
globalThis.fetch = async (url, options = {}) => {
  calls.push({ url: String(url), method: options.method || 'GET', headers: options.headers || {} });
  if (calls.length === 1) {
    return response({
      jsonBody: {
        files: [
          { id: 'f1', name: 'r34-favorites-1-2026-12-01.json', modifiedTime: '2026-12-01T10:00:00Z', size: '1234' },
          { id: 'f1', name: 'doppelt', size: '1' },
        ],
        nextPageToken: 'p2',
      },
    });
  }
  return response({
    jsonBody: {
      files: [{ id: 'f2', name: 'r34-favorites-1-2026-11-30.json', modifiedTime: '2026-11-30T10:00:00Z', size: '999' }],
      // Gleicher Token wie zuvor: die Schleife muss abbrechen, nicht endlos laufen.
      nextPageToken: 'p2',
    },
  });
};
const files = await listDriveExports();
check('zwei Seiten, doppelte ID verworfen', files.map(file => file.id), ['f1', 'f2']);
check('Abbruch bei wiederholtem nextPageToken', calls.length, 2);
check('Größe als Zahl', files[0].size, 1234);
check('Authorization gesetzt', calls[0].headers.Authorization, 'Bearer token-1');
check('Liste nutzt die contains-Query', new URL(calls[0].url).searchParams.get('q').includes("name contains 'r34-favorites-'"), true);
check('Token-Client: leerer Prompt (kein Kontowechsel je Token)', tokenClientConfig?.prompt, '');
check('Token-Client: Scope', tokenClientConfig?.scope, DRIVE_SCOPE);
check('Token-Client: Client-ID', tokenClientConfig?.client_id, 'test-client.apps.googleusercontent.com');
check('Token-Client: include_granted_scopes', tokenClientConfig?.include_granted_scopes, true);

console.log('Fehlerantworten:');
reset();
globalThis.fetch = async () => response({
  status: 403,
  body: JSON.stringify({ error: { message: 'The user has not granted the app access' } }),
});
let forbidden = null;
try {
  await listDriveExports();
} catch (error) {
  forbidden = error;
}
check('403 → DriveError', forbidden instanceof DriveError, true);
check('403 → Status und Hinweis auf die Drive API', [forbidden?.status, forbidden?.message.includes('Drive API')], [403, true]);

console.log('Download:');
reset();
globalThis.fetch = async () => response({ body: JSON.stringify({ images: [{ id: 1 }] }) });
check('Download liefert geparstes JSON', await downloadDriveExport('f1'), { images: [{ id: 1 }] });

globalThis.fetch = async () => response({ body: '<html>kein JSON</html>' });
let badJson = null;
try {
  await downloadDriveExport('f1');
} catch (error) {
  badJson = error;
}
check('kaputter Download → deutscher Formatfehler', [badJson instanceof DriveError, badJson?.kind], [true, 'format']);

console.log('Multipart-Upload (klein):');
reset();
calls = [];
const exportText = JSON.stringify({ images: [{ id: '1' }] });
globalThis.fetch = async (url, options = {}) => {
  calls.push({
    url: String(url),
    method: options.method || 'GET',
    headers: options.headers || {},
    body: options.body,
  });
  if (String(url).includes('upload/drive')) {
    return response({ jsonBody: { id: 'new-1', name: 'r34-favorites-1-2026-12-01.json', size: String(exportText.length) } });
  }
  return response({ jsonBody: { files: [] } });
};
const created = await uploadDriveExport(exportText, { name: 'r34-favorites-1-2026-12-01.json' });
check('Datei angelegt', [created.id, created.name], ['new-1', 'r34-favorites-1-2026-12-01.json']);
const createCall = calls.find(call => call.url.includes('upload/drive'));
check('POST auf den Upload-Endpoint', createCall.method, 'POST');
check('Body enthält Metadaten', createCall.body.includes('"name":"r34-favorites-1-2026-12-01.json"'), true);
check('Body enthält den JSON-Inhalt', createCall.body.includes(exportText), true);
check('Content-Type ist multipart/related', String(createCall.headers['Content-Type']).startsWith('multipart/related; boundary='), true);

console.log('Media-Update (vorhandene Datei):');
reset();
calls = [];
globalThis.fetch = async (url, options = {}) => {
  calls.push({ url: String(url), method: options.method || 'GET', headers: options.headers || {}, body: options.body });
  if (String(url).includes('upload/drive')) {
    return response({ jsonBody: { id: 'old-1', name: 'r34-favorites-1-2026-12-01.json' } });
  }
  return response({ jsonBody: { files: [{ id: 'old-1', name: 'r34-favorites-1-2026-12-01.json', size: '10' }] } });
};
const updated = await uploadDriveExport(exportText, { name: 'r34-favorites-1-2026-12-01.json' });
check('bestehende Datei wird aktualisiert', updated.id, 'old-1');
const updateCall = calls.find(call => call.url.includes('upload/drive'));
check('PATCH mit uploadType=media', [updateCall.method, updateCall.url.includes('uploadType=media')], ['PATCH', true]);
check('kein Multipart-Rahmen', updateCall.body, exportText);

console.log('Abgelaufener Token (401):');
reset();
calls = [];
globalThis.fetch = async (url, options = {}) => {
  calls.push({ url: String(url), headers: options.headers || {} });
  if (calls.length === 1) return response({ status: 401, body: '{"error":{"message":"Invalid Credentials"}}' });
  return response({ jsonBody: { files: [] } });
};
await listDriveExports();
check('401 → genau ein neuer Token', tokenRequests, 2);
check('401 → Anfrage wiederholt', calls.length, 2);
check('zweite Anfrage nutzt den neuen Token', calls[1].headers.Authorization, 'Bearer token-2');

console.log('Rate-Limit (429):');
reset();
let attempts = 0;
globalThis.fetch = async () => {
  attempts += 1;
  if (attempts === 1) return response({ status: 429, body: '{}' });
  return response({ jsonBody: { files: [] } });
};
check('429 wird mit Backoff wiederholt', [(await listDriveExports()).length, attempts], [0, 2]);

console.log('Consent-Nachfrage nach Widerruf:');
reset();
tokenErrorQueue = ['interaction_required'];
globalThis.fetch = async () => response({ jsonBody: { files: [] } });
const consentResult = await listDriveExports();
check('interaction_required → einmaliger Retry', [consentResult.length, tokenRequests], [0, 2]);
check('Retry nutzt den Consent-Prompt', lastTokenRequestOptions?.prompt, 'consent');

console.log('Resumable Upload (> 4,5 MB):');
reset();
calls = [];
const bigText = JSON.stringify({ images: [], pad: 'x'.repeat(5 * 1024 * 1024) });
const bigTotal = Buffer.byteLength(bigText, 'utf8');
const progress = [];
let chunkCount = 0;
globalThis.fetch = async (url, options = {}) => {
  const target = String(url);
  calls.push({ url: target, method: options.method || 'GET', headers: options.headers || {} });
  if (target.includes('/upload/drive') && target.includes('uploadType=resumable')) {
    return response({}, { Location: 'https://upload.example/session-1' });
  }
  if (target === 'https://upload.example/session-1') {
    chunkCount += 1;
    const match = String(options.headers['Content-Range']).match(/bytes (\d+)-(\d+)\/(\d+)/);
    const end = Number(match[2]) + 1;
    if (end < bigTotal) {
      return response({ status: 308 }, { Range: `bytes=0-${end - 1}` });
    }
    return response({ jsonBody: { id: 'big-1', name: 'big.json', size: String(bigTotal) } });
  }
  return response({ jsonBody: { files: [] } });
};
const bigResult = await uploadDriveExport(bigText, { name: 'big.json', onProgress: (value) => progress.push(value) });
check('Upload abgeschlossen', [bigResult.id, bigResult.size], ['big-1', bigTotal]);
check('zwei Chunks gesendet', chunkCount, 2);
check('Progress beginnt bei 0 und endet bei total', [progress[0].loaded, progress.at(-1).loaded], [0, bigTotal]);
check('X-Upload-Content-Length gesetzt', calls.find(call => call.url.includes('uploadType=resumable')).headers['X-Upload-Content-Length'], String(bigTotal));

console.log('Resumable Upload ohne Bestätigung:');
reset();
chunkCount = 0;
globalThis.fetch = async (url, options = {}) => {
  const target = String(url);
  if (target.includes('uploadType=resumable')) return response({}, { Location: 'https://upload.example/session-2' });
  if (target === 'https://upload.example/session-2') {
    chunkCount += 1;
    const match = String(options.headers['Content-Range']).match(/bytes (\d+)-(\d+)\//);
    return response({ status: 308 }, { Range: `bytes=0-${match[2]}` });
  }
  return response({ jsonBody: { files: [] } });
};
let incomplete = null;
try {
  await uploadDriveExport(bigText, { name: 'big.json' });
} catch (error) {
  incomplete = error;
}
check('unvollständiger Upload wirft', incomplete instanceof DriveError, true);
check('Fehlertext nennt die fehlende Bestätigung', incomplete?.message.includes('nicht als abgeschlossen'), true);
check('beide Chunks wurden versucht', chunkCount, 2);

console.log('Resumable Upload ohne Location:');
reset();
globalThis.fetch = async url => (String(url).includes('uploadType=resumable')
  ? response({})
  : response({ jsonBody: { files: [] } }));
let noLocation = null;
try {
  await uploadDriveExport(bigText, { name: 'big.json' });
} catch (error) {
  noLocation = error;
}
check('fehlende Upload-URL → klarer Hinweis', noLocation?.message.includes('Location-Header'), true);

console.log('Konfiguration und Scope:');
globalThis.localStorage.removeItem('driveClientId');
reset();
globalThis.fetch = async () => {
  throw new Error('fetch darf ohne Client-ID nicht laufen');
};
let noClient = null;
try {
  await listDriveExports();
} catch (error) {
  noClient = error;
}
check('ohne Client-ID kein Netzwerk', [noClient instanceof DriveError, noClient?.kind], [true, 'config']);
globalThis.localStorage.setItem('driveClientId', 'test-client.apps.googleusercontent.com');

reset();
tokenScope = 'openid email';
let scopeError = null;
try {
  await listDriveExports();
} catch (error) {
  scopeError = error;
}
check('fehlender drive.file-Scope wird abgelehnt', [scopeError instanceof DriveError, scopeError?.kind], [true, 'scope']);
tokenScope = DRIVE_SCOPE;

console.log(`\n${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
