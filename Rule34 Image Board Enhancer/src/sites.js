// sites.js – Site-Konfiguration: rule34-Sonderfall + Custom-Sites-Setup.
// configureSites() setzt toolbarDOM/playerDOM im shared state (core.js) und
// hängt auf unbekannten Sites die Setup-/Delete-Buttons ein (wie das Original).
import { state, debugMode } from './core.js';
import { settings } from './settings.js';

export function configureSites() {
    if (debugMode) console.log('Function: configureSites');
    if (state.site === 'rule34.xxx') {
        state.toolbarDOM = '.sidebar > div';
        state.playerDOM = '#gelcomVideoContainer';
    } else if (settings.customSites[state.site]) {
        const obj = settings.customSites[state.site];
        if (obj.toolbarDOM) state.toolbarDOM = obj.toolbarDOM;
        document.body.insertAdjacentHTML('beforeend', "<button id='ibenhancerDeleteConfigButton' style='position: absolute; top: 0px; right: 0px; z-index: 9999999; color: black; background-color: whitesmoke; font-size: 12px;'>Delete site config.</button>");
        document.getElementById('ibenhancerDeleteConfigButton').addEventListener('click', deleteSiteConfig);
    } else {
        document.body.insertAdjacentHTML('beforeend', "<button id='ibenhancerSetupButton' style='position: absolute; top: 0px; right: 0px; z-index: 9999999; color: black; background-color: whitesmoke; font-size: 12px;'>Setup Image Board Enhancer</button>");
        document.getElementById('ibenhancerSetupButton').addEventListener('click', addSiteConfig);
        console.warn('This site is not supported, but may still work.');
    }
}

function addSiteConfig() {
    const config = JSON.parse(prompt("Enter config in JSON format.", '{"toolbarDOM": ".sidebar form", "containerDOM": "#content", "imageDOM": "#image", "thumbnailDOM": ".thumb" }'));
    if (!config || Object.keys(config).length === 0) {
        alert('Config not valid.');
    } else {
        settings.customSites[state.site] = config;
        GM.setValue('customSites', settings.customSites);
        alert('Config saved.');
        location.reload();
    }
}

function deleteSiteConfig() {
    delete settings.customSites[state.site];
    GM.setValue('customSites', settings.customSites);
    alert('Config deleted.');
    location.reload();
}
