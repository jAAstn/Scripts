// init.js – Einstiegspunkt: Startcode der Module, dann die Haupt-Initialisierung.
//
// Reihenfolge: zuerst läuft der Startcode (mount) aller Module in der
// Reihenfolge des Originals, dann die Haupt-Initialisierung bei
// DOMContentLoaded. Die Startcode-Reihenfolge ist wichtig: Listener und
// Sofort-Aufrufe standen im Original an genau diesen Stellen im IIFE-Rumpf.

import { CONFIG, isPostView, onReady, params } from './core/settings.js';
import { foldEmptyAdColumn, hideListTagsHeading, hideSidebarImagesBelowTags } from './styles/layout.js';
import { addThumbBadges, removeTagTooltips, setThumbRatios } from './ui/theme.js';
import { getOriginalUrl } from './core/helpers.js';
import { openEditFromHash } from './ui/tag-menu.js';
import { addSettingsButton } from './ui/settings-menu.js';
import { addFavButtons, setupHoverInfo, setupThumbLongPress } from './ui/thumb-buttons.js';
import { setupQuickPanel } from './ui/quick-panel.js';
import { trimDlHistory } from './ui/windows.js';
import { addDownloadButton, setupPhoneMenu } from './ui/phone-menu.js';
import { rememberView, showDownloadedState } from './features/download-tracking.js';
import { keyLabel } from './features/download.js';
import { setupPageNotes } from './features/notes.js';
import { setupPostVideoControls } from './features/media.js';
import { addBlocklistButtons } from './features/blocklist.js';
import { addSearchButtons, rememberSearch } from './features/search-actions.js';
import { rememberMediaHost, setupHoverPreview } from './features/hover-preview.js';
import { setupChipSearch, setupMultilineSearch, setupTagBoxSuggestions } from './features/search-box.js';
import { learnTagTypes, setupTagBars } from './features/thumb-tags.js';
import { setupInfiniteScroll } from './features/infinite-scroll.js';
import { addArtistSearchFollow, addFollowBox, addFollowButtonsToRows, checkFollowing, moveFollowedSearchesToRecent, setupFeedPage, updateTabBadge } from './features/following.js';
import { setupScreenshotMode } from './features/censored.js';
import { checkSiteShape, maybeAskForFeedback, maybeAskForRating } from './features/support.js';
import { setupFavouritesPage } from './features/favourites.js';
import { setupResume } from './features/resume.js';
import { addSavedBox, setupSavedSearchPage } from './features/saved-searches.js';
import { setupPostVideoOptions } from './features/api.js';
import { showFlashMessage } from './features/backup.js';
import { setupCollectionsSync } from './features/collections-sync.js';
import { addHub, addPostCollectButton, arrangeSidebarTools } from './features/collections.js';
import { scanPageLookAlikes, setupPostLookAlikes } from './features/look-alike-marks.js';
import { addTipsLink } from './features/quick-tips.js';
import { CURRENT_VERSION } from './features/changelog.js';
import { maybeShowQuickTips } from './features/welcome.js';
import { addBlacklistButton } from './features/blacklist-manager.js';
import { openFollowFromAddress } from './features/following-window.js';
import { setupHome } from './features/home.js';
import { setupAccountHome } from './features/account-home.js';
import { setupTagSort } from './features/tag-sort.js';
import { setupOptionsPage } from './pages/options.js';
import { mount as mountTheme } from './ui/theme.js';
import { mount as mountHelpers } from './core/helpers.js';
import { mount as mountDownloadTracking } from './features/download-tracking.js';
import { mount as mountDownload } from './features/download.js';
import { mount as mountNotes } from './features/notes.js';
import { mount as mountMedia } from './features/media.js';
import { mount as mountTagMenu } from './ui/tag-menu.js';
import { mount as mountPageQueue } from './features/page-queue.js';
import { mount as mountSearchBox } from './features/search-box.js';
import { mount as mountPostsPage } from './features/posts-page.js';
import { mount as mountThumbTags } from './features/thumb-tags.js';
import { mount as mountSettingsMenu } from './ui/settings-menu.js';
import { mount as mountSupport } from './features/support.js';
import { mount as mountQuickPanel } from './ui/quick-panel.js';
import { mount as mountApi } from './features/api.js';
import { mount as mountFolderImport } from './features/folder-import.js';
import { mount as mountLookAlikes } from './features/look-alikes.js';
import { mount as mountLookAlikeMarks } from './features/look-alike-marks.js';
import { mount as mountFollowingWindow } from './features/following-window.js';
import { mount as mountSiteMenu } from './features/site-menu.js';
import { mount as mountTopnav } from './ui/topnav.js';
import { mount as mountAccount } from './pages/account.js';
import { mount as mountComments } from './pages/comments.js';
import { mount as mountTags } from './pages/tags.js';
import { mount as mountPools } from './pages/pools.js';
import { mount as mountForum } from './pages/forum.js';
import { mount as mountDocs } from './pages/docs.js';
import { mount as mountTagCounts } from './features/tag-counts.js';
import { mount as mountTagSort } from './features/tag-sort.js';
import { mount as mountPopup } from './ui/popup.js';
import { mount as mountExtras } from './features/extras.js';

// ---------------------------------------------------------------------------
//  Startcode der Module (Original: fester Code im IIFE-Rumpf)
// ---------------------------------------------------------------------------
mountTheme();
mountHelpers();
mountDownloadTracking();
mountDownload();
mountNotes();
mountMedia();
mountTagMenu();
mountPageQueue();
mountSearchBox();
mountPostsPage();
mountThumbTags();
mountSettingsMenu();
mountSupport();
mountQuickPanel();
mountApi();
mountFolderImport();
mountLookAlikes();
mountLookAlikeMarks();
mountFollowingWindow();
mountSiteMenu();
mountTopnav();
mountAccount();
mountComments();
mountTags();
mountPools();
mountForum();
mountDocs();
mountTagCounts();
mountTagSort();
mountPopup();
mountExtras();   // Bibliothek-Check, Notizen-Fenster, Backup-Wächter (CONFIG.extras)


onReady(() => {
    if (isPostView && CONFIG.showDownloadButton) addDownloadButton();
    if (isPostView) setupPageNotes(); // your private notes on the picture (3.18)
    if (CONFIG.hideListTags && !isPostView) {
        hideListTagsHeading();
        hideSidebarImagesBelowTags();
        // Banners are sometimes inserted late - check again
        window.addEventListener('load', hideSidebarImagesBelowTags);
        setTimeout(hideSidebarImagesBelowTags, 2000);
    }
    addSettingsButton();
    setupPhoneMenu();      // phones: one Menu button instead of the site's two ☰
    showFlashMessage();    // e.g. "Backup imported" after the reload
    if (!isPostView && CONFIG.infiniteScroll) setupInfiniteScroll();
    removeTagTooltips();
    moveFollowedSearchesToRecent(); // followed / saved searches -> Recent (once, Beta 3.6: Following is for artists)
    if (CONFIG.searchChips) setupChipSearch();
    else if (CONFIG.searchMultiline) setupMultilineSearch();
    setupTagBoxSuggestions(); // the tag box when you edit a post's tags (3.18)
    setupQuickPanel();     // hide viewed / downloaded, size slider, select mode
    addBlacklistButton();  // opens the blacklist window
    addHub();              // Collections · Stats
    addFollowBox();        // "Following": artists with "N new" each (above Collections · Stats)
    addSavedBox();         // "Saved searches" under it (only once something is saved)
    // an old Following page address opens the Following window; a normal
    // search for a followed artist / search counts as a visit (NEW marks)
    if (!openFollowFromAddress()) { setupFeedPage(); setupSavedSearchPage(); }
    if (isPostView) addFollowButtonsToRows(); // bell next to artists
    else addArtistSearchFollow();             // an artist's search: name + bell above the posts (3.17.2)
    setupHome();           // rule34's start page as a small home (search, continue, recent, following)
    setupAccountHome();    // My Account as tiles (rule34 · steamy34 · Security)
    setupOptionsPage();    // Options in groups, the blacklist as tag bubbles
    setTimeout(() => checkFollowing(), 6000); // quiet "N new" count
    trimDlHistory();
    addPostCollectButton(); // single posts: "Save to collection"
    addTipsLink();         // "? Shortcuts & tips" under the settings button
    arrangeSidebarTools(); // Following above View; Collections · Stats · Blacklist · Settings as one 2×2 block
    maybeShowQuickTips();  // once: the most important keys & clicks
    setupScreenshotMode(); // Censored mode: X blurs every picture (safe screenshots)
    checkSiteShape();      // rule34 changed its layout? a calm note instead of half-working features
    maybeAskForRating();   // once ever, after a week of use
    maybeAskForFeedback(); // once ever, after ~3 days: a small note bottom right (3.17.2)
    setupResume();         // "Continue at page N" + remembers where you are
    updateTabBadge();      // "(12) rule34" while there are new posts
    if (isPostView) setupPostVideoOptions();
    if (isPostView) setupPostVideoControls(); // (3.19) steamy34's video bar
    if (isPostView) openEditFromHash(); // (3.19) "Edit the post's tags" from the tag menu
    if ((CONFIG.hoverPreview || CONFIG.hoverHighRes) && !isPostView) setupHoverPreview();
    if (CONFIG.blocklistButtons) addBlocklistButtons();
    rememberSearch();
    if (isPostView && CONFIG.addToSearchButtons) addSearchButtons();
    if (CONFIG.thumbGrid && CONFIG.thumbLayout === 'justified') setThumbRatios();
    if (CONFIG.thumbGrid && CONFIG.thumbBadges) addThumbBadges();
    if (isPostView) rememberView(params.get('id')); // opening a post = viewed
    showDownloadedState(); // ✓ / 👁 on posts you already downloaded / viewed
    addFavButtons();
    setupFavouritesPage(); // your favourites page: every ♥ filled, ♥ removes (the site's Remove links step aside)
    setupCollectionsSync(); // collections on all devices (opt-in): "Favourites & Collections", background checks
    setupThumbLongPress();  // phones: hold a thumbnail for its buttons (Beta 3.9.4)
    setupHoverInfo();
    learnTagTypes(document); // remember tag types from this page's tag list
    setupTagSort();          // (3.26) post page: tags A–Z or most posts first
    if (isPostView) setupPostLookAlikes(); // (3.26) "View look-alikes" on the post page
    else scanPageLookAlikes();             // (3.26) ≈ marks on posts that look the same as another
    if (isPostView) {
        // Remember which server holds the media, for hover previews later
        const orig = getOriginalUrl();
        if (orig) rememberMediaHost(/\.(mp4|webm)(\?|$)/i.test(orig) ? 'video' : 'image', orig);
    }
    if (!isPostView && CONFIG.thumbTagBar) setupTagBars();
    if (!isPostView) foldEmptyAdColumn(); // empty ad column (ad blocker on) - checked right away
});


console.log('[steamy34] ' + CURRENT_VERSION + ' loaded (steamycorner - https://linktr.ee/steamycorner).' +
    (isPostView ? ` Press ${keyLabel(CONFIG.downloadKey)} to download.` : ''));
