// ui/toast.js – Toasts und Seiten-Ende-Karte
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 12320–12406.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.


// Messages at the bottom. Several can be on screen at once (newest at the
// bottom, at most 3), each with its own timer - so an "Undo" doesn't
// vanish just because another message came in. The same text twice
// just refreshes the one that's there.
// durationMs = 0 keeps the message until it's closed
const TOAST_MAX = 3;


export function hideToast(toast) {
    if (!toast || !toast.isConnected) return;
    clearTimeout(toast._s34Timer);
    toast.classList.remove('s34-show');
    setTimeout(() => toast.remove(), 220);
}


export function showToast(text, actionLabel, action, durationMs = 6000) {
    if (!document.body) return;
    // (Beta 3.9.2) never a wall of text - a message is a sentence or two
    text = String(text == null ? '' : text);
    if (text.length > 280) text = text.slice(0, 277).trimEnd() + '…';
    let stack = document.querySelector('.s34-toasts');
    if (!stack) {
        stack = document.createElement('div');
        stack.className = 's34-toasts';
        document.body.appendChild(stack);
    }
    const live = Array.from(stack.querySelectorAll('.s34-toast.s34-show'));
    let toast = live.find(t => t._s34Text === text + '|' + (actionLabel || ''));
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 's34-toast';
        toast._s34Text = text + '|' + (actionLabel || '');
        const msg = document.createElement('span');
        msg.textContent = text;
        toast.appendChild(msg);
        if (actionLabel) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = actionLabel;
            btn.addEventListener('click', () => {
                action();
                hideToast(toast);
            });
            toast.appendChild(btn);
        }
        const close = document.createElement('button');
        close.type = 'button';
        close.setAttribute('aria-label', 'Close');
        close.className = 's34-toast-close';
        close.textContent = '✕';
        close.title = 'Close';
        close.addEventListener('click', () => hideToast(toast));
        toast.appendChild(close);
        stack.appendChild(toast);
        // Too many? The oldest goes first
        live.slice(0, Math.max(0, live.length + 1 - TOAST_MAX)).forEach(hideToast);
        requestAnimationFrame(() => toast.classList.add('s34-show'));
    }
    clearTimeout(toast._s34Timer);
    if (durationMs > 0) toast._s34Timer = setTimeout(() => hideToast(toast), durationMs);
}


// (Beta 3.12) The end of a search: a card instead of a grey line - what
// happened, and where to go from here
export function showEndCard(status) {
    const n = document.querySelectorAll('.image-list span.thumb:not(.s34-bl-hidden)').length;
    const card = document.createElement('div');
    card.className = 's34-end-card';
    card.innerHTML = '<h3>End of results</h3><p></p><div class="s34-end-acts"><button type="button" data-end="top">↑ Back to the top</button></div>';
    card.querySelector('p').textContent = n ? `That's every post for this search – ${n} shown.` : 'That\'s every post for this search.';
    const acts = card.querySelector('.s34-end-acts');
    const save = document.querySelector('.s34-sb .s34-sb-save:not(.s34-on)');
    if (save) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = '💾 Save this search';
        b.title = 'Saved searches show their new posts in the sidebar';
        b.addEventListener('click', () => { save.click(); b.remove(); });
        acts.prepend(b);
    }
    card.querySelector('[data-end="top"]').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    status.classList.add('s34-scroll-end');
    status.replaceChildren(card);
}


export function makeDivider(pageNumber) {
    const div = document.createElement('div');
    div.className = 's34-page-divider';
    const label = document.createElement('span');
    label.textContent = 'Page ' + pageNumber;
    div.appendChild(label);
    return div;
}
