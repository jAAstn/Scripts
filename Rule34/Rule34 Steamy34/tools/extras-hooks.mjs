// tools/extras-hooks.mjs – Wächter für die Extras-Haken
//
// Die Extras hängen an kleinen Haken in portierten Dateien (Events, postId,
// Einstellungen). Wird eine neue Originalversion übernommen, fehlen diese
// Haken zuerst. Dieses Werkzeug prüft sie und lässt `npm test` scheitern,
// damit keine Fassung ohne Extras entsteht.
//
//   node tools/extras-hooks.mjs          prüft src/
//   node tools/extras-hooks.mjs --quiet   nur Fehler
//
// Was zu tun ist, wenn ein Haken fehlt: docs/update-upstream.md.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const quiet = process.argv.includes('--quiet');

const HOOKS = {
    'src/init.js': ['features/extras.js', 'mountExtras()'],
    'src/core/settings.js': ['dupGuard: true', "['dupGuard'", "id: 'extras'"],
    'src/features/download.js': ['./dup-guard.js', 'duplicateOk(', 'postId: id'],
    'src/ui/windows.js': ['postId: id'],
    'src/features/api.js': ['postId: postIdFrom'],
    'src/features/following.js': ['s34-followbox-rendered'],
    'src/ui/tag-menu.js': ['s34-tag-menu', 's34-close-menu'],
    'src/features/downloads-window.js': ['s34-downloads-rendered'],
    'src/features/notes.js': ['export function setNotes'],
    'src/features/folder-import.js': ['export function importDownloadedIds', 'export function scanFileNames', 'export function postIdFromFileName'],
    'src/features/collections.js': ['laterOpenCount'],
    'src/features/collections-sync.js': ['LATER_DONE_KEY', 'laterOpenPosts', 'markLaterDone'],
    'src/features/backup.js': ['backup-state.js', 's34-backup-now', 'laterDone'],
    'src/features/sync-code.js': ['s34-open-notes', 'steamy34_later_done', 'lastBackupAt'],
    'src/ui/popup.js': ['markLaterDone', 's34-pv-laterdone'],
};

const MODULES = [
    'src/features/extras.js',
    'src/features/extras-pure.js',
    'src/features/extras-ui.js',
    'src/features/backup-state.js',
    'src/features/inbox.js',
    'src/features/dossier.js',
    'src/features/library-search.js',
    'src/features/dup-guard.js',
];

const problems = [];
for (const [file, needles] of Object.entries(HOOKS)) {
    const p = path.join(ROOT, file);
    if (!fs.existsSync(p)) { problems.push(`${file}: fehlt`); continue; }
    const text = fs.readFileSync(p, 'utf8');
    for (const needle of needles) {
        if (!text.includes(needle)) problems.push(`${file}: Haken fehlt – ${needle}`);
    }
}
for (const file of MODULES) {
    if (!fs.existsSync(path.join(ROOT, file))) problems.push(`${file}: Extras-Modul fehlt`);
}

if (problems.length) {
    console.error('\nExtras-Haken fehlen (' + problems.length + '):');
    problems.forEach(p => console.error('  ✗ ' + p));
    console.error('\nSiehe docs/update-upstream.md → „Extras-Haken nach der Übernahme“.');
    process.exit(1);
}
if (!quiet) {
    const n = Object.values(HOOKS).reduce((s, list) => s + list.length, 0);
    console.log(`Extras-Haken vollständig: ${n} in ${Object.keys(HOOKS).length} Dateien, ${MODULES.length} Extras-Module.`);
}
