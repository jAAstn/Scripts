// src/support.js – Gesundheits-Check für lange Scroll-Seiten.
// Einmal pro Minute wird geprüft, ob die Seite zu schwer wird (Heap, viele
// DOM-Knoten oder gehäufte lange Tasks/Stalls). Dann warnt ein Toast EINMAL
// mit „Reload“-Knopf. evaluateHealth ist pure und unit-testbar.
import { PERF_WATCH_CSS } from './css.js';

export const HEALTH_LIMITS = {
    heapBytes: 1.2e9,
    nodes: 150000,
    stalls: 30,
};

export const evaluateHealth = (snapshot = {}, limits = HEALTH_LIMITS) => {
    if ((snapshot.heap || 0) > limits.heapBytes) return 'memory';
    if ((snapshot.nodes || 0) > limits.nodes) return 'elements';
    if ((snapshot.stalls || 0) >= limits.stalls) return 'stalls';
    return '';
};

export const setupPerformanceWatch = ({
    intervalMs = 60000,
    limits = HEALTH_LIMITS,
    win = typeof window !== 'undefined' ? window : null,
    doc = typeof document !== 'undefined' ? document : null,
    perf = typeof performance !== 'undefined' ? performance : null,
} = {}) => {
    if (!win || !doc) return { check: () => '' };
    const state = { stalls: [], warned: false, longTasks: 0, longest: 0 };

    try {
        if (typeof PerformanceObserver === 'function' &&
            (PerformanceObserver.supportedEntryTypes || []).includes('longtask')) {
            new PerformanceObserver(list => {
                list.getEntries().forEach(entry => {
                    state.longTasks++;
                    state.longest = Math.max(state.longest, Math.round(entry.duration));
                    state.stalls.push(Date.now());
                    if (state.stalls.length > 200) state.stalls.shift();
                });
            }).observe({ type: 'longtask', buffered: true });
        }
    } catch { /* PerformanceObserver optional */ }

    const perfCheck = () => {
        if (state.warned) return '';
        const now = Date.now();
        state.stalls = state.stalls.filter(t => now - t < 120000);
        let heap = 0;
        try { heap = (perf && perf.memory && perf.memory.usedJSHeapSize) || 0; } catch { /* ignore */ }
        let nodes = 0;
        try {
            if (typeof doc.getElementsByTagName === 'function') nodes = doc.getElementsByTagName('*').length;
            else if (typeof doc.querySelectorAll === 'function') nodes = doc.querySelectorAll('*').length;
        } catch { /* ignore */ }
        const why = evaluateHealth({ heap, nodes, stalls: state.stalls.length }, limits);
        if (!why) return '';

        state.warned = true;
        const what = why === 'stalls' ? 'keeps freezing for a moment' : 'is getting heavy';
        const toast = doc.createElement('div');
        toast.className = 'r34th-health-toast';
        const text = doc.createElement('span');
        text.textContent = `This page ${what}. Reloading makes it quick again.`;
        const reload = doc.createElement('button');
        reload.type = 'button';
        reload.textContent = 'Reload';
        reload.addEventListener('click', () => {
            try { (win.location || location).reload(); } catch { /* ignore */ }
        });
        const close = doc.createElement('button');
        close.type = 'button';
        close.className = 'r34th-health-close';
        close.textContent = '✕';
        close.setAttribute('aria-label', 'Close');
        close.addEventListener('click', () => { try { toast.remove(); } catch { /* ignore */ } });
        toast.appendChild(text);
        toast.appendChild(reload);
        toast.appendChild(close);
        try { doc.body.appendChild(toast); } catch { /* ignore */ }
        try {
            const later = typeof win.setTimeout === 'function' ? win.setTimeout.bind(win) : setTimeout;
            later(() => toast.remove(), 20000);
        } catch { /* ignore */ }
        return why;
    };

    if (typeof win.setInterval === 'function') {
        try { GM_addStyle(PERF_WATCH_CSS); } catch { /* ignore */ }
        win.setInterval(perfCheck, intervalMs);
    }
    if (typeof win.addEventListener === 'function') win.addEventListener('r34th:perf-check', perfCheck);
    return { check: perfCheck };
};
