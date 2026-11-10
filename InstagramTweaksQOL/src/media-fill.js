// ========== POST-BILDER: SO GROSS WIE MÖGLICH ==========
// Instagram begrenzt das Medien-Carousel im Feed per Inline-Style auf
// min(470px, 100vw). Ein breites eigenes Layout (Stylus) zieht den schwarzen
// Medien-Rahmen zwar auf volle Breite, das Bild bleibt aber bei 470 px →
// breite schwarze Balken links und rechts.
//
// Dieses Modul hebt die Inline-Breitenlimits auf dem Pfad zum Bild an und setzt
// den Medien-Rahmen auf die größte Größe, die Bild und Viewport zulassen:
//   min(verfügbare Spaltenbreite, Originalbreite, verfügbare Höhe × Verhältnis)
// Die Höhe folgt über Instagrams padding-bottom-Seitenverhältnis automatisch;
// die Originalauflösung ist die Obergrenze (kein Upscaling, keine Verzerrung).
//
// Abgedeckt:
//   • Feed-Posts (<article>)
//   • geöffneter Post-Dialog (<article> in div[role="dialog"])
//   • eigenständige /p/<shortcode>/-Seite (dort gibt es kein <article>)
//     → nur große Medien ohne Link-Vorfahr; Rasterkacheln hängen in <a>.
//
// Scroll-Stabilität: Die Medienfläche wird schon vor dem Bild-Load aus der
// Ratio-Box (padding-bottom) reserviert. Sonst wächst der Post erst beim
// Lazy-Load; das Scroll-Anchoring zieht die Scrollposition dann ins Bild.
// Zusätzlich ist overflow-anchor auf der Seite aus.
//
// Ohne Ratio-Box (kein padding-bottom) ist das Verhältnis vor dem Load
// unbekannt: Dann wird die volle Spalte in verfügbarer Höhe reserviert und
// der Rahmen fixiert; die Höhe bleibt beim Load gleich, das Bild wird ohne
// Upscaling eingepasst (notfalls mit Rand).
//
// React-sicher: nur Styles/Attribute, keine Knoten entfernen oder verschieben.
(function () {
    'use strict';

    const MIN_VISIBLE = 150;        // Avatare/Icons/versteckte Slides ignorieren
    const FEED_RESERVED = 132;      // Kopfzeile + Action-Leiste im Feed
    const DIALOG_MARGIN = 24;       // oben/unten im Post-Dialog und auf /p/
    const MIN_AVAILABLE_HEIGHT = 240;
    const POST_PATH = /^\/p\/[^/]+\/?$/;

    // Nächste/vorherige Folie: Instagram beschriftet je nach Sprache anders,
    // die Punkte heißen auch im deutschen UI „Go to slide N“.
    const CAROUSEL_CONTROL = [
        '[aria-label="Next"]',
        '[aria-label="Weiter"]',
        '[aria-label="Go back"]',
        '[aria-label="Zurück"]',
        '[aria-label="Previous"]',
        '[aria-label="Vorherige"]',
        '[aria-label^="Go to slide"]',
    ].join(', ');

    const applied = new WeakMap();
    let viewportVersion = 0;

    function setImportant(element, property, value) {
        element.style.setProperty(property, value, 'important');
    }

    function isNearBlack(value) {
        const parts = (value.match(/[\d.]+/g) || []).map(Number);
        if (parts.length < 3) return false;
        const alpha = parts.length > 3 ? parts[3] : 1;
        // Feed: #000; Dialog: rgb(37, 41, 46); /p/: rgb(38, 38, 38)
        return alpha > 0.5 && parts[0] < 60 && parts[1] < 60 && parts[2] < 60;
    }

    /** Äußerster dunkler Medien-Rahmen zwischen Bild und Post-Container. */
    function findFrame(img, stop) {
        let frame = null;
        let node = img.parentElement;
        while (node && node !== stop) {
            if (isNearBlack(getComputedStyle(node).backgroundColor)) frame = node;
            node = node.parentElement;
        }
        return frame || img.parentElement;
    }

    function frameExtra(frame) {
        const style = getComputedStyle(frame);
        const sum = properties => properties.reduce((total, property) =>
            total + (parseFloat(style[property]) || 0), 0);
        return {
            width: sum(['borderLeftWidth', 'borderRightWidth', 'paddingLeft', 'paddingRight']),
            height: sum(['borderTopWidth', 'borderBottomWidth', 'paddingTop', 'paddingBottom']),
        };
    }

    /**
     * Sichtbare Spaltenbreite. Auf /p/ ist der Elternknoten des Rahmens oft der
     * breitere Carousel-Track; erst der Overflow-Viewport (overflow-x != visible)
     * begrenzt, wie viel davon tatsächlich sichtbar ist.
     */
    function columnWidth(frame, fallback) {
        const parent = frame.parentElement;
        let width = parent
            ? parent.getBoundingClientRect().width
            : fallback.getBoundingClientRect().width;
        let node = parent;
        while (node && node !== fallback) {
            if (getComputedStyle(node).overflowX !== 'visible') {
                width = Math.min(width, node.getBoundingClientRect().width);
            }
            node = node.parentElement;
        }
        return width;
    }

    function targetSize(frame, fallback, standalone, dialog, ratio, naturalWidth) {
        const extra = frameExtra(frame);
        const availableWidth = columnWidth(frame, fallback) - extra.width;

        // Im Dialog zählt der echte Dialograhmen, nicht der Viewport: Sonst
        // wird das Medium höher als der Dialog und läuft unten heraus.
        let availableHeight;
        if (dialog) {
            availableHeight = dialog.getBoundingClientRect().bottom - frame.getBoundingClientRect().top;
        } else {
            availableHeight = window.innerHeight - (standalone ? DIALOG_MARGIN * 2 : FEED_RESERVED);
        }

        // Rahmen-Ränder/Padding gehören zum sichtbaren Rahmen, nicht zum Bild:
        // sonst wächst die Zielbreite bei jedem Scan um genau diese Pixel.
        availableHeight = Math.max(MIN_AVAILABLE_HEIGHT, availableHeight - extra.height);

        // Verhältnis unbekannt (No-Ratio-Box): volle Spalte in verfügbarer Höhe
        // reservieren; der Rahmen wird fixiert, damit der Load nichts verschiebt.
        if (!(ratio > 0)) {
            return { width: Math.floor(availableWidth), height: Math.floor(availableHeight), fixed: true };
        }

        const width = Math.floor(Math.min(availableWidth, naturalWidth, availableHeight * ratio));
        return { width, height: Math.floor(width / ratio), fixed: false };
    }

    /**
     * Kandidaten für die Skalierung. Der <article>-Pfad deckt Feed und Dialog ab.
     * Auf der eigenständigen /p/-Seite (kein <article>) werden nur große Medien
     * ohne Link-Vorfahr betrachtet – Rasterkacheln (Profil/„More posts“) sind
     * immer in <a> verpackt und bleiben so unberührt.
     */
    function collectCandidates() {
        const candidates = [...document.querySelectorAll('article img')];

        if (!POST_PATH.test(location.pathname)) return candidates;
        if (document.querySelector('div[role="dialog"] article, [role="dialog"] article')) {
            return candidates;   // Dialog über /p/: der <article>-Pfad reicht
        }

        for (const img of document.querySelectorAll('main img')) {
            if (img.closest('article')) continue;
            if (img.closest('a')) continue;              // Grid-/Profilkacheln
            if (img.closest('ul[role="list"]')) continue; // Kommentar-Anhänge
            candidates.push(img);
        }
        return candidates;
    }

    function fitImage(img) {
        if (img.tagName !== 'IMG') return;

        const article = img.closest('article');
        const standalone = !article && POST_PATH.test(location.pathname);
        if (!article && !standalone) return;   // Profil-Grid, Stories, Scroll-Wall …
        if (img.closest('ul[role="list"]')) return;   // Kommentar-Anhänge

        // Auch noch nicht geladene Bilder reservieren ihre Fläche bereits über
        // die Ratio-Box (padding-bottom). Sonst wächst der Post erst beim
        // Lazy-Load, und der Browser zieht beim Zurückscrollen die Position nach.
        const box = img.parentElement;
        if (!box) return;
        const boxRect = box.getBoundingClientRect();
        if (boxRect.width < MIN_VISIBLE) return;
        if (boxRect.right <= 0 || boxRect.left >= window.innerWidth) return;   // Carousel-Slide außerhalb

        const hasNatural = img.naturalWidth > 0 && img.naturalHeight > 0;
        let ratio = 0;
        if (hasNatural) {
            ratio = img.naturalWidth / img.naturalHeight;
        } else if (boxRect.height >= MIN_VISIBLE) {
            ratio = boxRect.width / boxRect.height;
        } else {
            // Keine Ratio-Box: letzte Chance sind die intrinsischen HTML-Maße.
            const attrWidth = parseFloat(img.getAttribute('width'));
            const attrHeight = parseFloat(img.getAttribute('height'));
            if (attrWidth > 0 && attrHeight > 0) ratio = attrWidth / attrHeight;
        }
        // ratio === 0 → Verhältnis unbekannt (No-Ratio-Box); feste Fläche reservieren.
        // Unbekannte Originalbreite: erst die Spaltenbreite reservieren; beim
        // Load wird ggf. auf die Originalbreite begrenzt.
        const naturalWidth = hasNatural ? img.naturalWidth : Infinity;

        const rect = img.getBoundingClientRect();

        // Bereits korrekt skaliert? Der teure getComputedStyle-Walk läuft nur bei Bedarf.
        const state = applied.get(img);
        if (state && !state.fixed
            && state.version === viewportVersion
            && state.naturalWidth === img.naturalWidth
            && state.naturalHeight === img.naturalHeight
            && Math.abs(rect.width - state.width) <= 2
            && Math.abs(rect.height - state.height) <= 2) {
            return;
        }
        if (state && state.fixed && state.frame && state.version === viewportVersion) {
            const frameRect = state.frame.getBoundingClientRect();
            if (Math.abs(frameRect.width - state.frameWidth) <= 2
                && Math.abs(frameRect.height - state.frameHeight) <= 2) {
                return;
            }
        }

        const container = article || document.querySelector('main') || document.body;
        const dialog = article ? article.closest('div[role="dialog"], [role="dialog"]') : null;
        const frame = findFrame(img, container);
        const target = targetSize(frame, container, standalone, dialog, ratio, naturalWidth);
        if (target.width <= 0 || target.height <= 0) return;

        // 1) Inline-Breitenlimits auf dem Pfad zum Bild anheben (min(470px, 100vw)).
        let node = img.parentElement;
        while (node && node !== frame) {
            const inlineStyle = node.getAttribute('style') || '';
            if (/(^|;)\s*width\s*:/.test(inlineStyle)) {
                setImportant(node, 'width', target.width + 'px');
            }
            node = node.parentElement;
        }

        // 2) Rahmen auf Zielbreite; ohne Ratio-Box wird die Höhe fixiert.
        setImportant(frame, 'box-sizing', 'content-box');
        setImportant(frame, 'width', target.width + 'px');
        setImportant(frame, 'height', target.fixed ? target.height + 'px' : 'auto');
        setImportant(frame, 'margin-left', 'auto');
        setImportant(frame, 'margin-right', 'auto');
        if (target.fixed) frame.setAttribute('data-media-fill-fixed', '');

        // 3) Fallback: Rahmen/Ratio-Box zieht die Höhe nicht mit (fester Crop o. Ä.).
        const ratioBox = img.parentElement;
        const current = img.getBoundingClientRect();
        if (target.fixed) {
            // Kein Verhältnis bekannt: Rahmenhöhe bleibt fix, das Bild wird ohne
            // Upscaling eingepasst. Vor/nach dem Load identische Höhe.
            // Feste Pixelgröße statt 100 %: Zwischencontainer ohne Höhe würden
            // die Prozentangabe sonst auf 0 auflösen und das Bild unsichtbar machen.
            setImportant(ratioBox, 'width', target.width + 'px');
            setImportant(ratioBox, 'height', target.height + 'px');
            setImportant(ratioBox, 'padding', '0');
            setImportant(ratioBox, 'max-width', 'none');
            setImportant(ratioBox, 'max-height', 'none');
            setImportant(img, 'width', 'auto');
            setImportant(img, 'height', 'auto');
            setImportant(img, 'max-width', '100%');
            setImportant(img, 'max-height', '100%');
            setImportant(img, 'object-fit', 'contain');
            setImportant(img, 'display', 'block');
            setImportant(img, 'margin', 'auto');
        } else if (Math.abs(current.width - target.width) > 2 || Math.abs(current.height - target.height) > 2) {
            setImportant(ratioBox, 'width', target.width + 'px');
            setImportant(ratioBox, 'height', target.height + 'px');
            setImportant(ratioBox, 'padding', '0');
            setImportant(ratioBox, 'max-width', 'none');
            setImportant(ratioBox, 'max-height', 'none');
            setImportant(img, 'width', '100%');
            setImportant(img, 'height', '100%');
            setImportant(img, 'max-width', 'none');
            setImportant(img, 'max-height', 'none');
            setImportant(img, 'object-fit', 'contain');
        }

        const frameRect = frame.getBoundingClientRect();
        applied.set(img, {
            version: viewportVersion,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
            width: target.width,
            height: target.height,
            fixed: target.fixed,
            frame: target.fixed ? frame : null,
            frameWidth: target.fixed ? frameRect.width : 0,
            frameHeight: target.fixed ? frameRect.height : 0,
        });
    }

    function scan() {
        collectCandidates().forEach(fitImage);
    }

    let scheduled = false;
    function schedule() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            scan();
        });
    }

    // @run-at document-start: document.documentElement existiert immer.
    new MutationObserver(schedule).observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src', 'srcset'],
    });

    // Bilder ersetzen ihren Inhalt oft ohne DOM-Mutation (Carousel, Lazy-Load).
    document.addEventListener('load', event => {
        if (event.target && event.target.tagName === 'IMG') schedule();
    }, true);

    // Carousel-Pfeile/Punkte tauschen Slides oft ohne src-/DOM-Mutation (nur transform).
    document.addEventListener('click', event => {
        const target = event.target;
        if (target && target.closest && target.closest(CAROUSEL_CONTROL)) {
            schedule();
            setTimeout(schedule, 350);
        }
    }, true);

    window.addEventListener('resize', () => {
        viewportVersion++;
        schedule();
    });

    // Größenkorrekturen (Lazy-Load, kleine Originale) dürfen die Scrollposition
    // nicht in den Post hineinziehen.
    function installScrollStability() {
        if (document.querySelector('#ig-media-fill-scroll')) return;
        const style = document.createElement('style');
        style.id = 'ig-media-fill-scroll';
        style.textContent = 'html { overflow-anchor: none !important; }';
        (document.head || document.documentElement).appendChild(style);
    }

    installScrollStability();
    schedule();
})();
