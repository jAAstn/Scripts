/**
 * Userscript metadata. The Tampermonkey/Greasemonkey header block is built
 * from these lines, so @version always tracks SCRIPT_VERSION.
 */
import { SCRIPT_VERSION } from './core/constants.js';

export const USERSCRIPT_HEADER = `// ==UserScript==
// @name         SimpCity Media Assistant & Downloader
// @namespace    https://tampermonkey.net/
// @version      ${SCRIPT_VERSION}
// @author       John Smittyy
// @description  Enhances SimpCity threads with media preloading, a fullscreen gallery, zoom, video controls, and batch downloads
// @match        https://simpcity.cr/*
// @match        https://turbo.cr/*
// @match        https://*.turbo.cr/*
// @match        https://turbo.co/*
// @match        https://*.turbo.co/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_listValues
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_download
// @connect      goonbox.cr
// @connect      simp6.cuckcapital.cr
// @connect      simp1.cuckcapital.cr
// @connect      api.redgifs.com
// @connect      redgifs.com
// @connect      www.redgifs.com
// @connect      turbo.cr
// @connect      turbo.co
// @connect      *.turbo.co
// @connect      cdn.turbo.cr
// @connect      bunkr.cr
// @connect      bunkr.ph
// @connect      bunkr.ac
// @connect      *.bunkr.ac
// @connect      bunkr.black
// @connect      *.bunkr.black
// @connect      *.bunkr.cr
// @connect      glb-apisign.cdn.cr
// @connect      *.cdn.cr
// @connect      *.turbocdn.st
// @connect      api.cyberdrop.cr
// @connect      cdn10.bunkr.ru
// @connect      bunkr.pk
// @connect      bunkr.ws
// @connect      cyberdrop.cr
// @connect      dl100.turbocdn.st
// @connect      simp4.cuckcapital.cr
// @connect      simp2.cuckcapital.cr
// @connect      simp3.cuckcapital.cr
// @connect      simp5.cuckcapital.cr
// @connect      media3.giphy.com
// @connect      i-cheese.bunkr.ru
// @connect      images2.imgbox.com
// @connect      greasyfork.org
// @connect      pixhost.cc
// @connect      *.pixhost.cc
// @connect      pixhost.to
// @connect      *.pixhost.to
// @connect      pixho.st
// @connect      *.pixho.st
// @connect      static.scdn.st
// @connect      *
// @run-at       document-start
// @license      MIT
// ==/UserScript==`;

export const buildBanner = () => USERSCRIPT_HEADER + '\n';
