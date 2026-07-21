// ==UserScript==
// @name        1-Click Download IMG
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
// @tag         Eigene Scripts
// @grant       GM.download
// @grant       GM.xmlHttpRequest
// @connect     *
// @version     1.0
// @description Double-click images to download them.
// @icon        https://i.imgur.com/ZygZCSp.png
// @noframes
// ==/UserScript==

// R34 Über 1000px
(function () {
    'use strict';

    class HttpError extends Error {
        constructor(verb, response) {
            super(`HTTP request ${verb}.`, {
                cause: response
            });
        }
    }

    function httpRequest(method, url) {
        return new Promise((resolve, reject) => {
            function fail(verb) {
                return error => reject(new HttpError(verb, error));
            }

            GM.xmlHttpRequest({
                url: url.href,
                onload: resolve,
                onabort: fail('aborted'),
                ontimeout: fail('timed out'),
                responseType: 'blob',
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
                ontimeout: fail('timed out'),
                responseType: 'blob',
            });
        });
    }

    // -----------------
    // from the greasemonkey docs
    const lineSeparator = '\r\n';
    const headerSeparator = ": ";

    // is it still the 90s?
    function parseHeaders(headersString) {
        return headersString.split(lineSeparator).reduce((accumulator, line) => {
            const pivot = line.indexOf(headerSeparator);
            const name = line.slice(0, pivot).trim().toLowerCase();
            const value = line.slice(pivot + headerSeparator.length).trim();
            accumulator[name] = value;
            return accumulator;
        }, {});
    }

    // ----------------

    function filterFilename(name) {
        const match = /^.+\.(?:jpe?g|png|webp)$/iu.exec(name)?.[0];
        return match?.replace(/\.webp$/i, '.jpeg');
    }

    async function queryFilename(url) {
        const response = await httpRequest('HEAD', url);
        const disposition = parseHeaders(response.responseHeaders)['content-disposition'];
        if (disposition != null) {
            // naive approach, but proper parsing is WAY overkill
            // attachment; filename="foo.jpg" -> foo.jpg
            const serverName = /^(?:attachment|inline)\s*;\s*filename="([^"]+)"/iu.exec(disposition)?.[1];
            if (serverName != null) {
                return filterFilename(serverName);
            }
        }
    }

    function readFilename(url) {
        const branch = url.pathname;
        const leaf = branch.slice(branch.lastIndexOf('/') + 1);
        return filterFilename(leaf);
    }

    function sleep(millis) {
        return new Promise(resolve => setTimeout(resolve, millis));
    }

    async function isImageTallEnough(url) {
        const image = new Image();
        image.src = url.href;
        await new Promise(resolve => image.onload = resolve);
        return image.height >= 1000; // check if height is greater than 1000px
    }

    async function downloadImage(url, name, image) {
        const opacity = image.style.opacity ?? 1;

        image.style.opacity = 1;
        await Promise.all([httpDownload(url, name), sleep(100)]);
        image.style.opacity = opacity;
    }

    async function onDoubleClick(click) {
        if (click.target.nodeName === 'IMG') {
            const imageElement = click.target;
            const url = new URL(imageElement.src, location.origin);
            const name = readFilename(url) ?? await queryFilename(url);

            if (name == null) {
                throw new Error('Could not determine a filename.');
            }

            // Check if the image is tall enough
            const isTallEnough = await isImageTallEnough(url);

            if (isTallEnough) {
                await downloadImage(url, name, imageElement);
            }
        }
    }

    (function main() {
        document.body.addEventListener('click', click => onDoubleClick(click).catch(console.error));
    })();
})();

// R34 Unter 1000px mit name " TopazAI_ "
(function () {
    'use strict';

    function httpRequest(method, url) {
        return new Promise((resolve, reject) => {
            function fail(verb) {
                return error => reject(new HttpError(verb, error));
            }

            GM.xmlHttpRequest({
                url: url.href,
                onload: resolve,
                onabort: fail('aborted'),
                ontimeout: fail('timed out'),
                responseType: 'blob',
            });
        });
    }

    function filterFilename(name) {
        // foo.jpg
        return /^.+\.(?:jpe?g|png|webp)$/iu.exec(name)?.[0];
    }

    async function queryFilename(url) {
        const response = await httpRequest('HEAD', url);
        const disposition = parseHeaders(response.responseHeaders)['content-disposition'];
        if (disposition != null) {
            // naive approach, but proper parsing is WAY overkill
            // attachment; filename="foo.jpg" -> foo.jpg
            const serverName = /^(?:attachment|inline)\s*;\s*filename="([^"]+)"/iu.exec(disposition)?.[1];
            if (serverName != null) {
                return filterFilename(serverName);
            }
        }
    }

    function readFilename(url) {
        const branch = url.pathname;
        const leaf = branch.slice(branch.lastIndexOf('/') + 1);
        return filterFilename(leaf);
    }

    async function isImageTallEnough(url) {
        const image = new Image();
        image.src = url.href;
        await new Promise(resolve => image.onload = resolve);
        return image.height < 1000; // check if height is lower than 1000px
        return image.width < 1000; // check if height is lower than 1000px
    }

    function nativeDownload(blob, filename) {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(link.href);
    }

    async function downloadImage(url, name, image) {
        const opacity = image.style.opacity ?? 1;

        image.style.opacity = 1;
        const response = await httpRequest('GET', url);
        const blob = response.response;
        nativeDownload(blob, 'TopazAI_' + name);
        image.style.opacity = opacity;
    }

    async function onDoubleClick(click) {
        if (click.target.nodeName === 'IMG') {
            const imageElement = click.target;
            const url = new URL(imageElement.src, location.origin);
            const name = readFilename(url) ?? await queryFilename(url);

            if (name == null) {
                throw new Error('Could not determine a filename.');
            }

            // Check if the image is tall enough
            const isTallEnough = await isImageTallEnough(url);

            if (isTallEnough) {
                await downloadImage(url, name, imageElement);
            }
        }
    }

    (function main() {
        // NUR AUF
        if (!location.href.includes("rule34.")) return;

        // Event Listener aktivieren
        document.body.addEventListener('click', click => onDoubleClick(click).catch(console.error));
    })();
})();