// src/cloudflare.js – Hinweis + „Solve“-Fenster für Cloudflare-Checks.
// Die gemeinsame Seiten-Warteschlange (page-queue.js) meldet einen Check über
// ihren onCloudflare-Callback. Dann erscheint ein kleiner Hinweis unten links
// mit „Solve“; das Fenster lädt die Check-Seite in einem iframe, erkennt am
// iframe-Inhalt, wann der Check vorbei ist, und löst das Event
// `r34th:cf-passed` aus – der Infinite-Scroll lädt danach automatisch weiter.
import { getPageQueue, isCloudflareCheck, markCloudflarePassed } from './page-queue.js';
import { CLOUDFLARE_CSS } from './css.js';

let styleInjected = false;
let lastCheckUrl = '';
let pillDismissed = false;
let pillTimer = null;
let panelPoll = null;

const ensureStyle = () => {
    if (styleInjected) return;
    styleInjected = true;
    try { GM_addStyle(CLOUDFLARE_CSS); } catch { /* ignore */ }
};

const getPill = () => {
    let pill = document.getElementById('r34th-cf-pill');
    if (pill) return pill;
    pill = document.createElement('div');
    pill.id = 'r34th-cf-pill';
    pill.setAttribute('role', 'status');

    const icon = document.createElement('span');
    icon.className = 'r34th-cf-icon';
    icon.textContent = '🛡️';

    const text = document.createElement('span');
    text.className = 'r34th-cf-text';
    const title = document.createElement('b');
    title.textContent = 'Quick check needed';
    const sub = document.createElement('small');
    sub.textContent = "Nothing new loads until it's solved.";
    text.appendChild(title);
    text.appendChild(sub);

    const solve = document.createElement('button');
    solve.type = 'button';
    solve.className = 'r34th-cf-solve';
    solve.textContent = 'Solve';
    solve.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openCloudflarePanel();
    });

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'r34th-cf-close';
    close.textContent = '✕';
    close.title = 'Hide – loading stays paused until the check is solved';
    close.setAttribute('aria-label', 'Hide');
    close.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        pillDismissed = true;
        hideCloudflarePill();
    });

    pill.appendChild(icon);
    pill.appendChild(text);
    pill.appendChild(solve);
    pill.appendChild(close);
    document.body.appendChild(pill);
    return pill;
};

export const hideCloudflarePill = () => {
    if (pillTimer) { clearTimeout(pillTimer); pillTimer = null; }
    const pill = document.getElementById('r34th-cf-pill');
    if (pill) pill.remove();
};

const watchPauseEnd = () => {
    if (pillTimer) { clearTimeout(pillTimer); pillTimer = null; }
    if (typeof window === 'undefined' || typeof window.setTimeout !== 'function') return;
    const queue = getPageQueue();
    const wait = Math.max(500, queue.pauseRemaining() + 200);
    pillTimer = window.setTimeout(() => {
        pillTimer = null;
        if (!queue.isPaused()) hideCloudflarePill();
        else watchPauseEnd();
    }, wait);
};

export const showCloudflarePill = (loud = true) => {
    ensureStyle();
    if (!document.body) return;
    if (loud) pillDismissed = false;
    watchPauseEnd();
    if (pillDismissed) return;
    const pill = getPill();
    pill.classList.add('r34th-cf-show');
};

// Inline-Hinweis mitten im Status des Infinite-Scrolls (dort, wo das Laden
// stehen blieb) mit „Solve check“-Knopf.
export const cloudflareInline = (text) => {
    ensureStyle();
    const box = document.createElement('div');
    box.className = 'r34th-cf-inline';
    const icon = document.createElement('span');
    icon.className = 'r34th-cf-icon';
    icon.textContent = '🛡️';
    const label = document.createElement('span');
    label.className = 'r34th-cf-inline-text';
    label.textContent = text;
    const solve = document.createElement('button');
    solve.type = 'button';
    solve.textContent = 'Solve check';
    solve.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openCloudflarePanel();
    });
    box.appendChild(icon);
    box.appendChild(label);
    box.appendChild(solve);
    return box;
};

export const cloudflarePassed = () => {
    markCloudflarePassed();
    hideCloudflarePill();
    window.dispatchEvent(new CustomEvent('r34th:cf-passed'));
};

// Zeigt die Check-Seite in einem Fenster über der Seite, damit der Check
// gelöst werden kann, ohne die Seite zu verlassen. Schließt sich selbst,
// sobald der iframe eine normale rule34-Seite zeigt.
export const openCloudflarePanel = () => {
    ensureStyle();
    if (!document.body || document.getElementById('r34th-cf-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'r34th-cf-overlay';
    const panel = document.createElement('div');
    panel.id = 'r34th-cf-panel';

    const head = document.createElement('div');
    head.className = 'r34th-cf-head';
    const heading = document.createElement('h2');
    heading.textContent = 'Cloudflare check';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'r34th-cf-panel-close';
    closeBtn.textContent = '✕';
    closeBtn.title = 'Close';
    closeBtn.setAttribute('aria-label', 'Close');
    head.appendChild(heading);
    head.appendChild(closeBtn);

    const note = document.createElement('div');
    note.className = 'r34th-cf-note';
    note.textContent = "Confirm below that you're not a robot. This window closes by itself once the check is passed, and loading continues where it stopped.";

    const frame = document.createElement('iframe');
    frame.className = 'r34th-cf-frame';
    frame.setAttribute('referrerpolicy', 'same-origin');

    const foot = document.createElement('div');
    foot.className = 'r34th-cf-foot';
    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.textContent = 'Open in new tab instead';
    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.textContent = "I'm done";
    foot.appendChild(tabBtn);
    foot.appendChild(doneBtn);

    panel.appendChild(head);
    panel.appendChild(note);
    panel.appendChild(frame);
    panel.appendChild(foot);
    overlay.appendChild(panel);

    const close = () => {
        if (panelPoll) { clearInterval(panelPoll); panelPoll = null; }
        overlay.remove();
    };

    panelPoll = setInterval(() => {
        try {
            const doc = frame.contentDocument;
            if (!doc || doc.URL === 'about:blank' || !doc.documentElement) return;
            const html = doc.documentElement.outerHTML;
            if (html.length <= 500) return;
            if (!isCloudflareCheck(200, html)) {
                close();
                cloudflarePassed();
            }
        } catch { /* iframe nicht lesbar → weiter warten */ }
    }, 1000);

    closeBtn.addEventListener('click', close);
    tabBtn.addEventListener('click', () => {
        try { window.open(lastCheckUrl || location.href, '_blank', 'noopener'); } catch { /* ignore */ }
    });
    doneBtn.addEventListener('click', () => {
        close();
        cloudflarePassed();
    });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

    document.body.appendChild(overlay);
    frame.src = lastCheckUrl || location.href;
};

export const setupCloudflareUi = () => {
    ensureStyle();
    const queue = getPageQueue();
    queue.onCloudflare = (job) => {
        lastCheckUrl = job && job.url ? job.url : location.href;
        showCloudflarePill(true);
    };
};
