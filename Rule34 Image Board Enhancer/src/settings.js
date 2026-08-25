// settings.js – zentrale Einstellungen (GM-Storage) + Custom-Sites.
// Ersetzt die 17 top-level `await GM.getValue(...)`-Aufrufe der Einzeldatei.
// Alle Module lesen/schreiben über das gemeinsame `settings`-Objekt (Muster:
// `state`-Objekt des Rule34 Favorites Enhancers). loadSettings() läuft in
// init.js VOR jedem anderen Setup – gleiche Reihenfolge wie im Original.

export const DEFAULT_SETTINGS = {
    resizeImageToFit: true,
    resizeVideoToFit: true,
    autoplayVideos: true,
    autoScrollToContent: true,
    updateWithWindowResize: false,
    updateScrollOnWindowResize: false,
    showFitButton: false,
    showScrollButton: false,
    removeFluid: false,
    videoVolume: 0,
    alwaysShowScrollbars: false,
    resizeButton: 'BracketLeft',
    scrollButton: 'BracketRight',
    showFavoriteTags: { draw: true, open: false },
    favoriteTags: {},
    showFavoriteTagsUSER: { draw: true, open: false },
    favoriteTagsUSER: {},
    customSites: {},
};

export const settings = { ...DEFAULT_SETTINGS };

export async function loadSettings() {
    settings.resizeImageToFit = await GM.getValue('resizeImageToFit', DEFAULT_SETTINGS.resizeImageToFit);
    settings.resizeVideoToFit = await GM.getValue('resizeVideoToFit', DEFAULT_SETTINGS.resizeVideoToFit);
    settings.autoplayVideos = await GM.getValue('autoplayVideos', DEFAULT_SETTINGS.autoplayVideos);
    settings.autoScrollToContent = await GM.getValue('autoScrollToContent', DEFAULT_SETTINGS.autoScrollToContent);
    settings.updateWithWindowResize = await GM.getValue('updateWithWindowResize', DEFAULT_SETTINGS.updateWithWindowResize);
    settings.updateScrollOnWindowResize = await GM.getValue('updateScrollOnWindowResize', DEFAULT_SETTINGS.updateScrollOnWindowResize);
    settings.showFitButton = await GM.getValue('showFitButton', DEFAULT_SETTINGS.showFitButton);
    settings.showScrollButton = await GM.getValue('showScrollButton', DEFAULT_SETTINGS.showScrollButton);
    settings.removeFluid = await GM.getValue('removeFluid', DEFAULT_SETTINGS.removeFluid);
    settings.videoVolume = await GM.getValue('videoVolume', DEFAULT_SETTINGS.videoVolume);
    settings.alwaysShowScrollbars = await GM.getValue('alwaysShowScrollbars', DEFAULT_SETTINGS.alwaysShowScrollbars);
    settings.resizeButton = await GM.getValue('resizeButton', DEFAULT_SETTINGS.resizeButton);
    settings.scrollButton = await GM.getValue('scrollButton', DEFAULT_SETTINGS.scrollButton);
    settings.showFavoriteTags = await GM.getValue('showFavoriteTags', DEFAULT_SETTINGS.showFavoriteTags);
    settings.favoriteTags = await GM.getValue('favoriteTags', DEFAULT_SETTINGS.favoriteTags);
    settings.showFavoriteTagsUSER = await GM.getValue('showFavoriteTagsUSER', DEFAULT_SETTINGS.showFavoriteTagsUSER);
    settings.favoriteTagsUSER = await GM.getValue('favoriteTagsUSER', DEFAULT_SETTINGS.favoriteTagsUSER);
    settings.customSites = await GM.getValue('customSites', DEFAULT_SETTINGS.customSites);
}
