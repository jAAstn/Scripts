// features/backup-state.js – wann zuletzt ein Backup geschrieben wurde
// Kleiner eigener Speicher, damit Backup-Wächter (extras.js) und der
// Datenschutz-Bereich (sync-code.js) ihn lesen können, ohne sich gegenseitig
// zu importieren (backup.js importiert sync-code.js).
export const LAST_BACKUP_KEY = 'steamy34_lastbackup';


export function lastBackupAt() {
    try { return +GM_getValue(LAST_BACKUP_KEY, 0) || 0; } catch (e) { return 0; }
}


export function markBackupSaved() {
    try { GM_setValue(LAST_BACKUP_KEY, Date.now()); } catch (e) {}
}
