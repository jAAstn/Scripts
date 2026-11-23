// ─────────────────────────────────────────────────────────────────────────────
//  styles/index.js
//  Joins every style sheet in the right order and injects one <style> tag.
// ─────────────────────────────────────────────────────────────────────────────
import { isPostView } from '../config/page.js';
import { CONFIG } from '../config/settings.js';
import { ACCOUNT_CSS } from './account.js';
import { COLLECTIONS_CSS, FOLLOW_CSS } from './collections.js';
import { CORE_CSS } from './core.js';
import { EXTRA_CSS, MISC_CSS } from './extras.js';
import { PHONE_CSS } from './phone.js';
import { POPUP_INFO_CSS, POPUP_SIDE_CSS } from './popup.js';
import { SEARCH_CSS } from './search.js';
import { DARK_CSS, GRID_CSS, HIDE_LIST_TAGS_CSS, LIST_SIDEBAR_CSS } from './site.js';
import { AC_CSS, BUTTON_CSS, POST_TAGS_CSS } from './tags.js';
import { THEME_FIX_CSS, recolorCss } from './theme.js';
import { TOUR_CSS } from './tour.js';
import { CONTROLS_CSS, SETTINGS_CSS, WINDOWS_CSS } from './windows.js';

function injectStyles() {
	const style = document.createElement('style');
	style.id = 'steamy34-styles';
	let css =
		DARK_CSS +
		(CONFIG.thumbGrid ? GRID_CSS : '') + CORE_CSS +
		BUTTON_CSS + AC_CSS + (CONFIG.searchChips ? SEARCH_CSS : '') + SETTINGS_CSS +
		// the big extras block, in its original order (src\06a-06i)
		EXTRA_CSS + WINDOWS_CSS + CONTROLS_CSS + POPUP_SIDE_CSS + COLLECTIONS_CSS +
		POPUP_INFO_CSS + MISC_CSS + PHONE_CSS + TOUR_CSS + FOLLOW_CSS + ACCOUNT_CSS +
		(CONFIG.hideListTags && !isPostView ? HIDE_LIST_TAGS_CSS : '') +
		(!isPostView ? LIST_SIDEBAR_CSS : '') +
		(CONFIG.postTagChips && isPostView ? POST_TAGS_CSS : '');
	if (CONFIG.theme !== 'dark') css = recolorCss(css, CONFIG.theme) + THEME_FIX_CSS[CONFIG.theme];
	style.textContent = css;
	(document.head || document.documentElement).appendChild(style);
}


// Top-level code from the original script, kept in its original order.
export function installStyles() {
injectStyles();
}

export { injectStyles };
