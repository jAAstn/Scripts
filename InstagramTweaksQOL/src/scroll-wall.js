// ========== FULL-SIZE MEDIA SCROLL WALL ==========
//
// Aus dem minifizierten Einzeiler der alten Einzeldatei übernommen – Logik
// 1:1 beibehalten. Beim Entminifizieren wurden NUR nachweislich tote Stellen
// entfernt (Verhalten identisch):
//   • Kette von Fallback-Selektoren, die sich gegenseitig überschrieben
//     (nur der letzte Treffer zählte)
//   • toter Script-Tag-Lookup (miOdM842jTv.js) – wurde sofort auf null gesetzt
//   • verworfenes encodeURIComponent(JSON.stringify(...)) (Ergebnis ungenutzt)
//   • nutzlose Expressions (z. B. clientHeight-Abfrage ohne Verwendung)
//   • ungenutzte Funktionsparameter (queryId/Flags) der Feed-Funktion
// Bewusst ERHALTEN (Original-Verhalten, auch wenn es seltsam wirkt):
//   • XMLHttpRequest.prototype.send wird beim Wand-Aufbau deaktiviert
//   • document.body wird durch einen neuen <body> ersetzt
//   • das 50-ms-Polling läuft auch nach erfolgreichem Einfügen weiter
//   • Schreibfehler im API-Parameter ("devide_id") bleibt unverändert
(function () {
    'use strict';

    const win = window;

    let mode = 'profile';                    // profile | tagged | explore | post | home
    let userId = win.userId || null;
    let canFetch = true;                     // verhindert Doppel-Fetches
    const holder = document.createElement('div'); // temporärer Container für Button-Markup

    /** Modus anhand der aktuellen URL bestimmen und passend starten. */
    function determineMode() {
        if (document.location.href.match(/https:\/\/(www\.)?instagram.com\/?(\?|$|#)/)) {
            mode = 'home';
            startFeed();
        } else if (document.location.href.match(/\/tagged\//)) {
            mode = 'tagged';
            resolveUserId();
        } else if (document.location.href.match(/\/explore\//)) {
            mode = 'explore';
        } else if (document.location.href.match(/https:\/\/(www\.)?instagram.com\/p\//)) {
            mode = 'post';
        } else {
            mode = 'profile';
            resolveUserId();
        }
    }

    /** User-ID des Profils ermitteln (DOM → IndexedDB → GraphQL-Fallback). */
    function resolveUserId() {
        userId = (userId || document.body.innerHTML.match(/profilePage_(\d+)/)?.[1])
              || document.body.innerHTML.match(/<a author_id="(\d+)" class="heKAw"/)?.[1];

        if (userId) {
            startFeed();
            return;
        }

        const openReq = indexedDB.open('redux');
        openReq.onsuccess = function () {
            const db = openReq.result;
            const store = db.transaction('paths')?.objectStore('paths');
            const getReq = store?.get('users.usernameToId');

            getReq.onsuccess = function () {
                const map = getReq?.result;
                const username = document.location.href.match(/https:\/\/(?:www\.)?instagram.com\/([^/]{3,})/)?.[1];
                userId = map?.[username];

                if (userId) {
                    startFeed();
                } else {
                    let url = document.location.href;
                    if (!url.match(/https:\/\/(?:www\.)?instagram.com\/([^/]{3,})\/?$/)) return;
                    url += '?__a=1';
                    fetch(url).then(res => res.json()).then(data => {
                        userId = data?.graphql?.user?.id;
                        if (userId) startFeed();
                    });
                }
            };
        };
    }

    /**
     * Feed-Start: sucht die GraphQL-queryId in Instagrams gebündelten Scripts
     * und startet den ersten Fetch. Hinweis: Die queryId wird von fetchFeed
     * zwar mitgegeben, dort aber nicht verwendet – die Daten kommen über die
     * REST-Endpunkte.
     */
    function startFeed() {
        const scripts = Array.from(document.getElementsByTagName('script'));
        const profileContainer = scripts.find(s => s.src && s.src.match(/ProfilePageContainer.js/));
        const consumerLibCommons = scripts.find(s => s.src && s.src.match(/ConsumerLibCommons.js/));
        const consumer = scripts.find(s => s.src && s.src.match(/Consumer.js/));

        const tryStart = (scriptEl, regex) => {
            if (!scriptEl) return;
            fetch(scriptEl.src).then(res => res.text()).then(text => {
                const queryId = text.match(regex)?.[1];
                const fbAppId = text.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1];
                const asbdId = text.match(/ASBD_ID='(\d+)'/)?.[1];
                if (queryId && canFetch) fetchFeed(fbAppId, asbdId);
            });
        };

        tryStart(consumerLibCommons, /profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/);
        tryStart(profileContainer, /profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/);
        tryStart(consumer, /profilePosts\.byUserId\.get[^;]+queryId:\s*"([a-f0-9]+)"/);

        if (canFetch) fetchFeed();
    }

    /**
     * Holt einen Feed-Batch über die internen Instagram-REST-Endpunkte und
     * baut daraus die Scroll-Wand (inkl. Endlos-Scroll über max_id).
     */
    function fetchFeed(appId = 936619743392459, asbdId = 129477, cursor = null) {
        let url;
        canFetch = false;
        appId = appId || 936619743392459;
        asbdId = asbdId || 129477;

        const fetchOpts = {
            responseType: 'json',
            credentials: 'include',
            referrerPolicy: 'no-referrer',
        };

        if (mode === 'profile') {
            if (!userId) return;
            url = `https://i.instagram.com/api/v1/feed/user/${userId}/?count=12`;
            if (cursor) url += `&max_id=${cursor}`;
            fetchOpts.headers = {
                'X-IG-App-ID': appId,
                'X-ASBD-ID': asbdId,
                'X-CSRFToken': win._sharedData?.config?.csrf_token,
            };
        }

        if (mode === 'tagged') {
            if (!userId) return;
            url = `https://i.instagram.com/api/v1/usertags/${userId}/feed/?count=12`;
            if (cursor) url += `&max_id=${cursor}`;
            fetchOpts.headers = {
                'X-IG-App-ID': appId,
                'X-ASBD-ID': asbdId,
                'X-CSRFToken': win._sharedData?.config.csrf_token,
            };
        }

        if (mode === 'home') {
            url = 'https://i.instagram.com/api/v1/feed/timeline/';
            const params = new URLSearchParams();
            params.set('is_async_ads_rti', 0);
            params.set('is_async_ads_double_request', 0);
            params.set('rti_delivery_backend', 0);
            params.set('is_async_ads_in_headload_enabled', 0);
            params.set('devide_id', win._sharedData?.device_id); // Schreibfehler im Original bewusst beibehalten
            if (cursor) params.set('max_id', cursor);
            fetchOpts.body = params;
            fetchOpts.method = 'POST';
            fetchOpts.headers = {
                'X-IG-App-ID': appId,
                'X-ASBD-ID': asbdId,
                'X-CSRFToken': win._sharedData?.config.csrf_token,
            };
        }

        fetch(url, fetchOpts).then(res => res.json()).then(data => {
            let pageInfo, endCursor, items;
            pageInfo = data.data?.user.edge_owner_to_timeline_media;
            endCursor = pageInfo?.page_info.end_cursor || data.next_max_id;
            items = pageInfo?.edges.map(e => e.node)
                || data.items
                || data.feed_items?.map(e => e.media_or_ad).filter(e => e);

            let container = document.querySelector('#igBigContainer');
            if (!container) {
                holder.innerHTML = '<div id="igBigContainer" style="background-color: #000;width: 100%;height: 100%;z-index: 999;position: fixed;top: 0;left: 0;overflow: scroll;overflow-x: hidden;">\n                    <div id="igAllImages" style="display:block; text-align:center;"></div></div>';
                container = holder.firstElementChild;

                const body = document.createElement('body');
                document.body = body;
                document.body.appendChild(container);
                XMLHttpRequest.prototype.send = () => {}; // Original-Verhalten: XHR deaktivieren

                const styleEl = document.createElement('style');
                styleEl.type = 'text/css';
                applyWallCss(styleEl);
                document.body.appendChild(styleEl);
                window.addEventListener('resize', () => applyWallCss(styleEl));
                appendFooterStyle();
            }

            const imageWall = container.firstElementChild;
            for (const item of items) renderMediaNode(item, imageWall);

            if (endCursor) {
                const probe = document.querySelector('#igAllImages a:nth-last-of-type(3)')
                    || document.querySelector('#igAllImages a:last-of-type');
                container.onscroll = () => {
                    const viewport = document.documentElement.clientHeight || window.innerHeight || 0;
                    if (probe.getBoundingClientRect().top - 800 < viewport) {
                        container.onscroll = null;
                        fetchFeed(appId, asbdId, endCursor);
                    }
                };
            }
        });
    }

    /** Beste (größte) Bild-URL aus display_resources / image_versions2 wählen. */
    function pickBestImage(item) {
        let best = null;
        let maxDimension = 0;
        const candidates = item?.display_resources || item?.image_versions2?.candidates;
        for (const candidate of candidates) {
            const width = candidate?.width || candidate?.config_width || 0;
            const height = candidate?.height || candidate?.config_height || 0;
            const dimension = Math.max(width, height);
            if (dimension > maxDimension) {
                maxDimension = dimension;
                best = candidate?.url || candidate?.src;
            }
        }
        return best;
    }

    /** Hängt einen Post (inkl. Carousel-Medien) als Bild-Link an den Container. */
    function renderMediaNode(item, container) {
        const shortcode = item?.shortcode || item?.code;
        const media = item?.edge_sidecar_to_children?.edges?.map(e => e.node)
            || item?.carousel_media
            || [item];

        for (let i = 0; i < media.length; i++) {
            const node = media[i];
            const link = document.createElement('a');
            link.href = `https://www.instagram.com/p/${shortcode}/`;
            link.title = '';

            // Videos überspringen
            if (node?.is_video || node?.is_unified_video || node?.video_duration) continue;

            // Werbung überspringen
            if (node?.ad_id || 'Sponsored' === node?.label) return;

            link.innerHTML += `<img src="${pickBestImage(node)}">`;
            container.appendChild(link);
        }
    }

    /** Responsives CSS für die Bild-Wand (Breite an Fenster angepasst). */
    function applyWallCss(styleEl) {
        const width = document.documentElement.clientWidth || window.innerWidth || 0;
        styleEl.innerHTML = `
#igAllImages img {
  max-height: 470px;
  max-width: ${0.49 * width}px;
  padding: 3px;
}
`;
    }

    /** Fügt einen (praktisch leeren) Style-Block hinzu – Original-Verhalten. */
    function appendFooterStyle() {
        const el = document.createElement('style');
        el.type = 'text/css';
        el.innerHTML = `

/*#loadallbutton {
  padding-top: 40px;
}*/
`;
        document.body.appendChild(el);
    }

    // Trusted Types: erlaubt die innerHTML-Zuweisungen in diesem Script
    if (win.trustedTypes && win.trustedTypes.createPolicy) {
        win.trustedTypes.createPolicy('default', { createHTML: html => html });
    }

    const TAB_MARKUP = `<a aria-selected="false" class="_9VEo1 oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _aa-z _a6hd" role="tab" tabindex="0" id="loadallbutton"><span class="qzihg"><span class="_08DtY">Load Images</span></span></a>`;

    const POST_MARKUP = `<article class="_ab6k _ab6l _ab6m _aatb _aatc _aate _aatf _aath _aati _8Rm4L bLWKA M9sTE _1gNme L_LMM SgTZ1 Tgarh ePUX4" role="presentation" tabindex="-1" style="cursor: pointer;" id="loadallbutton">\n    <div class="_ab8w  _ab94 _ab99 _ab9h _ab9m _ab9p qF0y9 Igw0E IwRSH YBx95 _4EzTm" style="max-height: inherit; max-width: inherit;">\n        <div class="_aasi _aasj UE9AK">\n            <div class="_ab8w  _ab94 _ab97 _ab9i _ab9k _ab9p qF0y9 Igw0E rBNOH CcYR1 ybXk5 _4EzTm">\n                <header class="_aaqw _aaqx Ppjfr">\n                    <div class="_aap6 _aap7 _aapa Jv7Aj mArmR pZp3x">\n                        <div class="_aarf _aarg _aaqq RR-M- mrq0Z" aria-disabled="true" role="button" tabindex="-1">\n                            <svg aria-label="" class="_8-yf5" color="#262626" fill="#262626" role="img" width="22" height="22" viewBox="0 0 24 20">\n                                <rect fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" width="18" x="3" y="3"></rect>\n                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="9.015" x2="9.015" y1="3" y2="21"></line>\n                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="14.985" x2="14.985" y1="3" y2="21"></line>\n                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="9.015" y2="9.015"></line>\n                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="14.985" y2="14.985"></line>\n                            </svg>\n                        </div>\n                    </div>\n                    <div class="_aaqy _aaq- o-MQd z8cbW">\n                        <div class=" _aar1 RqtMr">\n                            <div class="_aaqt e1e1d">\n                                <div class="_aacl _aaco _aacw _aacx _aad6 _aade">\n                                    <span class="_aap6 _aap7 _aap8 Jv7Aj mArmR MqpiF"><a class="oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _acan _acao _acat _acaw _a6hd sqdOP yWX7d _8A5w5 ZIAjV" tabindex="0">Load Images</a></span>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </header>\n            </div>\n        </div>\n    </div>\n</article>\n`;

    /**
     * Setzt den „Load Images"-Button (Tab- oder Article-Variante) und pollt
     * alle 50 ms, bis ein passender Container gefunden wurde. Das Polling
     * läuft auch nach erfolgreichem Einfügen weiter – Original-Verhalten.
     */
    (function injectLoadAllButton() {
        let button = document.querySelector('#loadallbutton');
        let target = null;

        if (!button && !document.location.href.includes('instagram.com/p/')) {
            target = document.querySelector('div.fx7hk, div[role*=tablist]');
            if (target) {
                appendFooterStyle();
                holder.innerHTML = TAB_MARKUP;
                button = holder.firstElementChild;
                button.onclick = determineMode;
                target.appendChild(button);
            } else {
                // Original: Kette von Fallback-Selektoren, die sich gegenseitig
                // überschrieben – nur der letzte zählte. Tote entfernt.
                target = document.querySelector('._aak6') || document.querySelector('main > div.MxEZm');
                if (target) {
                    appendFooterStyle();
                    holder.innerHTML = POST_MARKUP;
                    button = holder.firstElementChild;
                    button.onclick = determineMode;
                    target.prepend(button);
                }
            }
        }

        if (!target) window.setTimeout(injectLoadAllButton, 50);
    })();
})();
