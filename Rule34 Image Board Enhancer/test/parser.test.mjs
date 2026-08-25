// Unit-Tests für die pure Helfer (src/core.js + src/title-colors.js) –
// reine Logik, kein DOM/GM nötig.
// core.js liest document.location.hostname beim Modul-Load (site-Erkennung),
// daher wird vor dem Import ein minimales document-Stub gesetzt.
// Lauf: node test/parser.test.mjs
globalThis.document = { location: { hostname: 'rule34.xxx' } };

const { getBaseTag, parseTagsString, computeFit } = await import('../src/core.js');
const { parseSearchTokens, tokenMatchesDb } = await import('../src/title-colors.js');

let pass = 0, fail = 0;
const eq = (actual, expected) => JSON.stringify(actual) === JSON.stringify(expected);
const check = (desc, actual, expected) => {
  const ok = eq(actual, expected);
  ok ? pass++ : fail++;
  console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};

console.log('getBaseTag:');
check('Pair-Tag → linker Teil', getBaseTag('(+mithrandirart+~+user:mithrandirart2+)'), 'mithrandirart');
check('einfacher Tag → unverändert', getBaseTag('azex'), 'azex');
check('user:-Tag → unverändert', getBaseTag('user:jastn'), 'user:jastn');
check('Pair-Tag mit Leerzeichen → getrimmt', getBaseTag('(+a b+~+user:x+)'), 'a b');

console.log('parseTagsString:');
check('einfacher Tag', parseTagsString('azex'), ['azex']);
check('mehrere Tags', parseTagsString('azex mithrandirart'), ['azex', 'mithrandirart']);
check('Pair-Tag → Kanon-Form', parseTagsString('(mithrandirart~user:mithrandirart2)'), ['(+mithrandirart+~+user:mithrandirart2+)']);
check('Pair-Tag mit Leerzeichen → +-Ersetzung', parseTagsString('(a b~user:x)'), ['(+a+b+~+user:x+)']);
check('user:-Tag bleibt', parseTagsString('user:jastn'), ['user:jastn']);
check('negiert → verworfen', parseTagsString('-azex'), []);
check('special (rating:) → verworfen', parseTagsString('rating:safe'), []);
check('comparison (score:>5) → verworfen', parseTagsString('score:>5'), []);
check('Mischung', parseTagsString('azex sort:score user:someone'), ['azex', 'user:someone']);
check('leerer String → null', parseTagsString(''), null);
check('nur Leerzeichen → null', parseTagsString('   '), null);

console.log('parseSearchTokens:');
check('einfacher Token', parseSearchTokens('azex'), ['azex']);
check('Ignorier-Liste gefiltert', parseSearchTokens('azex sort:score -animated height:>1000 -video -animation'), ['azex']);
check('user:-Präfix entfernt', parseSearchTokens('user:jastn azex'), ['jastn', 'azex']);
check('Großschreibung normalisiert', parseSearchTokens('AZEX'), ['azex']);
check('Pair-Tag in Suche', parseSearchTokens('(mithrandirart~user:mithrandirart2)'), ['mithrandirart', 'mithrandirart2']);
check('leerer Input → []', parseSearchTokens(''), []);

console.log('tokenMatchesDb:');
check('Treffer', tokenMatchesDb(['azex'], 'azex othertag'), true);
check('kein Treffer', tokenMatchesDb(['azex'], 'othertag'), false);
check('leere DB → false', tokenMatchesDb(['azex'], ''), false);
check('undefined DB → false', tokenMatchesDb(['azex'], undefined), false);
check('Pair-Liste: Basis-Treffer', tokenMatchesDb(['mithrandirart'], '(+mithrandirart+~+user:mithrandirart2+)'), true);
check('user:-DB → Basis-Treffer', tokenMatchesDb(['mithrandirart2'], 'user:mithrandirart2'), true);
check('user:-Token vs. user:-DB', tokenMatchesDb(['azex'], 'user:azex'), true);
check('Großschreibung in DB', tokenMatchesDb(['azex'], 'AZEX'), true);
check('leere Suchliste → false', tokenMatchesDb([], 'azex'), false);
check('mehrere Token, einer trifft', tokenMatchesDb(['azex', 'foo'], 'foo'), true);

console.log('computeFit:');
check('Fenster breiter als Content (Höhe begrenzt)', computeFit(1.25, 1, 1000, 800), { width: 800, height: 800 });
check('Content breiter als Fenster (Breite begrenzt)', computeFit(1.25, 2, 1000, 800), { width: 1000, height: 500 });
check('gleiche Aspect-Ratio → Else-Zweig', computeFit(1.25, 1.25, 1000, 800), { width: 1000, height: 800 });
check('4:3-Fenster vs. 4:3-Content', computeFit(4 / 3, 4 / 3, 640, 480), { width: 640, height: 480 });
check('0/0-Fall (NaN-Höhe wie Original)', computeFit(0, 0, 0, 0), { width: 0, height: NaN });

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
