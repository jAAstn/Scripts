#!/usr/bin/env node
/**
 * merge-personal.cjs — Persönliche Änderungen auf eine frische Upstream-`src/` anwenden.
 *
 * Warum: Die persönlichen Änderungen (Custom Auto-Suspend Times, Popup-Zeitanzeige,
 * Favicon-Durchreichung, History-Cleanup, ZeroRAM-Migration, eigene Icons, Shortcuts)
 * müssen bei jedem Upstream-Update erneut eingebaut werden. Dieses Skript überträgt
 * sie automatisch auf eine frische Upstream-Quelle und meldet jede Stelle, an der
 * der Upstream-Code so stark umgebaut wurde, dass der Anker nicht mehr passt.
 *
 * Nutzung:
 *   node tools/merge-personal.cjs <upstream> <out-dir> [--check] [--assets <dir>]
 *
 *   <upstream>   Pfad zum frisch geclonten Upstream-Repo ODER direkt zu dessen
 *                `src/`-Ordner. Ist es ein Repo-Root, wird automatisch `src/` genommen.
 *   <out-dir>    Zielordner (wird neu angelegt, muss leer sein oder fehlen).
 *   --check      Nur prüfen, ob alle Anker gefunden werden; es wird nichts geschrieben.
 *   --assets     Quelle für Binärdateien (Icons). Default: "../9.0.1 Persönliche Verändert"
 *                relativ zum Skriptordner.
 *
 * Exit-Codes: 0 = alles anwendbar; 1 = es gab Konflikte (Details im Bericht).
 *
 * NEUE PERSÖNLICHE ÄNDERUNG HINZUFÜGEN (Anleitung):
 *   1. In `FILES` einen Eintrag ergänzen: `{ path, change, edits: [...] }`.
 *   2. Edit-Typen:
 *        { kind: 'insertBefore', anchor, block }        // Zeile vor dem Anker einfügen
 *        { kind: 'insertAfter',  anchor, block }        // Zeile nach dem Anker einfügen
 *        { kind: 'replaceBlock', anchor, replacement }  // exakte Zeilenfolge ersetzen
 *        { kind: 'replaceLine',  anchor, replacement }  // Einzelzeile ersetzen
 *      `anchor` ist eine exakte Zeile (oder bei replaceBlock ein Array exakter Zeilen),
 *      `block`/`replacement` sind Arrays von Zeilen (ohne Zeilenende).
 *   3. Große Blöcke mit Backticks/Backslashes in `tools/blocks/<name>.txt` ablegen und
 *      mit `blockFile: 'tools/blocks/<name>.txt'` referenzieren (statt `block:`).
 *   4. Binärdateien (Icons) in `ASSETS` eintragen.
 *   5. Prüfen: `node tools/merge-personal.cjs <upstream> /tmp/test --check`
 *      und danach den Changelog oben in `PERSOENLICHE_AENDERUNGEN.md` fortschreiben.
 */

'use strict';

const fs   = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
// Registry — die 7 persönlichen Änderungen als Anker-Edits
// ---------------------------------------------------------------------------

const BLOCKS_DIR = path.join(__dirname, 'blocks');

function blockFile(name) {
  return fs.readFileSync(path.join(BLOCKS_DIR, name), 'utf8').split('\n');
}
// Die Blockdateien enden mit einer abschließenden Leerzeile; das letzte leere
// Element nach dem finalen \n entfernen.
function blockFileTrim(name) {
  const lines = blockFile(name);
  if (lines[lines.length - 1] === '') lines.pop();
  return lines;
}

const FILES = [
  // ── 1. Custom Auto-Suspend Times ──────────────────────────────────────────
  {
    path: 'js/gsStorage.js',
    change: '1-custom-suspend-times',
    edits: [
      { kind: 'insertAfter', anchor: "  ALWAYS_SUSPEND_LIST           : 'gsAlwaysSuspendList',",
        block: ["  CUSTOM_SUSPEND_TIMES          : 'gsCustomSuspendTimes',"] },
      { kind: 'insertAfter', anchor: "    defaults[gsStorage.ALWAYS_SUSPEND_LIST] = '';",
        block: ["    defaults[gsStorage.CUSTOM_SUSPEND_TIMES] = '';"] },
    ],
  },
  {
    path: 'js/tgs.js',
    change: '1-custom-suspend-times',
    edits: [
      { kind: 'insertBefore', anchor: '  async function resetAutoSuspendTimerForTab(tab) {',
        block: blockFileTrim('tgs_custom_block.txt') },
      { kind: 'replaceBlock',
        anchor: [
          '    let suspendTime = await gsStorage.getOption(gsStorage.SUSPEND_TIME);',
          '    // A battery-specific timeout (#252) only kicks in when one is actually set and we',
          '    // know for certain we\'re running unplugged — isCharging() returns undefined (not',
          '    // false) both when navigator.getBattery is unavailable in this MV3 service worker',
          '    // and before its initial promise resolves, so an explicit === false check is',
          '    // required here; treating "unknown" as "unplugged" would apply the override while',
          '    // still on AC.',
          '    if ((await isCharging()) === false) {',
          '      const suspendTimeOnBattery = await gsStorage.getOption(gsStorage.SUSPEND_TIME_ON_BATTERY);',
          '      if (suspendTimeOnBattery !== \'\') {',
          '        suspendTime = suspendTimeOnBattery;',
          '      }',
          '    }',
          '    if (',
          '      (await gsUtils.isProtectedActiveTab(tab)) ||',
          '      isNaN(suspendTime) ||',
          '      suspendTime <= 0',
          '    ) {',
          '      return;',
          '    }',
          '',
          '    const timeToSuspend = suspendTime * (1000 * 60);',
        ],
        replacement: [
          '    // Custom Auto-Suspend Times override the global/battery timeout: a matching',
          '    // positive rule wins, and a matching 0-minute rule means this tab is never',
          '    // suspended.',
          '    const customMinutes = await getCustomSuspendMinutesForUrl(await getCustomSuspendTimes(), gsUtils.getTabUrl(tab));',
          '    if (customMinutes !== null && customMinutes <= 0) {',
          '      return;',
          '    }',
          '',
          '    let suspendTime = await gsStorage.getOption(gsStorage.SUSPEND_TIME);',
          '    // A battery-specific timeout (#252) only kicks in when one is actually set and we',
          '    // know for certain we\'re running unplugged — isCharging() returns undefined (not',
          '    // false) both when navigator.getBattery is unavailable in this MV3 service worker',
          '    // and before its initial promise resolves, so an explicit === false check is',
          '    // required here; treating "unknown" as "unplugged" would apply the override while',
          '    // still on AC.',
          '    if ((await isCharging()) === false) {',
          '      const suspendTimeOnBattery = await gsStorage.getOption(gsStorage.SUSPEND_TIME_ON_BATTERY);',
          '      if (suspendTimeOnBattery !== \'\') {',
          '        suspendTime = suspendTimeOnBattery;',
          '      }',
          '    }',
          '    if (customMinutes !== null) {',
          '      suspendTime = String(customMinutes);',
          '    }',
          '    if (',
          '      (await gsUtils.isProtectedActiveTab(tab)) ||',
          '      isNaN(parseFloat(suspendTime)) ||',
          '      parseFloat(suspendTime) <= 0',
          '    ) {',
          '      return;',
          '    }',
          '',
          '    const timeToSuspend = parseFloat(suspendTime) * (1000 * 60);',
        ] },
      { kind: 'replaceLine',
        anchor: "    if (effectiveSuspendTime === '0') {",
        replacement: [
          '    //tabs with their own positive custom suspend time stay "normal" even when',
          '    //the global/battery timeout is 0 (mirrors the timer/eligibility logic)',
          "    if (effectiveSuspendTime === '0' && !(await hasCustomSuspendTimeForUrl(tab.url))) {",
        ] },
      { kind: 'insertAfter', anchor: '    resetAutoSuspendTimerForAllTabs,',
        block: [
          '    getSuspendTimeInfoForUrl,',
          '    hasCustomSuspendTimeForUrl,',
          '    removeTabHistoryForSuspendedTab,',
        ] },
    ],
  },
  {
    path: 'js/gsTabSuspendManager.js',
    change: '1-custom-suspend-times',
    edits: [
      { kind: 'replaceLine',
        anchor: "      if (effectiveSuspendTime === '0') {",
        replacement: [
          '      // Global "never suspend" still blocks suspension, unless this tab has its',
          '      // own positive timeout from the custom auto-suspend times list.',
          "      if (effectiveSuspendTime === '0' && !(await tgs.hasCustomSuspendTimeForUrl(tab.url))) {",
        ] },
    ],
  },
  {
    path: 'js/gsUtils.js',
    change: '1-custom-suspend-times',
    edits: [
      { kind: 'insertAfter',
        anchor: '            changedSettingKeys.includes(gsStorage.SUSPEND_TIME) ||',
        block: ['            changedSettingKeys.includes(gsStorage.CUSTOM_SUSPEND_TIMES) ||'] },
    ],
  },
  {
    path: 'js/options.js',
    change: '1-custom-suspend-times',
    edits: [
      { kind: 'insertAfter', anchor: '    alwaysSuspendList: gsStorage.ALWAYS_SUSPEND_LIST,',
        block: ['    customSuspendTimes: gsStorage.CUSTOM_SUSPEND_TIMES,'] },
    ],
  },
  {
    path: 'options.html',
    change: '1-custom-suspend-times',
    edits: [
      { kind: 'replaceBlock',
        anchor: [
          '        <a id="forceSuspendAlwaysListBtn" href="#alwaysSuspendLbl" data-i18n="__MSG_html_options_always_suspend_force__"></a>',
          '      </div>',
          '    </div>',
        ],
        replacement: [
          '        <a id="forceSuspendAlwaysListBtn" href="#alwaysSuspendLbl" data-i18n="__MSG_html_options_always_suspend_force__"></a>',
          '      </div>',
          '      <div class="formRow autoSuspendOption">',
          '        <label id="customSuspendTimesLbl" for="customSuspendTimes" data-i18n="__MSG_html_options_always_suspend_custom_times_title__"></label>',
          '        <span data-i18n-tooltip="__MSG_html_options_always_suspend_custom_times_tooltip_line1a__',
          '__MSG_html_options_always_suspend_custom_times_tooltip_line1b__',
          '',
          '__MSG_html_options_always_suspend_custom_times_tooltip_line2a__',
          '__MSG_html_options_always_suspend_custom_times_tooltip_line2b__">',
          '          <svg class="tooltipIcon icon" aria-hidden="true" focusable="false"><use href="img/icons.svg#circle-help"></use></svg>',
          '        </span>',
          '        <textarea id="customSuspendTimes" class="option" rows="5" cols="50"></textarea>',
          '      </div>',
          '    </div>',
        ] },
    ],
  },
  {
    path: '_locales/en/messages.json',
    change: '1-custom-suspend-times',
    edits: [
      { kind: 'insertAfter',
        anchor: ['  "html_options_always_suspend_force": {', '    "message": "Suspend matching tabs now"', '  },'],
        block: [
          '  "html_options_always_suspend_custom_times_title": {',
          '    "message": "Custom Auto-Suspend Times:"',
          '  },',
          '  "html_options_always_suspend_custom_times_tooltip_line1a": {',
          '    "message": "Override the global suspend timeout for specific URLs. One"',
          '  },',
          '  "html_options_always_suspend_custom_times_tooltip_line1b": {',
          '    "message": "entry per line, in the format PATTERN : MINUTES."',
          '  },',
          '  "html_options_always_suspend_custom_times_tooltip_line2a": {',
          '    "message": "Same matching rules as the list above, plus wildcards"',
          '  },',
          '  "html_options_always_suspend_custom_times_tooltip_line2b": {',
          '    "message": "(https://*id=*). Example: youtube.com : 10. 0 = never."',
          '  },',
        ] },
    ],
  },

  // ── 2. Popup-Anzeige „Will suspend after …" ───────────────────────────────
  {
    path: 'js/popup.js',
    change: '2-popup-suspend-time-detail',
    edits: [
      { kind: 'insertBefore', anchor: '  function setSuspendCurrentVisibility(tabStatus) {',
        block: blockFileTrim('popup_suspendtime_detail.txt') },
      { kind: 'replaceBlock',
        anchor: [
          "        gsUtils.getMessage('js_popup_normal') +",
          '        " <a href=\'#\'>" +',
          "        gsUtils.getMessage('js_popup_normal_pause') +",
          "        '</a>';",
        ],
        replacement: [
          "        gsUtils.getMessage('js_popup_normal') +",
          '        " <a href=\'#\'>" +',
          "        gsUtils.getMessage('js_popup_normal_pause') +",
          "        '</a>';",
          '      statusDetail += await getSuspendTimeDetail();',
        ] },
    ],
  },
  {
    path: 'css/popup.css',
    change: '2-popup-suspend-time-detail',
    edits: [
      { kind: 'replaceBlock',
        anchor: ['.hidden {', '  display: none;', '}'],
        replacement: [
          '.hidden {',
          '  display: none;',
          '}',
          '',
          '.statusTimeDetail {',
          '  display: block;',
          '  font-size: var(--text-xs);',
          '  opacity: 0.8;',
          '  margin-top: var(--space-1);',
          '}',
        ] },
    ],
  },
  {
    path: '_locales/en/messages.json',
    change: '2-popup-suspend-time-detail',
    edits: [
      { kind: 'insertAfter',
        anchor: ['  "js_popup_normal_pause": {', '    "message": "Not now"', '  },'],
        block: [
          '  "js_popup_suspend_time_minutes": {',
          '    "message": "Will suspend after $mins$ min",',
          '    "placeholders": {',
          '      "mins": {',
          '        "content": "$1"',
          '      }',
          '    }',
          '  },',
          '  "js_popup_suspend_time_hours": {',
          '    "message": "Will suspend after $hours$ h",',
          '    "placeholders": {',
          '      "hours": {',
          '        "content": "$1"',
          '      }',
          '    }',
          '  },',
          '  "js_popup_suspend_time_custom": {',
          '    "message": " (custom)"',
          '  },',
        ] },
    ],
  },

  // ── 3. Favicon-Durchreichung (data:-URL) ──────────────────────────────────
  {
    path: 'js/gsUtils.js',
    change: '3-favicon-passthrough',
    edits: [
      { kind: 'replaceLine', anchor: '  generateSuspendedUrl: (url, title, scrollPos) => {',
        replacement: ['  generateSuspendedUrl: (url, title, scrollPos, favIconUrl) => {'] },
      { kind: 'replaceBlock',
        anchor: ["    const args = `#ttl=${encodedTitle}&pos=${scrollPos || '0'}&uri=${url}`;"],
        replacement: blockFileTrim('gsutils_favicon_args.txt') },
    ],
  },
  {
    path: 'js/gsTabSuspendManager.js',
    change: '3-favicon-passthrough',
    edits: [
      { kind: 'replaceBlock',
        anchor: [
          '        const suspendedUrl = gsUtils.generateSuspendedUrl(',
          '          tab.url,',
          '          savedTabInfo.title,',
          '          0,',
          '        );',
        ],
        replacement: [
          '        const suspendedUrl = gsUtils.generateSuspendedUrl(',
          '          tab.url,',
          '          savedTabInfo.title,',
          '          0,',
          '          tab.favIconUrl,',
          '        );',
        ] },
      { kind: 'replaceLine',
        anchor: '    const suspendedUrl = gsUtils.generateSuspendedUrl(tab.url, tab.title, tabInfo.scrollPos,);',
        replacement: ['    const suspendedUrl = gsUtils.generateSuspendedUrl(tab.url, tab.title, tabInfo.scrollPos, tab.favIconUrl,);'] },
      { kind: 'replaceLine',
        anchor: '        suspendedUrl = gsUtils.generateSuspendedUrl(tab.url, tab.title, 0);',
        replacement: ['        suspendedUrl = gsUtils.generateSuspendedUrl(tab.url, tab.title, 0, tab.favIconUrl);'] },
    ],
  },
  {
    path: 'js/gsTabDiscardManager.js',
    change: '3-favicon-passthrough',
    edits: [
      { kind: 'replaceLine',
        anchor: '      const suspendedUrl = gsUtils.generateSuspendedUrl(tab.url, tab.title, 0);',
        replacement: ['      const suspendedUrl = gsUtils.generateSuspendedUrl(tab.url, tab.title, 0, tab.favIconUrl);'] },
    ],
  },
  {
    path: 'js/gsSession.js',
    change: '3-favicon-passthrough',
    edits: [
      { kind: 'replaceLine',
        anchor: '      url = gsUtils.generateSuspendedUrl(sessionTab.url, sessionTab.title);',
        replacement: ['      url = gsUtils.generateSuspendedUrl(sessionTab.url, sessionTab.title, 0, sessionTab.favIconUrl);'] },
    ],
  },
  {
    path: 'js/suspended.js',
    change: '3-favicon-passthrough',
    edits: [
      { kind: 'replaceLine',
        anchor: '    const faviconMeta = await gsFavicon.getFaviconMeta(tab);',
        replacement: [
          '    let faviconMeta = null;',
          '    // A custom (data URL) favicon injected at runtime is carried through the',
          '    // suspended URL (mirrors ZeroRAM) and rendered exactly like any other',
          '    // favicon: full colour in the top bar, 50% transparent tab icon.',
          "    const customFaviconUrl = gsUtils.decodeString(gsUtils.getHashVariable('favicon', suspendedUrl) || '');",
          '    // A data: favicon can never match a default favicon fingerprint, and',
          '    // buildFaviconMeta already rejects empty/transparent images and load',
          '    // failures, so no extra validity check is needed here.',
          "    if (customFaviconUrl && customFaviconUrl.startsWith('data:')) {",
          '      try {',
          '        const builtMeta = await gsFavicon.buildFaviconMeta(customFaviconUrl);',
          '        if (builtMeta) {',
          '          faviconMeta = builtMeta;',
          '        }',
          '      }',
          '      catch (error) {',
          "        gsUtils.warning('suspended', 'Failed to build faviconMeta from custom favicon', error);",
          '      }',
          '    }',
          '    if (!faviconMeta) {',
          '      faviconMeta = await gsFavicon.getFaviconMeta(tab);',
          '    }',
        ] },
    ],
  },

  // ── 4. History-Cleanup für Suspended-Platzhalter ──────────────────────────
  {
    path: 'js/tgs.js',
    change: '4-history-cleanup',
    edits: [
      { kind: 'insertBefore',
        anchor: '  function removeTabHistoryForUnsuspendedTab(suspendedUrl) {',
        block: [
          '  // Mirror ZeroRAM Suspender: remove the suspended placeholder URL from browser',
          '  // history as soon as the tab is suspended. Navigating to a chrome-extension://',
          '  // page via chrome.tabs.update still creates a history entry; without cleanup',
          '  // the history gets flooded with one entry per suspended tab.',
          '  function removeTabHistoryForSuspendedTab(suspendedUrl) {',
          '    if (!suspendedUrl) return;',
          '    chrome.history.deleteUrl({ url: suspendedUrl }).catch(() => {});',
          '  }',
          '',
        ] },
      { kind: 'insertAfter',
        anchor: '      gsTabSuspendManager.unqueueTabForSuspension(tab); //safety precaution',
        block: [
          '      // Retry history cleanup for the placeholder once it has fully loaded: the',
          '      // entry may not exist yet when the immediate deleteUrl ran at suspend time',
          '      // (mirrors ZeroRAM Suspender).',
          '      if (gsUtils.isSuspendedTab(tab)) {',
          '        removeTabHistoryForSuspendedTab(tab.url);',
          '      }',
        ] },
    ],
  },
  {
    path: 'js/gsTabSuspendManager.js',
    change: '4-history-cleanup',
    edits: [
      { kind: 'insertAfter',
        anchor: '      gsChrome.tabsUpdate(tab.id, { url: suspendedUrl }).then(updatedTab => {',
        block: [
          '        // Remove the suspended placeholder URL from browser history right away',
          '        // (mirrors ZeroRAM Suspender): navigating via chrome.tabs.update still',
          '        // creates a history entry that would otherwise flood history with one',
          '        // entry per suspended tab.',
          '        if (updatedTab !== null) {',
          '          tgs.removeTabHistoryForSuspendedTab(suspendedUrl);',
          '        }',
        ] },
    ],
  },

  // ── 5. ZeroRAM-Migration ──────────────────────────────────────────────────
  {
    path: 'js/history.js',
    change: '5-zeroram-migration',
    edits: [
      { kind: 'insertAfter',
        anchor: '    \'plpkmjcnhhnpkblimgenmdhghfgghdpp\'  : \'The Great-<span class="italic">er</span> Tab Discarder\',',
        block: [
          '    // ZeroRAM Suspender ships without a fixed extension key, so its id differs',
          '    // per profile; migration still detects any ZeroRAM install generically.',
          '    \'pciejkjdekpfadcjaincgoamekjljcfc\'  : \'ZeroRAM Suspender\',',
        ] },
    ],
  },
  {
    path: 'js/historyUtils.js',
    change: '5-zeroram-migration',
    edits: [
      { kind: 'replaceBlock',
        anchor: [
          '          const url       = new URL(tab.url);',
          '          if (url.host === from_id && url.pathname.match(/\\/(suspend(ed)?|park).html$/i)) {',
          '            count += 1;',
          '            url.host      = to_id;',
          "            url.pathname  = 'suspended.html';",
          '            chrome.tabs.update(tab.id, { url: url.href });',
          '          }',
        ],
        replacement: blockFileTrim('historyutils_zeroram.txt') },
    ],
  },

  // ── 7. Tastenkürzel ───────────────────────────────────────────────────────
  {
    path: 'manifest.json',
    change: '7-shortcuts',
    edits: [
      { kind: 'replaceLine', anchor: '        "default": "Ctrl+Shift+S"',
        replacement: ['        "default": "Alt+Q"'] },
      { kind: 'replaceLine',
        anchor: '      "description": "__MSG_ext_cmd_toggle_tab_pause_description__"',
        replacement: [
          '      "description": "__MSG_ext_cmd_toggle_tab_pause_description__",',
          '      "suggested_key": {',
          '        "default": "Alt+A"',
          '      }',
        ] },
      { kind: 'replaceLine',
        anchor: '      "description": "__MSG_ext_cmd_force_suspend_active_window_description__"',
        replacement: [
          '      "description": "__MSG_ext_cmd_force_suspend_active_window_description__",',
          '      "suggested_key": {',
          '        "default": "Alt+S"',
          '      }',
        ] },
      { kind: 'replaceLine',
        anchor: '      "description": "__MSG_ext_cmd_force_suspend_all_windows_description__"',
        replacement: [
          '      "description": "__MSG_ext_cmd_force_suspend_all_windows_description__",',
          '      "suggested_key": {',
          '        "default": "Alt+D"',
          '      }',
        ] },
    ],
  },
];

// Binärdateien (aus --assets kopieren)
const ASSETS = [
  'img/ic_suspendy_16x16.png',
  'img/ic_suspendy_16x16_grey.png',
  'img/ic_suspendy_32x32_grey.png',
];

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

function splitLines(content) {
  return content.split(/\r?\n/);
}

function detectEol(content) {
  return content.includes('\r\n') ? '\r\n' : '\n';
}

function findAllIndexes(lines, anchorLines) {
  const idx = [];
  outer:
  for (let i = 0; i <= lines.length - anchorLines.length; i++) {
    for (let j = 0; j < anchorLines.length; j++) {
      if (lines[i + j] !== anchorLines[j]) continue outer;
    }
    idx.push(i);
  }
  return idx;
}

/**
 * Wendet alle Edits einer Datei auf `lines` an.
 * Gibt { lines, issues } zurück — bei Konflikten wird die Datei NICHT verändert.
 */
function applyEdits(lines, edits) {
  const issues = [];
  let work = lines.slice();
  for (const edit of edits) {
    if (edit.kind === 'copyAsset') continue; // wird separat behandelt
    const anchorLines = Array.isArray(edit.anchor) ? edit.anchor : [edit.anchor];
    const matches = findAllIndexes(work, anchorLines);
    if (matches.length === 0) {
      issues.push(`  ✗ ${edit.kind}: Anker nicht gefunden → ${JSON.stringify(anchorLines[0])}`);
      continue;
    }
    if (matches.length > 1) {
      issues.push(`  ✗ ${edit.kind}: Anker mehrdeutig (${matches.length} Treffer) → ${JSON.stringify(anchorLines[0])}`);
      continue;
    }
    const idx = matches[0];
    if (edit.kind === 'insertBefore') {
      work.splice(idx, 0, ...edit.block);
    } else if (edit.kind === 'insertAfter') {
      // Bei mehrzeiligem Anker hinter das ANKER-ENDE einfügen (idx = Anker-Start)
      work.splice(idx + anchorLines.length, 0, ...edit.block);
    } else if (edit.kind === 'replaceBlock') {
      work.splice(idx, anchorLines.length, ...edit.replacement);
    } else {
      issues.push(`  ✗ unbekannter Edit-Typ: ${edit.kind}`);
    }
  }
  return { lines: work, issues };
}

function resolveSrcDir(input) {
  if (fs.existsSync(path.join(input, 'src', 'manifest.json'))) return path.join(input, 'src');
  if (fs.existsSync(path.join(input, 'manifest.json'))) return input;
  throw new Error(`Kein Upstream-src gefunden unter: ${input}`);
}

function parseArgs(argv) {
  const args = { check: false, assets: path.join(__dirname, '..', '9.0.1 Persönliche Verändert') };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--check') args.check = true;
    else if (argv[i] === '--assets') args.assets = argv[++i];
    else rest.push(argv[i]);
  }
  if (rest.length < 2) {
    console.error('Nutzung: node tools/merge-personal.cjs <upstream> <out-dir> [--check] [--assets <dir>]');
    process.exit(2);
  }
  args.upstream = rest[0];
  args.outDir = rest[1];
  return args;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const args = parseArgs(process.argv.slice(2));
const srcDir = resolveSrcDir(args.upstream);
const outDir = path.resolve(args.outDir);

console.log(`Quelle (Upstream-src): ${srcDir}`);
console.log(`Ziel:                 ${outDir}`);
console.log(`Assets (Icons):       ${args.assets}`);
console.log(`Modus:                ${args.check ? 'CHECK (dry-run)' : 'APPLY'}`);
console.log('');

// 1. Alle Edits simulieren — pro Dateipfad gruppiert (mehrere Registry-Einträge
// können dieselbe Datei anfassen; ihre Edits werden nacheinander angewendet)
let totalIssues = 0;
const perFile = [];
const byPath = new Map();
for (const file of FILES) {
  if (!byPath.has(file.path)) byPath.set(file.path, []);
  byPath.get(file.path).push(file);
}
for (const [filePath, entries] of byPath) {
  const abs = path.join(srcDir, filePath);
  if (!fs.existsSync(abs)) {
    perFile.push({ file: filePath, issues: [`  ✗ Datei fehlt im Upstream: ${filePath}`] });
    totalIssues += 1;
    continue;
  }
  const content = fs.readFileSync(abs, 'utf8');
  const eol = detectEol(content);
  // replaceLine wird als replaceBlock(1 Zeile) behandelt; alle Edits aller
  // Einträge dieser Datei werden in Registry-Reihenfolge angewendet
  const normalized = entries.flatMap((file) => file.edits.map((e) => (e.kind === 'replaceLine'
    ? { ...e, kind: 'replaceBlock', anchor: [e.anchor], replacement: e.replacement }
    : e)));
  const { lines, issues } = applyEdits(splitLines(content), normalized);
  perFile.push({ file: filePath, lines, issues, eol });
  totalIssues += issues.length;
}

// 2. Bericht
for (const pf of perFile) {
  if (pf.issues.length) {
    console.log(`KONFLIKT in ${pf.file}`);
    pf.issues.forEach((i) => console.log(i));
  } else {
    console.log(`  ok    ${pf.file}`);
  }
}
console.log('');
console.log(totalIssues === 0 ? 'Alle Anker gefunden — Merge ist anwendbar.' : `${totalIssues} Konflikt(e) — bitte manuell prüfen (Anleitung im Dateikopf).`);

// 3. JSON-Validity (auch im check-Modus sinnvoll)
for (const jf of ['manifest.json', '_locales/en/messages.json']) {
  const pf = perFile.find((p) => p.file === jf);
  if (!pf) continue;
  try {
    JSON.parse(pf.lines.join(pf.eol).replace(/^\uFEFF/, ''));
  } catch (e) {
    console.error(`JSON-Fehler in ${jf}: ${e.message}`);
    totalIssues += 1;
  }
}

if (args.check) {
  process.exit(totalIssues === 0 ? 0 : 1);
}

// 4. Schreiben
if (totalIssues > 0) {
  console.error('\nAbbruch: Es gibt Konflikte. Erst beheben (oder --check zum erneuten Prüfen).');
  process.exit(1);
}

if (fs.existsSync(outDir)) {
  const entries = fs.readdirSync(outDir);
  if (entries.length > 0) {
    console.error(`\nZielordner existiert und ist nicht leer: ${outDir}`);
    process.exit(1);
  }
}
fs.mkdirSync(outDir, { recursive: true });

// Basis kopieren (Symlink src/CHANGELOG.md wird aufgelöst → reguläre Datei)
fs.cpSync(srcDir, outDir, { recursive: true, dereference: true });

for (const pf of perFile) {
  const abs = path.join(outDir, pf.file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, pf.lines.join(pf.eol));
}

// Icons
for (const asset of ASSETS) {
  const from = path.join(args.assets, asset);
  if (!fs.existsSync(from)) {
    console.error(`Icon fehlt in --assets: ${from}`);
    process.exit(1);
  }
  const to = path.join(outDir, asset);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  console.log(`  icon  ${asset}`);
}

console.log('\nMerge fertig. Ergebnis liegt in: ' + outDir);
console.log('Zum Verifizieren: diff -rq <out-dir> "9.0.3 Persönliche Verändert"');
