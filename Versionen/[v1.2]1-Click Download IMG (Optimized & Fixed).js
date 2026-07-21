// ==UserScript==
// @name        1-Click Download IMG (Optimized & Fixed)
// @match       https://rule34.xxx/*
// @match       https://simpcity.cr/threads/*
// @include     *://*rule34.xxx/*
// @include     *://kemono.su/*
// @include     *://coomer.st/*
// @include     *://wallhaven.cc/*
// @include     /^(https?:\/\/)*jpg[1-9].*/
// @include     *://bunkr.*/*
// @include     *://i.redd.it/*
// @include     *://*reddit.com/*
// @exclude     *://*instagram.com/*
// @grant       GM.download
// @grant       GM.xmlHttpRequest
// @connect     *
// @version     1.2
// @description Double-click images to download them. TopazAI prefix for R34 images < 1000px.
// @icon        https://i.imgur.com/ZygZCSp.png
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    class HttpError extends Error {
        constructor(verb, response) {
            super(`HTTP request ${verb}.`, { cause: response });
        }
    }

    function httpRequest(method, url) {
        return new Promise((resolve, reject) => {
            function fail(verb) {
                return error => reject(new HttpError(verb, error));
            }
            GM.xmlHttpRequest({
                url: url.href,
                method: method,
                onload: resolve,
                onabort: fail('aborted'),
                ontimeout: fail('timed out'),
                responseType: method === 'HEAD' ? 'text' : 'blob',
            });
        });
    }

    function httpDownload(url, name) {
        return new Promise((resolve, reject) => {
            function fail(verb) {
                return error => reject(new HttpError(verb, error));
            }
            GM.download({
                url: url.href,
                name,
                onload: () => resolve(),
                onabort: fail('aborted'),
                ontimeout: fail('timed out')
            });
        });
    }

    const lineSeparator = '\r\n';
    const headerSeparator = ": ";

    function parseHeaders(headersString) {
        return headersString.split(lineSeparator).reduce((accumulator, line) => {
            const pivot = line.indexOf(headerSeparator);
            if (pivot === -1) return accumulator;
            const name = line.slice(0, pivot).trim().toLowerCase();
            const value = line.slice(pivot + headerSeparator.length).trim();
            accumulator[name] = value;
            return accumulator;
        }, {});
    }

    function filterFilename(name) {
        const match = /^.+\.(?:jpe?g|png|webp)$/iu.exec(name)?.[0];
        return match?.replace(/\.webp$/i, '.jpeg');
    }

    async function queryFilename(url) {
        try {
            const response = await httpRequest('HEAD', url);
            const disposition = parseHeaders(response.responseHeaders)['content-disposition'];
            if (disposition != null) {
                const serverName = /^(?:attachment|inline)\s*;\s*filename="([^"]+)"/iu.exec(disposition)?.[1];
                if (serverName != null) {
                    return filterFilename(serverName);
                }
            }
        } catch (e) {
            console.warn("HEAD request failed, falling back to URL parsing.");
        }
        return null;
    }

    function readFilename(url) {
        const branch = url.pathname;
        const leaf = branch.slice(branch.lastIndexOf('/') + 1);
        return filterFilename(leaf);
    }

    function sleep(millis) {
        return new Promise(resolve => setTimeout(resolve, millis));
    }

    // Standard-Download über den Tampermonkey-Manager (für >1000px)
    async function downloadStandard(url, name, image) {
        const opacity = image.style.opacity ?? 1;
        image.style.opacity = 1;
        await Promise.all([httpDownload(url, name), sleep(200)]);
        image.style.opacity = opacity;
    }

    // Blob-Download um Server-Header zu umgehen und den Dateinamen zu erzwingen (für <1000px)
    async function downloadBlob(url, name, image) {
        const opacity = image.style.opacity ?? 1;
        image.style.opacity = 1;

        try {
            const response = await httpRequest('GET', url);
            const blob = response.response;

            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = name; // Hier wird der TopazAI-Name erzwungen
            document.body.appendChild(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(link.href);

            await sleep(200);
        } catch (error) {
            console.error("Blob download failed:", error);
        } finally {
            image.style.opacity = opacity;
        }
    }

    async function onDoubleClick(click) {
        if (click.target.nodeName === 'IMG') {
            const imageElement = click.target;
            const url = new URL(imageElement.src, location.origin);
            let name = readFilename(url) ?? await queryFilename(url);

            if (name == null) {
                console.error('Could not determine a filename for:', url.href);
                return;
            }

            const isTallEnough = imageElement.naturalHeight >= 1000;
            const isRule34 = location.href.includes("rule34.");

            // Logik-Verzweigung
            if (!isTallEnough && isRule34) {
                // < 1000px auf Rule34: Name ändern & Blob-Download erzwingen
                name = 'TopazAI_' + name;
                await downloadBlob(url, name, imageElement);
            } else {
                // Alles andere: Normaler Download
                await downloadStandard(url, name, imageElement);
            }
        }
    }

    (function main() {
        document.body.addEventListener('click', click => onDoubleClick(click).catch(console.error));
    })();
})();