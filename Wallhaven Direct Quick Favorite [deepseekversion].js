// ==UserScript==
// @name         Wallhaven Direct Quick Favorite
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Add wallpapers directly to a specific collection on wallhaven.cc without overlay
// @author       You & deepseek
// @match        https://wallhaven.cc/*
// @grant        none
// @icon         https://www.google.com/s2/favicons?domain=wallhaven.cc
// ==/UserScript==

(function() {
    'use strict';

    // ===== CONFIGURATION =====
    // Change this to your collection ID
    const COLLECTION_ID = 269504;  // ← CHANGE THIS TO YOUR COLLECTION ID
    // =========================

    let token = null;

    // Function to get CSRF token
    function getToken() {
        // Try to get token from meta tag
        const metaToken = document.querySelector('meta[name="csrf-token"]');
        if (metaToken && metaToken.getAttribute('content')) {
            return metaToken.getAttribute('content');
        }

        // Alternative: try to find token in page source or existing links
        const favLink = document.querySelector('a[href*="/favorites/quickFav?"]');
        if (favLink) {
            const match = favLink.href.match(/_token=([^&]+)/);
            if (match) return match[1];
        }

        return null;
    }

    // Function to get wallpaper ID from the favorite button or figure
    function getWallpaperId(element) {
        // Try to get from the figure parent
        const figure = element.closest('figure');
        if (figure && figure.dataset.wallpaperId) {
            return figure.dataset.wallpaperId;
        }

        // Try to get from the href attribute
        const href = element.getAttribute('href');
        if (href) {
            const match = href.match(/\/favorites\/fav\/([^\/?]+)/);
            if (match) return match[1];
        }

        return null;
    }

    // Function to add wallpaper to collection
    async function addToCollection(wallpaperId, collectionId, csrfToken) {
        const url = `https://wallhaven.cc/favorites/quickFav?wallHashid=${wallpaperId}&collectionId=${collectionId}&_token=${csrfToken}`;

        try {
            const response = await fetch(url, {
                method: 'GET',
                credentials: 'same-origin',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            });

            if (response.ok) {
                console.log(`✅ Wallpaper ${wallpaperId} added to collection ${collectionId}`);
                // Optional: Show a brief visual feedback
                showNotification('Added to collection!', 'success');
                return true;
            } else {
                console.error(`❌ Failed to add wallpaper ${wallpaperId}: ${response.status}`);
                showNotification('Failed to add to collection', 'error');
                return false;
            }
        } catch (error) {
            console.error('Error adding to collection:', error);
            showNotification('Error adding to collection', 'error');
            return false;
        }
    }

    // Simple notification function
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            z-index: 10000;
            font-family: Arial, sans-serif;
            font-size: 14px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            animation: fadeInOut 2s ease-in-out;
        `;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translateY(20px); }
                15% { opacity: 1; transform: translateY(0); }
                85% { opacity: 1; transform: translateY(0); }
                100% { opacity: 0; transform: translateY(-20px); }
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 2000);
    }

    // Main function to handle favorite button clicks
    function handleFavoriteClick(event) {
        const button = event.currentTarget;
        const wallpaperId = getWallpaperId(button);

        if (!wallpaperId) {
            console.error('Could not find wallpaper ID');
            return;
        }

        // Get or refresh token
        token = getToken();
        if (!token) {
            console.error('Could not get CSRF token');
            showNotification('Error: Could not get token', 'error');
            return;
        }

        // Prevent default behavior (opening overlay)
        event.preventDefault();
        event.stopPropagation();

        // Add directly to collection
        addToCollection(wallpaperId, COLLECTION_ID, token);
    }

    // Function to attach event listeners to favorite buttons
    function attachFavoriteListeners() {
        const favButtons = document.querySelectorAll('.thumb-btn-fav, a[original-title="Add to favorites"]');

        favButtons.forEach(button => {
            // Remove existing listener to avoid duplicates
            button.removeEventListener('click', handleFavoriteClick);
            // Add new listener
            button.addEventListener('click', handleFavoriteClick);
        });
    }

    // Watch for dynamically loaded content (infinite scroll)
    function setupObserver() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.addedNodes.length) {
                    attachFavoriteListeners();
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Initialize
    function init() {
        // Wait a bit for the page to be ready
        setTimeout(() => {
            attachFavoriteListeners();
            setupObserver();
            console.log('✅ Wallhaven Direct Quick Favorite script loaded');
            console.log(`📁 Using collection ID: ${COLLECTION_ID}`);
        }, 1000);
    }

    // Start the script
    init();
})();