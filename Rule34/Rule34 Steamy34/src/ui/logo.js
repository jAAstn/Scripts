// ui/logo.js – Eingebettetes Logo
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 26980–26983.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.


// steamy34 icon: the steaming cup (mark C3 since 3.20.1), embedded so no extra download is needed
export function logoData() {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" fill="#050407"/><g transform="translate(-0.9 0)"><g fill="none" stroke="#39f3ff" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"><path d="M16 30h28v8a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12z"/><path d="M44 33h3a5 5 0 0 1 0 10h-3"/><path d="M26 24c-2.6-2.6 2.6-4.6 0-7.2s2.6-4.4 0-6.8"/><path d="M35 24c-2.6-2.6 2.6-4.6 0-7.2s2.6-4.4 0-6.8"/></g></g><g transform="translate(0.9 0.27)"><g fill="none" stroke="#ff3df2" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"><path d="M16 30h28v8a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12z"/><path d="M44 33h3a5 5 0 0 1 0 10h-3"/><path d="M26 24c-2.6-2.6 2.6-4.6 0-7.2s2.6-4.4 0-6.8"/><path d="M35 24c-2.6-2.6 2.6-4.6 0-7.2s2.6-4.4 0-6.8"/></g></g><g fill="none" stroke="#ffffff" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"><path d="M16 30h28v8a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12z"/><path d="M44 33h3a5 5 0 0 1 0 10h-3"/><path d="M26 24c-2.6-2.6 2.6-4.6 0-7.2s2.6-4.4 0-6.8"/><path d="M35 24c-2.6-2.6 2.6-4.6 0-7.2s2.6-4.4 0-6.8"/></g></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
