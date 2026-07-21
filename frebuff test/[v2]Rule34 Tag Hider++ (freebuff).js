// ==UserScript==
// @name         Rule34 Tag Hider++ (Cookie Sync & Optimized)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2
// @description  Hides forbidden tags. Syncs with Rule34 cookie. Fix for Infinite Scroll.
// @match        https://rule34.xxx/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @icon         https://i.imgur.com/A4mCAUN.png
// @run-at       document-body
// @tag          Eigene Scripts
// ==/UserScript==

(function() {
    'use strict';

    // --- STYLES ---
    GM_addStyle(`
        #r34_tag_hider_ui {
            background: #222; color: #fff; padding: 2px 6px; border-radius: 4px;
            z-index: 99999; font-size: 14px; border: 1px solid #444; user-select: none;
            box-shadow: 0 4px 6px rgba(0,0,0,0.3); transition: opacity 0.2s;
        }
        #r34_tag_hider_ui_header {
            cursor: move; border-bottom: 1px solid #444; padding-bottom: 5px; margin-bottom: 5px;
        }
        .r34-btn {
            margin-top: 4px; width: 100%; cursor: pointer; font-size: 12px;
            background: #333; color: #fff; border: 1px solid #555; padding: 4px; border-radius: 2px;
            transition: background 0.2s;
        }
        .r34-btn:hover { background: #444; }
    `);

    // --- FUNCTION: Get Tags from Cookie ---
    function getTagsFromCookie() {
        try {
            const match = document.cookie.match(new RegExp('(^| )tag_blacklist=([^;]+)'));
            if (match) {
                let raw = decodeURIComponent(match[2]);
                if (raw.includes('%')) raw = decodeURIComponent(raw);
                return raw.split(/[\s+]+/).map(t => t.trim().toLowerCase()).filter(t => t.length > 0);
            }
        } catch (e) {
            console.error("[SmartSkip+] Fehler beim Lesen der Cookies:", e);
        }
        return [];
    }

    // --- STATE MANAGEMENT ---
    const cookieTags = getTagsFromCookie();
    let forbiddenTags = GM_getValue("forbiddenTags", cookieTags.length > 0 ? cookieTags : []);
    let forbiddenSet = new Set(forbiddenTags);

    let enabled = GM_getValue("enabled", true);
    let uiVisible = GM_getValue("uiVisible", true);
    let uiPos = GM_getValue("uiPosition", { top: "10px", right: "10px" });

    // === HELPER FUNCTIONS (MUSS VOR updateTags SEIN!) ===
    const getTagsFromTitle = (title) => title.toLowerCase().replace(/\s+/g, "_").split("_").filter(Boolean);

    // Wildcard-Pattern zu Regex konvertieren
    const wildcardToRegex = (pattern) => {
        // WICHTIG: Erst Wildcards mit Placeholders ersetzen, DANN andere Zeichen escapen
        const placeholders = [];
        let temp = pattern;

        // Ersetze * mit Placeholders um sie vor dem Escaping zu schützen
        temp = temp.replace(/\*/g, (match) => {
            const placeholder = `__WILDCARD_${placeholders.length}__`;
            placeholders.push(placeholder);
            return placeholder;
        });

        // Jetzt escape alle Regex-Sonderzeichen
        temp = temp.replace(/[.+?^${}()|[\]\\]/g, '\\$&');

        // Ersetze Placeholders mit .* (beliebig viele Zeichen)
        placeholders.forEach((placeholder, index) => {
            temp = temp.replace(placeholder, '.*');
        });

        return new RegExp(`^${temp}$`, 'i');
    };

    // Speichere compilierte Regex-Pattern für Performance
    let compiledPatterns = [];

    const updateCompiledPatterns = () => {
        compiledPatterns = forbiddenTags.map(tag => ({
            original: tag,
            regex: wildcardToRegex(tag),
            isWildcard: tag.includes('*')
        }));
    };

    const hasExactForbiddenTag = (postTags) => {
        return postTags.some(tag => {
            // Überprüfe jedes compilierte Pattern
            return compiledPatterns.some(pattern => {
                return pattern.regex.test(tag);
            });
        });
    };

    // === updateTags (nach Helper Functions) ===
    function updateTags(newTags) {
        forbiddenTags = newTags;
        forbiddenSet = new Set(forbiddenTags);
        updateCompiledPatterns(); // Neue Patterns compilieren
        GM_setValue("forbiddenTags", forbiddenTags);
    }

    // Initialisiere compiledPatterns
    updateCompiledPatterns();

    // === UI CREATION ===
    const ui = document.createElement("div");
    ui.id = "r34_tag_hider_ui";
    ui.style.position = "fixed"; // FIXED statt ABSOLUTE, damit es beim Scrollen bleibt!
    ui.style.top = uiPos.top;
    uiPos.left ? (ui.style.left = uiPos.left) : (ui.style.right = uiPos.right);
    ui.style.display = uiVisible ? "block" : "none";

    ui.innerHTML = `
        <div id="r34_tag_hider_ui_header" title="Drag to move">
            <b>SmartSkip+</b>
            <span id="closeSmartSkip" style='font-size:12px; color:#aaa; float:right; cursor:pointer; font-weight:bold;'>✕</span>
        </div>
        <div>
            <button id="toggleSkip" class="r34-btn">${enabled ? "Disable 🔴" : "Enable 🟢"}</button>
            <button id="editTags" class="r34-btn">Edit Tags</button>
            <button id="importCookie" class="r34-btn" title="Importiert die Blacklist von Rule34">Import Cookie</button>
            <div style="font-size:10px; color:#888; margin-top:6px; text-align:center;">Toggle: <b>Alt+P</b></div>
        </div>
    `;
    document.body.appendChild(ui);

    // === UI LOGIC & DRAG ===
    function toggleUI() {
        uiVisible = !uiVisible;
        ui.style.display = uiVisible ? "block" : "none";
        GM_setValue("uiVisible", uiVisible);
    }

    GM_registerMenuCommand("Toggle SmartSkip UI", toggleUI);
    document.getElementById("closeSmartSkip").onclick = toggleUI;

    document.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
        if (e.altKey && e.key.toLowerCase() === 'p') {
            e.preventDefault();
            toggleUI();
        }
    });

    let isDragging = false, startX, startY, initialLeft, initialTop;
    const header = document.getElementById("r34_tag_hider_ui_header");

    header.onmousedown = (e) => {
        isDragging = true;
        const rect = ui.getBoundingClientRect();
        startX = e.clientX; startY = e.clientY;
        initialLeft = rect.left; initialTop = rect.top;
        ui.style.opacity = "0.8"; ui.style.right = "auto";
        ui.style.left = initialLeft + "px"; ui.style.top = initialTop + "px";
    };

    document.onmousemove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const newLeft = Math.max(0, Math.min(window.innerWidth - ui.offsetWidth, initialLeft + (e.clientX - startX)));
        const newTop = Math.max(0, Math.min(window.innerHeight - ui.offsetHeight, initialTop + (e.clientY - startY)));
        ui.style.left = newLeft + "px"; ui.style.top = newTop + "px";
    };

    document.onmouseup = () => {
        if (isDragging) {
            isDragging = false; ui.style.opacity = "1";
            GM_setValue("uiPosition", { top: ui.style.top, left: ui.style.left });
        }
    };

    // === BUTTON ACTIONS ===
    document.getElementById("toggleSkip").onclick = () => {
        enabled = !enabled;
        GM_setValue("enabled", enabled);
        location.reload();
    };

    document.getElementById("editTags").onclick = () => {
        const newTags = prompt("Enter forbidden tags (comma separated):", forbiddenTags.join(", "));
        if (newTags !== null) {
            updateTags(newTags.split(",").map(x => x.trim().toLowerCase().replace(/\s+/g, "_")).filter(Boolean));
            alert("Saved! Please refresh the page.");
            location.reload();
        }
    };

    document.getElementById("importCookie").onclick = () => {
        const cTags = getTagsFromCookie();
        if (cTags.length === 0) return alert("Kein 'tag_blacklist' Cookie gefunden oder Liste ist leer.");
        if (confirm(`Gefundene Tags im Cookie:\n${cTags.slice(0, 5).join(", ")}...\n\nSollen diese überschreiben?`)) {
            updateTags(cTags);
            location.reload();
        }
    };

    if (!enabled) return;

    // === CORE LOGIC ===
    const urlParams = new URLSearchParams(location.search);
    const page = urlParams.get("page");
    const s = urlParams.get("s");
    const pageType = page === "favorites" ? "favorites" : (s === "list" || !s ? "list" : (s === "view" ? "view" : null));

    // --- LIST VIEW ---
    if (pageType === "list") {
        const hideThumbnails = () => {
            // Wir nutzen jetzt .thumb allgemein, egal ob span oder div
            document.querySelectorAll(".thumb:not([data-checked='1'])").forEach(thumb => {
                const img = thumb.querySelector("img");

                if (!img) return; // Noch kein Bild gerendert

                // WICHTIG: Fallback auf img.alt, falls das Infinite-Scroll-Skript den img.title entfernt hat!
                const tagsText = img.title || img.alt || "";

                // Wenn wirklich gar keine Tags da sind, warten wir den nächsten DOM-Zyklus ab
                if (!tagsText.trim()) return;

                thumb.dataset.checked = "1"; // Element als geprüft markieren

                if (hasExactForbiddenTag(getTagsFromTitle(tagsText))) {
                    // HARD-REMOVE: Zerstört das Element komplett, anstatt es nur unsichtbar zu machen.
                    // Das verhindert, dass Infinite-Scroller das Bild wieder "sichtbar" zwingen.
                    thumb.remove();
                }
            });
        };

        // Der Observer bleibt aktiv und überwacht jede kleinste Änderung im Body
        const listObserver = new MutationObserver(hideThumbnails);
        listObserver.observe(document.body, { childList: true, subtree: true });
        hideThumbnails();
    }

    // --- FAVORITES ---
    if (pageType === "favorites") {
        let cachedFavTags = {};
        const getFavTags = () => {
            document.querySelectorAll("script:not([data-parsed='1'])").forEach(script => {
                const matches = script.innerText.matchAll(/posts\[(\d+)\]\s*=\s*\{[^}]*tags:\s*"([^"]+)"/g);
                for (const m of matches) cachedFavTags[m[1]] = m[2].toLowerCase().split(/\s+/);
                script.dataset.parsed = "1";
            });
            return cachedFavTags;
        };
        const hideFavs = () => {
            const data = getFavTags();
            document.querySelectorAll('a[href*="page=post"][href*="id="]').forEach(a => {
                let slot = a.closest(".thumb");
                if (!slot || slot.dataset.checked === "1") return;

                const id = slot.id.startsWith('p') ? slot.id.slice(1) : new URL(a.href, location.origin).searchParams.get("id");
                if (id && data[id]) {
                    slot.dataset.checked = "1";
                    if (hasExactForbiddenTag(data[id])) {
                        // Entferne das übergeordnete <span> statt nur das .thumb
                        // Das übergeordnete Span hat meist das Style-Attribut mit grid-template-rows
                        const parentSpan = slot.parentElement;
                        if (parentSpan && parentSpan.tagName === "SPAN") {
                            parentSpan.remove();
                        } else {
                            // Fallback: wenn Struktur anders ist, entferne nur das thumb
                            slot.remove();
                        }
                    }
                }
            });
        };
        new MutationObserver(hideFavs).observe(document.body, { childList: true, subtree: true });
        hideFavs();
    }

    // --- VIEW PAGE ---
    if (pageType === "view") {
        let dir = "next";
        document.getElementById("next_search_link")?.addEventListener("mousedown", () => dir = "next");
        document.getElementById("prev_search_link")?.addEventListener("mousedown", () => dir = "prev");

        const checkView = () => {
            const tagList = document.getElementById("tag-sidebar");
            const img = document.getElementById("image");
            if (!tagList || !img || img.dataset.checked) return;

            const tags = Array.from(tagList.querySelectorAll("li a")).map(a => a.innerText.toLowerCase().replace(/ /g, "_"));
            if (hasExactForbiddenTag(tags)) {
                img.style.visibility = "hidden";
                img.dataset.checked = "1";
                const target = dir === "next" ? document.getElementById("next_search_link") : document.getElementById("prev_search_link");
                if (target?.href && !target.href.endsWith("#")) target.click();
            }
        };
        new MutationObserver(checkView).observe(document.getElementById("post-view") || document.body, { childList: true, subtree: true });
        checkView();
    }
})();