// ─────────────────────────────────────────────────────────────────────────────
//  features/site-settings.js
//  Mirrors settings into rule34 cookies (theme, video server, switches).
// ─────────────────────────────────────────────────────────────────────────────
import { CONFIG, saveSettingsNow } from '../config/settings.js';
import { readSiteCookie, removeSiteCookie, writeSiteCookie } from '../lib/site.js';

// "Preferred CDN location": the same four cookies the site's Options set
const VIDEO_SERVERS = {
	default: { label: 'Default' },
	eu:   { label: 'EU', loc: 'EU', vid: 'https://ws-cdn-video.rule34.xxx/', img: 'https://wimg.rule34.xxx/', thumb: 'https://wimg.rule34.xxx/' },
	cusa: { label: 'Central USA', loc: 'Central USA', vid: 'https://uswebm.rule34.xxx/', img: 'https://wimg.rule34.xxx/', thumb: 'https://us.rule34.xxx/' },
	eusa: { label: 'East USA', loc: 'East USA', vid: 'https://nymp4.rule34.xxx/', img: 'https://wimg.rule34.xxx/', thumb: 'https://us.rule34.xxx/' },
	wusa: { label: 'West USA', loc: 'West USA', vid: 'https://ahrimp4.rule34.xxx/', img: 'https://wimg.rule34.xxx/', thumb: 'https://us.rule34.xxx/' },
	api:  { label: 'API-CDN', loc: 'API-CDN', vid: 'https://api-cdn-mp4.rule34.xxx/', img: 'https://api-cdn.rule34.xxx/', thumb: 'https://api-cdn.rule34.xxx/' }
};

const VS_APPLIED_KEY = 'steamy34_vserver_applied';

function videoServerFromCookie() {
	const loc = readSiteCookie('domain_override_location');
	return Object.keys(VIDEO_SERVERS).find(k => loc && VIDEO_SERVERS[k].loc === loc) || 'default';
}

function writeVideoServer(key) {
	const s = VIDEO_SERVERS[key] || VIDEO_SERVERS.default;
	if (!s.loc) ['vid_domain_override', 'img_domain_override', 'domain_override_location', 'thumb_domain_override'].forEach(removeSiteCookie);
	else {
		writeSiteCookie('vid_domain_override', s.vid);
		writeSiteCookie('img_domain_override', s.img);
		writeSiteCookie('domain_override_location', s.loc);
		writeSiteCookie('thumb_domain_override', s.thumb);
	}
	try { GM_setValue(VS_APPLIED_KEY, key); } catch (e) {}
}

// Changed in Steamy34's settings -> into the cookies. Changed on the site
// (its Options) -> Steamy34's setting follows. The first time, Steamy34
// takes over whatever the site has.
function syncVideoServer() {
	let applied;
	try { applied = GM_getValue(VS_APPLIED_KEY, null); } catch (e) { return; }
	const site = videoServerFromCookie();
	if (applied === null || (applied === CONFIG.videoServer && site !== applied)) {
		try { GM_setValue(VS_APPLIED_KEY, site); } catch (e) {}
		if (CONFIG.videoServer !== site) saveSettingsNow({ videoServer: site });
		return;
	}
	if (applied !== CONFIG.videoServer) writeVideoServer(CONFIG.videoServer);
}

function syncSiteSwitches() {
	// rule34's theme cookie follows the colour mode (pages arrive dark - no white flash)
	if (CONFIG.matchSiteTheme) {
		const want = CONFIG.theme === 'white' ? 'light' : 'dark';
		if (readSiteCookie('theme') !== want) writeSiteCookie('theme', want);
	}
	// the site's own suggestion list (it reads this itself)
	try {
		const want = CONFIG.siteSuggestions ? 'true' : 'false';
		if (localStorage.getItem('doAutocomplete') !== want) localStorage.setItem('doAutocomplete', want);
	} catch (e) {}
	syncVideoServer();
}


// Top-level code from the original script, kept in its original order.
export function installSiteSettings() {
try { syncSiteSwitches(); } catch (e) { console.warn('[Steamy34] Site settings:', e); }
}

export { VIDEO_SERVERS, VS_APPLIED_KEY, videoServerFromCookie, writeVideoServer, syncVideoServer, syncSiteSwitches };
