// features/extras-pure.js – reine Helfer der Extras (kein DOM, kein Netz)
// Hier liegt die Logik, die tools/extras-test.mjs ohne Browser prüfen kann:
// Bibliothek vergleichen und Dateigrößen gruppieren.

// 1536 -> "1.5 KB"
// Gleicher Inhalt schon unter einer anderen Post-Nummer gespeichert?
// map: { [id]: { hash, size } } – gibt die andere Nummer zurück oder ''.
export function findStoredDuplicate(map, id, hash, size) {
    if (!hash) return '';
    const hit = Object.entries(map || {}).find(([k, v]) => k !== String(id) && v && v.hash === hash && (!v.size || v.size === size));
    return hit ? hit[0] : '';
}


export function formatBytes(n) {
    const b = Math.max(0, +n || 0);
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return (b / 1024).toFixed(b < 10240 ? 1 : 0) + ' KB';
    if (b < 1024 * 1024 * 1024) return (b / 1024 / 1024).toFixed(1) + ' MB';
    return (b / 1024 / 1024 / 1024).toFixed(2) + ' GB';
}


// files: [{ name, size, id }] – id ist die rule34-Post-Nummer oder ''
// markedIds: alle Post-Nummern, die steamy34 als geladen kennt
export function libraryReport(files, markedIds) {
    const list = Array.isArray(files) ? files : [];
    const marked = new Set((markedIds || []).map(String));
    const found = new Map();
    for (const f of list) {
        if (!f || !f.id) continue;
        const id = String(f.id);
        if (!found.has(id)) found.set(id, []);
        found.get(id).push(f);
    }
    return {
        total: list.length,
        bytes: list.reduce((s, f) => s + (+(f && f.size) || 0), 0),
        found,
        missing: [...marked].filter(id => !found.has(id)),
        unknown: list.filter(f => f && f.id && !marked.has(String(f.id))),
        noId: list.filter(f => f && !f.id)
    };
}


// Dateien gleicher Größe: nur die können exakt gleich sein (billige Vorwahl
// vor dem Hashen). Gruppen mit weniger als zwei Dateien fallen weg.
export function sameSizeGroups(files) {
    const by = new Map();
    for (const f of files || []) {
        const size = +(f && f.size) || 0;
        if (!f || size <= 0) continue;
        if (!by.has(size)) by.set(size, []);
        by.get(size).push(f);
    }
    return [...by.values()].filter(g => g.length > 1).map(g => ({ size: g[0].size, files: g }));
}


// entries: [{ name, size, hash }] – exakt gleiche Dateien (gleiche Größe,
// gleicher Hash) als Gruppen.
export function duplicateClusters(entries) {
    const by = new Map();
    for (const f of entries || []) {
        if (!f || !f.hash) continue;
        const key = f.size + ':' + f.hash;
        if (!by.has(key)) by.set(key, []);
        by.get(key).push(f);
    }
    return [...by.values()].filter(g => g.length > 1);
}
