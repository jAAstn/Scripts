/**
 * All mutable script state that is shared across modules.
 *
 * The original build kept these in one closure; modules cannot share a `let`
 * binding for writes, so every cross-module value lives here as a property.
 * Reads and writes are plain property access (`state.galleryOpen`).
 */
import { DS } from './constants.js';
import { clamp } from './util.js';
import { readSavedPanel } from './prefs.js';

/** Matches the current tab's thread scope, used to key persisted failures. */
export const getDownloadFailureScope = () => {
	const match = location.pathname.match(/\/threads\/[^/]*\.(\d+)(?:\/|$)/i);
	return match ? 'thread:' + match[1] : 'page:' + location.pathname;
};

export const state = {
	/* ---------------------------- auto scroll ---------------------------- */
	autoScrollEnabled: !!GM_getValue('autoScrollEnabled', false),
	autoScrollSpeed: Number(GM_getValue('autoScrollSpeed', DS)),
	autoScrollDirection: Number(GM_getValue('autoScrollDirection', 1)) === -1 ? -1 : 1,
	autoScrollTimer: null,

	/* ------------------------------ panel ------------------------------- */
	mobileMode: !!GM_getValue('mobileMode', false),
	panelHidden: !!GM_getValue('panelHidden', false),
	moreControlsOpen: !!GM_getValue('moreControlsOpen', false),
	scriptInfoFontScale: clamp(Number(GM_getValue('scriptInfoFontScale', GM_getValue('panelFontScale', 100))) || 100, 50, 200),
	galleryInfoHidden: !!GM_getValue('galleryInfoHidden', false),
	slideshowInterval: Number(GM_getValue('gallerySlideshowInterval', 1)),
	infoScale: Number(GM_getValue('galleryInfoScale', 1)),
	savedPanel: readSavedPanel(),
	restoringPanelDefaults: false,
	resettingAllSettings: false,

	/* --------------------------- shared video --------------------------- */
	sharedVideoVolume: 1,
	sharedVideoMuted: true,
	applyingSharedVideoSettings: false,

	/* ---------------------------- preloading ---------------------------- */
	loading: true,
	preloadFinished: false,
	preloadDiscoveryComplete: false,
	totalImages: 0,
	loadedImages: 0,
	failedImages: 0,
	resolvedImages: 0,
	preparedImages: 0,
	backgroundStatusVisible: false,

	/* -------------------------- image controls -------------------------- */
	allImagesHidden: false,
	allImagesExpanded: false,
	expandAllButton: undefined,

	/* ------------------------------ gallery ----------------------------- */
	galleryOpen: false,
	galleryItems: [],
	galleryAllItems: [],
	galleryIndex: 0,
	galleryHideImages: false,
	galleryHideGifs: false,
	galleryHideVideos: false,
	galleryScale: 1,
	galleryPanX: 0,
	galleryPanY: 0,
	galleryRenderFrame: null,
	galleryPanning: false,
	galleryStartX: 0,
	galleryStartY: 0,
	galleryPausedAutoScroll: false,
	slideshowTimer: null,
	currentInfoImage: null,
	activeGalleryMedia: null,
	galleryUiHidden: false,
	galleryFileViewOpen: GM_getValue('galleryFileViewOpen', true) !== false,

	/* ----------------------------- media api ---------------------------- */
	rgToken: '',
	rgTokenAt: 0,
	persistedOriginalCache: {},

	/* ---------------------------- downloads ----------------------------- */
	downloadItems: [],
	downloadSelected: new Set(),
	downloadRunning: false,
	downloadCancel: false,
	activeDownloadFailureScope: getDownloadFailureScope(),
	downloadThumbnailSize: clamp(Number(GM_getValue('downloadThumbnailSize', 180)) || 180, 100, 420),
	downloadFullscreenActive: false,

	/* --------------------------- script info ---------------------------- */
	changelogOverlay: null,
	scriptCodeOverlay: null,
};
