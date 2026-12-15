// version.js – die eine Quelle für @version im Userscript-Kopf.
// Der Wert ist die Version des Originals, das portiert wurde: build.js stempelt
// ihn in @version. Der Code selbst liest diese Konstante nicht; seine
// Versionsanzeige kommt wie im Original aus CHANGELOG[0].v
// ('Beta 3.27.3', siehe features/changelog.js) – compareVersions() erkennt
// daran die Stufe alpha/beta/release.
export const VERSION = '3.27.3-beta';
