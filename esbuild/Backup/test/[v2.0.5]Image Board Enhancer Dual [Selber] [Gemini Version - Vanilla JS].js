// ==UserScript==
// @name         Image Board Enhancer Dual [Selber] [Gemini Version - Vanilla JS]
// @description  Auto Resize images and video on multiple image boards and enlarges thumbnails on mouse hover and adds content type icons to them. Added Header Color Validation & Fixes.
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.0.5
// @match        *://rule34.xxx/*
// @grant        GM.setValue
// @grant        GM.getValue
// @icon         https://i.imgur.com/sUsekOa.png
// @run-at       document-body
// @tag          Eigene Scripts
// ==/UserScript==

(async () => {
    'use strict';

    let resizeImageToFit = await GM.getValue('resizeImageToFit', true);
    let resizeVideoToFit = await GM.getValue('resizeVideoToFit', true);
    let autoplayVideos = await GM.getValue('autoplayVideos', true);
    let autoScrollToContent = await GM.getValue('autoScrollToContent', true);
    let updateWithWindowResize = await GM.getValue('updateWithWindowResize', false);
    let updateScrollOnWindowResize = await GM.getValue('updateScrollOnWindowResize', false);
    let showFitButton = await GM.getValue('showFitButton', false);
    let showScrollButton = await GM.getValue('showScrollButton', false);
    let removeFluid = await GM.getValue('removeFluid', false);
    let videoVolume = await GM.getValue('videoVolume', 0);
    let alwaysShowScrollbars = await GM.getValue('alwaysShowScrollbars', false);
    let resizeButton = await GM.getValue('resizeButton', 'BracketLeft');
    let scrollButton = await GM.getValue('scrollButton', 'BracketRight');
    let showFavoriteTags = await GM.getValue('showFavoriteTags', { draw: true, open: false });
    let favoriteTags = await GM.getValue('favoriteTags', {});
    let showFavoriteTagsUSER = await GM.getValue('showFavoriteTagsUSER', { draw: true, open: false });
    let favoriteTagsUSER = await GM.getValue('favoriteTagsUSER', {});

    let customSites = await GM.getValue('customSites', {});

    // Globale Variablen
    let currentWindowWidth = 0;
    let currentWindowHeight = 0;
    let currentWindowAspect = 0;
    let contentTrueWidth = 0;
    let contentTrueHeight = 0;
    let contentTrueAspect = 0;
    let resizeReady = false;
    let toolbarDOM = '.sidebar form';
    let containerDOM = '#content';
    let imageDOM = '#image';
    let playerDOM;
    let changeKeyboardShortcut = false;
    let thumbnailDOM = '.thumb';
    let placeSettingsAfter = true;
    let tagSearchLink = '/index.php?page=post&s=list&tags=';
    let site = document.location.hostname.toLowerCase().replace('www.', '');

    const debugMode = false;

    // --- Utility Funktionen ---
    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // Extrahiert die "Basis" eines Tags für den Vergleich.
    // Für Pair-Tags "(+left+~+right+)" wird der linke Teil zurückgegeben.
    // Für einfache Tags wird der Tag unverändert zurückgegeben.
    function getBaseTag(tag) {
        if (/^\(\+.+\+~.+\+\)$/.test(tag)) {
            const inner = tag.slice(2, -2);
            const [left] = inner.split('+~+');
            return left.trim();
        }
        return tag;
    }

    function getParsedTagsFromInput() {
        const inputEl = document.querySelector('input[name="tags"]');
        if (!inputEl) return null;
        const rawInput = inputEl.value.trim();
        if (!rawInput) return null;

        const newTags = [];
        const regex = /\([^)~]+~[^)]+\)|[^\s]+/g;
        const matches = rawInput.match(regex);
        if (!matches) return null;

        for (let rawTag of matches) {
            rawTag = rawTag.trim();
            const isUserTag = rawTag.startsWith('user:');
            const isPairTag = /^\(.*~.*\)$/.test(rawTag);
            const isNegated = rawTag.startsWith('-');
            const isSpecial = !isUserTag && rawTag.includes(':');
            const isComparison = /[<>!=]/.test(rawTag);

            if (isPairTag) {
                const pairFormatted = rawTag.replace(/[()]/g, '').split('~').map(s => s.trim().replace(/\s+/g, '+')).join('+~+');
                rawTag = `(+${pairFormatted}+)`;
            }

            if ((isUserTag || isPairTag || (!isNegated && !isSpecial && !isComparison)) && rawTag !== '') {
                newTags.push(rawTag);
            }
        }
        return newTags;
    }

    // Wird von den "+" Links in den Favorite-Tag-Listen aufgerufen.
    // Ersetzt im Input einen einfachen Tag, dessen Wert der "Basis" (linker
    // Teil eines Pair-Tags) entspricht, durch den übergebenen Tag am gleichen
    // Platz. Findet sich keine Entsprechung, wird der Tag ans Ende angehängt.
    // Hat der Input noch keinen Wert, wird er auf den übergebenen Tag gesetzt.
    function addTagToInputWithReplace(displayTag) {
        const inputEl = document.querySelector('input[name="tags"]');
        if (!inputEl) return;

        const trimmed = String(displayTag).trim();
        const isPairDisplay = trimmed.startsWith('(') && trimmed.endsWith(')');
        let baseForMatch = trimmed;
        let canonical = trimmed;
        if (isPairDisplay) {
            const inner = trimmed.slice(1, -1).trim();
            baseForMatch = inner.split('~')[0].trim();
            canonical = '(+' + inner.split('~').map(s => s.trim()).join('+~+') + '+)';
        }
        const baseLower = baseForMatch.toLowerCase();
        const canonicalLower = canonical.toLowerCase();

        const parsed = getParsedTagsFromInput();
        let result;
        let changed = false;

        if (parsed) {
            // Nur einfache Tags (keine Pair-Kanon-Form) ersetzen, deren Wert baseLower entspricht;
            // vorhandene Pair-Tags werden in Ruhe gelassen.
            result = parsed.map(t => {
                if (!t.startsWith('(+') && t.toLowerCase() === baseLower) {
                    if (t !== displayTag) changed = true;
                    return displayTag;
                }
                return t;
            });
            // Falls nichts ersetzt wurde: hänge an, sofern die kanonische Form noch nicht enthalten ist.
            const present = result.some(t => t.toLowerCase() === canonicalLower);
            if (!changed && !present) {
                result.push(displayTag);
                changed = true;
            }
        } else {
            result = [displayTag];
            changed = true;
        }

        inputEl.value = result.join(' ');
        if (changed) updateTitleColors();
    }

    // --- Core Logik ---
    function configureSites() {
        if (debugMode) console.log('Function: configureSites');
        if (site === 'rule34.xxx') {
            toolbarDOM = '.sidebar > div';
            playerDOM = '#gelcomVideoContainer';
        } else if (customSites[site]) {
            const obj = customSites[site];
            if (obj.toolbarDOM) toolbarDOM = obj.toolbarDOM;
            document.body.insertAdjacentHTML('beforeend', "<button id='ibenhancerDeleteConfigButton' style='position: absolute; top: 0px; right: 0px; z-index: 9999999; color: black; background-color: whitesmoke; font-size: 12px;'>Delete site config.</button>");
            document.getElementById('ibenhancerDeleteConfigButton').addEventListener('click', deleteSiteConfig);
        } else {
            document.body.insertAdjacentHTML('beforeend', "<button id='ibenhancerSetupButton' style='position: absolute; top: 0px; right: 0px; z-index: 9999999; color: black; background-color: whitesmoke; font-size: 12px;'>Setup Image Board Enhancer</button>");
            document.getElementById('ibenhancerSetupButton').addEventListener('click', addSiteConfig);
            console.warn('This site is not supported, but may still work.');
        }
    }

    function addSiteConfig() {
        const config = JSON.parse(prompt("Enter config in JSON format.", '{"toolbarDOM": ".sidebar form", "containerDOM": "#content", "imageDOM": "#image", "thumbnailDOM": ".thumb" }'));
        if (!config || Object.keys(config).length === 0) {
            alert('Config not valid.');
        } else {
            customSites[site] = config;
            GM.setValue('customSites', customSites);
            alert('Config saved.');
            location.reload();
        }
    }

    function deleteSiteConfig() {
        delete customSites[site];
        GM.setValue('customSites', customSites);
        alert('Config deleted.');
        location.reload();
    }

    function removeFluidPlayer() {
        const player = document.querySelector(playerDOM);
        const sourceVideo = document.querySelector(`${containerDOM} video`) || document.querySelector(`${containerDOM} video source`);
        if (player && sourceVideo && sourceVideo.src) {
            const newVideo = document.createElement('video');
            newVideo.src = sourceVideo.src;
            newVideo.controls = true;
            player.replaceWith(newVideo);
        }
    }

    function getWindowProps() {
        currentWindowWidth = document.documentElement.clientWidth;
        currentWindowHeight = document.documentElement.clientHeight;
        const sidebar = document.querySelector('.sidebar') || document.querySelector('#tag-sidebar');

        if (sidebar && sidebar.offsetParent !== null) { // Prüft auf is:visible
            const style = window.getComputedStyle(sidebar);
            const outerWidth = sidebar.offsetWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
            currentWindowWidth = currentWindowWidth - outerWidth - 20;
        }
        if (currentWindowWidth !== 0 && currentWindowHeight !== 0) {
            currentWindowAspect = currentWindowWidth / currentWindowHeight;
        }
    }

    function getContentProps() {
        const img = document.querySelector(`${containerDOM} ${imageDOM}`);
        const video = document.querySelector(`${containerDOM} video`);

        if (img) {
            if (img.videoWidth) {
                contentTrueWidth = img.videoWidth;
                contentTrueHeight = img.videoHeight;
            } else {
                contentTrueWidth = img.naturalWidth || img.width;
                contentTrueHeight = img.naturalHeight || img.height;
            }
        } else if (video) {
            contentTrueWidth = video.videoWidth;
            contentTrueHeight = video.videoHeight;
        }

        if (contentTrueWidth !== 0 && contentTrueHeight !== 0) {
            contentTrueAspect = contentTrueWidth / contentTrueHeight;
        }
        resizeReady = true;
    }

    function applyResize(el, isFluidPlayer = false) {
        if (!el) return;
        el.style.maxWidth = '';

        if (currentWindowAspect > contentTrueAspect) {
            const targetWidth = currentWindowHeight * contentTrueAspect;
            if (isFluidPlayer) {
                el.style.width = targetWidth + 'px';
                el.style.height = currentWindowHeight + 'px';
            } else {
                el.width = targetWidth;
                el.height = currentWindowHeight;
            }
        } else {
            const targetHeight = currentWindowWidth / contentTrueAspect;
            if (isFluidPlayer) {
                el.style.width = currentWindowWidth + 'px';
                el.style.height = targetHeight + 'px';
            } else {
                el.width = currentWindowWidth;
                el.height = targetHeight;
            }
        }

        if (!isFluidPlayer) el.removeAttribute('style');
    }

    function scrollToContent(delay) {
        setTimeout(() => {
            const target = document.querySelector(`${containerDOM} ${imageDOM}`) ||
                  document.querySelector(`${containerDOM} ${playerDOM}`) ||
                  document.querySelector(`${containerDOM} video`);
            if (target) {
                target.scrollIntoView({ behavior: 'auto', block: 'start' });
            }
        }, delay);
    }

    function fitContent(delay) {
        setTimeout(() => {
            if (resizeReady) {
                getWindowProps();
                const img = document.querySelector(`${containerDOM} ${imageDOM}`);
                const player = document.querySelector(`${containerDOM} ${playerDOM}`);
                const video = document.querySelector(`${containerDOM} video`);

                if (img) applyResize(img, false);
                else if (player) applyResize(player, true);
                else if (video) applyResize(video, false);
            }
        }, delay);
    }

    function enhanceContent() {
        if (site === 'gelbooru.com') {
            document.querySelectorAll('video:not([id])').forEach(v => v.remove());
        }
        if (removeFluid && document.querySelector(playerDOM)) removeFluidPlayer();

        const video = document.querySelector(`${containerDOM} video`);
        const img = document.querySelector(`${containerDOM} ${imageDOM}`);

        if (video || img) {
            if (alwaysShowScrollbars) document.documentElement.style.overflow = 'scroll';
            getContentProps();
            if (resizeImageToFit) fitContent(0);
            if (autoScrollToContent) {
                scrollToContent(0);
                let firstRun = true;
                window.addEventListener('focus', () => {
                    if (firstRun) { scrollToContent(0); firstRun = false; }
                });
            }
        }

        if (video) {
            video.autoplay = autoplayVideos;
            video.volume = videoVolume;
            video.loop = true;

            if (autoplayVideos) video.play().catch(e => console.warn("Autoplay prevented:", e));
            else video.pause();

            video.addEventListener('loadedmetadata', () => {
                getContentProps();
                if (resizeVideoToFit) fitContent(200);
                if (autoScrollToContent) scrollToContent(200);
                video.play().catch(e => console.warn("Autoplay prevented:", e));
            });
        } else if (img) {
            img.addEventListener('load', () => {
                getContentProps();
                if (resizeImageToFit) fitContent(200);
                if (autoScrollToContent) scrollToContent(200);
            });
        }
    }

    function addWindowEvents() {
        if (updateWithWindowResize) {
            window.addEventListener('resize', debounce(() => {
                fitContent(0);
                if (updateScrollOnWindowResize) scrollToContent(0);
            }, 150));
        }
    }

    // --- UI & Settings ---
    function showSettings() {
        document.getElementById('ibenhancerSettings').classList.add('show');
        document.getElementById('ibenhancerSettings-blocker').classList.add('show');
        document.documentElement.classList.add('ibenhancerSettingVisible');
    }

    function hideSettings() {
        document.getElementById('ibenhancerSettings').classList.remove('show');
        document.getElementById('ibenhancerSettings-blocker').classList.remove('show');
        document.documentElement.classList.remove('ibenhancerSettingVisible');

        // Kleine Hilfsfunktion, um Fehler bei fehlenden HTML-Elementen zu vermeiden
        const setCheckbox = (id, state) => {
            const el = document.getElementById(id);
            if (el) el.checked = state;
        };

        // Reset visually to saved state if canceled
        setCheckbox('resizeImageToFitCheckbox', resizeImageToFit);
        setCheckbox('resizeVideoToFitCheckbox', resizeVideoToFit);
        setCheckbox('autoplayVideosCheckbox', autoplayVideos);
        setCheckbox('autoScrollToContentCheckbox', autoScrollToContent);
        setCheckbox('updateWithWindowResizeCheckbox', updateWithWindowResize); // Existiert nicht im HTML, wirft nun aber keinen Fehler mehr
        setCheckbox('updateScrollOnWindowResizeCheckbox', updateScrollOnWindowResize); // Existiert nicht im HTML
        setCheckbox('removeFluidCheckbox', removeFluid);
        setCheckbox('alwaysShowScrollbarsCheckbox', alwaysShowScrollbars);
        setCheckbox('showFavoriteTagsCheckbox', showFavoriteTags['draw']);

        const volInput = document.getElementById('videoVolumeInput');
        if (volInput) volInput.value = videoVolume;
    }

    function changeButtonClicked(buttonType) {
        if (buttonType === 'resize') {
            document.getElementById('resizeButton').innerHTML = '?';
            changeKeyboardShortcut = 'resizeButton';
        } else if (buttonType === 'scroll') {
            document.getElementById('scrollButton').innerHTML = '?';
            changeKeyboardShortcut = 'scrollButton';
        }
    }

    function saveSettings() {
        GM.setValue('resizeImageToFit', document.getElementById('resizeImageToFitCheckbox').checked);
        GM.setValue('resizeVideoToFit', document.getElementById('resizeVideoToFitCheckbox').checked);
        GM.setValue('autoplayVideos', document.getElementById('autoplayVideosCheckbox').checked);
        GM.setValue('autoScrollToContent', document.getElementById('autoScrollToContentCheckbox').checked);
        GM.setValue('removeFluid', document.getElementById('removeFluidCheckbox').checked);
        GM.setValue('videoVolume', parseFloat(document.getElementById('videoVolumeInput').value));
        GM.setValue('alwaysShowScrollbars', document.getElementById('alwaysShowScrollbarsCheckbox').checked);
        showFavoriteTags['draw'] = document.getElementById('showFavoriteTagsCheckbox').checked;
        GM.setValue('showFavoriteTags', showFavoriteTags);
        GM.setValue('resizeButton', resizeButton);
        GM.setValue('scrollButton', scrollButton);
        location.reload();
    }

    function createToolbar() {
        const imageExists = document.querySelector(`${containerDOM} ${imageDOM}`);
        const videoExists = document.querySelector(`${containerDOM} video`);
        const thumbExists = document.querySelector(thumbnailDOM);

        if (!document.getElementById('ibenhancer') && (imageExists || videoExists || thumbExists)) {

            const titleMain = `<span id='ibe-title-main' style='font-weight:bold; transition: color 0.2s; color: #fff;'>Image Board Enhancer</span>`;
            const toolbarTarget = document.querySelector(toolbarDOM);

            if (toolbarTarget) {
                const html = `<div id='ibenhancer'>${titleMain}</div>`;
                toolbarTarget.insertAdjacentHTML(placeSettingsAfter ? 'afterend' : 'beforebegin', html);
            }

            const ibenhancer = document.getElementById('ibenhancer');
            if (!ibenhancer) return;

            if (showFitButton && (imageExists || videoExists)) {
                ibenhancer.insertAdjacentHTML('beforeend', "<button id='fitContentButton' style='margin-top: 3px;'>Fit</button>");
                document.getElementById('fitContentButton').addEventListener('click', () => { getContentProps(); fitContent(0); });
            }

            if (showScrollButton && (imageExists || videoExists)) {
                ibenhancer.insertAdjacentHTML('beforeend', "<button id='scrollContentButton' style='margin-top: 3px;'>Scroll</button>");
                document.getElementById('scrollContentButton').addEventListener('click', () => scrollToContent(0));
            }

            ibenhancer.insertAdjacentHTML('beforeend', `
                <div id="ibenhancerSettings-blocker"></div>
                <div id="ibenhancerSettings">
                  <div id="ibenhancerSettings-options">
                    <label><input id="resizeImageToFitCheckbox" type="checkbox" ${resizeImageToFit ? 'checked' : ''}>Resize images to fit screen.</label><br>
                    <label><input id="resizeVideoToFitCheckbox" type="checkbox" ${resizeVideoToFit ? 'checked' : ''}>Resize videos to fit screen.</label><br>
                    <label><input id="autoplayVideosCheckbox" type="checkbox" ${autoplayVideos ? 'checked' : ''}>Autoplay videos.</label><br>
                    <label><input id="autoScrollToContentCheckbox" type="checkbox" ${autoScrollToContent ? 'checked' : ''}>Scroll to content.</label><br>
                    <label><input id="removeFluidCheckbox" type="checkbox" ${removeFluid ? 'checked' : ''}>Remove fluid video player.</label><br>
                    <label><input id="alwaysShowScrollbarsCheckbox" type="checkbox" ${alwaysShowScrollbars ? 'checked' : ''}>Always show scrollbars.</label><br>
                    <label><input id="showFavoriteTagsCheckbox" type="checkbox" ${showFavoriteTags['draw'] ? 'checked' : ''}>Show favorite tags.</label><br>
                    <label>Video volume: <input id="videoVolumeInput" type="number" min="0" max="1" step="0.01" value="${videoVolume}" style="width:60px;">0 - 1</label><br>
                    <label>Resize keyboard shortcut: <button id="resizeButton">${resizeButton}</button></label><br>
                    <label>Scroll keyboard shortcut: <button id="scrollButton">${scrollButton}</button></label><br>
                  </div>
                  <button id="ibenhancerSettingsSave">Save</button><button id="ibenhancerSettingsCancel">Cancel</button>
                </div>
            `);

            document.getElementById('ibenhancerSettingsSave').addEventListener('click', saveSettings);
            document.getElementById('ibenhancerSettingsCancel').addEventListener('click', hideSettings);
            document.getElementById('resizeButton').addEventListener('click', () => changeButtonClicked('resize'));
            document.getElementById('scrollButton').addEventListener('click', () => changeButtonClicked('scroll'));

            addGlobalStyle(`
                html.ibenhancerSettingVisible { overflow: hidden !important; }
                #ibenhancer { background: #000000 !important; border: solid 1px grey; padding: 5px; width: auto; text-align: center !important; margin-right: auto; }
                #ibenhancer, #ibenhancerSettings label { font-size: 15px !important; font-family: Arial, sans-serif !important; font-style: normal !important; font-weight: normal !important; text-align: center; }
                #ibenhancerSettings-blocker { position: fixed; background-color: rgba(0, 0, 0, .5); width: 100vw; height: 100vh; top: 0; left: 0; z-index: 1; display: none; }
                #ibenhancerSettings-blocker.show { display: block; }
                #ibenhancerSettings { position: fixed; width: 400px; height: 400px; left: calc(50vw - 155px); top: calc(50vh - 165px); background-color: black; border: 2px solid black; border-radius: 3px; padding: 10px; text-align: left; z-index: 999999; display: none; color: #181a1b; padding-bottom: 0px; }
                #ibenhancerSettings-options { overflow-y: auto; overflow-x: hidden; width: 100%; height: calc(100% - 32px); }
                #ibenhancerSettings-options label { white-space: nowrap; color: white;}
                #ibenhancerSettings input { margin: 5px; width: auto; }
                #ibenhancerSettings input[type=number], #ibenhancerSettings select { border: solid 1px darkgrey; background: #fff; }
                #ibenhancer button { width: auto; border: solid 1px darkgrey !important; background: black !important; cursor: pointer; color: white; }
                #ibenhancerSettings.show { display: block; }
                #fitContentButton, #scrollContentButton { width: 73px !important; }
                #ibenhancerSettingsButton { margin: auto !important; position: relative; }
            `);

            if (showFavoriteTags['draw']) addFavoriteTags();
            if (showFavoriteTagsUSER['draw']) addFavoriteTagsUSER();
        }
    }

    function addFavoriteTags() {
        if (typeof favoriteTags[site] !== 'string') favoriteTags[site] = '';

        const ibenhancer = document.getElementById('ibenhancer');
        ibenhancer.insertAdjacentHTML('beforeend', `
            <div id="ibenhancer-favorite-tags">
                <details ${showFavoriteTags['open'] ? 'open' : ''}>
                    <summary style="color: white;">Favorite Tags <button id="ibenhancer-favorite-tags-add-current" title="Aktuellen Such-Tag zu Favoriten hinzufügen" style="margin-top: 4px; font-size: 11px; padding: 2px 6px;">+</button></summary>
                    <div id="ibenhancer-favorite-tags-content">
                        <span id="ibenhancer-favorite-tags-edit-button">Edit</span>
                        <button id="ibenhancerSettingsButton">Settings</button>
                        <div id="ibenhancer-favorite-tags-list"></div>
                    </div>
                    <div id="ibenhancer-favorite-tags-editor">
                        <textarea id="ibenhancer-favorite-tags-textarea" style="width: 212px; height: 500px; margin: auto;color: white;"></textarea>
                        <button id="ibenhancer-favorite-tags-editor-save-button">Save</button><button id="ibenhancer-favorite-tags-editor-cancel-button">Cancel</button>
                    </div>
                </details>
            </div>
        `);

        document.getElementById('ibenhancer-favorite-tags-add-current').addEventListener('click', (e) => {
            e.preventDefault();
            const newTags = getParsedTagsFromInput();
            if (!newTags) return;

            const tagList = favoriteTags[site].trim().split(/\s+/).filter(t=>t);
            let changed = false;

            for (const tag of newTags) {
                const tagLower = tag.toLowerCase();
                const tagBaseLower = getBaseTag(tag).toLowerCase();

                // 1) Exakte Übereinstimmung → nichts tun (z.B. einfacher Tag vs. einfacher Tag mit gleichem Namen oder gleicher Pair).
                if (tagList.some(existingTag => existingTag.toLowerCase() === tagLower)) continue;

                // 2) Suche einen vorhandenen Tag mit gleicher Basis (z.B. einfacher "mithrandirart" vs. Pair "(+mithrandirart+~+user:mithrandirart2+)").
                //    Wenn gefunden, an gleicher Position ersetzen.
                let replaced = false;
                for (let i = 0; i < tagList.length; i++) {
                    if (getBaseTag(tagList[i]).toLowerCase() === tagBaseLower) {
                        tagList[i] = tag;
                        replaced = true;
                        changed = true;
                        break;
                    }
                }

                // 3) Kein Basis-Match → neu ans Ende anhängen.
                if (!replaced) { tagList.push(tag); changed = true; }
            }

            if (changed) {
                favoriteTags[site] = tagList.join(' ');
                GM.setValue('favoriteTags', favoriteTags);
                renderFavoriteTags();
                updateTitleColors();
            }
        });

        document.querySelector('#ibenhancer-favorite-tags > details > summary').addEventListener('click', () => {
            setTimeout(() => {
                showFavoriteTags['open'] = document.querySelector('#ibenhancer-favorite-tags > details').open;
                GM.setValue('showFavoriteTags', showFavoriteTags);
            });
        });

        document.getElementById('ibenhancer-favorite-tags-edit-button').addEventListener('click', () => {
            const textarea = document.getElementById('ibenhancer-favorite-tags-textarea');
            textarea.value = favoriteTags[site];
            document.getElementById('ibenhancer-favorite-tags').classList.add('edit');
            setTimeout(() => { textarea.scrollTop = textarea.scrollHeight; }, 0);
        });

        document.getElementById('ibenhancer-favorite-tags-editor-cancel-button').addEventListener('click', () => {
            document.getElementById('ibenhancer-favorite-tags').classList.remove('edit');
        });

        document.getElementById('ibenhancer-favorite-tags-editor-save-button').addEventListener('click', () => {
            favoriteTags[site] = document.getElementById('ibenhancer-favorite-tags-textarea').value;
            GM.setValue('favoriteTags', favoriteTags);
            renderFavoriteTags();
            updateTitleColors();
            setTimeout(() => document.getElementById('ibenhancer-favorite-tags').classList.remove('edit'), 0);
        });

        function renderFavoriteTags() {
            const tags = favoriteTags[site].split(' ').reverse();
            document.getElementById('ibenhancer-favorite-tags-list').innerHTML = getTagsHtml(tags);
        }

        renderFavoriteTags();

        addGlobalStyle(`
            #ibenhancer-favorite-tags > details > summary { margin-left: -8px; list-style: none; cursor: pointer; }
            #ibenhancer-favorite-tags details summary::-webkit-details-marker { display: none; }
            #ibenhancer-favorite-tags details summary:after { content: '►'; float: right; transform: rotate(90deg); }
            #ibenhancer-favorite-tags details[open] summary:after { transform: rotate(270deg); }
            #ibenhancer-favorite-tags details { text-align: left; padding: 2px 8px; color: white; }
            #ibenhancer-favorite-tags details[open] { height:525px; }
            #ibenhancer-favorite-tags-edit-button { color: white; cursor: pointer; user-select: none; margin-right: 100px; }
            #ibenhancer-favorite-tags-edit-button:hover { text-decoration: underline; }
            #ibenhancer-favorite-tags #ibenhancer-favorite-tags-editor { display: none; }
            #ibenhancer-favorite-tags.edit #ibenhancer-favorite-tags-content { display: none; }
            #ibenhancer-favorite-tags.edit #ibenhancer-favorite-tags-editor { display: block; }
            #ibenhancer-favorite-tags-list { display: flex; flex-direction: column; max-height: 500px; overflow-y: auto; overflow-x: hidden; }
            #ibenhancer-favorite-tags-list a { color: #ff6c6c; }
        `);
    }

    function addFavoriteTagsUSER() {
        if (typeof favoriteTagsUSER[site] !== 'string') favoriteTagsUSER[site] = '';

        const titleUser = `<span id='ibe-title-user' style='font-weight:bold; transition: color 0.2s; color: #fff;'>Image Board Enhancer User</span>`;
        const ibenhancer = document.getElementById('ibenhancer');

        ibenhancer.insertAdjacentHTML('beforeend', `
            <br>${titleUser}
            <div id="ibenhancerUSER-favorite-tags">
                <details ${showFavoriteTagsUSER['open'] ? 'open' : ''}>
                    <summary style="color: white;">Favorite Tags <button id="ibenhancerUSER-favorite-tags-add-current" title="Aktuellen Such-Tag zu Favoriten hinzufügen" style="margin-top: 4px; font-size: 11px; padding: 2px 6px;">+</button></summary>
                    <div id="ibenhancerUSER-favorite-tags-content">
                        <span id="ibenhancerUSER-favorite-tags-edit-button">Edit</span>
                        <div id="ibenhancerUSER-favorite-tags-list"></div>
                    </div>
                    <div id="ibenhancerUSER-favorite-tags-editor">
                        <textarea id="ibenhancerUSER-favorite-tags-textarea" style="width: 212px; height: 500px; margin: auto;color: white;"></textarea>
                        <button id="ibenhancerUSER-favorite-tags-editor-save-button">Save</button><button id="ibenhancerUSER-favorite-tags-editor-cancel-button">Cancel</button>
                    </div>
                </details>
            </div>
        `);

        document.getElementById('ibenhancerUSER-favorite-tags-add-current').addEventListener('click', (e) => {
            e.preventDefault();
            const newTags = getParsedTagsFromInput();
            if (!newTags) return;

            const tagList = favoriteTagsUSER[site].trim().split(/\s+/).filter(t=>t);
            let changed = false;

            for (const tag of newTags) {
                const tagLower = tag.toLowerCase();
                const tagBaseLower = getBaseTag(tag).toLowerCase();

                // 1) Exakte Übereinstimmung → nichts tun.
                if (tagList.some(existingTag => existingTag.toLowerCase() === tagLower)) continue;

                // 2) Suche vorhandenen Tag mit gleicher Basis und ersetze ihn an gleicher Position.
                let replaced = false;
                for (let i = 0; i < tagList.length; i++) {
                    if (getBaseTag(tagList[i]).toLowerCase() === tagBaseLower) {
                        tagList[i] = tag;
                        replaced = true;
                        changed = true;
                        break;
                    }
                }

                // 3) Kein Basis-Match → neu ans Ende anhängen.
                if (!replaced) { tagList.push(tag); changed = true; }
            }

            if (changed) {
                favoriteTagsUSER[site] = tagList.join(' ');
                GM.setValue('favoriteTagsUSER', favoriteTagsUSER);
                renderFavoriteTagsUSER();
                updateTitleColors();
            }
        });

        document.querySelector('#ibenhancerUSER-favorite-tags > details > summary').addEventListener('click', () => {
            setTimeout(() => {
                showFavoriteTagsUSER['open'] = document.querySelector('#ibenhancerUSER-favorite-tags > details').open;
                GM.setValue('showFavoriteTagsUSER', showFavoriteTagsUSER);
            });
        });

        document.getElementById('ibenhancerUSER-favorite-tags-edit-button').addEventListener('click', () => {
            const textarea = document.getElementById('ibenhancerUSER-favorite-tags-textarea');
            textarea.value = favoriteTagsUSER[site];
            document.getElementById('ibenhancerUSER-favorite-tags').classList.add('edit');
            setTimeout(() => { textarea.scrollTop = textarea.scrollHeight; }, 0);
        });

        document.getElementById('ibenhancerUSER-favorite-tags-editor-cancel-button').addEventListener('click', () => {
            document.getElementById('ibenhancerUSER-favorite-tags').classList.remove('edit');
        });

        document.getElementById('ibenhancerUSER-favorite-tags-editor-save-button').addEventListener('click', () => {
            favoriteTagsUSER[site] = document.getElementById('ibenhancerUSER-favorite-tags-textarea').value;
            GM.setValue('favoriteTagsUSER', favoriteTagsUSER);
            renderFavoriteTagsUSER();
            updateTitleColors();
            setTimeout(() => document.getElementById('ibenhancerUSER-favorite-tags').classList.remove('edit'), 0);
        });

        function renderFavoriteTagsUSER() {
            const tags = favoriteTagsUSER[site].split(' ').reverse();
            document.getElementById('ibenhancerUSER-favorite-tags-list').innerHTML = getTagsHtmlUSER(tags);
        }

        renderFavoriteTagsUSER();

        addGlobalStyle(`
            #ibenhancerUSER-favorite-tags > details > summary { margin-left: -8px; list-style: none; cursor: pointer; }
            #ibenhancerUSER-favorite-tags details summary::-webkit-details-marker { display: none; }
            #ibenhancerUSER-favorite-tags details summary:after { content: '►'; float: right; transform: rotate(90deg); }
            #ibenhancerUSER-favorite-tags details[open] summary:after { transform: rotate(270deg); }
            #ibenhancerUSER-favorite-tags details { text-align: left; padding: 2px 8px; color: white; }
            #ibenhancerUSER-favorite-tags-edit-button { color: white; cursor: pointer; user-select: none; margin-right: 100px; }
            #ibenhancerUSER-favorite-tags-edit-button:hover { text-decoration: underline; }
            #ibenhancerUSER-favorite-tags #ibenhancerUSER-favorite-tags-editor { display: none; }
            #ibenhancerUSER-favorite-tags.edit #ibenhancerUSER-favorite-tags-content { display: none; }
            #ibenhancerUSER-favorite-tags.edit #ibenhancerUSER-favorite-tags-editor { display: block; }
            #ibenhancerUSER-favorite-tags-list { display: flex; flex-direction: column; max-height: 500px; overflow-y: auto; overflow-x: hidden; }
            #ibenhancerUSER-favorite-tags-list a { color: #8b1eb0; }
        `);
    }

    function keyboardShortcuts() {
        document.addEventListener('keyup', (e) => {
            if (changeKeyboardShortcut && e.code === 'Escape') {
                document.getElementById('resizeButton').innerHTML = resizeButton;
                document.getElementById('scrollButton').innerHTML = scrollButton;
                changeKeyboardShortcut = false;
            }
            if (!changeKeyboardShortcut) {
                if (e.code === resizeButton) { getContentProps(0); fitContent(0); }
                else if (e.code === scrollButton) scrollToContent(0);
            } else if (changeKeyboardShortcut === 'resizeButton') {
                resizeButton = e.code;
                document.getElementById('resizeButton').innerHTML = e.code;
                changeKeyboardShortcut = false;
            } else if (changeKeyboardShortcut === 'scrollButton') {
                scrollButton = e.code;
                document.getElementById('scrollButton').innerHTML = e.code;
                changeKeyboardShortcut = false;
            }
        });
    }

    function getTagsHtml(tags) {
        let tagHTML = '';
        const linksHTML = [];
        for (let i = 0; i < tags.length; i++) {
            if (tags[i] === '//') break;
            if (tags[i] !== '') {
                let displayTag = tags[i];
                if (/^\(\+.+\+~\+.+\+\)$/.test(displayTag)) {
                    const inner = displayTag.slice(2, -2).split('+').join(' ').trim();
                    displayTag = `( ${inner} )`;
                }
                let color = '';
                let tagtype = 5;
                if (displayTag.startsWith("rating:") || displayTag.startsWith("score:") || displayTag.startsWith("user:") || displayTag.startsWith("id:") || displayTag.startsWith("date:") || displayTag.startsWith("status:") || displayTag.startsWith("size:")) tagtype = 10;
                const plusLink = `<a href="https://rule34.xxx/" data-add-tag="${displayTag.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" ${color}>+</a>`;
                const minusLink = `<a href="https://rule34.xxx/" onclick="document.querySelector('input[name=tags]').value += ' -${displayTag}'; return false;" ${color}>-</a>`;
                const tagLink  = `<a href="${tagSearchLink}${displayTag}" ${color}>${displayTag}</a>`;
                linksHTML.push({ html: `<span>${plusLink}&nbsp;${minusLink}&nbsp;${tagLink}</span>`, type: tagtype });
            }
        }
        linksHTML.sort((a, b) => a.type - b.type);
        for (let i = 0; i < linksHTML.length; i++) { tagHTML += linksHTML[i].html; }
        return tagHTML;
    }

    function getTagsHtmlUSER(tags) {
        let tagHTML = '';
        const linksHTML = [];
        for (let i = 0; i < tags.length; i++) {
            if (tags[i] === '//') break;
            if (tags[i] !== '') {
                let displayTag = tags[i];
                if (/^\(\+.+\+~\+.+\+\)$/.test(displayTag)) {
                    const inner = displayTag.slice(2, -2).split('+').join(' ').trim();
                    displayTag = `( ${inner} )`;
                }
                const plusLink = `<a href="https://rule34.xxx/" data-add-tag="${displayTag.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">+</a>`;
                const minusLink = `<a href="https://rule34.xxx/" onclick="document.querySelector('input[name=tags]').value += ' -${displayTag}'; return false;">-</a>`;
                const tagLink  = `<a href="${tagSearchLink}${displayTag}">${displayTag}</a>`;
                linksHTML.push({ html: `<span>${plusLink}&nbsp;${minusLink}&nbsp;${tagLink}</span>` });
            }
        }
        for (let i = 0; i < linksHTML.length; i++) { tagHTML += linksHTML[i].html; }
        return tagHTML;
    }

    // Hält für jedes input[name="tags"] den zuletzt gesehenen Wert fest, um
    // beim nächsten Aufruf zu erkennen, welcher Input sich seit dem letzten
    // Tick inhaltlich geändert hat (rule34 kann z. B. nur den Hidden-Submission-
    // Input aktualisieren während der sichtbare Filter-Input alt bleibt).
    const lastSeenInputs = new WeakMap();

    // Wählt das relevante Tags-Input aus und liest seinen Wert. `preferInput`
    // (optional) ist ein Input, dessen Wert sich seit dem letzten Aufruf
    // verändert hat — er hat Vorrang vor aktiver / nicht-leerer Auswahl.
    function readTagsInput(preferInput) {
        const inputs = Array.from(document.querySelectorAll('input[name="tags"]'));
        if (inputs.length === 0) return { inputEl: null, value: '' };

        // 0. Zuvor geänderter Input bekommt Vorrang, falls er noch im DOM ist
        // und einen nicht-leeren Wert hat.
        if (preferInput && inputs.indexOf(preferInput) !== -1) {
            const v = (preferInput.value || '').trim();
            if (v) return { inputEl: preferInput, value: v };
        }

        // Aktiver Input (nur, wenn mehrere vorhanden).
        let active = null;
        if (inputs.length > 1) {
            const cand = document.activeElement;
            if (cand && inputs.indexOf(cand) !== -1) active = cand;
        }

        // 1. Aktiver Input, wenn er einen nicht-leeren Wert hat.
        if (active) {
            const v = (active.value || '').trim();
            if (v) return { inputEl: active, value: v };
        }
        // 2. Erster nicht-leerer Input (beliebig).
        for (const inp of inputs) {
            const v = (inp.value || '').trim();
            if (v) return { inputEl: inp, value: v };
        }
        // 3. Alle input.value leer: aktiver oder ersten Input nehmen und
        // schmalen Shadow-Rot-Fallback probieren.
        const chosen = active || inputs[0];
        let value = (chosen.value || '').trim();
        if (!value && chosen.shadowRoot && chosen.shadowRoot.firstElementChild) {
            const firstChild = chosen.shadowRoot.firstElementChild;
            // Nur lesen, wenn im Shadow-Rot kein input/textarea liegt
            // (sonst wäre der eigentliche Wert vermutlich in einem inneren
            // Eingabe-Element, nicht als Textknoten im Container).
            if (!firstChild.querySelector('input, textarea')) {
                const t = (firstChild.textContent || '').trim();
                if (t) value = t;
            }
        }
        return { inputEl: chosen, value };
    }

    function updateTitleColors() {
        // Vorherige Werte mit aktuellen vergleichen — wenn ein Input sich
        // seit dem letzten Tick inhaltlich geändert hat, diesen bevorzugen.
        const inputsNow = document.querySelectorAll('input[name="tags"]');
        let changed = null;
        for (const inp of inputsNow) {
            const current = (inp.value || '').trim();
            const prev = lastSeenInputs.get(inp);
            if (prev !== undefined && prev !== current) {
                changed = inp;
                break;
            }
        }

        const { inputEl, value: rawInput } = readTagsInput(changed);
        if (!inputEl) {
            // Eingaben sind weg: Tracking zurücksetzen.
            lastSeenInputs.clear && lastSeenInputs.clear();
            return;
        }

        // Aktuelle Werte cachen, damit der nächste Aufruf Diffs erkennen kann.
        for (const inp of inputsNow) {
            lastSeenInputs.set(inp, (inp.value || '').trim());
        }

        const cleanInput = rawInput.replace(/[()~]/g, ' ');
        const tokens = cleanInput.split(/\s+/).filter(t => t);

        const ignoredExact = ['sort:score', '-animated', '-video', 'height:>1000', '-animation'];
        let validTokensToCheck = [];

        for (let token of tokens) {
            let tokenLower = token.toLowerCase();
            if (ignoredExact.includes(tokenLower)) continue;
            let baseTag = tokenLower.startsWith('user:') ? tokenLower.substring(5) : tokenLower;
            if (baseTag) validTokensToCheck.push(baseTag);
        }

        const titleMain = document.getElementById('ibe-title-main');
        const titleUser = document.getElementById('ibe-title-user');

        if (!titleMain || !titleUser) return;

        if (validTokensToCheck.length === 0) {
            titleMain.style.color = '#fff';
            titleUser.style.color = '#fff';
            return;
        }

        const checkTokensInDB = (searchTokens, dbString) => {
            const cleanDbString = (dbString || "").toLowerCase().replace(/[()~+]/g, ' ');
            const dbTokens = cleanDbString.split(/\s+/).filter(t => t);
            const finalDbBases = dbTokens.map(t => t.startsWith('user:') ? t.substring(5) : t);
            return searchTokens.some(searchBase => finalDbBases.includes(searchBase));
        };

        const matchMain = checkTokensInDB(validTokensToCheck, favoriteTags[site]);
        const matchUser = checkTokensInDB(validTokensToCheck, favoriteTagsUSER[site]);

        titleMain.style.color = matchMain ? '#00FF00' : '#FF0000';
        titleUser.style.color = matchUser ? '#00FF00' : '#FF0000';
    }

    // Beobachtet die Such-Inputs (und ggf. ihre Shadow Roots) auf Mutationen.
    // Fängt auch Fälle ab, in denen rule34 das Input programmatisch oder über
    // internes Shadow-DOM aktualisiert (z. B. Klick auf Sidebar-Tag "+/-"),
    // ohne dass ein 'input'-Event gefeuert wird.
    function setupInputObserver() {
        const observed = new WeakSet();
        const observer = new MutationObserver(debounce(updateTitleColors, 50));
        const valueDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
        const observe = (inp) => {
            if (!inp || observed.has(inp)) return;
            observed.add(inp);
            observer.observe(inp, { attributes: true, attributeFilter: ['value'] });
            if (inp.shadowRoot) {
                observer.observe(inp.shadowRoot, {
                    childList: true,
                    subtree: true,
                    characterData: true,
                    attributes: true
                });
            }
            // value-Setter abfangen — fängt programmatische input.value = ...
            // Zuweisungen, auch wenn kein DOM-Mutation-Trigger / 'input'-Event
            // kommt oder der Shadow Root geschlossen ist.
            try {
                Object.defineProperty(inp, 'value', {
                    configurable: true,
                    get: valueDesc.get,
                    set: function(v) {
                        valueDesc.set.call(this, v);
                        updateTitleColors();
                    }
                });
            } catch (e) {
                if (debugMode) console.warn('ibe: defineProperty failed', e);
            }
        };

        document.querySelectorAll('input[name="tags"]').forEach(observe);

        // Auch nachträglich eingefügte oder ersetzte Input-Elemente erfassen
        // (rule34 kann die Suchleiste dynamisch austauschen).
        const bodyObserver = new MutationObserver((mutations) => {
            for (const m of mutations) {
                for (const node of m.addedNodes) {
                    if (node.nodeType !== 1) continue;
                    if (node.matches && node.matches('input[name="tags"]')) observe(node);
                    if (node.querySelectorAll) {
                        node.querySelectorAll('input[name="tags"]').forEach(observe);
                    }
                }
            }
        });
        bodyObserver.observe(document.body, { childList: true, subtree: true });
    }

    function addGlobalStyle(css) {
        let style = document.getElementById('ibe-custom-styles');
        if (!style) {
            style = document.createElement('style');
            style.id = 'ibe-custom-styles';
            style.setAttribute('type', 'text/css');
            document.head.appendChild(style);
        }
        style.innerHTML += css;
    }

    // --- Init ---
    function init() {
        configureSites();
        addWindowEvents();
        createToolbar();
        keyboardShortcuts();
        enhanceContent();

        updateTitleColors();

        setupInputObserver();

        // Event Listener für Input Änderungen
        document.addEventListener('input', (e) => {
            if (e.target && e.target.name === 'tags') {
                debounce(updateTitleColors, 300)();
            }
        });

        // Capturing click listener für den Settings-Button, Tag-Sidebar +/- und Favorite-Tag-Listen.
        // Capture-phase wird verwendet, damit wir bei Sidebar-Tag-Klicks den Input-Wert
        // noch im Original-Zustand lesen können, BEVOR das eingebaute onclick den Wert
        // manipuliert (und damit das eventuell führende Leerzeichen erkennen können).
        document.addEventListener('click', (e) => {
            if (!e.target) return;

            if (e.target.id === 'ibenhancerSettingsButton') {
                showSettings();
                return;
            }

            // "+" Links in den Favorite-Tag-Listen (data-add-tag): smartes
            // Ersetzen oder Anhängen im Such-Input via addTagToInputWithReplace.
            const addTagEl = e.target.closest('[data-add-tag]');
            if (addTagEl) {
                e.preventDefault();
                addTagToInputWithReplace(addTagEl.dataset.addTag);
                return;
            }

            // Tag-Sidebar +/- (rule34-Struktur: li[class*="tag-type-"] > a[href="#"]).
            // Diese Links modifizieren programmatisch das Such-Input, lösen aber kein
            // 'input'-Event aus. Da unser Listener in capture-phase läuft, sehen wir
            // den Input-Wert noch VOR der Mutation (leer vs. bereits Inhalt).
            const sidebarToggle = e.target.closest('li[class*="tag-type-"] a[href="#"]');
            if (sidebarToggle) {
                const inputEl = document.querySelector('input[name="tags"]');
                const wasEmpty = !!(inputEl && inputEl.value === '');
                setTimeout(() => {
                    // Falls das Eingabefeld vorher leer war, fügt das eingebaute onclick
                    // einen Tag mit führendem Leerzeichen ein (" azex" statt "azex"). Das
                    // entfernen wir, damit das Feld sauber startet. War das Feld nicht
                    // leer, lassen wir es unverändert (damit das normale Verhalten mit
                    // angehängtem Leerzeichen erhalten bleibt).
                    if (wasEmpty && inputEl && /^\s+/.test(inputEl.value)) {
                        inputEl.value = inputEl.value.replace(/^\s+/, '');
                    }
                    updateTitleColors();
                }, 0);
                return;
            }

            // "-" und andere Links in den Favorite-Tag-Listen, deren inline onclick
            // das Such-Input programmatisch verändert (aber kein 'input'-Event feuert).
            if (e.target.closest('#ibenhancer-favorite-tags-list a, #ibenhancerUSER-favorite-tags-list a')) {
                setTimeout(updateTitleColors, 0);
            }
        }, true);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();