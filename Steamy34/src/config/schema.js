// ─────────────────────────────────────────────────────────────────────────────
//  config/schema.js
//  Describes the settings window: sections, rows, labels and hints.
// ─────────────────────────────────────────────────────────────────────────────

// What the settings window shows, section by section.
// Row: [key, label, extra]; extra: options / min / max / unit / text /
// hotkey, hint (small grey line under the label), adv (under "Show advanced").
const SETTINGS_UI = [
	{ id: 'look', title: 'Look & feel', icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.3" fill="currentColor"/><circle cx="12" cy="7.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="10" r="1.3" fill="currentColor"/><path d="M12 21a3 3 0 0 1 0-6h2"/></svg>', rows: [
		['theme', 'Colour mode', { options: { white: 'White', dark: 'Dark', oled: 'OLED (true black)' } }],
		['censorComments', 'Censored mode also blurs comments', { hint: 'Censored mode (X, or the switch in the sidebar) blurs every picture and video – with this on, comment texts and names too, so screenshots are safe to share' }],
		['accountPages', 'Steamy34 look for My Account and Options', { hint: 'Tiles instead of a list of links on My Account, and rule34\'s Options sorted into groups – with tag bubbles for the blacklist. Off: the site\'s own pages' }],
		['matchSiteTheme', 'Match rule34\'s own theme', { adv: true, hint: 'Sets rule34\'s Light / Dark theme (in its Options) to fit your colour mode, so pages don\'t flash white while they load' }],
		['homePage', 'Steamy34 start page', { hint: 'rule34\'s start page with your search, where you left off, your recent searches and the newest posts from who you follow – off: the site\'s own start page' }],
		['thumbGrid', 'Modern thumbnail layout', { hint: 'Clean rows of thumbnails without gaps' }],
		['thumbLayout', 'Thumbnail shape', { options: { justified: 'Original ratios (rows)', grid: 'Square tiles' } }],
		['thumbBadges', 'VID / GIF labels on thumbnails', { hint: 'Small labels in the corner of animated posts' }],
		['roundCorners', 'Rounded corners', { hint: 'Off: square corners everywhere – thumbnails, sidebar, tag bubbles, buttons and windows' }],
		['thumbExtras', 'Tags & buttons on thumbnails', { options: { on: 'On the picture', hover: 'Only on hover', below: 'Below the picture' }, hint: 'Keep the pictures free. "Only on hover" still shows VID / GIF, viewed / downloaded marks and favourited ♥ – and on phones, where you can\'t hover, everything stays visible. "Below" needs the modern thumbnail layout' }],
		['thumbRowHeight', 'Row height (original ratios)', { min: 80, max: 600, unit: 'px', adv: true, hint: 'Also changed by the Size slider in the sidebar' }],
		['thumbMinWidth', 'Tile size (square tiles)', { min: 80, max: 600, unit: 'px', adv: true }],
		['thumbRowHeightPhone', 'Row height on phones', { min: 80, max: 600, unit: 'px', adv: true, hint: 'Phones have their own size – the Size slider in the ☰ Menu changes this one' }],
		['thumbMinWidthPhone', 'Tile size on phones', { min: 80, max: 600, unit: 'px', adv: true }],
		['thumbFit', 'Square tiles show', { options: { cover: 'Cropped to fill', contain: 'Whole image' }, adv: true }],
		['thumbGap', 'Gap between thumbnails', { min: 0, max: 40, unit: 'px', adv: true }]
	] },
	{ id: 'posts', title: 'Posts page', icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>', rows: [
		['hoverPreview', 'Play videos on hover'],
		['hoverHighRes', 'Full-quality image on hover'],
		['hoverInfo', 'Score & resolution on hover'],
		['thumbTagBar', 'Artist & character tags on thumbnails'],
		['favButtons', '♥ Favourite buttons', { hint: 'On thumbnails and in the popup – needs a rule34 login' }],
		['thumbHeart', '♥ on thumbnails', { hint: 'Your favourites page keeps it – it\'s how posts are removed there' }],
		['thumbDlButton', 'Download button on thumbnails', { hint: 'While hovering, next to the ♥. Computers only' }],
		['thumbSeenButton', '"Viewed" button on thumbnails', { hint: 'While hovering: mark a post as viewed / not viewed. Computers only' }],
		['thumbMarks', 'Show viewed / downloaded without hovering', { hint: 'The green download and blue eye stay on thumbnails you downloaded or viewed (on phones: a small corner icon). Off: only while hovering. Steamy34 keeps remembering either way' }],
		['infiniteScroll', 'Infinite scrolling', { hint: 'The next page loads when you reach the bottom' }],
		['resumeOffer', 'Offer to continue where you left off', { hint: 'Back on a search you had scrolled deep into? A small "Continue at page N" button takes you back there' }],
		['pageDividers', '"Page N" dividers'],
		['hideListTags', 'Hide the tag list under the search'],
		['hoverDelay', 'Hover delay for pictures', { min: 0, max: 2000, unit: 'ms', adv: true }],
		['hoverVideoDelay', 'Hover delay for videos', { min: 0, max: 3000, unit: 'ms', adv: true, hint: 'Videos are big – a short pause means passing the mouse over them never starts a download' }],
		['hoverMuted', 'Hover previews muted', { adv: true }],
		['tagBarLookup', 'Look up missing tags in the background', { adv: true }],
		['tagBarMax', 'Tags shown per type', { min: 1, max: 6, adv: true }],
		['infiniteScrollMargin', 'Start loading the next page', { min: 0, max: 5000, unit: 'px early', adv: true }],
		['cleanupFarPages', 'Unload far-away pages', { adv: true, hint: 'Saves memory on very long scrolls' }],
		['cleanupDistance', 'Unload distance', { min: 1000, max: 20000, unit: 'px', adv: true }]
	] },
	{ id: 'viewing', title: 'Viewing posts', icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 16l5-5 4 4 3-3 6 6" stroke-linecap="round"/></svg>', rows: [
		['browseKeys', 'Keys for previous / next post', { options: { arrows: 'Arrow keys  ← →', wasd: 'WASD  A D', both: 'Both' }, hint: 'With WASD, W / S also scroll to the comments and back' }],
		['favKey', 'Favourite key', { hotkey: true, hint: 'In the popup – click the box, then press a key' }],
		['collectKey', 'Add to collection key', { hotkey: true }],
		['theaterKey', 'Theater mode key', { hotkey: true }],
		['followKey', 'Follow key', { hotkey: true, hint: 'Follows (or unfollows) the post\'s artist' }],
		['popupPreload', 'Load the next post in advance', { hint: 'Once you stay on a post for a moment, the next one is ready when you get there. Off on phones by default (saves mobile data)' }],
		['autoplay', 'Autoplay videos'],
		['fitToScreen', 'Fit pictures to the screen', { hint: 'On single post pages. Off: pictures open at their real size. Either way, a click on the picture switches between the two' }],
		['allowUpscale', 'Enlarge small pictures to fit the screen'],
		['videoServer', 'Video server', { options: { default: 'Default (rule34 picks)', eu: 'EU', cusa: 'Central USA', eusa: 'East USA', wusa: 'West USA', api: 'API-CDN' }, hint: 'Videos stall or won\'t start? Try another server. The same as \"Preferred CDN location\" in rule34\'s Options' }],
		['useOriginalImage', 'Show the full-resolution picture', { hint: 'On single post pages, instead of the smaller sample' }],
		['muteIfBlocked', 'Play muted if sound is blocked', { adv: true }],
		['scrollToMedia', 'Scroll to the picture on post pages', { adv: true }],
		['padding', 'Gap to the window edges', { min: 0, max: 100, unit: 'px', adv: true }]
	] },
	{ id: 'following', title: 'Following', icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8.5a6 6 0 0 0-12 0c0 6.5-3 8.5-3 8.5h18s-3-2-3-8.5"/><path d="M13.7 20.5a2 2 0 0 1-3.4 0"/></svg>', rows: [
		['followingKey', 'Following window key', { hotkey: true, hint: 'Opens and closes the Following window – your artists\' newest posts in a grid' }],
		['followButtons', 'Follow buttons (bell) on artists', { hint: 'Next to artists in the popup and on post pages' }],
		['checkFollowing', 'Count new posts', { hint: 'For your followed artists – checked quietly in the background, at most every 20 minutes' }],
		['tabBadge', 'New posts in the browser tab', { hint: 'The tab shows "(12) rule34" while there are new posts – handy when rule34 sits in a background tab' }]
	] },
	{ id: 'search', title: 'Search', icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>', rows: [
		['searchChips', 'Modern search box', { hint: 'Tag bubbles, filters, favourite tags, and recent searches' }],
		['searchSuggestions', 'Tag suggestions while typing'],
		['siteSuggestions', 'rule34\'s own suggestion list', { adv: true, hint: 'The site\'s list under tag boxes, e.g. when you edit a post\'s tags. Off by default – Steamy34\'s suggestions in the search box don\'t need it' }],
		['suggestionCount', 'Number of suggestions', { min: 3, max: 30, adv: true }],
		['searchMultiline', 'Simple multi-line box (when the modern one is off)', { adv: true }]
	] },
	{ id: 'downloads', title: 'Downloads', icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M5 20h14"/></svg>', rows: [
		['downloadKey', 'Download hotkey', { hotkey: true, hint: 'Click the box, then press a key' }],
		['dlFolder', 'Download folder', { folder: true, hint: 'Save straight into any folder – e.g. Eagle\'s watch folder. The browser asks once per session whether Steamy34 may write there' }],
		['showDownloadButton', 'Show the Download button'],
		['trackDownloads', 'Remember downloaded posts', { hint: 'Download mark on thumbnails, green Download button' }],
		['trackViewed', 'Remember viewed posts', { hint: 'Small eye on thumbnails' }],
		['confirmRedownload', 'Ask before downloading a post again'],
		['collectionsSync', 'Collections on all your devices', { hint: 'Posts you put into a collection are favourited too, so they\'re on your phone as well (favourites page). Un-favourite one anywhere and it leaves its collections. Needs a rule34 login' }],
		['fileNameStyle', 'File names', { options: { brackets: '[character] [series] [artist]', classic: 'Character_Series_Artist_Resolution' }, hint: 'Readable names with spaces – handy for sorting in picture libraries' }],
		['fileNamePostId', 'Add the post number to file names', { hint: 'e.g. "[tracer] [overwatch] [someartist] #1234567.jpg" – so you can always find the post again. Bracket style only' }],
		['batchDelay', 'Pause between batch downloads', { min: 300, max: 10000, unit: 'ms', adv: true }],
		['maxTagsPerGroup', 'Max tags per group in file names', { min: 1, max: 20, adv: true }],
		['wrapInBrackets', 'Wrap groups in [brackets]', { adv: true, hint: 'Classic style only' }],
		['groupSeparator', 'Group separator', { text: true, adv: true, hint: 'Classic style only' }],
		['tagJoiner', 'Tag joiner', { text: true, adv: true, hint: 'Classic style only' }],
		['maxFilenameLength', 'Max file name length', { min: 60, max: 250, adv: true }]
	] },
	{ id: 'tags', title: 'Tags & blacklist', icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4" fill="currentColor"/></svg>', rows: [
		['blocklistButtons', 'Blacklist buttons (⊘) next to tags'],
		['addToSearchButtons', '+ / − next to tags', { hint: 'Add a tag to your search or take it out' }],
		['postTagChips', 'Tags as bubbles on single posts'],
		['reloadAfterBlock', 'Reload the page after blocking', { adv: true }]
	] }
];

export { SETTINGS_UI };
