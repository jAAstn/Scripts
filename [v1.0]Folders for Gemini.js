// ==UserScript==
// @name         Folders for Gemini
// @namespace    jAstn
// @version      1.0
// @description  Organize your Gemini chats into folders. Drag & drop, custom colors. Ported from Chrome Extension.
// @author       It's a Me, jAstn!
// @license      MIT
// @match        https://gemini.google.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @run-at       document-idle
// @icon         https://i.imgur.com/HbHg9WE.png
// ==/UserScript==

(function() {
    'use strict';

    // ===========================================================================
    // CSS INJECTION
    // ===========================================================================
    GM_addStyle(`
        /* --- BASE --- */
        #gemini-folder-container, .folder-options-dropdown, .modal-container { font-family: "Google Sans", Roboto, Arial, sans-serif; color: #afb2b0; }
        #gemini-folder-container { padding: 0; margin-bottom: 10px; }
        /* --- HEADER --- */
        .folder-section-title { font-size: 14px; font-weight: 500; color: #afb2b0; margin-bottom: 8px; padding: 8px 16px 0 12px; display: flex; justify-content: space-between; align-items: center; }
        .folder-header-buttons { display: flex; gap: 4px; align-items: center; }
        .add-folder-btn, .collapse-all-btn { cursor: pointer; background: none; border: none; font-size: 18px; color: #afb2b0; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; border-radius: 50%; transition: background-color 0.15s; }
        .add-folder-btn:hover, .collapse-all-btn:hover { background-color: rgba(255, 255, 255, 0.1); }
        .collapse-all-btn svg { width: 18px; height: 18px; fill: currentColor; }
        .collapse-all-btn svg .arrow-top { transition: transform 0.25s cubic-bezier(0.4, 0.0, 0.2, 1); transform-origin: 12px 7px; }
        .collapse-all-btn svg .arrow-bottom { transition: transform 0.25s cubic-bezier(0.4, 0.0, 0.2, 1); transform-origin: 12px 17px; }
        .collapse-all-btn.expand-mode svg .arrow-top { transform: rotate(180deg); }
        .collapse-all-btn.expand-mode svg .arrow-bottom { transform: rotate(180deg); }
        /* --- FOLDER ITEM --- */
        .folder-item { background: transparent; margin-bottom: 2px; overflow: hidden; transition: opacity 0.2s ease, max-height 0.25s ease, margin 0.2s ease; }
        .folder-item.deleting { opacity: 0; max-height: 0 !important; margin-bottom: 0 !important; margin-top: 0 !important; pointer-events: none; }
        .folder-header { display: flex; align-items: center; padding: 8px 12px; cursor: pointer; font-size: 14px; color: #e3e3e3; font-weight: 500; border-radius: 18px; margin: 0 7px 2px 7px; transition: background-color 0.1s; background-color: transparent; }
        .folder-header:hover { background-color: #2c2d2d; }
        .folder-item.drag-over > .folder-header { background-color: #3c4043; outline: 1px dashed #8ab4f8; outline-offset: -1px; }
        .folder-content { background-color: transparent; max-height: 0; opacity: 0; overflow: hidden; transition: max-height 0.25s ease, opacity 0.15s ease; }
        .folder-item.open > .folder-content { max-height: 2000px; opacity: 1; }
        .folder-item.dragging-folder { opacity: 0.5; }
        .folder-drop-indicator { height: 2px; background-color: #8ab4f8; margin: 0 7px; border-radius: 2px; pointer-events: none; box-shadow: 0 0 4px rgba(138, 180, 248, 0.5); }
        .folder-item[data-folder-depth="1"] > .folder-header { font-size: 13px; }
        .folder-item[data-folder-depth="2"] > .folder-header { font-size: 12.5px; }
        .folder-item[data-folder-depth="1"] > .folder-header .folder-icon svg, .folder-item[data-folder-depth="2"] > .folder-header .folder-icon svg { width: 16px; height: 16px; }
        /* --- ICONS --- */
        .arrow-icon { font-size: 10px; margin-right: 12px; color: #afb2b0; transition: transform 0.2s ease; width: 10px; display: inline-block; }
        .folder-item.open > .folder-header > .arrow-icon { transform: rotate(90deg); }
        .folder-icon { display: flex; align-items: center; }
        .folder-icon svg { width: 18px; height: 18px; fill: currentColor; }
        .folder-name { flex: 1; margin-left: 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .count-badge { font-size: 10px; opacity: 0.5; margin-right: 8px; }
        /* --- CHAT ITEMS --- */
        .cloned-chat-item { display: flex; justify-content: space-between; align-items: center; margin: 2px 7px 2px 25px; padding: 7px 12px 7px 16px; cursor: pointer; border-radius: 18px; color: #9aa0a6; font-size: 13.5px; font-family: "Google Sans", sans-serif; transition: background-color 0.1s; }
        .cloned-chat-item:hover { background-color: #2c2d2d; color: #e3e3e3; }
        .cloned-chat-item.active { background-color: #004A77; color: #d3e3fd; font-weight: 500; }
        .cloned-chat-item.active:hover { background-color: #005082; }
        .cloned-chat-title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; margin-right: 8px; }
        .remove-chat-btn { opacity: 0; font-size: 16px; color: #afb2b0; padding: 0 6px; border-radius: 4px; transition: opacity 0.1s; }
        .cloned-chat-item:hover .remove-chat-btn { opacity: 1; }
        .remove-chat-btn:hover { color: #f28b82; background: rgba(242, 139, 130, 0.1); }
        .cloned-chat-item.active .remove-chat-btn { color: #a8c7fa; }
        /* --- MENU BTN --- */
        .folder-menu-btn { opacity: 0; margin-left: auto; color: #afb2b0; display: flex; align-items: center; justify-content: center; height: 24px; width: 24px; border-radius: 50%; transition: opacity 0.1s, background-color 0.1s; }
        .folder-menu-btn svg { width: 18px; height: 18px; fill: currentColor; }
        .folder-header:hover .folder-menu-btn { opacity: 1; }
        .folder-menu-btn:hover { background-color: #3c4043; color: white; }
        /* --- DROPDOWN MENU --- */
        .folder-options-dropdown { position: fixed; background-color: #303134; border: 1px solid #5f6368; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5); z-index: 10000; min-width: 150px; padding: 6px 0; }
        .folder-option { padding: 8px 16px; cursor: pointer; font-size: 13px; color: #e8eaed; }
        .folder-option:hover { background-color: #3c4043; }
        .folder-option.delete { color: #f28b82; }
        .color-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 8px 12px; border-bottom: 1px solid #5f6368; }
        .color-option-circle { width: 18px; height: 18px; border-radius: 50%; cursor: pointer; border: 2px solid transparent; transition: transform 0.1s; }
        .color-option-circle:hover { transform: scale(1.15); }
        .no-folders-msg { text-align: center; font-size: 12px; color: #afb2b0; font-style: italic; max-height: 0; opacity: 0; padding: 0; overflow: hidden; transition: max-height 0.2s, opacity 0.2s, padding 0.2s; }
        .no-folders-msg.visible { max-height: 60px; opacity: 0.7; padding: 15px; }
        .dragging-chat { opacity: 0.5; }
        div[data-test-id="conversation"], a[data-test-id="conversation"] { cursor: grab !important; }
        /* --- MODAL --- */
        .modal-overlay { position: fixed; inset: 0; background-color: rgba(0, 0, 0, 0.6); display: flex; justify-content: center; align-items: center; z-index: 100000; backdrop-filter: blur(2px); animation: fadeIn 0.15s ease; }
        .modal-container { background-color: #303134; padding: 24px; border-radius: 16px; width: 340px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4); border: 1px solid #5f6368; animation: slideUp 0.2s ease; }
        .modal-title { font-size: 18px; color: #e3e3e3; margin: 0 0 20px 0; font-weight: 500; }
        .modal-text { font-size: 14px; color: #afb2b0; margin-bottom: 24px; line-height: 1.5; }
        .modal-input-group { margin-bottom: 24px; border-bottom: 2px solid #5f6368; transition: border-color 0.15s; }
        .modal-input-group:focus-within { border-color: #8AB4F8; }
        .modal-input { width: 100%; background: none; border: none; outline: none; color: #e3e3e3; font-size: 16px; padding: 8px 0; font-family: inherit; }
        .modal-colors-title { font-size: 14px; color: #afb2b0; margin-bottom: 12px; }
        .modal-color-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; margin-bottom: 24px; justify-items: center; }
        .modal-color-circle { width: 32px; height: 32px; border-radius: 50%; cursor: pointer; border: 3px solid transparent; transition: transform 0.1s, box-shadow 0.1s; }
        .modal-color-circle:hover { transform: scale(1.1); }
        .modal-color-circle.selected { border-color: #303134; box-shadow: 0 0 0 2px #e3e3e3; transform: scale(1.1); }
        .modal-actions { display: flex; justify-content: flex-end; gap: 12px; }
        .modal-btn { padding: 8px 20px; border-radius: 18px; border: none; font-size: 14px; font-weight: 500; cursor: pointer; font-family: "Google Sans", sans-serif; transition: background-color 0.1s; }
        .modal-btn.cancel { background: none; color: #8AB4F8; }
        .modal-btn.cancel:hover { background-color: rgba(138, 180, 248, 0.1); }
        .modal-btn.confirm { background-color: #8AB4F8; color: #303134; }
        .modal-btn.confirm:hover { background-color: #A6C8FF; }
        .modal-btn.danger { background-color: #F28B82; color: #303134; }
        .modal-btn.danger:hover { background-color: #F6AEA9; }
        /* --- ANIMATIONS --- */
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        /* --- NATIVE MENU INJECTION --- */
        .gemini-folder-menu-item { display: flex !important; align-items: center !important; cursor: pointer !important; padding: 0 16px !important; min-height: 48px !important; width: 100% !important; box-sizing: border-box !important; background: transparent !important; border: none !important; text-align: left !important; color: inherit !important; }
        .gemini-folder-menu-item:hover { background-color: rgba(255, 255, 255, 0.08) !important; }
        .gemini-folder-menu-item svg { width: 20px !important; height: 20px !important; fill: currentColor !important; }
        .gemini-folder-menu-item .mat-mdc-menu-item-text { display: flex !important; align-items: center !important; font-family: "Google Sans", Roboto, Arial, sans-serif !important; font-size: 14px !important; }
        .gemini-folder-menu-item .gds-body-m { color: #e3e3e3 !important; }
        /* --- FOLDER SELECTOR MODAL --- */
        .folder-selector-list { max-height: 300px; overflow-y: auto; margin: 10px 0 20px 0; border: 1px solid #5f6368; border-radius: 8px; }
        .folder-selector-item { display: flex; align-items: center; padding: 12px 16px; cursor: pointer; transition: background-color 0.1s; color: #e3e3e3; font-size: 14px; font-family: "Google Sans", Roboto, Arial, sans-serif; }
        .folder-selector-item:hover { background-color: #3c4043; }
        .folder-selector-item .folder-icon-preview { width: 18px; height: 18px; margin-right: 12px; display: flex; align-items: center; }
        .folder-selector-item .folder-icon-preview svg { width: 100%; height: 100%; fill: currentColor; }
        /* --- SEARCHING STATE & OVERLAY --- */
        .chat-item-clone.searching { position: relative; }
        .chat-item-clone.searching::after { content: ''; position: absolute; top: 50%; right: 12px; width: 18px; height: 18px; margin-top: -9px; border: 2px solid #3c4043; border-top-color: #8ab4f8; border-radius: 50%; animation: google-spinner 0.8s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        @keyframes google-spinner { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .gemini-search-overlay { position: fixed; top: 0; left: 0; width: 330px; height: 100vh; background: #1e1f20; z-index: 9998; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 16px; }
        .gemini-search-overlay .search-spinner { width: 28px; height: 28px; border: 3px solid #3c4043; border-top-color: #8ab4f8; border-radius: 50%; animation: google-spinner 0.8s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .gemini-search-overlay .search-text { color: #9aa0a6; font-size: 13px; font-family: "Google Sans", Roboto, Arial, sans-serif; }
        /* --- SYNC & BACKUP MODAL --- */
        .sync-section { margin-bottom: 4px; }
        .sync-section-header { font-size: 14px; font-weight: 500; color: #e3e3e3; margin-bottom: 4px; }
        .sync-section-desc { font-size: 12px; color: #9aa0a6; margin: 0 0 8px 0; line-height: 1.4; }
        .sync-stats { font-size: 11px; color: #8ab4f8; margin-bottom: 6px; font-weight: 500; }
        .sync-textarea { width: 100%; min-height: 60px; max-height: 120px; background: #1e1f20; border: 1px solid #5f6368; border-radius: 8px; color: #e3e3e3; font-size: 11px; font-family: "Roboto Mono", monospace; padding: 8px 10px; resize: vertical; box-sizing: border-box; word-break: break-all; line-height: 1.4; }
        .sync-textarea:focus { outline: none; border-color: #8ab4f8; }
        .sync-textarea[readonly] { cursor: text; color: #9aa0a6; }
        .sync-copy-btn { margin-top: 8px; width: 100%; padding: 7px 16px !important; font-size: 13px !important; }
        .sync-import-actions { display: flex; gap: 8px; margin-top: 8px; }
        .sync-import-btn { flex: 1; padding: 7px 12px !important; font-size: 13px !important; text-align: center; }
        .sync-divider { height: 1px; background: #5f6368; margin: 12px 0; }
        .sync-auto-badge { font-size: 10px; background: #1a472a; color: #81c995; padding: 2px 8px; border-radius: 10px; font-weight: 400; text-transform: uppercase; letter-spacing: 0.5px; }
        /* --- LIGHT MODE OVERRIDES --- */
        html.gf-theme-light, html[data-theme="light"] {
            #gemini-folder-container, .folder-options-dropdown, .folder-section-title, .add-folder-btn, .collapse-all-btn, .folder-header, .arrow-icon, .cloned-chat-item, .remove-chat-btn, .folder-menu-btn, .count-badge, .no-folders-msg, .sync-section-desc { color: #606363; }
            .add-folder-btn:hover, .collapse-all-btn:hover, .folder-header:hover, .cloned-chat-item:hover, .folder-option:hover, .gemini-folder-menu-item:hover, .folder-selector-item:hover { background-color: rgba(0, 0, 0, 0.06) !important; }
            .folder-item.drag-over > .folder-header { background-color: rgba(0, 0, 0, 0.08); outline-color: #1a73e8; }
            .cloned-chat-item.active { background-color: #d3e3fd; color: #1f1f1f; }
            .cloned-chat-item.active:hover { background-color: #c2d9f9; }
            .remove-chat-btn:hover { color: #d93025; background: rgba(217, 48, 37, 0.08); }
            .cloned-chat-item.active .remove-chat-btn { color: #1a73e8; }
            .folder-menu-btn:hover { background-color: rgba(0, 0, 0, 0.08); color: #1f1f1f; }
            .folder-options-dropdown, .modal-container { background-color: #ffffff; border-color: #dadce0; color: #1f1f1f; }
            .folder-option, .modal-title, .modal-input, .gemini-folder-menu-item .gds-body-m, .folder-selector-item, .sync-section-header { color: #1f1f1f !important; }
            .folder-option.delete { color: #d93025; }
            .color-grid, .modal-input-group, .folder-selector-list, .sync-textarea, .sync-divider { border-color: #dadce0; }
            .modal-input-group:focus-within, .sync-textarea:focus { border-color: #1a73e8; }
            .modal-color-circle.selected { border-color: #ffffff; box-shadow: 0 0 0 2px #1f1f1f; }
            .gemini-search-overlay { background: #f8f9fa; }
            .search-spinner, .chat-item-clone.searching::after { border-color: #dadce0; border-top-color: #1a73e8; }
            .sync-stats { color: #1a73e8; }
            .sync-textarea { background: #ffffff; color: #1f1f1f; }
            .sync-textarea[readonly] { color: #606363; }
            .sync-auto-badge { background: #e6f4ea; color: #1e8e3e; }
            .modal-btn.cancel { color: #1a73e8; }
            .modal-btn.cancel:hover { background-color: rgba(26, 115, 232, 0.08); }
            .modal-btn.confirm { background-color: #1a73e8; color: #ffffff; }
            .modal-btn.confirm:hover { background-color: #1765cc; }
            .modal-btn.danger { background-color: #d93025; color: #ffffff; }
            .modal-btn.danger:hover { background-color: #c5221f; }
            .folder-drop-indicator { background-color: #1a73e8; box-shadow: 0 0 4px rgba(26, 115, 232, 0.5); }
        }
    `);

    // ===========================================================================
    // CORE LOGIC (Ported from content.js)
    // ===========================================================================
    const SELECTORS = {
        sidebar: 'conversations-list',
        recentTitleContainer: '.title-container',
        chatContainer: '.conversations-container',
        chatItem: 'conversations-list a[href^="/app/"], [data-test-id="conversation"]',
        titleText: '.title-text',
        menuTrigger: 'button[aria-haspopup="true"][aria-expanded="true"]'
    };
    const FOLDER_COLORS = ['#F28B82', '#F6BF26', '#FDD663', '#34A853', '#81C995', '#4285F4', '#8AB4F8', '#A142F4', '#C58AF9', '#F06292', '#E6C9A8', '#BDC1C6'];
    const FOLDER_ICON_SVG = `<path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"></path>`;
    const MORE_VERT_ICON_SVG = `<path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path>`;
    const ADD_TO_FOLDER_ICON = `<path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-1 8h-3v3h-2v-3h-3v-2h3V9h2v3h3v2z"/>`;
    const COLLAPSE_ALL_ICON_TOP = `<path class="arrow-top" d="M7.41 5.41L8.83 4 12 7.17 15.17 4l1.41 1.41L12 10l-4.59-4.59z"/>`;
    const COLLAPSE_ALL_ICON_BOTTOM = `<path class="arrow-bottom" d="M7.41 18.59L8.83 20 12 16.83 15.17 20l1.41-1.41L12 14l-4.59 4.59z"/>`;
    const SYNC_ICON_SVG = `<path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>`;

    const DEFAULT_STATE = { folders: [], activeChatId: null, lastModified: 0 };
    let state = null;
    const DEBUG_STORAGE_KEY = 'geminiOrganizerDebug';
    const THEME_LIGHT_CLASS = 'gf-theme-light';
    let debugEnabled = false;

    function debugLog(...args) { if (debugEnabled) console.log('[Folders][debug]', ...args); }
    function debugWarn(...args) { if (debugEnabled) console.warn('[Folders][debug]', ...args); }

    function hashString(str) {
        let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
        for (let i = 0; i < str.length; i++) {
            const ch = str.charCodeAt(i);
            h1 = Math.imul(h1 ^ ch, 2654435761);
            h2 = Math.imul(h2 ^ ch, 1597334677);
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
        h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
        h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
    }

    let autoScrollFrame = null;
    let isProgrammaticClick = false;
    let lastInteractedChatId = null;
    let folderDropIndicator = null;

    function parseRgbColor(color) {
        if (!color || typeof color !== 'string') return null;
        const rgbMatch = color.match(/^rgba?\(([^)]+)\)$/i);
        if (rgbMatch) {
            const parts = rgbMatch[1].split(',').map(v => parseFloat(v.trim()));
            if (parts.length >= 3 && parts.every(v => Number.isFinite(v))) return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] == null ? 1 : parts[3] };
        }
        const hex = color.trim().replace('#', '');
        if (/^[0-9a-f]{3}$/i.test(hex)) return { r: parseInt(hex[0] + hex[0], 16), g: parseInt(hex[1] + hex[1], 16), b: parseInt(hex[2] + hex[2], 16), a: 1 };
        if (/^[0-9a-f]{6}$/i.test(hex)) return { r: parseInt(hex.slice(0, 2), 16), g: parseInt(hex.slice(2, 4), 16), b: parseInt(hex.slice(4, 6), 16), a: 1 };
        return null;
    }

    function colorLuminance(rgb) {
        if (!rgb) return null;
        return (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
    }

    function getEffectiveBackgroundLuminance(startEl) {
        let el = startEl;
        while (el && el !== document.documentElement) {
            const bg = window.getComputedStyle(el).backgroundColor;
            const rgb = parseRgbColor(bg);
            if (rgb && rgb.a > 0.01) {
                const lum = colorLuminance(rgb);
                if (lum != null) return lum;
            }
            el = el.parentElement;
        }
        const rootBg = window.getComputedStyle(document.documentElement).backgroundColor;
        const rootRgb = parseRgbColor(rootBg);
        return rootRgb ? colorLuminance(rootRgb) : null;
    }

    function isGeminiLightTheme() {
        const htmlTheme = (document.documentElement.getAttribute('data-theme') || '').toLowerCase();
        const bodyTheme = (document.body?.getAttribute('data-theme') || '').toLowerCase();
        const htmlClasses = (document.documentElement.className || '').toLowerCase();
        const bodyClasses = (document.body?.className || '').toLowerCase();
        const themeHint = `${htmlTheme} ${bodyTheme} ${htmlClasses} ${bodyClasses}`.trim();
        if (themeHint.includes('light')) return true;
        if (themeHint.includes('dark')) return false;

        const sidebar = document.querySelector(SELECTORS.sidebar);
        const sidebarLum = sidebar ? getEffectiveBackgroundLuminance(sidebar) : null;
        if (sidebarLum != null) return sidebarLum > 0.62;

        const rootLum = getEffectiveBackgroundLuminance(document.body || document.documentElement);
        if (rootLum != null) return rootLum > 0.62;

        return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
    }

    function applyThemeClass() {
        document.documentElement.classList.toggle(THEME_LIGHT_CLASS, isGeminiLightTheme());
    }

    function observeThemeChanges() {
        if (window.__gfThemeObserverAttached) return;
        window.__gfThemeObserverAttached = true;
        const refreshTheme = () => applyThemeClass();
        const observer = new MutationObserver(refreshTheme);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
        if (document.body) observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] });
        const mediaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
        if (mediaQuery) {
            if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', refreshTheme);
            else if (mediaQuery.addListener) mediaQuery.addListener(refreshTheme);
        }
        refreshTheme();
    }

    function validateStateIntegrity() {
        if (!state || typeof state !== 'object') {
            state = JSON.parse(JSON.stringify(DEFAULT_STATE));
            return true;
        }
        let changed = false;
        if (!Array.isArray(state.folders)) { state.folders = []; changed = true; }

        function sanitizeFolderArray(folders) {
            const cleaned = [];
            folders.forEach((folder) => {
                if (!folder || typeof folder !== 'object') { changed = true; return; }
                if (typeof folder.id !== 'string' || !folder.id.trim()) { folder.id = 'f_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5); changed = true; }
                if (typeof folder.name !== 'string' || !folder.name.trim()) { folder.name = 'Untitled Folder'; changed = true; }
                if (typeof folder.isOpen !== 'boolean') { folder.isOpen = true; changed = true; }
                if (!Array.isArray(folder.chats)) { folder.chats = []; changed = true; }
                if (!Array.isArray(folder.subfolders)) { folder.subfolders = []; changed = true; }

                const validChats = [];
                const seenChatIds = new Set();
                folder.chats.forEach((chat) => {
                    if (!chat || typeof chat !== 'object') { changed = true; return; }
                    if (typeof chat.originalId !== 'string' || !chat.originalId.trim()) { changed = true; return; }
                    if (!chat.originalId.startsWith('chat_')) { chat.originalId = 'chat_' + chat.originalId; changed = true; }
                    chat.title = typeof chat.title === 'string' ? chat.title.trim() : '';
                    if (!chat.title) { chat.title = 'Untitled chat'; changed = true; }
                    if (chat.url != null && typeof chat.url !== 'string') { chat.url = null; changed = true; }
                    if (seenChatIds.has(chat.originalId)) { changed = true; return; }
                    seenChatIds.add(chat.originalId);
                    validChats.push(chat);
                });
                folder.chats = validChats;
                folder.subfolders = sanitizeFolderArray(folder.subfolders);
                cleaned.push(folder);
            });
            return cleaned;
        }

        state.folders = sanitizeFolderArray(state.folders);
        if (state.activeChatId != null && typeof state.activeChatId !== 'string') { state.activeChatId = null; changed = true; }
        if (typeof state.lastModified !== 'number') { state.lastModified = Date.now(); changed = true; }
        return changed;
    }

    function reconcileStateWithDom() {
        if (!state || !Array.isArray(state.folders)) return false;
        const domChats = Array.from(document.querySelectorAll(SELECTORS.chatItem));
        if (!domChats.length) return false;
        const byId = new Map(), byUrlId = new Map(), byTitle = new Map();

        domChats.forEach(chat => {
            if (!chat.id) assignChatId(chat);
            if (chat.id) byId.set(chat.id, chat);
            const anchor = getChatAnchor(chat);
            if (anchor) {
                const href = anchor.getAttribute('href');
                const urlId = getChatIdFromUrl(href);
                if (urlId && !byUrlId.has(urlId)) byUrlId.set(urlId, chat);
            }
            const title = getChatTitle(chat);
            if (title) {
                const list = byTitle.get(title) || [];
                list.push(chat);
                byTitle.set(title, list);
            }
        });

        let changed = false;
        function reconcileFolders(folders) {
            folders.forEach(folder => {
                folder.chats.forEach(chat => {
                    let matchedChat = null;
                    const urlId = getChatIdFromUrl(chat.url || '');
                    if (urlId && byUrlId.has(urlId)) matchedChat = byUrlId.get(urlId);
                    if (!matchedChat && chat.originalId && byId.has(chat.originalId)) matchedChat = byId.get(chat.originalId);
                    if (!matchedChat && chat.title) {
                        const titleMatches = byTitle.get(chat.title) || [];
                        if (titleMatches.length === 1) matchedChat = titleMatches[0];
                    }
                    if (!matchedChat) return;

                    if (!matchedChat.id) assignChatId(matchedChat);
                    if (matchedChat.id && chat.originalId !== matchedChat.id) { chat.originalId = matchedChat.id; changed = true; }

                    const anchor = getChatAnchor(matchedChat);
                    if (anchor) {
                        const href = anchor.getAttribute('href');
                        if (href && chat.url !== href) { chat.url = href; changed = true; }
                    }
                    const domTitle = getChatTitle(matchedChat);
                    if (domTitle && chat.title !== domTitle) { chat.title = domTitle; changed = true; }
                });
                if (folder.subfolders && folder.subfolders.length > 0) reconcileFolders(folder.subfolders);
            });
        }
        reconcileFolders(state.folders);
        return changed;
    }

    // USERSCRIPT ENTRY POINT
    function init() {
        const storedState = GM_getValue('geminiOrganizerState', null);
        state = storedState || JSON.parse(JSON.stringify(DEFAULT_STATE));
        debugEnabled = GM_getValue(DEBUG_STORAGE_KEY, false);
        if (!state.activeChatId) state.activeChatId = null;

        if (validateStateIntegrity()) saveState();
        state.folders = migrateSubfolders(state.folders);
        migrateChatIds(state.folders);
        migrateEncodedChatIds(state.folders);

        observeThemeChanges();
        startPersistentObserver();
        migrateExistingChatUrls();
        if (reconcileStateWithDom()) saveState();
        setupInteractionTracker();
        observeNativeMenu();

        ensureUIExists();
        scanUrlAndSync();
        setTimeout(() => renderActiveState(), 100);
        setTimeout(() => renderActiveState(), 500);
        setTimeout(() => {
            if (reconcileStateWithDom()) { saveState(); refreshFolderUI(); }
        }, 1200);

        setupAutoScroll();
        setupNavigationListener();
    }

    function saveState() {
        if (!state) return;
        state.lastModified = Date.now();
        GM_setValue('geminiOrganizerState', state);
        checkEmptyState();
    }

    // Migration Helpers
    function migrateChatIds(folders) {
        if (!folders) return;
        let changed = false;
        folders.forEach(folder => {
            if (folder.chats) {
                folder.chats.forEach(chat => {
                    if (chat.originalId && !chat.originalId.startsWith('chat_')) { chat.originalId = 'chat_' + chat.originalId; changed = true; }
                });
            }
            if (folder.subfolders) migrateChatIds(folder.subfolders);
        });
        if (changed) {
            if (state.activeChatId && !state.activeChatId.startsWith('chat_')) state.activeChatId = 'chat_' + state.activeChatId;
            saveState();
        }
    }

    function migrateEncodedChatIds(folders) {
        if (!folders) return false;
        let changed = false;
        folders.forEach(folder => {
            if (folder.chats) {
                folder.chats.forEach(chat => {
                    if (chat.originalId && chat.originalId.startsWith('chat_') && chat.originalId.includes('%') && !chat.originalId.startsWith('chat_t_')) {
                        const encodedPart = chat.originalId.substring(5);
                        try {
                            const decoded = decodeURIComponent(encodedPart);
                            if (/[^\x00-\x7F]/.test(decoded)) { chat.originalId = 'chat_t_' + hashString(decoded); changed = true; }
                        } catch (e) { }
                    }
                });
            }
            if (folder.subfolders && migrateEncodedChatIds(folder.subfolders)) changed = true;
        });
        if (changed) saveState();
        return changed;
    }

    function migrateSubfolders(folders) {
        if (!folders) return [];
        folders.forEach(folder => {
            if (!folder.subfolders) folder.subfolders = [];
            migrateSubfolders(folder.subfolders);
        });
        return folders;
    }

    // Folder Tree Helpers
    function findFolderById(folderId, folders = state.folders) {
        for (const folder of folders) {
            if (folder.id === folderId) return folder;
            if (folder.subfolders && folder.subfolders.length > 0) {
                const found = findFolderById(folderId, folder.subfolders);
                if (found) return found;
            }
        }
        return null;
    }

    function getAllDescendantIds(folder) {
        let ids = [folder.id];
        if (folder.subfolders) folder.subfolders.forEach(sub => { ids = ids.concat(getAllDescendantIds(sub)); });
        return ids;
    }

    function removeFolderFromParent(folderId) {
        const rootIndex = state.folders.findIndex(f => f.id === folderId);
        if (rootIndex !== -1) return state.folders.splice(rootIndex, 1)[0];
        function removeFromNested(folders) {
            for (const folder of folders) {
                if (folder.subfolders) {
                    const idx = folder.subfolders.findIndex(f => f.id === folderId);
                    if (idx !== -1) return folder.subfolders.splice(idx, 1)[0];
                    const found = removeFromNested(folder.subfolders);
                    if (found) return found;
                }
            }
            return null;
        }
        return removeFromNested(state.folders);
    }

    function setupInteractionTracker() {
        document.addEventListener('mousedown', handleInteraction, true);
        document.addEventListener('click', handleInteraction, true);
        function handleInteraction(e) {
            const chatItem = e.target.closest(SELECTORS.chatItem) || e.target.closest('[data-test-id="conversation"]');
            if (chatItem) { assignChatId(chatItem); lastInteractedChatId = chatItem.id; }
        }
    }

    function assignChatId(chatItem) {
        if (chatItem.id && chatItem.id.startsWith('chat_')) return;
        const anchor = getChatAnchor(chatItem);
        if (anchor) {
            const urlId = getChatIdFromUrl(anchor.getAttribute('href'));
            if (urlId) { chatItem.id = 'chat_' + urlId; return; }
        }
        const title = getChatTitle(chatItem);
        if (title) {
            chatItem.id = /^[\x20-\x7E]*$/.test(title) ? 'chat_' + encodeURIComponent(title) : 'chat_t_' + hashString(title);
        } else {
            chatItem.id = 'chat_unknown_' + Math.random().toString(36).substr(2, 5);
        }
    }

    // Native Menu Injection
    function observeNativeMenu() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType !== 1) return;
                    let menuContent = (node.classList && node.classList.contains('mat-mdc-menu-content')) ? node : (node.querySelector ? node.querySelector('.mat-mdc-menu-content') : null);
                    if (!menuContent && node.classList && node.classList.contains('cdk-overlay-pane')) menuContent = node.querySelector('.mat-mdc-menu-content');
                    if (menuContent && !menuContent.classList.contains('gemini-menu-injected')) {
                        const hasDeleteOrPin = menuContent.querySelector('button[data-test-id="delete-button"]') || menuContent.querySelector('button[data-test-id="pin-button"]');
                        if (hasDeleteOrPin) {
                            menuContent.classList.add('gemini-menu-injected');
                            injectMenuItem(menuContent, findContextChatId(menuContent));
                        }
                    }
                });
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    function findContextChatId(menuContainer) {
        if (lastInteractedChatId) return lastInteractedChatId;
        return state.activeChatId;
    }

    function injectMenuItem(menuContainer, chatId) {
        if (menuContainer.querySelector('.gemini-folder-menu-item')) return;
        let finalChatId = chatId || lastInteractedChatId || state.activeChatId;
        const button = document.createElement('button');
        button.className = 'mat-mdc-menu-item mat-focus-indicator gemini-folder-menu-item';
        button.setAttribute('role', 'menuitem');
        button.dataset.targetChatId = finalChatId || '';
        const iconSvg = createSVGElement(ADD_TO_FOLDER_ICON);
        iconSvg.style.cssText = 'width:20px;height:20px;fill:currentColor;margin-right:12px;flex-shrink:0;';
        button.innerHTML = `<span class="mat-mdc-menu-item-text" style="display:flex;align-items:center;width:100%;"><span class="gemini-folder-icon-wrapper" style="display:flex;align-items:center;margin-right:12px;"></span><span class="gds-body-m">Move to folder</span></span><div matripple="" class="mat-ripple mat-mdc-menu-ripple"></div>`;
        button.querySelector('.gemini-folder-icon-wrapper').appendChild(iconSvg);

        button.onclick = (e) => {
            e.preventDefault(); e.stopPropagation();
            let targetChatId = button.dataset.targetChatId || lastInteractedChatId || state.activeChatId;
            if (!targetChatId) { alert('Could not identify the chat.'); return; }
            const backdrop = document.querySelector('.cdk-overlay-backdrop');
            if (backdrop) backdrop.click(); else document.body.click();
            showFolderSelector(targetChatId);
        };
        const deleteBtn = menuContainer.querySelector('button[data-test-id="delete-button"]');
        if (deleteBtn) menuContainer.insertBefore(button, deleteBtn); else menuContainer.appendChild(button);
    }

    function showFolderSelector(chatId) {
        if (state.folders.length === 0) { alert('Create a folder first!'); return; }
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        function buildFolderHtml(folders, depth = 0) {
            let html = '';
            folders.forEach(folder => {
                html += `<div class="folder-selector-item" data-folder-id="${folder.id}" style="padding-left:${16 + depth * 16}px;"><div class="folder-icon-preview" style="color:${folder.color || '#afb2b0'}">${createSVGElement(FOLDER_ICON_SVG).outerHTML}</div><span>${folder.name}</span></div>`;
                if (folder.subfolders && folder.subfolders.length > 0) html += buildFolderHtml(folder.subfolders, depth + 1);
            });
            return html;
        }
        overlay.innerHTML = `<div class="modal-container"><h3 class="modal-title">Move to Folder</h3><div class="folder-selector-list">${buildFolderHtml(state.folders)}</div><div class="modal-actions"><button class="modal-btn cancel">Cancel</button></div></div>`;
        const close = () => { overlay.style.opacity = '0'; setTimeout(() => overlay.remove(), 150); };
        overlay.querySelector('.modal-btn.cancel').onclick = close;
        overlay.onclick = (e) => { if (e.target === overlay) close(); };
        overlay.querySelectorAll('.folder-selector-item').forEach(item => {
            item.onclick = (e) => {
                e.stopPropagation();
                const folderId = item.dataset.folderId;
                const folderDOM = document.querySelector(`.folder-item[data-folder-id="${folderId}"]`);
                close();
                if (folderDOM) setTimeout(() => moveChatToFolder(chatId, folderId, folderDOM), 0);
            };
        });
        document.body.appendChild(overlay);
    }

    // Export/Import System (Replaces Chrome Sync)
    function exportStateToCode() {
        const exportData = { folders: state.folders, version: '2.14', exportedAt: Date.now() };
        return btoa(unescape(encodeURIComponent(JSON.stringify(exportData))));
    }

    function importStateFromCode(code) {
        try {
            const json = decodeURIComponent(escape(atob(code.trim())));
            const importData = JSON.parse(json);
            if (!importData.folders || !Array.isArray(importData.folders)) throw new Error('Invalid data format');
            return importData;
        } catch (e) { return null; }
    }

    function showSyncModal() {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        const code = exportStateToCode();
        let folderCount = state.folders.length, chatCount = 0;
        function countChats(folders) { folders.forEach(f => { chatCount += (f.chats ? f.chats.length : 0); if (f.subfolders) countChats(f.subfolders); }); }
        countChats(state.folders);

        overlay.innerHTML = `<div class="modal-container" style="width:420px;">
            <h3 class="modal-title">Userscript Export/Import</h3>
            <p class="modal-text" style="margin-bottom:12px;">Transfer your folder structure between devices.</p>
            <div class="sync-section">
                <div class="sync-section-header">Export</div>
                <div class="sync-stats">${folderCount} folder(s), ${chatCount} chat(s)</div>
                <textarea class="sync-textarea" id="export-code" readonly>${code}</textarea>
                <button class="modal-btn confirm sync-copy-btn" id="copy-export-btn">Copy to clipboard</button>
            </div>
            <div class="sync-divider"></div>
            <div class="sync-section">
                <div class="sync-section-header">Import</div>
                <textarea class="sync-textarea" id="import-code" placeholder="Paste your code here..."></textarea>
                <div class="sync-import-actions">
                    <button class="modal-btn confirm sync-import-btn" id="import-replace-btn">Replace all</button>
                    <button class="modal-btn cancel sync-import-btn" id="import-merge-btn" style="color:#81C995;border:1px solid #81C995;">Merge</button>
                </div>
            </div>
            <div class="modal-actions" style="margin-top:16px;">
                <button class="modal-btn cancel" id="sync-close-btn">Close</button>
            </div></div>`;
        const close = () => { overlay.style.opacity = '0'; setTimeout(() => overlay.remove(), 150); };
        document.body.appendChild(overlay);

        overlay.querySelector('#sync-close-btn').onclick = close;
        overlay.onclick = (e) => { if (e.target === overlay) close(); };
        overlay.querySelector('#copy-export-btn').onclick = () => {
            const textarea = overlay.querySelector('#export-code');
            textarea.select();
            navigator.clipboard.writeText(textarea.value).then(() => {
                const btn = overlay.querySelector('#copy-export-btn');
                btn.textContent = 'Copied!'; btn.style.backgroundColor = '#81C995';
                setTimeout(() => { btn.textContent = 'Copy to clipboard'; btn.style.backgroundColor = ''; }, 2000);
            });
        };

        overlay.querySelector('#import-replace-btn').onclick = () => {
            const importCode = overlay.querySelector('#import-code').value;
            if (!importCode.trim()) { alert('Please paste a code first.'); return; }
            const importData = importStateFromCode(importCode);
            if (!importData) { alert('Invalid code.'); return; }
            if (!confirm(`This will replace all current folders. Continue?`)) return;
            state.folders = migrateSubfolders(importData.folders);
            migrateChatIds(state.folders);
            saveState(); refreshFolderUI(); close();
        };

        overlay.querySelector('#import-merge-btn').onclick = () => {
            const importCode = overlay.querySelector('#import-code').value;
            if (!importCode.trim()) return;
            const importData = importStateFromCode(importCode);
            if (!importData) return;
            const existingNames = new Set(state.folders.map(f => f.name.toLowerCase()));
            let added = 0;
            importData.folders.forEach(f => {
                f = migrateSubfolders([f])[0];
                if (existingNames.has(f.name.toLowerCase())) f.name = f.name + ' (imported)';
                f.id = 'f_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
                state.folders.push(f); added++;
            });
            migrateChatIds(state.folders);
            saveState(); refreshFolderUI();
            alert(`Merged ${added} folder(s).`);
            close();
        };
    }

    function renderActiveState() {
        document.querySelectorAll('.cloned-chat-item.active').forEach(el => {
            if (el.dataset.cloneId !== state.activeChatId) el.classList.remove('active');
        });
        if (state.activeChatId) {
            let target = null;
            document.querySelectorAll('.cloned-chat-item').forEach(el => {
                if (el.dataset.cloneId === state.activeChatId) target = el;
            });
            if (target && !target.classList.contains('active')) target.classList.add('active');
        }
    }

    function scanUrlAndSync() {
        const currentUrlId = getChatIdFromUrl(window.location.href);
        if (!currentUrlId) {
            if (state.activeChatId !== null) { state.activeChatId = null; saveState(); renderActiveState(); }
            return;
        }

        function findChatInFoldersByUrl(folders, urlId) {
            for (const folder of folders) {
                for (const chat of folder.chats) {
                    const chatUrlId = chat.url ? getChatIdFromUrl(chat.url) : null;
                    if (chatUrlId === urlId) return chat.originalId;
                    if (chat.originalId === urlId || chat.originalId === 'chat_' + urlId || chat.originalId.endsWith('_' + urlId)) return chat.originalId;
                }
                if (folder.subfolders && folder.subfolders.length > 0) {
                    const found = findChatInFoldersByUrl(folder.subfolders, urlId);
                    if (found) return found;
                }
            }
            return null;
        }

        function updateChatUrlInFolders(folders, originalId, newUrl) {
            for (const folder of folders) {
                for (const chat of folder.chats) {
                    if (chat.originalId === originalId) {
                        if (!chat.url || chat.url !== newUrl) { chat.url = newUrl; return true; }
                        return false;
                    }
                }
                if (folder.subfolders && folder.subfolders.length > 0) {
                    if (updateChatUrlInFolders(folder.subfolders, originalId, newUrl)) return true;
                }
            }
            return false;
        }

        const folderChatId = findChatInFoldersByUrl(state.folders, currentUrlId);
        if (folderChatId) {
            if (state.activeChatId !== folderChatId) { state.activeChatId = folderChatId; saveState(); }
            renderActiveState();
            return;
        }
    }

    function navigateToChat(url, options = {}) {
        if (!url) return false;
        const allowHardReload = options.allowHardReload === true;
        let targetUrl;
        try { targetUrl = new URL(url, window.location.origin); } catch (e) {
            if (allowHardReload) { window.location.href = url; return true; }
            return false;
        }
        const path = targetUrl.pathname + targetUrl.search + targetUrl.hash;
        const current = window.location.pathname + window.location.search + window.location.hash;
        if (targetUrl.origin !== window.location.origin) {
            if (allowHardReload) { window.location.href = targetUrl.href; return true; }
            return false;
        }
        if (current === path) return true;

        if (targetUrl.pathname.startsWith('/app/')) {
            const targetId = getChatIdFromUrl(path);
            if (targetId) {
                for (const chat of document.querySelectorAll(SELECTORS.chatItem)) {
                    const anchor = getChatAnchor(chat);
                    if (!anchor) continue;
                    const href = anchor.getAttribute('href');
                    if (getChatIdFromUrl(href) === targetId) {
                        isProgrammaticClick = true;
                        anchor.click();
                        setTimeout(() => { isProgrammaticClick = false; }, 60);
                        return true;
                    }
                }
            }
            if (allowHardReload) { window.location.assign(path); return true; }
            return false;
        }
        try {
            history.pushState({}, '', path);
            window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
            return true;
        } catch (e) {
            if (allowHardReload) { window.location.href = targetUrl.href; return true; }
            return false;
        }
    }

    function startPersistentObserver() {
        const bodyObserver = new MutationObserver(() => {
            ensureUIExists(); forceHideOriginals(); renderActiveState();
        });
        bodyObserver.observe(document.body, { childList: true, subtree: true });
        setInterval(() => { ensureUIExists(); forceHideOriginals(); scanUrlAndSync(); }, 500);
    }

    function setupNavigationListener() {
        let lastUrl = window.location.href;
        const navObserver = new MutationObserver(() => {
            const url = window.location.href;
            if (url !== lastUrl) { lastUrl = url; scanUrlAndSync(); }
        });
        navObserver.observe(document, { subtree: true, childList: true });
        window.addEventListener('popstate', () => { setTimeout(() => scanUrlAndSync(), 50); });
    }

    function getChatIdFromUrl(url) {
        try {
            if (!url) return null;
            const match = url.match(/\/app\/([a-zA-Z0-9\-_]+)/);
            return match ? match[1] : null;
        } catch (e) { return null; }
    }

    function getChatAnchor(chatItem) {
        if (!chatItem || chatItem.nodeType !== 1) return null;
        if (chatItem.matches && chatItem.matches('a[href]')) return chatItem;
        return chatItem.querySelector('a[href]');
    }

    function getChatTitle(chatItem) {
        if (!chatItem || chatItem.nodeType !== 1) return '';
        const candidates = [ SELECTORS.titleText, '.conversation-title', '[data-test-id="conversation-title"]', '.conversation-title-text', '.chat-title', 'h3', 'span' ];
        for (const sel of candidates) {
            const titleEl = chatItem.querySelector(sel);
            if (!titleEl) continue;
            const text = (titleEl.textContent || titleEl.innerText || '').trim();
            if (text) return text;
        }
        return '';
    }

    function forceHideOriginals() {
        if (!state) return;
        const hiddenIds = new Set();
        const hiddenUrls = new Set();
        const chatsNeedingUrls = new Map();
        function collectChats(folders) {
            folders.forEach(f => {
                f.chats.forEach(c => {
                    hiddenIds.add(c.originalId);
                    if (c.url) {
                        const urlId = getChatIdFromUrl(c.url);
                        if (urlId) hiddenUrls.add(urlId);
                    } else { chatsNeedingUrls.set(c.originalId, c); }
                });
                if (f.subfolders) collectChats(f.subfolders);
            });
        }
        collectChats(state.folders);
        if (hiddenIds.size === 0 && hiddenUrls.size === 0) return;

        let urlsUpdated = false;
        document.querySelectorAll(SELECTORS.chatItem).forEach(chat => {
            if (!chat.id) assignChatId(chat);
            let shouldHide = hiddenIds.has(chat.id);
            if (!shouldHide) {
                const anchor = getChatAnchor(chat);
                if (anchor) {
                    const urlId = getChatIdFromUrl(anchor.getAttribute('href'));
                    if (urlId && hiddenUrls.has(urlId)) shouldHide = true;
                }
            }
            if (shouldHide) {
                if (chatsNeedingUrls.has(chat.id)) {
                    const anchor = getChatAnchor(chat);
                    if (anchor) {
                        const url = anchor.getAttribute('href');
                        if (url) {
                            const chatData = chatsNeedingUrls.get(chat.id);
                            chatData.url = url; urlsUpdated = true;
                            const clone = document.querySelector(`.cloned-chat-item[data-clone-id="${chat.id}"]`);
                            if (clone) clone.dataset.chatUrl = url;
                        }
                    }
                }
                chat.style.setProperty('display', 'none', 'important');
            }
        });
        if (urlsUpdated) saveState();
    }

    function migrateExistingChatUrls() {
        if (!state || !state.folders) return;
        let urlsUpdated = false;
        const allChats = document.querySelectorAll(SELECTORS.chatItem);
        const chatsByTitle = new Map();
        const chatsById = new Map();
        allChats.forEach(chat => {
            if (!chat.id) assignChatId(chat);
            chatsById.set(chat.id, chat);
            const title = getChatTitle(chat);
            if (title) {
                const list = chatsByTitle.get(title) || [];
                list.push(chat);
                chatsByTitle.set(title, list);
            }
        });
        function migrateFolderChats(folders) {
            folders.forEach(folder => {
                folder.chats.forEach(chatData => {
                    if (!chatData.url) {
                        let chatElement = chatsById.get(chatData.originalId);
                        if (!chatElement && chatData.title) {
                            const titleMatches = chatsByTitle.get(chatData.title) || [];
                            if (titleMatches.length === 1) chatElement = titleMatches[0];
                        }
                        if (chatElement) {
                            const anchor = getChatAnchor(chatElement);
                            if (anchor) {
                                const url = anchor.getAttribute('href');
                                if (url) {
                                    chatData.url = url; urlsUpdated = true;
                                    const clone = document.querySelector(`.cloned-chat-item[data-clone-id="${chatData.originalId}"]`);
                                    if (clone) clone.dataset.chatUrl = url;
                                }
                            }
                        }
                    }
                });
                if (folder.subfolders) migrateFolderChats(folder.subfolders);
            });
        }
        migrateFolderChats(state.folders);
        if (urlsUpdated) saveState();
    }

    function ensureUIExists() {
        if (document.getElementById('gemini-folder-container')) {
            const sidebar = document.querySelector(SELECTORS.sidebar);
            if (sidebar) { setupDraggableChats(sidebar); setupNativeClickDelegation(sidebar); }
            return;
        }

        const sidebar = document.querySelector(SELECTORS.sidebar);
        if (!sidebar) return;
        const recentTitle = sidebar.querySelector(SELECTORS.recentTitleContainer);
        if (recentTitle) {
            createFolderUI(recentTitle.parentNode, recentTitle);
        } else {
            const firstChild = sidebar.firstElementChild;
            if (firstChild) { createFolderUI(sidebar, firstChild); }
            else { createFolderUI(sidebar, null); }
        }

        setupDraggableChats(sidebar);
        setupNativeClickDelegation(sidebar);
    }

    function setupNativeClickDelegation(sidebar) {
        if (sidebar.dataset.nativeListenerAttached === 'true') return;
        sidebar.addEventListener('click', (e) => {
            if (isProgrammaticClick) return;
            if (!e.target.closest('#gemini-folder-container')) {
                const clickedChat = e.target.closest(SELECTORS.chatItem);
                if (clickedChat && state.activeChatId !== null) {
                    state.activeChatId = null; saveState(); renderActiveState();
                }
            }
        });
        sidebar.dataset.nativeListenerAttached = 'true';
    }

    function createSVGElement(pathData) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.innerHTML = pathData;
        return svg;
    }

    function checkEmptyState() {
        const msg = document.getElementById('empty-folders-msg');
        if (msg) {
            if (state.folders.length === 0) msg.classList.add('visible');
            else msg.classList.remove('visible');
        }
    }

    function createFolderUI(parent, sibling) {
        const container = document.createElement('div');
        container.id = 'gemini-folder-container';
        const header = document.createElement('div');
        header.className = 'folder-section-title';
        const titleSpan = document.createElement('span');
        titleSpan.textContent = 'Folders';

        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'folder-header-buttons';

        const collapseBtn = document.createElement('button');
        collapseBtn.className = 'collapse-all-btn';
        const collapseSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        collapseSvg.setAttribute('viewBox', '0 0 24 24');
        collapseSvg.innerHTML = COLLAPSE_ALL_ICON_TOP + COLLAPSE_ALL_ICON_BOTTOM;
        collapseBtn.appendChild(collapseSvg);
        collapseBtn.onclick = () => toggleAllFolders();
        const anyOpen = state.folders.some(f => f.isOpen);
        collapseBtn.title = anyOpen ? 'Collapse all folders' : 'Expand all folders';
        if (!anyOpen) collapseBtn.classList.add('expand-mode');

        const addBtn = document.createElement('button');
        addBtn.className = 'add-folder-btn';
        addBtn.title = 'New Folder';
        addBtn.textContent = '+';
        addBtn.onclick = () => addNewFolder();

        const syncBtn = document.createElement('button');
        syncBtn.className = 'collapse-all-btn';
        syncBtn.title = 'Export & Import';
        const syncSvg = createSVGElement(SYNC_ICON_SVG);
        syncSvg.style.cssText = 'width:16px;height:16px;fill:currentColor;';
        syncBtn.appendChild(syncSvg);
        syncBtn.onclick = () => showSyncModal();

        buttonsContainer.append(syncBtn, collapseBtn, addBtn);
        header.append(titleSpan, buttonsContainer);
        container.appendChild(header);

        const folderList = document.createElement('div');
        folderList.id = 'folder-list-root';
        container.appendChild(folderList);
        const emptyMsg = document.createElement('div');
        emptyMsg.id = 'empty-folders-msg';
        emptyMsg.className = 'no-folders-msg';
        emptyMsg.textContent = 'No folders created yet.';
        if (state.folders.length === 0) emptyMsg.classList.add('visible');
        container.appendChild(emptyMsg);

        state.folders.forEach(folder => folderList.appendChild(renderSingleFolder(folder)));

        if (sibling) parent.insertBefore(container, sibling);
        else parent.appendChild(container);

        setupFolderReordering();
    }

    function renderSingleFolder(folder, depth = 0) {
        const el = document.createElement('div');
        el.className = 'folder-item' + (folder.isOpen ? ' open' : '');
        el.dataset.folderId = folder.id;
        el.dataset.folderDepth = depth;
        const folderColor = folder.color || '#afb2b0';
        const initialCount = folder.chats ? folder.chats.length : 0;
        const subfolderCount = folder.subfolders ? folder.subfolders.length : 0;

        const header = document.createElement('div');
        header.className = 'folder-header';
        header.style.paddingLeft = (12 + depth * 16) + 'px';

        const arrow = document.createElement('span'); arrow.className = 'arrow-icon';
        arrow.textContent = '▶';
        const iconSpan = document.createElement('span'); iconSpan.className = 'folder-icon'; iconSpan.style.color = folderColor; iconSpan.appendChild(createSVGElement(FOLDER_ICON_SVG));
        const nameSpan = document.createElement('span');
        nameSpan.className = 'folder-name'; nameSpan.style.flexGrow = '1'; nameSpan.style.marginLeft = '8px'; nameSpan.textContent = folder.name;
        const countSpan = document.createElement('span'); countSpan.className = 'count-badge';
        countSpan.style.cssText = 'font-size:10px;opacity:0.5;margin-right:8px;'; countSpan.textContent = subfolderCount > 0 ? `${initialCount}+${subfolderCount}` : initialCount;
        const menuBtn = document.createElement('span');
        menuBtn.className = 'folder-menu-btn'; menuBtn.appendChild(createSVGElement(MORE_VERT_ICON_SVG));

        header.append(arrow, iconSpan, nameSpan, countSpan, menuBtn);
        el.appendChild(header);

        const content = document.createElement('div');
        content.className = 'folder-content';
        el.appendChild(content);
        if (folder.subfolders && folder.subfolders.length > 0)
            folder.subfolders.forEach(sub => content.appendChild(renderSingleFolder(sub, depth + 1)));
        if (folder.chats && folder.chats.length > 0)
            folder.chats.forEach(savedChat => createVisualClone(savedChat.originalId, savedChat.title, savedChat.url || null, content, folder.id, false, depth));
        header.onclick = (e) => {
            e.stopPropagation();
            if (e.target.closest('.folder-menu-btn')) return;
            folder.isOpen = !folder.isOpen;
            el.classList.toggle('open');
            updateCollapseButtonState();
            saveState();
        };
        menuBtn.onclick = (e) => { e.stopPropagation(); showFolderMenu(folder, el, menuBtn, depth); };
        header.setAttribute('draggable', 'true');
        header.addEventListener('dragstart', (e) => {
            e.stopPropagation();
            state.draggedFolderId = folder.id;
            el.classList.add('dragging-folder');
            e.dataTransfer.effectAllowed = 'move';
        });
        header.addEventListener('dragend', () => { el.classList.remove('dragging-folder'); state.draggedFolderId = null; });

        header.addEventListener('dragover', (e) => {
            e.preventDefault();
            if (state.draggedFolderId) {
                const draggedFolder = findFolderById(state.draggedFolderId);
                if (draggedFolder && getAllDescendantIds(draggedFolder).includes(folder.id)) return;
                const rect = header.getBoundingClientRect();
                const heightPercent = (e.clientY - rect.top) / rect.height;
                if (heightPercent >= 0.3 && heightPercent <= 0.7) el.classList.add('drag-over');
                else el.classList.remove('drag-over');
                return;
            }
            el.classList.add('drag-over');
        });
        header.addEventListener('dragleave', (e) => {
            if (!header.contains(e.relatedTarget)) el.classList.remove('drag-over');
        });
        header.addEventListener('drop', (e) => {
            const wasInNestZone = el.classList.contains('drag-over');
            el.classList.remove('drag-over');
            if (state.draggedFolderId && state.draggedFolderId !== folder.id) {
                if (!wasInNestZone) return;
                e.preventDefault(); e.stopPropagation();
                const draggedFolder = findFolderById(state.draggedFolderId);
                if (draggedFolder && !getAllDescendantIds(draggedFolder).includes(folder.id))
                    moveFolderToFolder(state.draggedFolderId, folder.id);
                return;
            }
            e.preventDefault(); e.stopPropagation();
            if (state.draggedChatId) moveChatToFolder(state.draggedChatId, folder.id, el, false);
        });
        return el;
    }

    function moveFolderToFolder(sourceFolderId, targetFolderId) {
        const sourceFolder = removeFolderFromParent(sourceFolderId);
        if (!sourceFolder) return;
        const targetFolder = findFolderById(targetFolderId);
        if (!targetFolder) { state.folders.push(sourceFolder); saveState(); refreshFolderUI(); return; }
        if (!targetFolder.subfolders) targetFolder.subfolders = [];
        targetFolder.subfolders.unshift(sourceFolder);
        targetFolder.isOpen = true;
        saveState(); refreshFolderUI();
    }

    function refreshFolderUI() {
        const folderList = document.getElementById('folder-list-root');
        if (!folderList) return;
        folderList.innerHTML = '';
        state.folders.forEach(folder => folderList.appendChild(renderSingleFolder(folder, 0)));
        setupFolderReordering();
        updateCollapseButtonState();
        forceHideOriginals();
        renderActiveState();
    }

    function reorderFolder(folderId, newIndex) {
        const currentIndex = state.folders.findIndex(f => f.id === folderId);
        if (currentIndex === -1 || currentIndex === newIndex) return;
        const [folder] = state.folders.splice(currentIndex, 1);
        const adjustedIndex = newIndex > currentIndex ? newIndex - 1 : newIndex;
        state.folders.splice(adjustedIndex, 0, folder);
        saveState(); refreshFolderUI();
    }

    function setupFolderReordering() {
        const folderList = document.getElementById('folder-list-root');
        if (!folderList || folderList.dataset.reorderReady === 'true') return;
        let targetIndex = -1;

        function getDropIndicator() {
            if (!folderDropIndicator) {
                folderDropIndicator = document.createElement('div');
                folderDropIndicator.className = 'folder-drop-indicator';
            }
            return folderDropIndicator;
        }
        function removeDropIndicator() {
            if (folderDropIndicator && folderDropIndicator.parentNode) folderDropIndicator.remove();
            targetIndex = -1;
        }
        document.addEventListener('dragend', () => removeDropIndicator());
        folderList.addEventListener('dragover', (e) => {
            if (!state.draggedFolderId) return;
            if (state.folders.findIndex(f => f.id === state.draggedFolderId) === -1) return;
            e.preventDefault();
            const indicator = getDropIndicator();
            const folderItems = Array.from(folderList.querySelectorAll(':scope > .folder-item'));
            if (!folderItems.length) { removeDropIndicator(); return; }
            let insertBefore = null;
            targetIndex = folderItems.length;
            const mouseY = e.clientY;
            for (let i = 0; i < folderItems.length; i++) {
                const rect = folderItems[i].getBoundingClientRect();
                if ((i === 0 && mouseY < rect.top + rect.height * 0.5) || mouseY < rect.top + rect.height * 0.5) {
                    insertBefore = folderItems[i]; targetIndex = i; break;
                }
            }
            const draggedFolderIndex = state.folders.findIndex(f => f.id === state.draggedFolderId);
            if (targetIndex === draggedFolderIndex || targetIndex === draggedFolderIndex + 1) { removeDropIndicator(); return; }
            if (insertBefore) folderList.insertBefore(indicator, insertBefore);
            else folderList.appendChild(indicator);
        });
        folderList.addEventListener('dragleave', (e) => { if (!folderList.contains(e.relatedTarget)) removeDropIndicator(); });
        folderList.addEventListener('drop', (e) => {
            if (!state.draggedFolderId) { removeDropIndicator(); return; }
            const draggedFolderIndex = state.folders.findIndex(f => f.id === state.draggedFolderId);
            if (draggedFolderIndex === -1) { removeDropIndicator(); return; }
            e.preventDefault();
            if (targetIndex !== -1 && targetIndex !== draggedFolderIndex && targetIndex !== draggedFolderIndex + 1)
                reorderFolder(state.draggedFolderId, targetIndex);
            removeDropIndicator();
        });
        folderList.dataset.reorderReady = 'true';
    }

    function createVisualClone(originalId, title, url, container, folderId, prepend = false, depth = 0) {
        if (container.querySelector(`[data-clone-id="${originalId}"]`)) return;
        const clone = document.createElement('div');
        clone.className = 'cloned-chat-item';
        clone.dataset.cloneId = originalId;
        if (url) clone.dataset.chatUrl = url;
        clone.setAttribute('draggable', 'true');
        clone.style.marginLeft = (25 + depth * 16) + 'px';
        if (state.activeChatId === originalId) clone.classList.add('active');
        const safeTitle = (typeof title === 'string' && title.trim()) ? title.trim() : 'Untitled chat';

        const titleSpan = document.createElement('span');
        titleSpan.className = 'cloned-chat-title';
        titleSpan.title = safeTitle;
        titleSpan.textContent = safeTitle;

        const removeBtn = document.createElement('span');
        removeBtn.className = 'remove-chat-btn';
        removeBtn.title = 'Remove from folder';
        removeBtn.textContent = '×';
        clone.append(titleSpan, removeBtn);
        const doNavigate = (e) => {
            e.preventDefault(); e.stopPropagation();
            setActiveChat(clone, originalId, url, true);
        };
        titleSpan.onclick = doNavigate;
        clone.onclick = (e) => { if (!e.target.closest('.remove-chat-btn')) doNavigate(e); };
        removeBtn.onclick = (e) => { e.stopPropagation(); removeChatFromFolder(originalId, folderId, clone); };

        clone.addEventListener('dragstart', (e) => {
            state.draggedChatId = originalId;
            e.dataTransfer.effectAllowed = 'move';
            clone.style.opacity = '0.5';
        });
        clone.addEventListener('dragend', () => { clone.style.opacity = '1'; state.draggedChatId = null; });

        if (prepend && container.firstChild) container.insertBefore(clone, container.firstChild);
        else container.appendChild(clone);
    }

    async function findChatByScrolling(originalId, chatTitle) {
        function findScrollableContainer() {
            const anyChat = document.querySelector('[data-test-id="conversation"]');
            if (!anyChat) return null;
            let current = anyChat.parentElement;
            while (current && current !== document.body && current !== document.documentElement) {
                if (current.scrollHeight > current.clientHeight + 10) {
                    const oldScroll = current.scrollTop;
                    current.scrollTop = oldScroll + 10;
                    const scrolled = current.scrollTop !== oldScroll;
                    current.scrollTop = oldScroll;
                    if (scrolled) return current;
                }
                current = current.parentElement;
            }
            return null;
        }

        const overlay = document.createElement('div');
        overlay.className = 'gemini-search-overlay';
        overlay.innerHTML = '<div class="search-spinner"></div><div class="search-text">Loading chat…</div>';
        document.body.appendChild(overlay);

        const scrollContainer = findScrollableContainer();
        if (!scrollContainer) { overlay.remove(); return null; }

        const originalScrollTop = scrollContainer.scrollTop;
        scrollContainer.scrollTop = 0;
        await new Promise(r => setTimeout(r, 200));
        let attempts = 0, lastChatCount = 0, noNewChatsCount = 0;
        while (attempts < 300) {
            let chat = document.getElementById(originalId);
            if (!chat && chatTitle) {
                for (const c of document.querySelectorAll(SELECTORS.chatItem)) {
                    if (getChatTitle(c) === chatTitle) { chat = c; break; }
                }
            }
            if (chat) {
                const anchor = getChatAnchor(chat);
                if (anchor) {
                    const url = anchor.getAttribute('href');
                    if (url) {
                        if (!chat.id) assignChatId(chat);
                        scrollContainer.scrollTop = originalScrollTop;
                        overlay.remove();
                        return { url, chatId: chat.id };
                    }
                }
                scrollContainer.scrollTop = originalScrollTop;
                overlay.remove();
                return { element: chat, chatId: chat.id };
            }
            const currentChatCount = document.querySelectorAll(SELECTORS.chatItem).length;
            const prevScrollTop = scrollContainer.scrollTop;
            scrollContainer.scrollTop += 500;
            await new Promise(r => setTimeout(r, 100));
            if (currentChatCount === lastChatCount && scrollContainer.scrollTop === prevScrollTop) {
                if (++noNewChatsCount > 10) break;
            } else { noNewChatsCount = 0; }
            lastChatCount = currentChatCount;
            attempts++;
        }
        scrollContainer.scrollTop = originalScrollTop;
        overlay.remove();
        return null;
    }

    function setActiveChat(cloneElement, originalId, chatUrl, shouldNavigate = true) {
        state.activeChatId = originalId;
        saveState();
        renderActiveState();
        if (!shouldNavigate) return;

        const resolveUrl = () => {
            if (chatUrl) return chatUrl;
            if (cloneElement && cloneElement.dataset.chatUrl) return cloneElement.dataset.chatUrl;
            let found = null;
            function searchInFolders(folders) {
                for (const folder of folders) {
                    const chat = folder.chats.find(c => c.originalId === originalId);
                    if (chat && chat.url) { found = chat.url; return true; }
                    if (folder.subfolders && folder.subfolders.length > 0 && searchInFolders(folder.subfolders)) return true;
                }
                return false;
            }
            searchInFolders(state.folders);
            return found;
        };

        const resolvedUrl = resolveUrl();
        if (resolvedUrl && navigateToChat(resolvedUrl)) return;

        let chatTitle = null;
        function getTitle(folders) {
            for (const folder of folders) {
                const chat = folder.chats.find(c => c.originalId === originalId);
                if (chat) { chatTitle = chat.title; return true; }
                if (folder.subfolders && getTitle(folder.subfolders)) return true;
            }
            return false;
        }
        getTitle(state.folders);

        let original = document.getElementById(originalId);
        if (!original && chatTitle) {
            for (const chat of document.querySelectorAll(SELECTORS.chatItem)) {
                if (getChatTitle(chat) === chatTitle) { original = chat; break; }
            }
        }

        if (original) {
            const wasHidden = original.style.display === 'none';
            if (wasHidden) original.style.display = '';
            const anchor = getChatAnchor(original);
            if (anchor) {
                const href = anchor.getAttribute('href');
                if (href) {
                    function saveChatUrl(folders) {
                        for (const folder of folders) {
                            const chat = folder.chats.find(c => c.originalId === originalId);
                            if (chat && !chat.url) { chat.url = href; saveState(); return true; }
                            if (folder.subfolders && saveChatUrl(folder.subfolders)) return true;
                        }
                        return false;
                    }
                    saveChatUrl(state.folders);
                    if (cloneElement) cloneElement.dataset.chatUrl = href;
                    isProgrammaticClick = true;
                    anchor.click();
                    setTimeout(() => { isProgrammaticClick = false; }, 60);
                    return;
                }
            }
            isProgrammaticClick = true;
            if (anchor) anchor.click(); else original.click();
            setTimeout(() => { isProgrammaticClick = false; }, 50);
            return;
        }

        if (chatTitle || originalId) {
            if (cloneElement) { cloneElement.classList.add('searching'); cloneElement.title = 'Searching for chat…'; }
            findChatByScrolling(originalId, chatTitle).then(result => {
                if (cloneElement) { cloneElement.classList.remove('searching'); cloneElement.title = chatTitle || ''; }
                if (result && result.url) {
                    function updateChatInFolders(folders) {
                        for (const folder of folders) {
                            const chat = folder.chats.find(c => c.originalId === originalId || c.title === chatTitle);
                            if (chat) {
                                chat.url = result.url;
                                if (result.chatId && chat.originalId !== result.chatId) {
                                    const oldClone = document.querySelector(`.cloned-chat-item[data-clone-id="${chat.originalId}"]`);
                                    if (oldClone) { oldClone.dataset.cloneId = result.chatId; oldClone.dataset.chatUrl = result.url; }
                                    chat.originalId = result.chatId;
                                }
                                saveState();
                                return true;
                            }
                            if (folder.subfolders && updateChatInFolders(folder.subfolders)) return true;
                        }
                        return false;
                    }
                    updateChatInFolders(state.folders);
                    if (cloneElement) cloneElement.dataset.chatUrl = result.url;
                    if (!navigateToChat(result.url)) navigateToChat(result.url, { allowHardReload: true });
                } else if (result && result.element) {
                    const anchor = getChatAnchor(result.element);
                    if (anchor) {
                        const href = anchor.getAttribute('href');
                        if (href) {
                            isProgrammaticClick = true;
                            anchor.click();
                            setTimeout(() => { isProgrammaticClick = false; }, 60);
                            return;
                        }
                    }
                    isProgrammaticClick = true;
                    (anchor || result.element).click();
                    setTimeout(() => { isProgrammaticClick = false; }, 50);
                } else {
                    alert('Could not find this chat. It may have been deleted or renamed.');
                }
            });
        }
    }

    function moveChatToFolder(chatId, targetFolderId, targetFolderDOM, isRestoring = false) {
        if (!chatId) return;
        let existingChatData = null;
        function findSourceFolder(folders) {
            for (const f of folders) {
                const chatData = f.chats.find(c => c.originalId === chatId);
                if (f.id !== targetFolderId && chatData) { existingChatData = chatData; return f; }
                if (f.subfolders && f.subfolders.length > 0) {
                    const found = findSourceFolder(f.subfolders);
                    if (found) return found;
                }
            }
            return null;
        }
        const sourceFolder = findSourceFolder(state.folders);
        if (sourceFolder && !isRestoring) {
            const oldClone = document.querySelector(`.folder-item[data-folder-id="${sourceFolder.id}"] .cloned-chat-item[data-clone-id="${chatId}"]`);
            if (oldClone) oldClone.remove();
            sourceFolder.chats = sourceFolder.chats.filter(c => c.originalId !== chatId);
            const oldFolderDOM = document.querySelector(`.folder-item[data-folder-id="${sourceFolder.id}"]`);
            if (oldFolderDOM) {
                const countBadge = oldFolderDOM.querySelector('.count-badge');
                if (countBadge) { const sub = sourceFolder.subfolders?.length || 0; countBadge.textContent = sub > 0 ? `${sourceFolder.chats.length}+${sub}` : sourceFolder.chats.length; }
            }
        }
        const originalChat = document.getElementById(chatId);
        if (originalChat) originalChat.style.display = 'none';
        if (isRestoring) return;

        const targetFolderState = findFolderById(targetFolderId);
        if (!targetFolderState) return;
        if (targetFolderState.chats.find(c => c.originalId === chatId)) return;

        let chatTitle = existingChatData?.title || '';
        let chatUrl = existingChatData?.url || null;
        if (originalChat) {
            const detectedTitle = getChatTitle(originalChat);
            if (detectedTitle) chatTitle = detectedTitle;
            const anchor = getChatAnchor(originalChat);
            if (anchor) chatUrl = anchor.getAttribute('href') || chatUrl;
        }
        if (!chatTitle) chatTitle = 'Untitled chat';

        const contentZone = targetFolderDOM.querySelector('.folder-content');
        const depth = parseInt(targetFolderDOM.dataset.folderDepth || '0');
        createVisualClone(chatId, chatTitle, chatUrl, contentZone, targetFolderId, true, depth);
        targetFolderState.chats.unshift({ originalId: chatId, title: chatTitle, url: chatUrl });

        const currentUrlId = getChatIdFromUrl(window.location.href);
        let originalIdFromUrl = null;
        if (originalChat) {
            const anchor = getChatAnchor(originalChat);
            if (anchor) originalIdFromUrl = getChatIdFromUrl(anchor.getAttribute('href') || '');
        }
        if (currentUrlId && originalIdFromUrl === currentUrlId) { state.activeChatId = chatId; renderActiveState(); }

        saveState();
        const countBadge = targetFolderDOM.querySelector('.count-badge');
        if (countBadge) { const sub = targetFolderState.subfolders?.length || 0; countBadge.textContent = sub > 0 ? `${targetFolderState.chats.length}+${sub}` : targetFolderState.chats.length; }
        if (!targetFolderDOM.classList.contains('open')) { targetFolderDOM.classList.add('open'); targetFolderState.isOpen = true; saveState(); }
    }

    function removeChatFromFolder(originalId, folderId, cloneDOMElement) {
        const folderItem = cloneDOMElement.closest('.folder-item');
        cloneDOMElement.remove();
        const original = document.getElementById(originalId);
        if (original) { original.style.display = ''; original.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        const folderState = findFolderById(folderId);
        if (folderState) {
            folderState.chats = folderState.chats.filter(c => c.originalId !== originalId);
            if (state.activeChatId === originalId) state.activeChatId = null;
            saveState();
            const countBadge = folderItem?.querySelector('.count-badge');
            if (countBadge) { const sub = folderState.subfolders?.length || 0; countBadge.textContent = sub > 0 ? `${folderState.chats.length}+${sub}` : folderState.chats.length; }
        }
    }

    function deleteFolder(folderId, folderDOMElement) {
        const folderData = findFolderById(folderId);
        const chatsToRestore = [];
        function collectChatsRecursive(folder) {
            if (folder.chats) folder.chats.forEach(chat => { chatsToRestore.push(chat.originalId); if (state.activeChatId === chat.originalId) state.activeChatId = null; });
            if (folder.subfolders) folder.subfolders.forEach(sub => collectChatsRecursive(sub));
        }
        if (folderData) collectChatsRecursive(folderData);

        const currentHeight = folderDOMElement.getBoundingClientRect().height;
        folderDOMElement.style.height = currentHeight + 'px';
        folderDOMElement.offsetHeight;
        folderDOMElement.classList.add('deleting');
        setTimeout(() => {
            removeFolderFromParent(folderId);
            saveState();
            folderDOMElement.remove();
            checkEmptyState();
            chatsToRestore.forEach(chatId => {
                const original = document.getElementById(chatId);
                if (original) { original.style.removeProperty('display'); original.style.display = ''; }
            });
            forceHideOriginals();
        }, 300);
    }

    function toggleAllFolders() {
        if (!state.folders.length) return;
        function checkAnyOpen(folders) {
            for (const f of folders) { if (f.isOpen) return true;
                                      if (f.subfolders && checkAnyOpen(f.subfolders)) return true; }
            return false;
        }
        const newState = !checkAnyOpen(state.folders);
        function setAllFolders(folders, isOpen) {
            folders.forEach(folder => {
                folder.isOpen = isOpen;
                const folderDOM = document.querySelector(`.folder-item[data-folder-id="${folder.id}"]`);
                if (folderDOM) folderDOM.classList.toggle('open', isOpen);
                if (folder.subfolders) setAllFolders(folder.subfolders, isOpen);
            });
        }
        setAllFolders(state.folders, newState);
        updateCollapseButtonState();
        saveState();
    }

    function updateCollapseButtonState() {
        const collapseBtn = document.querySelector('.collapse-all-btn');
        if (!collapseBtn) return;
        function checkAnyOpen(folders) {
            for (const f of folders) { if (f.isOpen) return true;
                                      if (f.subfolders && checkAnyOpen(f.subfolders)) return true; }
            return false;
        }
        const anyOpen = checkAnyOpen(state.folders);
        collapseBtn.title = anyOpen ? 'Collapse all folders' : 'Expand all folders';
        collapseBtn.classList.toggle('expand-mode', !anyOpen);
    }

    function addNewFolder() {
        showDialog({
            title: 'New Folder', inputValue: 'New Project', showColors: true, confirmText: 'Create',
            onConfirm: (name, color) => {
                const folder = { id: 'f_' + Date.now(), name, color, isOpen: true, chats: [], subfolders: [] };
                state.folders.push(folder);
                saveState();
                document.getElementById('folder-list-root')?.appendChild(renderSingleFolder(folder, 0));
            }
        });
    }

    function showDialog({ title, inputValue = '', showColors = false, confirmText = 'Save', dangerMode = false, message = '', onConfirm }) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        let selectedColor = FOLDER_COLORS[6];
        let colorGridHtml = '';

        if (showColors) {
            const standardColors = FOLDER_COLORS.map(c => `<div class="modal-color-circle${c === selectedColor ? ' selected' : ''}" data-color="${c}" style="background:${c}"></div>`).join('');
            const customBtn = `<div class="modal-color-circle custom-picker-btn" title="Custom Color" style="position:relative;overflow:visible;"><input type="color" class="custom-color-input-overlay" value="${selectedColor}" style="position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;cursor:pointer;border:none;padding:0;"></div>`;
            colorGridHtml = `<div class="modal-colors-title">Color</div><div class="modal-color-grid">${standardColors}${customBtn}</div>`;
        }

        overlay.innerHTML = `<div class="modal-container">
            <h3 class="modal-title">${title}</h3>
            ${message ? `<p class="modal-text">${message}</p>` : ''}
            ${inputValue !== null && !message ? `<div class="modal-input-group"><input class="modal-input" type="text" value="${inputValue}" placeholder="Folder Name"></div>` : ''}
            ${showColors ? colorGridHtml : ''}
            <div class="modal-actions">
                <button class="modal-btn cancel">Cancel</button>
                <button class="modal-btn ${dangerMode ? 'danger' : 'confirm'}">${confirmText}</button>
            </div></div>`;

        const input = overlay.querySelector('.modal-input');
        const confirmBtn = overlay.querySelector('.modal-btn.confirm, .modal-btn.danger');
        const cancelBtn = overlay.querySelector('.modal-btn.cancel');

        if (showColors) {
            const circles = overlay.querySelectorAll('.modal-color-circle:not(.custom-picker-btn)');
            const customBtnEl = overlay.querySelector('.custom-picker-btn');
            const colorInput = overlay.querySelector('.custom-color-input-overlay');
            circles.forEach(c => {
                c.onclick = () => {
                    overlay.querySelectorAll('.modal-color-circle').forEach(x => x.classList.remove('selected'));
                    c.classList.add('selected');
                    selectedColor = c.dataset.color;
                    customBtnEl.style.background = 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)';
                    customBtnEl.classList.remove('selected');
                    if (colorInput) colorInput.value = selectedColor;
                };
            });
            if (colorInput) {
                colorInput.addEventListener('input', (e) => {
                    selectedColor = e.target.value;
                    overlay.querySelectorAll('.modal-color-circle').forEach(x => x.classList.remove('selected'));
                    customBtnEl.style.background = selectedColor;
                    customBtnEl.classList.add('selected');
                });
                colorInput.addEventListener('change', (e) => { selectedColor = e.target.value; });
            }
        }

        const close = () => { overlay.style.opacity = '0'; setTimeout(() => overlay.remove(), 150); };
        cancelBtn.onclick = close;
        overlay.onclick = (e) => { if (e.target === overlay) close(); };
        confirmBtn.onclick = () => {
            const val = input?.value.trim();
            if (input && !val) { input.focus(); return; }
            onConfirm(val, selectedColor);
            close();
        };
        if (input) {
            input.onkeyup = (e) => { if (e.key === 'Enter') confirmBtn.click(); if (e.key === 'Escape') close(); };
        }
        document.body.appendChild(overlay);
        requestAnimationFrame(() => input?.select());
    }

    function showFolderMenu(folder, folderEl, triggerBtn, depth = 0) {
        document.querySelector('.folder-options-dropdown')?.remove();
        const dropdown = document.createElement('div');
        dropdown.className = 'folder-options-dropdown';
        const colorGrid = document.createElement('div');
        colorGrid.className = 'color-grid';

        FOLDER_COLORS.forEach(c => {
            const circle = document.createElement('div');
            circle.className = 'color-option-circle';
            circle.style.backgroundColor = c;
            if (folder.color === c) circle.style.border = '2px solid white';
            circle.onclick = (e) => { e.stopPropagation(); folder.color = c; saveState(); folderEl.querySelector('.folder-icon').style.color = c; dropdown.remove(); };
            colorGrid.appendChild(circle);
        });
        const customBtn = document.createElement('div');
        customBtn.className = 'color-option-circle custom-picker-btn';
        customBtn.title = 'Custom Color';
        customBtn.style.cssText = 'position:relative;overflow:visible;';
        if (folder.color && !FOLDER_COLORS.includes(folder.color)) { customBtn.style.border = '2px solid white'; customBtn.style.background = folder.color; }

        const colorInputOverlay = document.createElement('input');
        colorInputOverlay.type = 'color';
        colorInputOverlay.value = folder.color || '#afb2b0';
        colorInputOverlay.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;cursor:pointer;border:none;padding:0;';
        colorInputOverlay.addEventListener('input', (e) => {
            folder.color = e.target.value; saveState();
            folderEl.querySelector('.folder-icon').style.color = e.target.value;
            customBtn.style.background = e.target.value; customBtn.style.border = '2px solid white';
        });
        colorInputOverlay.addEventListener('change', () => dropdown.remove());
        customBtn.appendChild(colorInputOverlay);
        colorGrid.appendChild(customBtn);
        dropdown.appendChild(colorGrid);

        const addSubfolder = document.createElement('div');
        addSubfolder.className = 'folder-option';
        addSubfolder.textContent = 'Add Subfolder';
        addSubfolder.onclick = () => {
            dropdown.remove();
            showDialog({
                title: 'New Subfolder', inputValue: 'New Subfolder', showColors: true, confirmText: 'Create',
                onConfirm: (name, color) => {
                    const subfolder = { id: 'f_' + Date.now(), name, color, isOpen: true, chats: [], subfolders: [] };
                    if (!folder.subfolders) folder.subfolders = [];
                    folder.subfolders.push(subfolder);
                    folder.isOpen = true;
                    saveState(); refreshFolderUI();
                }
            });
        };
        dropdown.appendChild(addSubfolder);

        if (depth > 0) {
            const moveToRoot = document.createElement('div');
            moveToRoot.className = 'folder-option';
            moveToRoot.textContent = 'Move folder to root';
            moveToRoot.onclick = () => {
                dropdown.remove();
                const movedFolder = removeFolderFromParent(folder.id);
                if (movedFolder) { state.folders.push(movedFolder); saveState(); refreshFolderUI(); }
            };
            dropdown.appendChild(moveToRoot);
        }

        const rename = document.createElement('div');
        rename.className = 'folder-option';
        rename.textContent = 'Rename';
        rename.onclick = () => {
            dropdown.remove();
            showDialog({ title: 'Rename Folder', inputValue: folder.name, onConfirm: (name) => { folder.name = name; saveState(); folderEl.querySelector('.folder-name').textContent = name; } });
        };
        dropdown.appendChild(rename);

        const del = document.createElement('div');
        del.className = 'folder-option delete';
        del.textContent = 'Delete Folder';
        del.onclick = () => {
            dropdown.remove();
            showDialog({ title: 'Delete Folder?', message: `Are you sure you want to delete "${folder.name}"?${folder.subfolders?.length > 0 ? ' This will also delete all subfolders.' : ''}`, confirmText: 'Delete', dangerMode: true, inputValue: null, onConfirm: () => deleteFolder(folder.id, folderEl) });
        };
        dropdown.appendChild(del);

        document.body.appendChild(dropdown);
        const rect = triggerBtn.getBoundingClientRect();
        const dropdownRect = dropdown.getBoundingClientRect();
        let top = rect.bottom + 5;
        let left = rect.left;
        if (left + dropdownRect.width > window.innerWidth) left = rect.right - dropdownRect.width;
        if (top + dropdownRect.height > window.innerHeight) top = rect.top - dropdownRect.height - 5;
        dropdown.style.cssText += `top:${top}px;left:${left}px;`;
        requestAnimationFrame(() => {
            const closeMenu = (e) => { if (!dropdown.contains(e.target) && e.target !== triggerBtn) { dropdown.remove(); document.removeEventListener('click', closeMenu); } };
            document.addEventListener('click', closeMenu);
        });
    }

    function getScrollParent(node) {
        if (!node) return null;
        if (node.scrollHeight > node.clientHeight && node.clientHeight > 0) {
            const style = window.getComputedStyle(node);
            if (style.overflowY === 'auto' || style.overflowY === 'scroll') return node;
        }
        return getScrollParent(node.parentNode) || document.body;
    }

    function setupAutoScroll() {
        if (window._geminiScrollHandler) {
            document.removeEventListener('dragover', window._geminiScrollHandler);
            document.removeEventListener('dragend', window._geminiScrollEndHandler);
        }
        window._geminiScrollHandler = (e) => {
            if (!state.draggedChatId) return;
            const anchor = document.getElementById('gemini-folder-container') || document.querySelector(SELECTORS.recentTitleContainer);
            const scrollContainer = getScrollParent(anchor);
            if (!scrollContainer) return;
            const rect = scrollContainer.getBoundingClientRect();
            const mouseY = e.clientY;
            const SCROLL_ZONE = 60, MAX_SPEED = 15;
            if (autoScrollFrame) { cancelAnimationFrame(autoScrollFrame); autoScrollFrame = null; }
            let speed = 0;
            if (mouseY < rect.top + SCROLL_ZONE) {
                speed = -(MAX_SPEED * Math.pow(Math.min(((rect.top + SCROLL_ZONE) - mouseY) / SCROLL_ZONE, 1), 2));
            } else if (mouseY > rect.bottom - SCROLL_ZONE) {
                speed = MAX_SPEED * Math.pow(Math.min((mouseY - (rect.bottom - SCROLL_ZONE)) / SCROLL_ZONE, 1), 2);
            }
            if (speed !== 0) {
                const scrollStep = () => { scrollContainer.scrollTop += speed;
                                          if (Math.abs(speed) > 0.1 && state.draggedChatId) autoScrollFrame = requestAnimationFrame(scrollStep); };
                autoScrollFrame = requestAnimationFrame(scrollStep);
            }
        };
        window._geminiScrollEndHandler = () => { if (autoScrollFrame) cancelAnimationFrame(autoScrollFrame); autoScrollFrame = null; };
        document.addEventListener('dragover', window._geminiScrollHandler);
        document.addEventListener('dragend', window._geminiScrollEndHandler);
    }

    function setupDraggableChats(container) {
        container.querySelectorAll(SELECTORS.chatItem).forEach(chatEl => {
            if (!chatEl.dataset.clickListenerAdded) chatEl.dataset.clickListenerAdded = 'true';
            if (chatEl.dataset.organizerReady) return;
            assignChatId(chatEl);
            chatEl.setAttribute('draggable', 'true');
            chatEl.addEventListener('dragstart', (e) => { state.draggedChatId = chatEl.id; chatEl.classList.add('dragging-chat'); e.dataTransfer.effectAllowed = 'move'; });
            chatEl.addEventListener('dragend', () => { chatEl.classList.remove('dragging-chat'); state.draggedChatId = null; });
            chatEl.dataset.organizerReady = 'true';
        });
        forceHideOriginals();
    }

    // Initialize Script
    init();

})();