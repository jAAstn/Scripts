// ─────────────────────────────────────────────────────────────────────────────
//  src/main.js
//  Boot sequence: installs every module in the same order as the original
//  monolithic script. Only the calls live here - every module owns its code.
// ─────────────────────────────────────────────────────────────────────────────

// config / page context
import { installBase, isPostView, params } from './config/page.js';
import { CONFIG } from './config/settings.js';

// generic helpers
import { onReady } from './lib/dom.js';
import { keyLabel } from './lib/format.js';
import { getOriginalUrl } from './lib/site.js';

// style sheet
import { installStyles } from './styles/index.js';

// features
import { setupAccountHome, setupOptionsPage } from './features/account.js';
import { foldEmptyAdColumn, hideListTagsHeading, hideSidebarImagesBelowTags, installAdblock } from './features/adblock.js';
import { showFlashMessage } from './features/backup.js';
import { addBlocklistButtons, installBlacklistEarly } from './features/blacklist.js';
import { addBlacklistButton } from './features/blacklist-panel.js';
import { installCensor, setupScreenshotMode } from './features/censor.js';
import { addPostCollectButton } from './features/collections.js';
import { setupCollectionsSync } from './features/collections-sync.js';
import { installBatch } from './features/downloads/batch.js';
import { addDownloadButton, installDownloadKey } from './features/downloads/files.js';
import { installFolder } from './features/downloads/folder.js';
import { installTrackedWrites, rememberView, showDownloadedState } from './features/downloads/track.js';
import { addFavButtons, setupFavouritesPage } from './features/favourites.js';
import { installFollowWindow, openFollowFromAddress } from './features/follow-window.js';
import { addFollowBox, addFollowButtonsToRows, checkFollowing, moveFollowedSearchesToRecent, setupFeedPage, updateTabBadge } from './features/following.js';
import { checkSiteShape, installHealth, maybeAskForRating } from './features/health.js';
import { CURRENT_VERSION } from './features/help/changelog.js';
import { addTipsLink } from './features/help/tips.js';
import { maybeShowQuickTips } from './features/help/tour.js';
import { setupHome } from './features/home.js';
import { setupHoverInfo, setupHoverPreview } from './features/hover.js';
import { installInfiniteEarly, setupInfiniteScroll } from './features/infinite.js';
import { installMedia, setupPostVideoOptions } from './features/media.js';
import { rememberMediaHost } from './features/net/fetch.js';
import { installLoader } from './features/net/loader.js';
import { setupPhoneMenu } from './features/phone-menu.js';
import { installPopup } from './features/popup/viewer.js';
import { installQuickPanel, setupQuickPanel } from './features/quick-panel.js';
import { setupResume } from './features/resume.js';
import { setupChipSearch, setupMultilineSearch } from './features/search/box.js';
import { addSearchButtons, installSearchPins, rememberSearch } from './features/search/query.js';
import { addSavedBox, setupSavedSearchPage } from './features/search/saved.js';
import { addSettingsButton } from './features/settings-window.js';
import { addHub, arrangeSidebarTools } from './features/sidebar.js';
import { installSiteSettings } from './features/site-settings.js';
import { trimDlHistory } from './features/stats.js';
import { installTagBars, learnTagTypes, setupTagBars } from './features/tag-bars.js';
import { addThumbBadges, removeTagTooltips, setThumbRatios } from './features/thumbs.js';

// ── Phase 1: document-start ──────────────────────────────────────────────────
// The colour-mode / layout classes and the CSS size variables must exist
// before the style sheet is injected, or the first paint flashes.
installBase();
installStyles();

// Early flags: censored mode and the ad column are decided before the page
// has rendered (they only add a class to <html>).
installCensor();
installAdblock();

// ── Phase 2: listeners and background helpers ────────────────────────────────
// Everything here only registers handlers or prepares caches - nothing waits
// for the page to be complete yet. Order follows the original script.
installTrackedWrites();   // flush viewed/downloaded marks on page hide
installFolder();          // downloads folder: re-check permission on focus
installDownloadKey();     // the B hotkey
installMedia();           // fit to viewport, autoplay, blocked posts
installLoader();          // paced page loader: notices user input
installSearchPins();      // pinned filters: redirect on arrival
installBlacklistEarly();  // repair the shared blacklist cookie
installInfiniteEarly();   // hide blocked thumbnails that arrived with the page
installTagBars();         // tag-type learning timers
installHealth();          // error listeners for the bug report
installQuickPanel();      // hide viewed/downloaded classes
installBatch();           // Ctrl/⌘-click selection on thumbnails
installFollowWindow();    // Following window: address, Back, keys
installSiteSettings();    // mirror theme / video server into site cookies
installPopup();           // popup: Back button, click and key handlers

// ── Phase 3: the page is there ───────────────────────────────────────────────
onReady(() => {
	if (isPostView && CONFIG.showDownloadButton) addDownloadButton();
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
	setupQuickPanel();     // hide viewed / downloaded, size slider, select mode
	addBlacklistButton();  // opens the blacklist window
	addHub();              // Collections · Stats
	addFollowBox();        // "Following": artists with "N new" each (above Collections · Stats)
	addSavedBox();         // "Saved searches" under it (only once something is saved)
	// an old Following page address opens the Following window; a normal
	// search for a followed artist / search counts as a visit (NEW marks)
	if (!openFollowFromAddress()) { setupFeedPage(); setupSavedSearchPage(); }
	if (isPostView) addFollowButtonsToRows(); // bell next to artists
	setupHome();           // rule34's start page as a small home (search, continue, recent, following)
	setupAccountHome();    // My Account as tiles (rule34 · Steamy34 · Security)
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
	setupResume();         // "Continue at page N" + remembers where you are
	updateTabBadge();      // "(12) rule34" while there are new posts
	if (isPostView) setupPostVideoOptions();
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
	setupHoverInfo();
	learnTagTypes(document); // remember tag types from this page's tag list
	if (isPostView) {
		// Remember which server holds the media, for hover previews later
		const orig = getOriginalUrl();
		if (orig) rememberMediaHost(/\.(mp4|webm)(\?|$)/i.test(orig) ? 'video' : 'image', orig);
	}
	if (!isPostView && CONFIG.thumbTagBar) setupTagBars();
	if (!isPostView) foldEmptyAdColumn(); // empty ad column (ad blocker on) - checked right away
});

// ── Phase 4: banner ──────────────────────────────────────────────────────────
console.log('[Steamy34] ' + CURRENT_VERSION + ' loaded (steamycorner - https://linktr.ee/steamycorner).' +
			(isPostView ? ` Press ${keyLabel(CONFIG.downloadKey)} to download.` : ''));
