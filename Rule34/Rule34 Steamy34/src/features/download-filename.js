// features/download-filename.js – Dateinamen aus Tags bauen
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 6886–7063.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG } from '../core/settings.js';
import { getTags } from '../core/helpers.js';

// =====================================================================
//  1. DOWNLOAD WITH TAGS (press B)
// =====================================================================

function clean(text) {
    return String(text)
        .replace(/\s+/g, '_')
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
        .replace(/_+/g, '_')
        .replace(/^[._]+|[. _]+$/g, '');
}


function formatGroup(tags, fallback) {
    if (!tags.length) return fallback;
    const shown = tags.slice(0, CONFIG.maxTagsPerGroup).map(clean).filter(Boolean);
    if (tags.length > CONFIG.maxTagsPerGroup) shown.push('etc');
    const joined = shown.join(CONFIG.tagJoiner);
    return CONFIG.wrapInBrackets ? `[${joined}]` : joined;
}


function getOriginalFilename(url) {
    try {
        const name = decodeURIComponent(new URL(url).pathname.split('/').pop());
        if (name && name.includes('.')) return clean(name);
    } catch (e) {}
    return 'original_file.jpg';
}


// "Size: 1920x1080" from a post page's info list -> "1920x1080" ('' if not there)
export function readPostSize(doc) {
    const li = Array.from(doc.querySelectorAll('#stats li')).find(l => /^\s*Size\s*:/i.test(l.textContent));
    const text = li ? li.textContent : ((doc.querySelector('#stats') || {}).textContent || '');
    const m = text.match(/Size:?\s*(\d+)\s*[x×]\s*(\d+)/i);
    return m ? m[1] + 'x' + m[2] : '';
}


// File name: Character_Copyright_Artist_Resolution.ext
//   e.g. amelie_lacroix_overwatch_someartist_1920x1080.jpg
// tagsByType: optional { copyright: [], character: [], artist: [] }
// (the popup viewer passes the post's tags; otherwise the page's sidebar is read)
// size: "1920x1080" (left out if unknown)
// postId: the post number (bracket style adds it as " #1234567" if fileNamePostId is on)
export function buildFilename(url, tagsByType, size, postId) {
    const tagsOf = type => tagsByType ? (tagsByType[type] || []) : getTags(type);
    if (CONFIG.fileNameStyle === 'custom') return buildPatternFilename(url, tagsOf, size, postId);
    if (CONFIG.fileNameStyle !== 'classic') return buildBracketFilename(url, tagsOf, postId);
    const sep = CONFIG.groupSeparator;
    const prefixParts = [
        formatGroup(tagsOf('character'), 'Unknown_Character'),
        formatGroup(tagsOf('copyright'), 'Unknown_Copyright'),
        formatGroup(tagsOf('artist'), 'Unknown_Artist')
    ];
    const ext = ((getOriginalFilename(url).match(/\.[a-z0-9]{2,5}$/i) || ['.jpg'])[0]).toLowerCase();
    const res = clean(String(size || '').replace(/\s*[×x]\s*/i, 'x'));
    const tail = (res ? sep + res : '') + ext;

    let prefix = prefixParts.join(sep);
    const budget = CONFIG.maxFilenameLength - tail.length;
    if (prefix.length > budget) {
        prefix = prefix.slice(0, Math.max(0, budget)).replace(/[_+\[\]]+$/, '');
    }
    return (prefix || 'rule34') + tail;
}


// Bracket style (default): [character, character] [series] [artist].ext
//   e.g. [judy alvarez, panam palmer] [cyberpunk 2077] [someartist].jpg
// Spaces instead of _, no resolution. A missing group stays as [] so the
// order is always clear (only empty groups at the end are left out).
// Other tools may read these names - keep the format.
function bracketTag(t) {
    return String(t)
        .replace(/_/g, ' ')
        .replace(/[<>:"/\\|?*\x00-\x1F,]/g, ' ')   // not allowed in file names, comma = separator
        .replace(/\[/g, '(').replace(/\]/g, ')')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/[. ]+$/, '');
}


// Tidier names (Beta 1.7): rule34 lists costume and fan versions as extra characters
// ("nyl widowmaker", "lifeguard pharah" next to "widowmaker", "pharah") and companies
// as series ("blizzard entertainment"). Those are left out of the name.
const NAME_SKIP_SERIES = new Set([
    'blizzard entertainment', 'cd projekt red', 'riot games', 'nintendo', 'capcom', 'square enix', 'bioware',
    'ubisoft', 'naughty dog', 'sega', 'konami', 'bandai namco', 'koei tecmo', 'team ninja', 'respawn entertainment',
    'larian studios', 'activision', 'electronic arts', 'sony', 'playstation', 'xbox', 'microsoft', 'netflix',
    'disney', 'lucasfilm', 'shift up', 'sandfall interactive', 'quantic dream', 'square enix', 'warner bros', 'dc comics'
]);


// "Lara Croft (Survivor)" -> "lara croft", "Baldur's Gate 3" -> "baldurs gate 3"
function nameKey(t) {
    return String(t).toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/['’`´]/g, '').replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, ' ').trim().replace(/^the (?=\S)/, '');
}


function tidyNameGroup(list, type) {
    let keys = list.map(nameKey);
    let out = list.filter((t, i) => keys[i] && keys.indexOf(keys[i]) === i);   // "lara croft (survivor)" after "lara croft"
    if (type === 'copyright') {
        const series = out.filter(t => !NAME_SKIP_SERIES.has(nameKey(t)));
        if (series.length) out = series;                                      // keep a company if it's all there is
    }
    keys = out.map(nameKey);
    if (type === 'character')   // "nyl widowmaker" when "widowmaker" is there
        out = out.filter((t, i) => !keys.some((o, j) => j !== i && keys[i].endsWith(' ' + o)));
    if (type === 'copyright')   // "call of duty warzone" when "call of duty" is there
        out = out.filter((t, i) => !keys.some((o, j) => j !== i && keys[i].startsWith(o + ' ')));
    return out;
}


function buildBracketFilename(url, tagsOf, postId) {
    const ext = ((getOriginalFilename(url).match(/\.[a-z0-9]{2,5}$/i) || ['.jpg'])[0]).toLowerCase();
    const idPart = CONFIG.fileNamePostId && /^\d+$/.test(String(postId || '')) ? ' #' + postId : '';
    const groups = ['character', 'copyright', 'artist'].map(type =>
        tidyNameGroup(Array.from(new Set(tagsOf(type).map(bracketTag).filter(Boolean))), type).slice(0, CONFIG.maxTagsPerGroup));
    const make = () => {
        let last = groups.length;
        while (last > 0 && !groups[last - 1].length) last--;
        return groups.slice(0, last).map(g => '[' + g.join(', ') + ']').join(' ');
    };
    let name = make();
    // Too long: drop tags from the end of the biggest group (never cut a name in half)
    while (name.length + idPart.length + ext.length > CONFIG.maxFilenameLength) {
        const big = groups.reduce((a, b) => (b.length > a.length ? b : a));
        if (big.length > 1) big.pop();
        else { name = name.slice(0, CONFIG.maxFilenameLength - idPart.length - ext.length); break; }
        name = make();
    }
    return (name || 'rule34') + idPart + ext;
}


// (Beta 3.14) Your own pattern, e.g. "rule34_{id}", "rule34.xxx-{id}", "{id}" or
// "{artist} - {character} #{id}" - for tools that read the post number from
// the name (and fetch the tags themselves). The file type is added by itself.
export const FILE_NAME_FIELDS = [
    ['id', 'the post number', '1234567'],
    ['artist', 'artist(s)', 'artist name'],
    ['character', 'character(s)', 'lara croft'],
    ['series', 'series', 'tomb raider'],
    ['tags', 'steamy34\'s usual name', '[lara croft] [tomb raider] [artist name]'],
    ['size', 'resolution', '1920x1080'],
    ['date', 'today', '2026-11-28'],
    ['hash', 'rule34\'s own file name', 'a1b2c3d4e5f6']
];

function patternName(pattern, values, ext) {
    let name = String(pattern || '').replace(/\{(\w+)\}/g, (m, k) => (k in values ? values[k] : m));
    name = name.replace(/[<>:"/\\|?*\x00-\x1F]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^[. ]+|[. ]+$/g, '');
    const room = Math.max(10, CONFIG.maxFilenameLength - ext.length);
    if (name.length > room) name = name.slice(0, room).replace(/[ ._-]+$/, '');
    return (name || ('rule34_' + (values.id || 'post'))) + ext;
}

function buildPatternFilename(url, tagsOf, size, postId) {
    const ext = ((getOriginalFilename(url).match(/\.[a-z0-9]{2,5}$/i) || ['.jpg'])[0]).toLowerCase();
    const group = type => tidyNameGroup(Array.from(new Set(tagsOf(type).map(bracketTag).filter(Boolean))), type).slice(0, CONFIG.maxTagsPerGroup).join(', ');
    const bracket = buildBracketFilename(url, tagsOf, '').replace(/\.[a-z0-9]{2,5}$/i, '');
    const d = new Date();
    const values = {
        id: /^\d+$/.test(String(postId || '')) ? String(postId) : '',
        artist: group('artist'), character: group('character'), series: group('copyright'),
        tags: bracket === 'rule34' ? '' : bracket,
        size: String(size || '').replace(/\s*[×x]\s*/i, 'x'),
        date: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'),
        hash: getOriginalFilename(url).replace(/\.[a-z0-9]{2,5}$/i, '')
    };
    return patternName(CONFIG.fileNamePattern || 'rule34_{id}', values, ext);
}

// What a pattern gives, with example values (Settings shows it live)
export function patternPreview(pattern) {
    return patternName(pattern, Object.fromEntries(FILE_NAME_FIELDS.map(f => [f[0], f[2]])), '.jpg');
}


export function saveBlob(blob, filename) {
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
}
