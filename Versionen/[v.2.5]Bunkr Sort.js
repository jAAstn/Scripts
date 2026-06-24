// ==UserScript==
// @name         Bunkr Sort 
// @version      2.5
// @description  Performance-optimierte Version: IndexedDB Cache, Navigation und dynamische High-Res FastView inkl. 1-Click Download & ScrollAnywhere Fix.
// @author       Ich -> Gemini Pro 3.1 -> DeepSekk
// @include      https://bunkr.*/*
// @icon         https://i.imgur.com/wY9dGSH.png
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_download
// @run-at       document-start
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    let isLoadingPages = false;
    let pendingPrepare = false;

    // --- ZENTRALES CSS INJIZIEREN ---
    GM_addStyle(`
        /* Modul 1: Ladeindikator */
        #bunkr-loader {
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.9); padding: 20px 40px; border-radius: 10px;
            color: white; z-index: 99999; font-size: 16px; text-align: center;
        }

        /* Modul 3: Menüpunkte SOFORT unsichtbar machen, um Flackern zu verhindern */
        a[href="/upload"],
        li:has(a[href="/faq"]),
        li:has(a[href="https://status.bunkr.ru/"]) {
            display: none !important;
        }
    `);

    // --- UTILITIES ---
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    function waitForElement(selector, callback, timeout = 10000) {
        const el = document.querySelector(selector);
        if (el) {
            callback(el);
            return;
        }

        let timeoutId;
        const observer = new MutationObserver((mutations, obs) => {
            const foundEl = document.querySelector(selector);
            if (foundEl) {
                obs.disconnect();
                clearTimeout(timeoutId);
                callback(foundEl);
            }
        });

        observer.observe(document.body, { childList: true, subtree: true });

        timeoutId = setTimeout(() => {
            observer.disconnect();
            console.warn(`waitForElement timeout: ${selector}`);
        }, timeout);
    }

    // --- INDEXEDDB WRAPPER ---
    const DB_NAME = 'BunkrCacheDB';
    const STORE_NAME = 'galleries';
    const CACHE_KEY = window.location.pathname;
    const CACHE_TTL = 24 * 60 * 60 * 1000;

    function openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME);
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function getCache(key) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const store = tx.objectStore(STORE_NAME);
            const request = store.get(key);
            request.onsuccess = () => {
                resolve(request.result);
                db.close(); // ✅ DB schließen
            };
            request.onerror = () => {
                reject(request.error);
                db.close();
            };
        });
    }
    async function setCache(key, data) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.put(data, key);
            request.onsuccess = () => {
                resolve(request.result);
                db.close(); // ✅ DB schließen
            };
            request.onerror = () => {
                reject(request.error);
                db.close();
            };
        });
    }
    async function clearCache(key) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.delete(key);
            request.onsuccess = () => {
                resolve(request.result);
                db.close(); // ✅ DB schließen
            };
            request.onerror = () => {
                reject(request.error);
                db.close();
            };
        });
    }

    // --- MODULE 1: SORT, FILTER, INFINITE SCROLL & CACHE ---
    (function initMainFeatures() {
        if (/bunkr\.[a-z.]+\/f\//.test(location.href)) return;
        if (/bunkr\.[a-z.]+\/a\/.*?advanced=1/.test(location.href)) return;

        let sortDirections = { date: "desc", size: "desc", name: "asc" };
        let currentSort = "size";
        let currentFilter = "all";
        let sizeFilterMin = 0;
        let sizeFilterMax = Infinity;
        let cachedAllItemsData = [];

        let activeSortedItems = [];
        let currentlyRenderedCount = 0;
        let isRendering = false;

        function getArrowSVG(direction) {
            let rotation = direction === "asc" ? "180deg" : "0deg";
            return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 330" fill="#fff" height="10px" width="10px" style="transform: rotate(${rotation}); margin-left:4px;"><path d="M325.606,229.393l-150.004-150C172.79,76.58,168.974,75,164.996,75c-3.979,0-7.794,1.581-10.607,4.394l-149.996,150c-5.858,5.858-5.858,15.355,0,21.213c5.857,5.857,15.355,5.858,21.213,0l139.39-139.393l139.397,139.393C307.322,253.536,311.161,255,315,255c3.839,0,7.678-1.464,10.607-4.394C331.464,244.748,331.464,235.251,325.606,229.393z"/></svg>`;
        }

        function parseSize(sizeText) {
            if (!sizeText) return 0;
            let value = 0;
            if (sizeText.includes('GB')) value = parseFloat(sizeText.replace(/ GB|,/g, '')) * 1024;
            else if (sizeText.includes('MB')) value = parseFloat(sizeText.replace(/ MB|,/g, ''));
            else if (sizeText.includes('KB')) value = parseFloat(sizeText.replace(/ KB|,/g, '')) / 1024;
            return isNaN(value) ? 0 : value;
        }
        function parseDate(dateText) {
            const match = dateText.match(/(\d{2}:\d{2}:\d{2}) (\d{2})\/(\d{2})\/(\d{4})/);
            if (!match) return new Date(0);
            let [, time, day, month, year] = match;
            return new Date(`${year}-${month}-${day}T${time}`);
        }
        const parseSizeFilter = (inputValue) => {
            const trimmed = inputValue.trim();
            if (!trimmed) return { min: 0, max: Infinity };

            // Range: "10-50"
            const rangeMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)$/);
            if (rangeMatch) {
                const [_, min, max] = rangeMatch;
                return { min: Math.min(+min, +max), max: Math.max(+min, +max) };
            }

            // Min: "-50" (alles kleiner 50MB)
            if (trimmed.startsWith('-')) {
                const val = parseFloat(trimmed.slice(1));
                return !isNaN(val) ? { min: val, max: Infinity } : { min: 0, max: Infinity };
            }

            // Max: "50" (alles kleiner 50MB)
            const val = parseFloat(trimmed);
            return !isNaN(val) ? { min: 0, max: val } : { min: 0, max: Infinity };
        };

        function fetchPage(url, retries = 2) {
            return new Promise((resolve, reject) => {
                const attempt = (attemptsLeft) => {
                    GM_xmlhttpRequest({
                        method: "GET",
                        url: url,
                        timeout: 15000,
                        onload: function (response) {
                            if (response.status === 200) {
                                let parser = new DOMParser();
                                resolve(parser.parseFromString(response.responseText, "text/html"));
                            } else if (attemptsLeft > 0) {
                                setTimeout(() => attempt(attemptsLeft - 1), 1000);
                            } else {
                                reject(`HTTP ${response.status}: ${url}`);
                            }
                        },
                        onerror: () => {
                            if (attemptsLeft > 0) {
                                console.warn(`[Bunkr] Retry ${url}, attempts left: ${attemptsLeft}`);
                                setTimeout(() => attempt(attemptsLeft - 1), 1000 * (3 - attemptsLeft)); // Exponential backoff
                            } else {
                                reject(`Network error: ${url}`);
                            }
                        }
                    });
                };
                attempt(retries);
            });
        }

        function extractItemsFromDoc(doc) {
            const items = doc.querySelectorAll(".theItem");
            const result = [];

            // Bulk-Operation statt map
            for (let i = 0; i < items.length; i++) {
                const item = items[i];
                const sizeEl = item.querySelector(".theSize");
                const dateEl = item.querySelector(".theDate");
                const nameEl = item.querySelector(".theName");

                result.push({
                    html: item.outerHTML,
                    size: sizeEl ? parseSize(sizeEl.textContent) : 0,
                    date: dateEl ? parseDate(dateEl.textContent) : new Date(0),
                    name: nameEl ? nameEl.textContent.toLowerCase() : '',
                    isImage: !!item.querySelector(".type-Image"),
                    isVideo: !!item.querySelector(".type-Video")
                });
            }
            return result;
        }

        async function loadAllPages() {
            try {
                const cachedWrapper = await getCache(CACHE_KEY);
                if (cachedWrapper && cachedWrapper.timestamp && cachedWrapper.data && Array.isArray(cachedWrapper.data)) {
                    const cacheAge = Date.now() - cachedWrapper.timestamp;
                    if (cacheAge < CACHE_TTL) {
                        return cachedWrapper.data;
                    } else {
                        await clearCache(CACHE_KEY);
                    }
                }
            } catch (e) {
                await clearCache(CACHE_KEY);
            }

            const currentUrl = window.location.href.split("?")[0];
            const pagination = document.querySelector(".pagination");
            let totalPages = 1;

            if (pagination) {
                const pageLinks = Array.from(pagination.querySelectorAll("a"))
                .map(a => a.href.match(/page=(\d+)/))
                .filter(Boolean)
                .map(m => parseInt(m[1]));
                if (pageLinks.length > 0) totalPages = Math.max(...pageLinks);
            }

            showLoadingIndicator(totalPages);

            const MAX_PARALLEL = 8;
            let allItemsData = [];
            let completed = 0;

            for (let i = 1; i <= totalPages; i += MAX_PARALLEL) {
                const batch = [];
                for (let j = i; j < Math.min(i + MAX_PARALLEL, totalPages + 1); j++) {
                    batch.push(
                        fetchPage(`${currentUrl}?page=${j}`)
                        .then(doc => {
                            completed++;
                            updateLoadingIndicator(completed, totalPages);
                            return extractItemsFromDoc(doc);
                        })
                        .catch(err => {
                            completed++;
                            updateLoadingIndicator(completed, totalPages);
                            return [];
                        })
                    );
                }
                const results = await Promise.all(batch);
                results.forEach(items => allItemsData.push(...items));
            }

            hideLoadingIndicator();

            try {
                await setCache(CACHE_KEY, { timestamp: Date.now(), data: allItemsData });
            } catch (e) {}

            return allItemsData;
        }

        function showLoadingIndicator(total) {
            document.getElementById('bunkr-loader')?.remove();
            const loader = document.createElement('div');
            loader.id = 'bunkr-loader';
            loader.innerHTML = `<div style="margin-bottom: 10px;">Lade Seiten...</div><div id="loader-progress">0 / ${total}</div>`;
            document.body.appendChild(loader);
        }
        function updateLoadingIndicator(current, total) {
            const progress = document.getElementById('loader-progress');
            if (progress) progress.textContent = `${current} / ${total}`;
        }
        function hideLoadingIndicator() {
            document.getElementById('bunkr-loader')?.remove();
        }

        async function prepareItems() {
            if (isLoadingPages) {
                pendingPrepare = true;
                return;
            }

            if (cachedAllItemsData.length === 0) {
                isLoadingPages = true;
                try {
                    cachedAllItemsData = await loadAllPages();
                } finally {
                    isLoadingPages = false;
                }

                if (pendingPrepare) {
                    pendingPrepare = false;
                    return prepareItems();
                }
            }

            let filteredItems = cachedAllItemsData.filter(item => {
                const matchesType = (currentFilter === "all") ||
                      (currentFilter === "images" && item.isImage) ||
                      (currentFilter === "videos" && item.isVideo);
                const matchesSize = item.size >= sizeFilterMin && item.size <= sizeFilterMax;
                return matchesType && matchesSize;
            });

            let direction = sortDirections[currentSort];
            filteredItems.sort((a, b) => {
                if (currentSort === "size") return direction === "desc" ? b.size - a.size : a.size - b.size;
                if (currentSort === "date") return direction === "desc" ? a.date - b.date : b.date - a.date;
                if (currentSort === "name") return direction === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
                return 0;
            });

            activeSortedItems = filteredItems;
            currentlyRenderedCount = 0;

            const table = document.querySelector(".grid-images");
            if (table) {
                table.innerHTML = '';
                table.style.opacity = '1';
            }

            renderNextBatch(60);
            updateButtonIcons();
            updateFilterButtons();
        }

        // Verbesserung: Fragment für viele kleine Updates
        function renderNextBatch(amount) {
            if (isRendering) return;
            const table = document.querySelector(".grid-images");
            if (!table || currentlyRenderedCount >= activeSortedItems.length) return;

            isRendering = true;
            const endIndex = Math.min(currentlyRenderedCount + amount, activeSortedItems.length);
            const fragment = document.createDocumentFragment();
            const tempDiv = document.createElement('div');

            for (let i = currentlyRenderedCount; i < endIndex; i++) {
                tempDiv.innerHTML = activeSortedItems[i].html;
                fragment.appendChild(tempDiv.firstElementChild);
            }

            table.appendChild(fragment);
            currentlyRenderedCount = endIndex;
            isRendering = false;
        }

        // Aktuell: 150ms ist gut, aber passive: false kann Performance beeinträchtigen
        window.addEventListener('scroll', throttle(() => {
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 1500) {
                renderNextBatch(40);
            }
        }, 150), { passive: true }); // ✅ passive: true für besseres Scrolling

        function updateButtonIcons() {
            const buttons = { date: ".btnDate", name: ".btnName", size: ".btnSize" };
            for (const [key, selector] of Object.entries(buttons)) {
                const btn = document.querySelector(selector);
                if (btn) {
                    btn.innerHTML = btn.textContent.replace(/Date|Name|Size/, key.charAt(0).toUpperCase() + key.slice(1));
                    if (currentSort === key) btn.innerHTML += getArrowSVG(sortDirections[key]);
                }
            }
        }
        function updateFilterButtons() {
            document.querySelectorAll(".filterBtn").forEach(btn => {
                btn.classList.toggle("current", btn.dataset.filter === currentFilter);
            });
        }

        function initButtons() {
            ['Size', 'Date', 'Name'].forEach(type => {
                const btn = document.querySelector(`.btn${type}`);
                if (btn) {
                    btn.addEventListener("click", () => {
                        const key = type.toLowerCase();
                        currentSort = key;
                        sortDirections[key] = sortDirections[key] === "desc" ? "asc" : "desc";
                        prepareItems();
                    });
                }
            });
        }
        function initFilterMenu() {
            const grid = document.querySelector(".grid-images");
            if (!grid) return;

            const wrapper = document.createElement("div");
            wrapper.className = "flex bg-soft p-1 rounded-lg items-center";
            wrapper.style = "margin: -20px 0 10px 0; gap: 10px; flex-wrap: wrap;";

            const btnContainer = document.createElement("div");
            btnContainer.className = "flex items-center";
            btnContainer.style = "gap: 6px;";

            [ { label: "Alle", filter: "all" }, { label: "Bilder", filter: "images" }, { label: "Videos", filter: "videos" } ].forEach(({ label, filter }) => {
                const btn = document.createElement("button");
                btn.textContent = label;
                btn.dataset.filter = filter;
                btn.className = `btn btn-sm rounded-md font-semibold [&.current]:bg-body [&.current]:text-subs filterBtn ${filter === currentFilter ? 'current' : ''}`;
                btn.addEventListener("click", () => {
                    currentFilter = filter;
                    prepareItems();
                });
                btnContainer.appendChild(btn);
            });

            const sizeInput = document.createElement("input");
            sizeInput.type = "text";
            sizeInput.id = "sizeFilterInput";
            sizeInput.placeholder = "MB ( min - max )";
            sizeInput.style = "background: #222; color: white; border: 1px solid #444; border-radius: 4px; padding: 0 2px 0 3px; width: 120px; min-height: 20px; height: 32px; font-size: 14px;";

            sizeInput.addEventListener("input", (e) => {
                const result = parseSizeFilter(e.target.value);
                sizeFilterMin = result.min;
                sizeFilterMax = result.max;
                prepareItems();
            });

            const refreshBtn = document.createElement("button");
            refreshBtn.innerHTML = "↻ Scan Neu";
            refreshBtn.style = "background: #ef4444; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-weight: bold; margin-left: auto;";

            refreshBtn.addEventListener("click", async () => {
                if(confirm("Cache für dieses Album löschen und neu scannen?")) {
                    await clearCache(CACHE_KEY);
                    location.reload();
                }
            });

            wrapper.appendChild(btnContainer);
            wrapper.appendChild(sizeInput);
            wrapper.appendChild(refreshBtn);
            grid.parentElement.insertBefore(wrapper, grid);
        }

        window.addEventListener("load", () => {
            initButtons();
            initFilterMenu();
            prepareItems();
        });
    })();

    // --- MODULE 2: HIDE MODERN SCROLL CONTAINER ---
    (function initScrollbarHider() {
        function hideScrollbar() {
            const host = document.querySelector("#modern_scroll");
            if (host?.shadowRoot) {
                const el = host.shadowRoot.querySelector("#ms_h_container");
                if (el) el.style.display = "none";
            }
        }
        hideScrollbar();
        const obs = new MutationObserver(hideScrollbar);
        obs.observe(document, { childList: true, subtree: true });
    })();

    // --- MODULE 3: HEADER CLEANUP & LINK REDIRECTION (bunkr-album zu balbums) ---
    (function initMenuModifications() {
        function updateNavigation() {
            // 1. Upload-Button entfernen
            const uploadBtn = document.querySelector('a[href="/upload"]');
            if (uploadBtn) uploadBtn.remove();

            // 2. FAQ entfernen (inklusive des umgebenden <li>)
            const faqLink = document.querySelector('a[href="/faq"]');
            if (faqLink && faqLink.closest('li')) faqLink.closest('li').remove();

            // 3. Status entfernen (inklusive des umgebenden <li>)
            const statusLink = document.querySelector('a[href="https://status.bunkr.ru/"]');
            if (statusLink && statusLink.closest('li')) statusLink.closest('li').remove();

            // 4. Albums Link ändern
            const albumsLink = document.querySelector('a[href="https://bunkr-albums.io"]');
            if (albumsLink) {
                albumsLink.href = "https://balbums.st";
            }

            // 5. Logo Link ändern (das <a> Element innerhalb der <figure>)
            const logoLink = document.querySelector('figure > a[href="/"]');
            if (logoLink) {
                logoLink.href = "https://balbums.st";
            }
        }

        // Führt das Skript aus, sobald das DOM geladen ist, oder sofort, falls es schon geladen wurde
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", updateNavigation);
        } else {
            updateNavigation();
        }
    })();

})();