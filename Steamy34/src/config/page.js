// ─────────────────────────────────────────────────────────────────────────────
//  config/page.js
//  The page context: URL flags, phone/hover detection, base <html> classes and thumbnail sizes.
// ─────────────────────────────────────────────────────────────────────────────
import { CONFIG, loadSaved } from './settings.js';

const params = new URLSearchParams(location.search);

const isPostView = params.get('page') === 'post' && params.get('s') === 'view';

// Phones: no mouse to hover with, and a narrow screen
const NO_HOVER = (() => { try { return matchMedia('(hover: none)').matches; } catch (e) { return false; } })();

const PHONE_MQ = '(max-width: 760px), (pointer: coarse) and (max-width: 1000px)';

const isPhoneLayout = () => { try { return matchMedia(PHONE_MQ).matches; } catch (e) { return false; } };

// Thumbnail size as CSS variables, so the sidebar slider can change it live.
// Phones have their own sizes (the slider there changes those)
const thumbSizeKeys = () => (isPhoneLayout() ? ['thumbRowHeightPhone', 'thumbMinWidthPhone'] : ['thumbRowHeight', 'thumbMinWidth']);

function applyThumbSize() {
	const [row, tile] = thumbSizeKeys();
	document.documentElement.style.setProperty('--s34-row', CONFIG[row] + 'px');
	document.documentElement.style.setProperty('--s34-tile', CONFIG[tile] + 'px');
}


// Top-level code from the original script, kept in its original order.
export function installBase() {
// Colour mode. All three are built from the dark design (White and OLED
// are converted from it - see recolorCss). "darkMode" is only read to
// move people over from the old on/off switch.
{
	const saved = loadSaved();
	if (saved.darkMode === false && !saved.theme) CONFIG.theme = 'white'; // old "dark mode off"
	if (!['white', 'dark', 'oled'].includes(CONFIG.theme)) CONFIG.theme = 'dark';
	document.documentElement.classList.add('s34-theme-' + CONFIG.theme);
	// Thumbnail extras ("below" needs the modern layout - without it, they stay on the picture)
	if (!['on', 'hover', 'below'].includes(CONFIG.thumbExtras)) CONFIG.thumbExtras = 'hover';
	if (CONFIG.thumbExtras === 'below' && !CONFIG.thumbGrid) CONFIG.thumbExtras = 'on';
	document.documentElement.classList.add('s34-tx-' + CONFIG.thumbExtras);
	if (!CONFIG.roundCorners) document.documentElement.classList.add('s34-square');
}

applyThumbSize();

try { matchMedia(PHONE_MQ).addEventListener('change', applyThumbSize); } catch (e) {}

// Phones: loading the next / previous post in advance costs mobile data,
// so it's off there unless you switched it on yourself
if (isPhoneLayout() && !('popupPreload' in loadSaved())) CONFIG.popupPreload = false;
}

export { params, isPostView, NO_HOVER, PHONE_MQ, isPhoneLayout, thumbSizeKeys, applyThumbSize };
