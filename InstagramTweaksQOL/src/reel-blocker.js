// ========== REEL-BLOCKER v1 – DATEN-INTERCEPTION (DATENSCHICHT) ==========
//
// Problem (aus der React-Diskussion): Reels im Profil-Grid lassen sich im DOM
// nicht sauber entfernen. Instagrams UI ist React (Comet) – entfernt oder
// verschiebt ein Script React-verwaltete Knoten, crasht React beim nächsten
// Reconciliation (removeChild-Fehler → „Something went wrong“). Ausblenden per
// display:none hinterlässt dagegen Löcher, weil die Zeilen feste Kapazität
// haben und nichts nachrückt, ohne Zellen zu bewegen (was wiederum crasht).
//
// Lösung hier: Reels werden NICHT im DOM, sondern auf der DATENSCHICHT
// entfernt – bevor React sie überhaupt rendert. Sobald React keine Reel-
// Zeilen in der Profil-Grid-Antwort bekommt, rendert es gar keine Reel-Zellen
// → die Fotos stehen lückenlos in den vorhandenen Spalten, ohne einen einzigen
// DOM-Knoten anzufassen. Kein remove(), kein appendChild, kein display:none,
// kein removeChild-Crash – exakt das gewünschte Ziel-Layout.
//
// Warum Page-World-Script-Injektion? Das Script selbst läuft in Tampermonkeys
// isolierter Sandbox – dort gepatchtes window.fetch würde React NICHT treffen,
// denn React ruft fetch im Seiten-Hauptkontext auf. Deshalb wird ein
// eigenständiges, in sich geschlossenes IIFE (INTERCEPTOR) per <script>-Tag in
// die PAGE-WORLD injiziert und patcht dort window.fetch. Ein injiziertes
// <script>-Element läuft automatisch im Seiten-Kontext. Absicherung:
//   • Der Interceptor wirft NIE (jede Art von Fehler lässt die Antwort
//     unverändert durchlaufen).
//   • Nur Profil-Grid-Antworten werden angetastet, sonst unverändert.
//
// Interception-Umfang (bewusst eng, „nur Profil-Grid“ – Home-/Tagged-/
// Explore-Feeds bleiben unberührt):
//   • GraphQL: data.user.edge_owner_to_timeline_media.edges[].node ->
//     Reel via node.__typename === 'GraphReel'. (Diese Shape ist eindeutig
//     dem Profil-Grid zugeordnet, daher reicht die Formerkennung.)
//   • REST: /api/v1/feed/user/{id}/ items[] (nur über die URL erkennbar,
//     denn die items[]-Form gibt es auch in Home-/Tagged-Feeds) ->
//     Reel via item.is_reel_media === true bzw. item.product_type === 'clips'.
// ---------------------------------------------------------------------------
(function () {
    'use strict';

    // In sich geschlossenes Page-World-IIFE (keine Abhängigkeit auf Variablen
    // dieses Moduls – im String steht alles, was es braucht).
    const INTERCEPTOR = `(function () {
    'use strict';
    if (window.__igReelBlockerInstalled) return;
    window.__igReelBlockerInstalled = true;
    // DIAGNOSTIK: Wenn diese Zeile NICHT im Page-Kontext (top) der Konsole
    // erscheint, wurde das injizierte <script> von Instagrams CSP blockiert
    // → der fetch-Patch läuft dann gar nicht (Reels bleiben sichtbar).
    try { console.log('[reel-blocker] installed in page world', location.href); } catch (e) {}
    var __loggedUrls = (window.__igReelBlockerUrls = window.__igReelBlockerUrls || {});

    // ----- Erkennung: Ist ein Item ein Reel? -----
    function isReel(node) {
        if (!node || typeof node !== 'object') return false;
        if (node.__typename === 'GraphReel') return true;   // alte GraphQL-Node
        if (node.is_reel_media === true) return true;       // REST /feed/user/
        if (node.product_type === 'clips') return true;     // REST + XDTMediaDict
        // XDTFeedItem-Union: das eigentliche Media-Objekt liegt in node.media
        // (media_dict kam in neueren Builds auch vor – beide abdecken).
        var wrapped = node.media || node.media_dict;
        if (wrapped) {
            if (Array.isArray(wrapped)) wrapped = wrapped[0];
            if (wrapped && typeof wrapped === 'object') return isReel(wrapped);
        }
        return false;
    }

    // ----- Reels aus einem geparsten JSON-Body entfernen (defensiv) -----
    // Ändert NUR die Edge-/Item-Arrays in-place; page_info / next_max_id /
    // more_available bleiben erhalten, damit die Pagination weiterläuft.
    // viaProfileFeedUrl entscheidet, ob eine reine items[]-Antwort ein
    // PROFIL-Feed ist (die items[]-Form gibt es auch in Home-/Tagged-Feeds –
    // die werden nicht angefasst). Liefert null, wenn nichts entfernt wurde
    // (sein Aufrufer gibt dann die ORIGINAL-Antwort unverändert weiter,
    // um den Rebuild-Vorgang bei unveränderten Antworten ganz zu vermeiden).
    //
    // Findet die Profil-Grid-Connection in den bekannten Shapes.
    //   a) XDT: data.xdt_api__v1__feed__user_timeline_graphql_connection
    //      (edges[].node.__typename = XDTMediaDict; Reels nur noch über
    //      product_type === 'clips' / media_dict erkennbar)
    //   b) neuere XDT-Variante: data.xdt_api__v1__feed__timeline__connection
    //      (edges[].node.__typename = XDTFeedItem) – NUR auf Profilseiten
    //      (viaProfilePage bzw. data.data.user-Kontext), denn dieselbe
    //      Connection liefert auch den Home-Feed, der NICHT angefasst wird
    //   c) alte Form: data.user.edge_owner_to_timeline_media
    function findProfileGrid(data, viaProfilePage) {
        if (!data || typeof data !== 'object') return null;
        var d = data.data;
        if (!d || typeof d !== 'object') d = null;
        if (d) {
            var conn = d.xdt_api__v1__feed__user_timeline_graphql_connection;
            if (conn && Array.isArray(conn.edges)) return conn;
            var old = d.user && d.user.edge_owner_to_timeline_media;
            if (old && Array.isArray(old.edges)) return old;
            var tl = d.xdt_api__v1__feed__timeline__connection;
            var profileCtx = viaProfilePage === true || (d.user && typeof d.user === 'object');
            if (profileCtx && tl && Array.isArray(tl.edges)) return tl;
        }
        // Eingebettete Server-Daten (__additionalDataLoaded):
        // entry_data.ProfilePage[0].graphql.user bzw. .user
        var ep = data.entry_data && data.entry_data.ProfilePage;
        if (Array.isArray(ep) && ep[0] && typeof ep[0] === 'object') {
            var u = (ep[0].graphql && ep[0].graphql.user) || ep[0].user;
            if (u && typeof u === 'object') {
                var c2 = u.xdt_api__v1__feed__user_timeline_graphql_connection;
                if (c2 && Array.isArray(c2.edges)) return c2;
                var tl2 = u.xdt_api__v1__feed__timeline__connection;
                if (tl2 && Array.isArray(tl2.edges)) return tl2;
                var o2 = u.edge_owner_to_timeline_media;
                if (o2 && Array.isArray(o2.edges)) return o2;
            }
        }
        return null;
    }

    // Reels aus einem geparsten JSON-Body entfernen (defensiv). Ändert NUR die
    // Edge-/Item-Arrays in-place; page_info / next_max_id / more_available
    // bleiben erhalten. Liefert null, wenn nichts entfernt wurde (Aufrufer
    // reicht dann die ORIGINAL-Antwort unverändert weiter).
    function stripProfileGridReels(data, viaProfileFeedUrl, viaProfilePage) {
        if (!data || typeof data !== 'object') return null;
        var removed = false;

        var grid = findProfileGrid(data, viaProfilePage);
        if (grid && Array.isArray(grid.edges)) {
            var kept = grid.edges.filter(function (e) { return !isReel(e && e.node); });
            if (kept.length !== grid.edges.length) {
                grid.edges = kept;
                if (grid.page_info) {
                    grid.page_info.has_next_page = kept.length > 0
                        ? grid.page_info.has_next_page
                        : false;
                }
                removed = true;
            }
        } else if (viaProfileFeedUrl && Array.isArray(data.items)) {
            var keptItems = data.items.filter(function (it) { return !isReel(it); });
            if (keptItems.length !== data.items.length) {
                data.items = keptItems;
                removed = true;
            }
        }
        return removed ? data : null;
    }

    // ----- XMLHttpRequest patchen (Profil-Grid lädt nachweislich über XHR,
    // NICHT fetch – kein einziger fetch-Treffer in den Diagnostics) -----
    var origOpen = XMLHttpRequest.prototype.open;
    var origSend = XMLHttpRequest.prototype.send;
    if (typeof origOpen === 'function' && typeof origSend === 'function') {
        XMLHttpRequest.prototype.open = function (method, url) {
            var xhr = this;
            try { xhr.__rbUrl = typeof url === 'string' ? url : ''; } catch (e) {}
            // Listener HIER registrieren (VOR Instagrams eigenem Listener, der
            // zwischen open() und send() registriert wird). In send() wäre es
            // zu spät: Instagrams readystatechange-Handler läuft dann vor
            // unserem Override und liest die Original-Antwort.
            if (!xhr.__rbHooked) {
                xhr.__rbHooked = true;
                try {
                    xhr.addEventListener('readystatechange', function rbOnReady() {
                        try {
                            if (xhr.readyState !== 4) return;
                            var ct = '';
                            var url2 = xhr.__rbUrl || '';
                            try { ct = (xhr.getResponseHeader && xhr.getResponseHeader('content-type')) || ''; } catch (e) {}
                            var isJsonLike = ct.indexOf('json') !== -1 || ct.indexOf('javascript') !== -1;
                            if (!isJsonLike) return;
                            var body = '';
                            try { body = xhr.responseText; } catch (e) { return; }
                            if (!body) return;
                            var obj;
                            try { obj = JSON.parse(body); } catch (e) { return; }
                            var viaUrl = url2.indexOf('/api/v1/feed/user/') !== -1 ||
                                         url2.indexOf('/api/v1/usertags/') !== -1;
                            var path1 = (location.pathname || '').split('/')[1] || '';
                            var isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
                            var viaProfilePage = path1.length > 0 && !isReserved;
                            var hasGrid = !!findProfileGrid(obj, viaProfilePage);
                            if (!hasGrid && !viaUrl) return;
                            var g0 = findProfileGrid(obj, viaProfilePage);
                            var n0 = g0 ? g0.edges.length : (Array.isArray(obj.items) ? obj.items.length : -1);
                            // DIAGNOSTIK: product_type-Verteilung ALLER Grid-Knoten,
                            // damit wir sehen, wie Reels im echten Payload markiert
                            // sind (nur erste 20 Knoten, um Lärm klein zu halten).
                            if (g0 && g0.edges) {
                                var pts = [];
                                var maxPts = Math.min(g0.edges.length, 20);
                                for (var pi = 0; pi < maxPts; pi++) {
                                    var pn = g0.edges[pi] && g0.edges[pi].node;
                                    var pm = pn && (pn.media || pn.media_dict || pn);
                                    if (Array.isArray(pm)) pm = pm[0];
                                    pts.push((pm && pm.product_type) || (pm && pm.media_type) || '?');
                                }
                                try { console.log('[reel-blocker] GRID product_types (' + g0.edges.length + '):', pts.join(',')); } catch (e) {}
                            }
                            var stripped = stripProfileGridReels(obj, viaUrl, viaProfilePage);
                            if (stripped === null) return;
                            var g1 = findProfileGrid(stripped, viaProfilePage);
                            var n1 = g1 ? g1.edges.length : (Array.isArray(stripped.items) ? stripped.items.length : -1);
                            var cleaned = JSON.stringify(stripped);
                            try { console.log('[reel-blocker] XHR REELS entfernt (' + (hasGrid ? 'graphql' : 'rest') + ') ' + url2.substring(0, 120) + ' | edges ' + n0 + ' -> ' + n1); } catch (e) {}
                            var jsonType = false;
                            try { jsonType = xhr.responseType === 'json'; } catch (e) {}
                            try { Object.defineProperty(xhr, 'responseText', { configurable: true, get: function () { return cleaned; } }); } catch (e) {}
                            try { Object.defineProperty(xhr, 'response', { configurable: true, get: function () { return jsonType ? JSON.parse(cleaned) : cleaned; } }); } catch (e) {}
                            // DIAGNOSTIK: Selbsttest – liefert responseText jetzt die
                            // bereinigte Antwort? (OK = Override aktiv; bleiben Reels
                            // trotzdem sichtbar, liest React einen anderen Kanal.)
                            try {
                                var chk = xhr.responseText;
                                try { console.log('[reel-blocker] override-check:', chk === cleaned ? 'OK' : 'FAIL (' + String(chk).length + ' vs ' + cleaned.length + ')'); } catch (e) {}
                            } catch (e4) { try { console.log('[reel-blocker] override-check: THROW'); } catch (e5) {} }
                        } catch (e2) {}
                    });
                } catch (e3) {}
            }
            return origOpen.apply(this, arguments);
        };
        XMLHttpRequest.prototype.send = function () {
            return origSend.apply(this, arguments);
        };
    }

    // ----- fetch zusätzlich patchen (Failsafe – auf einigen Pfaden evtl. doch fetch) -----
    if (typeof window.fetch === 'function') {
        var origFetch = window.fetch;
        window.fetch = function (input, init) {
            var url = typeof input === 'string' ? input
                    : input && input.url ? input.url
                    : '';
            var isProfileFeedUrl = url.indexOf('/api/v1/feed/user/') !== -1 ||
                                   url.indexOf('/api/v1/usertags/') !== -1;
            var path1 = (location.pathname || '').split('/')[1] || '';
            var isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
            var viaProfilePage = path1.length > 0 && !isReserved;
            var p;
            try { p = origFetch.apply(this, arguments); } catch (e) { return origFetch.call(this, input, init); }
            return p.then(function (res) {
                try {
                    if (!res || typeof res.clone !== 'function') return res;
                    return res.clone().text().then(function (text) {
                        var obj;
                        try { obj = JSON.parse(text); } catch (e) { return res; }
                        var hasGrid = !!findProfileGrid(obj, viaProfilePage);
                        if (!hasGrid && !isProfileFeedUrl) return res;
                        var stripped = stripProfileGridReels(obj, isProfileFeedUrl, viaProfilePage);
                        if (stripped === null) return res;
                        try { console.log('[reel-blocker] fetch REELS entfernt (' + (hasGrid ? 'graphql' : 'rest') + ')'); } catch (e) {}
                        var headers = res.headers || undefined;
                        return new Response(JSON.stringify(stripped), {
                            status: res.status,
                            statusText: res.statusText,
                            headers: headers
                        });
                    }).catch(function () { return res; });
                } catch (e2) { return res; }
            });
        };
    }

    // ----- Server-gerenderte Initialdaten abfangen (erste Screenful) -----
    // Instagram ruft window.__additionalDataLoaded('extra', payload) bzw.
    // weist window._sharedData zu. Beide werden von Inline-Scripts gesetzt,
    // die NACH unserem document-start-Script laufen – Property-Traps fangen
    // die Zuweisung ab und bereinigen den Payload, bevor React ihn verarbeitet.
    function isProfilePath() {
        var path1 = (location.pathname || '').split('/')[1] || '';
        var isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
        return path1.length > 0 && !isReserved;
    }
    (function () {
        var storage = null;
        try { storage = window.__additionalDataLoaded; } catch (e) {}
        var wrapped = function (key, data) {
            try {
                if (data && typeof data === 'object') {
                    var s = stripProfileGridReels(data, false, isProfilePath());
                    if (s !== null) {
                        data = s;
                        try { console.log('[reel-blocker] __additionalDataLoaded bereinigt (key=' + key + ')'); } catch (e) {}
                    }
                }
            } catch (e) {}
            if (typeof storage === 'function') return storage(key, data);
        };
        try {
            Object.defineProperty(window, '__additionalDataLoaded', {
                configurable: true,
                get: function () { return wrapped; },
                set: function (fn) { storage = fn; }
            });
        } catch (e) {}
    })();
    (function () {
        var value;
        try { value = window._sharedData; } catch (e) {}
        var wrapper = {
            get: function () { return value; },
            set: function (v) {
                try {
                    if (v && typeof v === 'object') {
                        var s = stripProfileGridReels(v, false, isProfilePath());
                        if (s !== null) {
                            v = s;
                            try { console.log('[reel-blocker] _sharedData bereinigt'); } catch (e) {}
                        }
                    }
                } catch (e) {}
                value = v;
            }
        };
        try { Object.defineProperty(window, '_sharedData', { configurable: true, get: wrapper.get, set: wrapper.set }); } catch (e) {}
    })();
})();`;

    // ----- Page-World-Injektion -----
    // Unter @run-at document-start läuft dieses userscript vor Reacts ersten
    // Profil-Grid-Fetches → der Patch sitzt bereits, bevor Daten eintreffen.
    function inject() {
        // Defensiv: ohne Anker nie werfen (SONST crasht das userscript und die
        // restlichen Module laufen nicht mehr – beobachtet in v2.1).
        const root = document.documentElement || document.body || document.head;
        if (!root) return;
        const el = document.createElement('script');
        el.textContent = INTERCEPTOR;
        el.setAttribute('data-ig-reel-blocker', '1');
        root.appendChild(el);
        // Script nach Ausführung sofort wieder aus dem DOM nehmen.
        if (el.parentNode) el.parentNode.removeChild(el);
    }

    // document.documentElement existiert beim allerfrühesten document-start
    // evtl. noch nicht – dann zur Sicherheit nochmal beim DOMContentLoaded.
    if (document.documentElement) {
        inject();
    } else {
        document.addEventListener('DOMContentLoaded', inject, { once: true });
    }
})();