// Unit-Tests für die puren Helfer aus src/drive.js.
// Kein Netzwerk, kein DOM, keine echten Google-Werte.

globalThis.localStorage = (() => {
  const store = new Map();
  return {
    getItem: key => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: key => store.delete(key),
    clear: () => store.clear(),
  };
})();

const {
  DRIVE_SCOPE,
  DRIVE_CLIENT_ID_KEY,
  UPLOAD_CHUNK_BYTES,
  MULTIPART_UPLOAD_LIMIT_BYTES,
  DriveError,
  normalizeClientId,
  loadDriveClientId,
  saveDriveClientId,
  escapeDriveQueryValue,
  buildDriveListUrl,
  buildDriveDownloadUrl,
  buildDriveUploadUrl,
  buildMultipartBody,
  buildExportFileName,
  normalizeExportName,
  chunkRanges,
  resumeOffsetFromRange,
  isDriveTokenValid,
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
const throwsDriveError = (fn) => {
  try {
    fn();
    return false;
  } catch (error) {
    return error instanceof DriveError;
  }
};

console.log('Client-ID:');
check('gültige Client-ID', normalizeClientId('123-abc.apps.googleusercontent.com'), '123-abc.apps.googleusercontent.com');
check('trimmt Leerraum und Anführungszeichen', normalizeClientId('  "123-abc.apps.googleusercontent.com" '), '123-abc.apps.googleusercontent.com');
check('akzeptiert Punkt, Unterstrich, Bindestrich', normalizeClientId('a_b.c-d.apps.googleusercontent.com'), 'a_b.c-d.apps.googleusercontent.com');
check('lehnt eine URL ab', normalizeClientId('https://console.cloud.google.com/apis/credentials'), '');
check('lehnt fremde Domain ab', normalizeClientId('123-abc.example.com'), '');
check('lehnt leeren Wert ab', normalizeClientId('   '), '');

console.log('Speichern der Client-ID:');
check('speichert gültig', saveDriveClientId(' 42-x.apps.googleusercontent.com '), '42-x.apps.googleusercontent.com');
check('lädt den gespeicherten Wert', loadDriveClientId(), '42-x.apps.googleusercontent.com');
check('Key wie dokumentiert', DRIVE_CLIENT_ID_KEY, 'driveClientId');
check('ungültiger Wert überschreibt nichts', [saveDriveClientId('kaputt'), loadDriveClientId()], ['42-x.apps.googleusercontent.com', '42-x.apps.googleusercontent.com']);
check('leerer Wert entfernt die ID', [saveDriveClientId(''), loadDriveClientId()], ['', '']);

console.log('Query-Escaping:');
check('escaped einfaches Anführungszeichen', escapeDriveQueryValue("a'b"), "a\\'b");
check('escaped Backslash', escapeDriveQueryValue('a\\b'), 'a\\\\b');

console.log('Drive-URLs:');
const listUrl = new URL(buildDriveListUrl({ name: 'r34-favorites-1-2026-12-01.json' }));
check('Liste: Endpoint', listUrl.origin + listUrl.pathname, 'https://www.googleapis.com/drive/v3/files');
check('Liste: exakter Name', listUrl.searchParams.get('q'), "trashed = false and name = 'r34-favorites-1-2026-12-01.json'");
check('Liste: Felder', listUrl.searchParams.get('fields'), 'files(id,name,modifiedTime,size),nextPageToken');
check('Liste: Sortierung', listUrl.searchParams.get('orderBy'), 'modifiedTime desc');
check('Liste: pageSize 1000', listUrl.searchParams.get('pageSize'), '1000');

const containsUrl = new URL(buildDriveListUrl({ nameContains: 'r34-favorites-', pageToken: 'tok 1', pageSize: 5000 }));
check('Liste: contains statt exaktem Namen', containsUrl.searchParams.get('q'), "trashed = false and name contains 'r34-favorites-'");
check('Liste: pageSize wird geklemmt', containsUrl.searchParams.get('pageSize'), '1000');
check('Liste: pageToken', containsUrl.searchParams.get('pageToken'), 'tok 1');

check('Download-URL', buildDriveDownloadUrl('abc/def'), 'https://www.googleapis.com/drive/v3/files/abc%2Fdef?alt=media');
check('Download ohne ID wirft', throwsDriveError(() => buildDriveDownloadUrl('')), true);

const createUrl = new URL(buildDriveUploadUrl({ uploadType: 'multipart' }));
check('Upload: neuer Multipart-Endpoint', createUrl.origin + createUrl.pathname, 'https://www.googleapis.com/upload/drive/v3/files');
check('Upload: Typ', createUrl.searchParams.get('uploadType'), 'multipart');
const updateUrl = new URL(buildDriveUploadUrl({ fileId: 'f 1', uploadType: 'media' }));
check('Upload: Update-Endpoint mit Datei-ID', updateUrl.origin + updateUrl.pathname, 'https://www.googleapis.com/upload/drive/v3/files/f%201');
check('Upload: fields', updateUrl.searchParams.get('fields'), 'id,name,size,modifiedTime');
check('Upload: unbekannter Typ wirft', throwsDriveError(() => buildDriveUploadUrl({ uploadType: 'bogus' })), true);

console.log('Multipart-Body:');
const multipart = buildMultipartBody({
  metadata: { name: 'x.json' },
  json: '{"a":1}',
  boundary: 'test-boundary',
});
check('Multipart: Content-Type', multipart.contentType, 'multipart/related; boundary=test-boundary');
check('Multipart: Metadaten-Teil', multipart.body.includes('Content-Type: application/json; charset=UTF-8\r\n\r\n{"name":"x.json"}'), true);
check('Multipart: JSON-Teil', multipart.body.includes('\r\n\r\n{"a":1}\r\n--test-boundary--'), true);
check('Multipart: endet korrekt', multipart.body.endsWith('--test-boundary--\r\n'), true);
check('Multipart: fehlende Boundary wirft', throwsDriveError(() => buildMultipartBody({ metadata: {}, json: '{}' })), true);

console.log('Dateinamen:');
check('datiert pro Nutzer', buildExportFileName('1234', new Date('2026-12-01T12:00:00Z')), 'r34-favorites-1234-2026-12-01.json');
check('entfernt Sonderzeichen', buildExportFileName('a/b c', '2026-01-02'), 'r34-favorites-abc-2026-01-02.json');
check('ohne Nutzer → export', buildExportFileName('', '2026-01-02'), 'r34-favorites-export-2026-01-02.json');
check('normalizeExportName ergänzt .json', normalizeExportName('r34-favorites-1-2026-12-01'), 'r34-favorites-1-2026-12-01.json');
check('normalizeExportName ersetzt Pfadtrenner', normalizeExportName('a/b:c'), 'a-b-c.json');
check('normalizeExportName: leer bleibt leer', normalizeExportName('  '), '');

console.log('Chunk-Ranges:');
check('exakt teilbar', chunkRanges(8, 4), [{ start: 0, end: 4 }, { start: 4, end: 8 }]);
check('mit Rest', chunkRanges(10, 4), [{ start: 0, end: 4 }, { start: 4, end: 8 }, { start: 8, end: 10 }]);
check('leer bei 0 Bytes', chunkRanges(0, 4), []);
check('ungültige Chunk-Größe', chunkRanges(10, 0), []);

console.log('Resume-Offset:');
check('Range → Offset', resumeOffsetFromRange('bytes=0-1048575', 0), 1048576);
check('ohne Range → Fallback', resumeOffsetFromRange(null, 42), 42);
check('kaputter Range → Fallback', resumeOffsetFromRange('bytes=abc', 7), 7);
check('Ein-Byte-Range', resumeOffsetFromRange('bytes=0-0', 0), 1);

console.log('Token und Konstanten:');
resetDriveToken();
check('Token ist anfangs ungültig', isDriveTokenValid(), false);
check('Scope', DRIVE_SCOPE, 'https://www.googleapis.com/auth/drive.file');
check('Chunk-Größe 4 MB', UPLOAD_CHUNK_BYTES, 4 * 1024 * 1024);
check('Multipart-Grenze 4,5 MB', MULTIPART_UPLOAD_LIMIT_BYTES, 4.5 * 1024 * 1024);
const sample = new DriveError('Beispiel', 'http', 403);
check('DriveError-Form', [sample.name, sample.kind, sample.status, sample instanceof Error], ['DriveError', 'http', 403, true]);

console.log(`\n${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
