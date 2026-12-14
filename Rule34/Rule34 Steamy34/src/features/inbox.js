// features/inbox.js – "New for you": alles Neue an einer Stelle
//
// Die Following-Leiste zeigt die Künstler. Dieses Fenster sammelt:
//   - followed artists with new posts,
//   - saved searches with new posts,
//   - the open Watch later queue,
// und führt von jeder Zeile zu Beiträgen oder zum Dossier.
//
// Einstiege: eine Zeile in der Following-Leiste (Ereignis aus following.js)
// und ein Eintrag im Tag-Menü (Ereignis aus tag-menu.js). Kein Import in
// portierte Module – der Port bleibt unverändert, wenn CONFIG.extras=false.
import { checkFollowing, followTotals, getFollowing, openFollowingWindow, plainSearchUrl } from './following.js';
import { prettyTag } from './thumb-tags.js';
import { getSavedSearches, savedTotals } from './saved-searches.js';
import { LATER_ID, laterOpenCount } from './collections-sync.js';
import { openCollectionsWindow } from './collections.js';
import { openWindow } from '../ui/windows.js';
import { showToast } from '../ui/toast.js';
import { ensureCss, extrasOn, fmtN } from './extras-ui.js';
import { openArtistDossier } from './dossier.js';

const BELL_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';


// Nur die Zahlen, die die Leisten schon berechnen – kein Netzverkehr.
function inboxTotals() {
    const d = getFollowing();
    const saved = getSavedSearches();
    return {
        d,
        newCount: followTotals(d).n + savedTotals(saved).n,
        later: laterOpenCount(),
    };
}


// Die Zeile oben in der Following-Leiste.
function addInboxRow(box) {
    if (!box || box.querySelector('.s34-ib-open')) return;
    const head = box.querySelector('.s34-follow-head');
    if (!head) return;
    const { newCount, later } = inboxTotals();
    const a = document.createElement('a');
    a.href = '#';
    a.className = 's34-follow-row s34-ib-open';
    a.dataset.fb = 'extras-inbox';
    const label = document.createElement('span');
    label.textContent = '✨ New for you';
    const badge = document.createElement('small');
    badge.className = 's34-has-new';
    badge.textContent = newCount ? String(newCount) : later ? 'open' : '';
    a.append(label, badge);
    a.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        openInbox();
    });
    head.after(a);
}


function row(name, sub, actions) {
    const r = document.createElement('div');
    r.className = 's34-ib-row';
    const left = document.createElement('div');
    left.className = 's34-ib-name';
    const b = document.createElement('b');
    b.textContent = name;
    const small = document.createElement('small');
    small.textContent = sub;
    left.append(b, small);
    r.appendChild(left);
    (actions || []).forEach(([label, fn, href]) => {
        const el = document.createElement(href ? 'a' : 'button');
        el.className = 's34-ib-btn';
        el.textContent = label;
        if (href) {
            el.href = href;
            el.title = 'Open in this tab';
        } else {
            el.type = 'button';
            el.addEventListener('click', fn);
        }
        r.appendChild(el);
    });
    return r;
}


export function openInbox() {
    if (!extrasOn() || document.querySelector('.s34-ib-win')) return;
    ensureCss();
    const d = getFollowing();
    const saved = getSavedSearches();
    const later = laterOpenCount();
    const following = d.artists.filter(a => (a.count || 0) > 0).sort((a, b) => (b.count || 0) - (a.count || 0));
    const searches = saved.filter(s => (s.count || 0) > 0).sort((a, b) => (b.count || 0) - (a.count || 0));
    const w = openWindow({ cls: 's34-ib-win', icon: BELL_ICON, title: 'New for you', width: 720 });
    const total = followTotals(d).n + savedTotals(saved).n + later;

    w.setSub(total
        ? `${fmtN(total)} waiting · checked ${d.checkedAt ? new Date(d.checkedAt).toLocaleString() : 'never'}`
        : `Nothing new · checked ${d.checkedAt ? new Date(d.checkedAt).toLocaleString() : 'never'}`);

    const tools = document.createElement('div');
    tools.className = 's34-win-tools';
    const refresh = document.createElement('button');
    refresh.type = 'button';
    refresh.className = 's34-ib-btn';
    refresh.textContent = 'Refresh counts';
    refresh.title = 'Ask rule34 for the newest post of every followed artist and saved search';
    refresh.addEventListener('click', () => {
        refresh.disabled = true;
        refresh.textContent = 'Checking…';
        Promise.resolve(checkFollowing(true)).catch(() => {}).then(() => {
            refresh.disabled = false;
            refresh.textContent = 'Refresh counts';
            showToast('Counts checked. Close and open this window to see the new numbers.');
        });
    });
    const follow = document.createElement('button');
    follow.type = 'button';
    follow.className = 's34-ib-btn';
    follow.textContent = 'Following window';
    follow.addEventListener('click', () => openFollowingWindow());
    tools.append(refresh, follow);
    w.body.appendChild(tools);

    const section = title => {
        const h = document.createElement('div');
        h.className = 's34-ib-sec';
        h.textContent = title;
        w.body.appendChild(h);
    };

    if (!following.length && !searches.length && !later) {
        const e = document.createElement('div');
        e.className = 's34-ib-empty';
        e.textContent = 'Nothing new right now. Follow an artist with the bell next to their name, or save a search, and their new posts show up here.';
        w.body.appendChild(e);
    }

    if (following.length) {
        section(`Following · ${following.length} with new posts`);
        following.slice(0, 25).forEach(a => {
            w.body.appendChild(row(
                prettyTag(a.tag),
                `${a.count}${a.more ? '+' : ''} new · ${a.type || 'artist'}`,
                [
                    ['Posts', null, plainSearchUrl(a.tag)],
                    ['Dossier', () => openArtistDossier(a.tag, a.type || 'artist')],
                ],
            ));
        });
        if (following.length > 25) {
            const m = document.createElement('div');
            m.className = 's34-ib-empty';
            m.textContent = `… and ${following.length - 25} more – open the Following window for the whole list.`;
            w.body.appendChild(m);
        }
    }

    if (searches.length) {
        section(`Saved searches · ${searches.length} with new posts`);
        searches.slice(0, 15).forEach(s => {
            w.body.appendChild(row(
                s.name || s.query,
                `${s.count}${s.more ? '+' : ''} new · ${s.query}`,
                [['Posts', null, plainSearchUrl(s.query)]],
            ));
        });
    }

    if (later) {
        section('Watch later');
        w.body.appendChild(row('Open queue', `${later} post${later === 1 ? '' : 's'} not done yet`, [
            ['Open', () => openCollectionsWindow(LATER_ID)],
        ]));
    }

    return w;
}


// ---------------------------------------------------------------- Einstiege
export function setupInbox() {
    document.addEventListener('s34-followbox-rendered', e => {
        const box = e && e.detail && e.detail.box;
        if (!box || !extrasOn()) return;
        try { addInboxRow(box); } catch (err) { console.warn('[steamy34] Inbox row failed:', err); }
    });
}
