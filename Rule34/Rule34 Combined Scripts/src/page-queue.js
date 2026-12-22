// src/page-queue.js – gemeinsame Warteschlange für rule34-Seitenabrufe
// (Infinite-Scroll, Vorladen, Hover-Overlay) + Cloudflare-Erkennung.
//
// Alle Seitenabrufe laufen durch EINE Linie: eine Anfrage gleichzeitig,
// Mindestabstand je Art (Scrollen 400 ms, Vorladen/Hover 900–1000 ms),
// Hintergrund-Extras höchstens 20 pro Minute. Cloudflare-Checks werden an
// Status, Titeln, Markern UND am Header `cf-mitigated` erkannt; danach pausiert
// die Linie für 3 Minuten (Extras werden verworfen) und lädt danach 10 Minuten
// langsamer. Normale rule34-Seiten (Tag-Liste/Post-Liste im HTML) werden nie
// als Challenge gewertet.

export const REQUEST_TIMEOUT_MS = 12000;
export const BG_PER_MINUTE = 20;
export const CF_PAUSE_MS = 3 * 60 * 1000;
export const CF_SLOW_MS = 10 * 60 * 1000;
export const CF_FRAME_MS = 15 * 60 * 1000;

// Art eines Seitenabrufs: Priorität (kleiner = wichtiger) + Mindestabstand.
export const PAGE_KINDS = {
    action: { prio: 0, gap: 0, label: 'action' },
    popup: { prio: 0, gap: 250, label: 'popup' },
    scroll: { prio: 1, gap: 400, label: 'scrolling' },
    preload: { prio: 3, gap: 900, label: 'preload' },
    hover: { prio: 3, gap: 1000, label: 'hover' },
};

// Cloudflare-Check-Erkennung (pure, unit-testbar). Normale rule34-Seiten
// enthalten zwar Cloudflare-Hilfsskripte, aber auch Tag-Liste/Post-Liste –
// solche Seiten sind NIE eine Challenge.
const CF_CHECK_MARKS = /_cf_chl_opt|id="challenge-form"|id="challenge-stage"|cf-browser-verification|Enable JavaScript and cookies to continue/i;
const RULE34_PAGE_PARTS = /id="tag-sidebar"|class="image-list|id="image"|id="post-list"|id="paginator"/i;

export const isCloudflareCheck = (status, html, mitigated = false) => {
    const text = html || '';
    if (RULE34_PAGE_PARTS.test(text)) return false;
    if (mitigated) return true;
    if (/<title>[^<]*\bCAPTCHA\b/i.test(text)) return true;
    if (/<title>\s*(Just a moment|Attention Required|Einen Moment|Nur einen Moment|Un instant|Un momento|Um momento|Even geduld)/i.test(text)) return true;
    if (CF_CHECK_MARKS.test(text)) return true;
    const errorStatus = status === 403 || status === 429 || status === 503;
    return errorStatus && /cf-chl-|cf_chl_|challenge-form|cf-browser-verification/i.test(text);
};

// Same-origin Fetch mit Timeout + externem Abbruchsignal. Liefert die rohe
// Seitenantwort (inkl. Status, URL und cf-mitigated-Header).
export const requestHtml = async (url, {
    signal,
    timeoutMs = REQUEST_TIMEOUT_MS,
    fetchImpl = (...args) => fetch(...args),
} = {}) => {
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, timeoutMs);
    const onAbort = () => controller.abort();
    if (signal) {
        if (signal.aborted) controller.abort();
        else signal.addEventListener('abort', onAbort, { once: true });
    }
    try {
        const res = await fetchImpl(url, { credentials: 'include', signal: controller.signal });
        const html = await res.text();
        let mitigated = false;
        try { mitigated = /challenge/i.test(res.headers?.get?.('cf-mitigated') || ''); } catch { /* ignore */ }
        return { status: res.status, ok: !!res.ok, html, url: res.url || url, mitigated };
    } catch (error) {
        if (timedOut) throw new Error('Request timeout after ' + timeoutMs + ' ms', { cause: error });
        throw error;
    } finally {
        clearTimeout(timer);
        if (signal) signal.removeEventListener('abort', onAbort);
    }
};

// Kompatibler Text-Wrapper (wirft bei HTTP-Fehlern), u. a. für Tests/Helfer.
export const fetchPageWithTimeout = async (url, {
    signal,
    timeoutMs = REQUEST_TIMEOUT_MS,
    fetchImpl,
} = {}) => {
    const page = await requestHtml(url, { signal, timeoutMs, fetchImpl });
    if (!page.ok) throw new Error('HTTP ' + page.status);
    return page.html;
};

// Versteckter iframe für den Notfall: muss das Cloudflare-JS ausführen können,
// daher sandbox="allow-same-origin allow-scripts" (ohne Top-Navigation, Popups
// oder Formulare). Läuft nur im echten Browser; in Tests/Node wird der
// Fallback nicht versucht.
export const loadViaFrame = (url, timeoutMs = 15000) => new Promise((resolve, reject) => {
    if (typeof document === 'undefined' || !document.body ||
        typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
        reject(new Error('frame fallback unavailable'));
        return;
    }
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-same-origin allow-scripts');
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:1024px;height:768px;border:0;visibility:hidden;pointer-events:none;';
    let done = false;
    let timer = 0;
    let to = 0;
    const finish = (ok, value) => {
        if (done) return;
        done = true;
        clearInterval(timer);
        clearTimeout(to);
        try { frame.src = 'about:blank'; } catch { /* ignore */ }
        try { frame.remove(); } catch { /* ignore */ }
        if (ok) resolve(value);
        else reject(value);
    };
    const grab = () => {
        try {
            const doc = frame.contentDocument;
            if (!doc || doc.URL === 'about:blank' || doc.readyState === 'loading' || !doc.body) return;
            const html = doc.documentElement.outerHTML;
            if (html.length > 500 || doc.readyState === 'complete') finish(true, html);
        } catch (error) { finish(false, error); }
    };
    timer = setInterval(grab, 60);
    to = setTimeout(() => finish(false, new Error('frame load timed out')), timeoutMs);
    frame.addEventListener('load', grab);
    frame.src = url;
    document.body.appendChild(frame);
});

const queueError = (message, flags = {}) => Object.assign(new Error(message), flags);

const resolveUrl = (url) => {
    try {
        return new URL(url, typeof location !== 'undefined' ? location.href : undefined).href;
    } catch { return String(url); }
};

export class PageQueue {
    constructor({
        request = requestHtml,
        frameLoader = loadViaFrame,
        fetchImpl,
        kinds = PAGE_KINDS,
        bgPerMinute = BG_PER_MINUTE,
        cfPauseMs = CF_PAUSE_MS,
        cfSlowMs = CF_SLOW_MS,
        cfFrameMs = CF_FRAME_MS,
        now = Date.now,
        setTimeout: schedule = setTimeout,
        clearTimeout: cancel = clearTimeout,
        onCloudflare = null,
    } = {}) {
        this.request = fetchImpl
            ? (url, opts) => request(url, { ...opts, fetchImpl })
            : request;
        this.frameLoader = frameLoader;
        this.kinds = kinds;
        this.bgPerMinute = bgPerMinute;
        this.cfPauseMs = cfPauseMs;
        this.cfSlowMs = cfSlowMs;
        this.cfFrameMs = cfFrameMs;
        this.now = now;
        this.schedule = schedule;
        this.cancel = cancel;
        this.onCloudflare = onCloudflare;

        this._queue = [];
        this._activeJob = null;
        this._timer = null;
        this._jobSeq = 0;
        this._lastStartAt = -Infinity;
        this._lastDoneAt = -Infinity;
        this._log = [];
        this._pausedUntil = 0;
        this._slowUntil = 0;
        this._frameUntil = 0;
    }

    _kind(kind) {
        return this.kinds[kind] || this.kinds.scroll || { prio: 2, gap: 500, label: kind || 'page' };
    }

    isPaused() { return this.now() < this._pausedUntil; }
    isSlow() { return this.now() < this._slowUntil; }
    isFrameMode() { return this.now() < this._frameUntil; }
    pauseRemaining() { return Math.max(0, this._pausedUntil - this.now()); }
    isIdle() { return !this._activeJob && this._queue.length === 0 && !this._timer; }

    getState() {
        return {
            queued: this._queue.length,
            active: !!this._activeJob,
            paused: this.isPaused(),
            slow: this.isSlow(),
            frameMode: this.isFrameMode(),
            pausedUntil: this._pausedUntil,
            slowUntil: this._slowUntil,
            frameUntil: this._frameUntil,
        };
    }

    // Für Tests/Aufräumen: Warteschlange/Timer/Log/Pausen zurücksetzen,
    // ohne einen eventuell laufenden Job anzufassen.
    resetState() {
        if (this._timer) { this.cancel(this._timer); this._timer = null; }
        for (const job of this._queue.splice(0)) job.reject(queueError('reset', { cancelled: true }));
        this._pausedUntil = 0;
        this._slowUntil = 0;
        this._frameUntil = 0;
        this._lastStartAt = -Infinity;
        this._lastDoneAt = -Infinity;
        this._log = [];
    }

    markCloudflarePassed() {
        const now = this.now();
        const wasPaused = now < this._pausedUntil;
        const wasSlow = now < this._slowUntil;
        this._pausedUntil = 0;
        // Slow-Mode (10 Minuten) zählt ab dem tatsächlichen Weiterlaufen, nicht
        // ab der Challenge-Erkennung – sonst wäre er nach schnellem Lösen Fast
        // 13 Minuten aktiv.
        if (wasPaused || wasSlow) this._slowUntil = now + this.cfSlowMs;
        this._kick();
    }

    loadPage(url, kind = 'popup', opts = {}) {
        const abs = resolveUrl(url);
        const def = this._kind(kind);
        this._prune();
        // Gleiche URL bereits in der Warteschlange ODER gerade in Arbeit?
        // Dann dieselbe Anfrage/dasselbe Promise wiederverwenden (Dedup).
        const active = this._activeJob;
        const existing = this._queue.find(job => job.url === abs && this._stillWanted(job)) ||
            (active && active.url === abs && this._stillWanted(active) ? active : null);
        if (existing) {
            if (def.prio < existing.prio) {
                existing.prio = def.prio;
                existing.kind = kind;
            }
            if (!opts.wanted) existing.wanted = null;
            const ms = opts.timeoutMs || opts.ms || REQUEST_TIMEOUT_MS;
            if (ms > existing.ms) existing.ms = ms;
            if (!existing.signal && opts.signal) existing.signal = opts.signal;
            this._kick();
            return existing.promise;
        }
        let job;
        const promise = new Promise((resolve, reject) => {
            job = {
                url: abs,
                kind,
                prio: def.prio,
                n: ++this._jobSeq,
                wanted: opts.wanted || null,
                signal: opts.signal || null,
                ms: opts.timeoutMs || opts.ms || REQUEST_TIMEOUT_MS,
                resolve,
                reject,
            };
        });
        job.promise = promise;
        this._queue.push(job);
        this._kick();
        return promise;
    }

    _stillWanted(job) {
        if (job.signal && job.signal.aborted) return false;
        if (!job.wanted) return true;
        try { return !!job.wanted(); } catch { return false; }
    }

    _prune() {
        const now = this.now();
        for (let i = this._queue.length - 1; i >= 0; i--) {
            const job = this._queue[i];
            let reason = null;
            if (!this._stillWanted(job)) reason = queueError('no longer needed', { cancelled: true });
            else if (this.isPaused() && this._kind(job.kind).prio >= 2) {
                reason = queueError('waiting for the Cloudflare check', { paused: true });
            }
            if (reason) {
                this._queue.splice(i, 1);
                job.reject(reason);
            }
        }
        this._log = this._log.filter(p => now - p.at < 600000);
    }

    _extrasWait(now) {
        const cap = this.isSlow() ? this.bgPerMinute / 2 : this.bgPerMinute;
        const recent = this._log.filter(p => p.prio >= 3 && now - p.at < 60000);
        if (!recent.length || recent.length < cap) return 0;
        return Math.max(0, recent[recent.length - cap].at + 60000 - now);
    }

    _waitFor(job, now) {
        const def = this._kind(job.kind);
        const baseGap = def.gap;
        const gap = this.isSlow() ? baseGap * 2.5 + 500 : baseGap;
        const from = def.prio <= 1 ? this._lastStartAt : Math.max(this._lastStartAt, this._lastDoneAt);
        const gapWait = Math.max(0, from + gap - now);
        const extraWait = def.prio >= 3 ? this._extrasWait(now) : 0;
        return Math.max(gapWait, extraWait);
    }

    _kick() {
        if (this._activeJob) return;
        if (this._timer) {
            // Neu einsortierte Jobs können kürzere Wartezeiten haben → neu bewerten.
            this.cancel(this._timer);
            this._timer = null;
        }
        if (!this._queue.length) return;
        this._pump();
    }

    _pump() {
        if (this._activeJob || this._timer) return;
        this._prune();
        if (!this._queue.length) return;
        this._queue.sort((a, b) => a.prio - b.prio || a.n - b.n);
        const job = this._queue[0];
        const now = this.now();
        // Während der Cloudflare-Pause wartet auch der Scroll-Abruf (prio 1)
        // bis die Pause endet; nur Extras (prio >= 2) werden verworfen.
        const pauseWait = this.isPaused() ? this._pausedUntil - now : 0;
        const wait = Math.max(this._waitFor(job, now), pauseWait);
        if (wait > 0) {
            this._timer = this.schedule(() => {
                this._timer = null;
                this._pump();
            }, wait);
            return;
        }
        this._queue.shift();
        this._activeJob = job;
        this._run(job);
    }

    async _fetchJob(job) {
        if (this.isFrameMode()) {
            let html;
            try {
                html = await this.frameLoader(job.url, job.ms);
            } catch (error) {
                // Auch ein fehlgeschlagener Frame-Load ist ein Challenge-Fall:
                // pausieren + Hinweis zeigen statt generischem Fehler.
                this._pauseForCloudflare(job);
                throw queueError('Cloudflare check (frame failed)', { cloudflare: true, cause: error });
            }
            if (isCloudflareCheck(200, html)) {
                this._pauseForCloudflare(job);
                throw queueError('Cloudflare check (HTTP 200)', { cloudflare: true });
            }
            return { status: 200, ok: true, html, url: job.url };
        }
        const page = await this.request(job.url, { timeoutMs: job.ms, signal: job.signal || undefined });
        if (isCloudflareCheck(page.status, page.html, page.mitigated)) {
            let viaFrame = null;
            try { viaFrame = await this.frameLoader(job.url, job.ms); } catch { /* ignore */ }
            if (viaFrame && !isCloudflareCheck(200, viaFrame)) {
                this._frameUntil = this.now() + this.cfFrameMs;
                return { status: 200, ok: true, html: viaFrame, url: job.url };
            }
            this._pauseForCloudflare(job);
            throw queueError('Cloudflare check (HTTP ' + page.status + ')', { cloudflare: true });
        }
        return { status: page.status, ok: page.ok, html: page.html, url: page.url || job.url };
    }

    _pauseForCloudflare(job) {
        const now = this.now();
        this._frameUntil = 0;
        this._pausedUntil = now + this.cfPauseMs;
        this._slowUntil = this._pausedUntil + this.cfSlowMs;
        if (typeof this.onCloudflare === 'function') {
            try { this.onCloudflare({ url: job.url, kind: job.kind, queue: this }); }
            catch (error) { console.debug('[PageQueue] onCloudflare:', error); }
        }
    }

    async _run(job) {
        this._lastStartAt = this.now();
        const def = this._kind(job.kind);
        this._log.push({ at: this._lastStartAt, prio: def.prio, kind: job.kind });
        try {
            const result = await this._fetchJob(job);
            job.resolve(result);
        } catch (error) {
            job.reject(error);
        } finally {
            this._lastDoneAt = this.now();
            if (this._activeJob === job) this._activeJob = null;
            this._kick();
        }
    }
}

let defaultQueue = null;

export const getPageQueue = () => {
    if (!defaultQueue) defaultQueue = new PageQueue();
    return defaultQueue;
};

export const loadPage = (url, kind = 'popup', opts = {}) => getPageQueue().loadPage(url, kind, opts);
export const isCloudflarePaused = () => getPageQueue().isPaused();
export const markCloudflarePassed = () => getPageQueue().markCloudflarePassed();
