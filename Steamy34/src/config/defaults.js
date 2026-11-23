// ─────────────────────────────────────────────────────────────────────────────
//  config/defaults.js
//  Every setting with its default value.
// ─────────────────────────────────────────────────────────────────────────────

// =====================================================================
//  SETTINGS
//  These are the DEFAULTS. Use the gear button on the site to change
//  them - your choices are saved by Tampermonkey and survive updates.
// =====================================================================
const DEFAULTS = {
	// Download (B)
	fileNameStyle: 'brackets', // 'brackets' -> [character] [series] [artist].jpg
	// 'classic'  -> Character_Copyright_Artist_Resolution.jpg
	groupSeparator: '_',     // between copyright / character / artist / filename
	tagJoiner: '+',          // between multiple tags in the same group
	fileNamePostId: true,    // bracket style: add " #1234567" (the post number) - the post can be found again later
	maxTagsPerGroup: 3,      // e.g. 12 characters -> "a+b+c+etc"
	maxFilenameLength: 200,  // keep well below Windows' 255 limit
	wrapInBrackets: false,   // true -> [Copyright]_[Character]_[Artist]_file.jpg
	downloadKey: 'KeyB',     // hotkey (change it in the settings menu)
	browseKeys: 'arrows',    // popup: previous / next post with 'arrows' (← →), 'wasd' (A D) or 'both'
	favKey: 'KeyF',          // popup: favourite the post
	collectKey: 'KeyC',      // popup: add the post to a collection
	theaterKey: 'KeyT',      // popup: theater mode on / off
	followKey: 'KeyL',       // popup: follow / unfollow the post's artist
	showDownloadButton: true,// clickable "Download" button on single post pages
	trackDownloads: true,    // remember downloaded posts and mark them with ✓
	trackViewed: true,       // remember opened posts and mark them with 👁
	confirmRedownload: true, // ask before downloading a post you already downloaded
	batchDelay: 1200,        // ms between files when downloading several posts at once
	hideViewed: false,       // posts page: hide posts you already viewed (sidebar switch)
	hideDownloaded: false,   // posts page: hide posts you already downloaded (sidebar switch)
	hoverInfo: true,         // score and resolution on thumbnails while hovering
	collectionsSync: false,  // collections on all devices: their posts are favourited too (opt-in)
	thumbHeart: true,        // the ♥ on thumbnails (favButtons switches all ♥ - popup too)
	thumbDlButton: true,     // download button on thumbnails (hover)
	thumbSeenButton: true,   // "viewed" button on thumbnails (hover)
	thumbMarks: true,        // viewed / downloaded marks on thumbnails (tracking goes on either way)
	favButtons: true,        // ♥ favourite button on thumbnails and in the popup
	popupPreload: true,      // popup: load the next post in advance (once you stay on a post for a moment)

	// Fit to viewport
	padding: 10,             // px gap kept to the window edges
	fitToScreen: true,       // single post pages: fit the picture to the window (click it for its real size)
	allowUpscale: true,      // false -> only shrink, never enlarge
	useOriginalImage: true,  // swap the resized "sample" for the full-res original
	scrollToMedia: true,     // scroll so the media sits at the top of the window

	// Autoplay
	autoplay: true,
	muteIfBlocked: true,     // if autoplay with sound is blocked, retry muted

	// Blocklist buttons
	blocklistButtons: true,
	postTagChips: true,      // single post page: tags shown as chips like on thumbnails
	addToSearchButtons: true, // "+" next to tags on posts adds them to the current search
	reloadAfterBlock: false, // true -> reload the page so the change applies at once


	// Look
	theme: 'dark',           // colour mode: 'white', 'dark' or 'oled' (true black)
	darkMode: true,          // (old setting - "off" becomes the White theme)
	thumbGrid: true,
	thumbLayout: 'justified',// 'justified' = rows of equal height, original ratios, no gaps
	// 'grid'      = uniform square tiles
	thumbRowHeight: 220,     // px - target row height for 'justified'
	thumbRowHeightPhone: 220, // the same on phones - their own setting, so the Size slider in the ☰ Menu can change it apart from the computer's (Beta 3.7.1: back to 220, the user's wish - 320 was too big)
	thumbMinWidthPhone: 200, // square tiles on phones (as on computers)
	thumbMinWidth: 200,      // px - minimum tile width for 'grid'
	thumbGap: 6,             // px between tiles
	thumbFit: 'cover',       // 'grid' only: 'cover' crops to squares, 'contain' shows whole image
	thumbBadges: true,       // show a VIDEO / GIF label on animated posts
	thumbExtras: 'hover',    // tags, labels and buttons on thumbnails: 'on' the picture,
	// only on 'hover', or in a strip 'below' the picture
	roundCorners: false,     // false -> square corners everywhere (thumbnails, sidebar, chips, windows)
	homePage: true,          // rule34's start page as Steamy34's home (Beta 3.6): search, continue, recent, following
	accountPages: true,      // My Account and Options in Steamy34's look (Beta 3.7)
	matchSiteTheme: true,    // keep rule34's own Light / Dark theme in step with the colour mode (no white flash)
	videoServer: 'default',  // rule34's 'Preferred CDN location': default, eu, cusa, eusa, wusa, api
	siteSuggestions: false,  // rule34's own tag suggestion list (Steamy34 has its own in the search box)
	censorComments: true,    // Censored mode (X) also blurs comment texts and names

	// Following
	followingKey: 'KeyG',    // opens / closes the Following window (Beta 3.6)
	followButtons: true,     // bell (follow) next to artists (popup, post pages)
	checkFollowing: true,    // count new posts for followed artists & searches (in the background)
	tabBadge: true,          // "(12) rule34" in the browser tab while there are new posts

	// Hover preview on the posts page
	hoverPreview: true,      // play videos when hovering their thumbnail
	hoverDelay: 250,         // ms to hover before loading (avoids loading while just moving the mouse past)
	hoverVideoDelay: 500,    // ms for videos - they're bigger, so a quick mouse pass never starts one
	hoverMuted: true,        // browsers block sound until you click the page, so muted is most reliable
	hoverHighRes: true,      // show the full-quality image when hovering an image thumbnail
	thumbTagBar: true,       // artist & character tags at the bottom of each thumbnail
	tagBarLookup: true,      // load post pages in the background to find missing artist/character tags
	tagBarMax: 2,            // max tags shown per type (rest as "+N")

	// Search box
	searchChips: true,       // modern search: tags as chips, filter menus, recent searches
	searchMultiline: true,   // (only when searchChips is off) search box wraps and grows
	searchSuggestions: true, // tag suggestions while typing
	suggestionCount: 10,

	// Infinite scrolling on the posts page
	hideListTags: true,         // hide the tag list under the search on the posts page
	infiniteScroll: true,
	resumeOffer: true,          // back on a search you scrolled deep into: "Continue at page N"
	infiniteScrollMargin: 1200, // px before the bottom at which the next page starts loading
	pageDividers: true,         // show a small "Page N" line between loaded pages
	cleanupFarPages: true,      // unload pages you've scrolled far away from (saves memory)
	cleanupDistance: 4000       // px outside the window before a page is unloaded
};

export { DEFAULTS };
