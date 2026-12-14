// tools/template-lines.mjs – erkennt, an welchen Zeilen ein Template-Literal
// (Backticks) noch offen ist. Solche Zeilen sind *Inhalt* einer Zeichenkette:
// ihre Einrückung darf beim Umbau nicht verändert werden, sonst ändert sich
// der CSS-/HTML-Text. Gibt pro Zeile true zurück, wenn die Zeile im rohen
// Template-Text beginnt.
export function templateLineMask(text) {
    const lines = text.split('\n');
    const mask = [];
    const stack = []; // Frames: {inExpr: boolean, brace: number}
    let mode = 'code'; // code | sq | dq | tpl | lineComment | blockComment

    for (let li = 0; li < lines.length; li++) {
        mask.push(mode === 'tpl');
        const line = lines[li];
        for (let i = 0; i < line.length; i++) {
            const c = line[i];
            const next = line[i + 1];
            const top = stack[stack.length - 1];

            if (mode === 'lineComment') break;
            if (mode === 'blockComment') {
                if (c === '*' && next === '/') { mode = 'code'; i++; }
                continue;
            }
            if (mode === 'sq' || mode === 'dq') {
                if (c === '\\') { i++; continue; }
                if ((mode === 'sq' && c === "'") || (mode === 'dq' && c === '"')) mode = 'code';
                continue;
            }
            if (mode === 'tpl') {
                if (c === '\\') { i++; continue; }
                if (c === '`') { stack.pop(); mode = 'code'; continue; }
                if (c === '$' && next === '{') {
                    // Ausdruck innerhalb *dieses* Templates: kein neuer Frame,
                    // sonst gerät der Stack beim Schließen durcheinander.
                    const frame = stack[stack.length - 1];
                    frame.inExpr = true;
                    frame.brace = 0;
                    mode = 'code';
                    i++;
                    continue;
                }
                continue;
            }
            // code
            if (c === '/' && next === '/') { mode = 'lineComment'; break; }
            if (c === '/' && next === '*') { mode = 'blockComment'; i++; continue; }
            if (c === "'") { mode = 'sq'; continue; }
            if (c === '"') { mode = 'dq'; continue; }
            if (c === '`') { stack.push({ inExpr: false, brace: 0 }); mode = 'tpl'; continue; }
            if (top && top.inExpr) {
                if (c === '{') top.brace++;
                else if (c === '}') {
                    if (top.brace > 0) top.brace--;
                    else { top.inExpr = false; mode = 'tpl'; }
                }
            }
        }
        if (mode === 'lineComment') mode = 'code';
    }
    return mask;
}
