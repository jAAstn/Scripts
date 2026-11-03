import { state } from '../core/state.js';
import { SCRIPT_VERSION } from '../core/constants.js';
import { changelogButton } from './overlay.js';

let localChangelogCard, legacyChangelogText, legacy19110Text, changelogEntries, changelogHeading;

export function initChangelog(){
		localChangelogCard=document.createElement('article');

		localChangelogCard.className='sc-changelog-current';

		localChangelogCard.innerHTML=`
 <h2>Current Installed Build — v${SCRIPT_VERSION}</h2>
 <ul>
  <li>Added buttons to save your panel defaults.</li>
  <li>Added a preview strip to Gallery View.</li>
  <li>Added more information to the Script Info section.</li>
  <li>Added the Refresh Images button.</li>
  <li>Improved thumbnail support.</li>
  <li>Fixed an issue with the old thumbnail-generation method.</li>
 </ul>`;

		state.changelogOverlay.body.appendChild(localChangelogCard);


		legacyChangelogText=`SimpCity Media Assistant

Changelog — v19.1.10 to v19.2.36

A major update focused on improving the media gallery, download manager, mobile experience, media compatibility, customization, and overall usability.

Gallery & Media Viewing
• Added a fullscreen media gallery for browsing images, GIFs, videos, and supported embedded media.
• Added individual Gallery View buttons to forum posts, positioned at the top of each post.
• Improved on-screen gallery navigation buttons, including sizing, positioning, and alignment.
• Improved mouse and touch dragging for panning zoomed images.
• Improved gallery handling for embedded videos and supported media providers.
• Added separate filters to hide images, GIFs, and videos.
• Added slideshow functionality with adjustable playback intervals.
• Added controls to open original media, jump to the source post, and download the current item.

Media Information Panel
• Improved video and GIF metadata detection to retrieve available information from supported media sources.
• Improved information panel resizing and reset behavior.

Download Manager
• Added download menu button with a dedicated fullscreen media library.
• Added an option to attach the Download Menu directly inside the floating control panel.
• Added the ability to switch between fullscreen and attached download views.
• Added a thumbnail-size slider for adjusting the media library layout.
• Added filtering for all media, images, GIFs, and videos.
• Added a search function available in fullscreen mode.
• Added individual file downloads.
• Added multiple-file selection, Select All, Clear Selection, and Download Selected.
• Added download progress indicators.
• Added a Stop Downloads control.
• Added a Failed Downloads section that identifies files that fail to download.
• Added individual failed-file status indicators and error information.

Image Preloading & Media Detection
• Fixed preloading not showing original file and using a thumbnail instead.
• Improved automatic image preloading.
• Added progress information while original media is loading.
• Improved thumbnail previews for supported media sources.

Navigation & Sorting
• Added button for navigation to the most recent post.

Script Info
• Added a fullscreen Script Info page accessible from the More Controls section.

Settings & Persistence
• Improved panel location persistence and preference saving through Tampermonkey storage.

Compatibility, Permissions & Bug Fixes
• Added additional Tampermonkey @connect permissions for supported image and media domains.
• Improved cross-origin media access handling.`;


		legacy19110Text=`Change Log

New Features
• Added Sort by Reaction button.
• Added Sort by Date button.
• Added a More Controls button to keep the main interface cleaner and less cluttered.
• Added Previous Page navigation.
• Added Next Page navigation.
• Added an Image Information Panel in Gallery View, displaying useful details about the currently viewed image.
• Added a Skip Image Preloading button, allowing users to bypass preloading if a thread takes too long or gets stuck.
• Improved overall keyboard support and keybind handling in Gallery Mode.

Improvements
• Greatly improved mobile support and cleaned up the mobile interface for a better experience on smaller screens.
• Improved the overall layout and organization of the control panel.

Fixes & Changes
• Fixed an issue with Expand All Images.
• Removed individual post support for expanding images, as it was unnecessary and simplified the feature.

Known Issues
• There is currently a minor issue with resetting the Image Information Panel. This will be addressed in a future update.`;


		changelogEntries=[
			{version:'19.2.66',date:'November 2, 2026',links:[],notes:`Added buttons to save your panel defaults.
Added a preview strip to Gallery View.
Added more information to the Script Info section.
Added the Refresh Images button.
Improved thumbnail support.
Fixed an issue with the old thumbnail-generation method.`},
			{version:'19.2.43',date:'October 31, 2026',links:[1982324],notes:`Added buttons to the Download Menu for better individual file navigation.
Added a Hide UI button to the gallery, mainly for better mobile visibility.
Added better file download destination support so the script stops prompting for common destination sites regarding downloads.
Added a Download Menu retry button to failed-download notifications.
Added improved persistence for failed-download notifications.
Fixed some files not resolving original images.`},
			{version:'19.2.38',date:'October 31, 2026',links:[1981541],notes:'No separate release notes were included in the supplied changelog.'},
			{version:'19.2.37',date:'October 31, 2026',links:[1981506,1981505,1981503,1981491,1981489,1981484,1981482,1981480,1981479,1981478],notes:legacyChangelogText},
			{version:'19.1.10',date:'Late October 2026',links:[1976073,1976072],notes:'These two revision entries were labeled “last week” in the supplied history. The exact publication day was not included in that source.'},
			{version:'19.1.10',date:'September 7, 2026',links:[1924174],notes:legacy19110Text},
			{version:'18.0.1',date:'April 2, 2026',links:[1788708],notes:'Added a reset panel button attached to Tampermonkey (use this if it disappears).\nAdded a mobile button and better mobile functionality.\nAdded a hide panel button.\nChanged some button labels to support mobile.\nUpdated the script description.\nCleaned up some comments and added an image.'},
			{version:'18.0.0',date:'April 2, 2026',links:[1788692],notes:'Added a reset panel button attached to Tampermonkey.\nAdded a mobile button and better mobile functionality.\nAdded a hide panel button.\nChanged some button labels to support mobile.\nUpdated the script description.'},
			{version:'17.00.0',date:'March 16, 2026',links:[1776291],notes:'No separate release notes were included in the supplied changelog.'},
			{version:'16.80.0',date:'February 9, 2026',links:[1752137],notes:'Revision date converted from the date supplied in the changelog.'},
			{version:'16.80.0',date:'January 31, 2026',links:[1745660,1745654],notes:'Greasy Fork version history lists these revisions as January 31, 2026.'}
		];


		changelogHeading=document.createElement('h2');

		changelogHeading.className='sc-changelog-heading';

		changelogHeading.textContent='Greasy Fork Release History';

		state.changelogOverlay.body.appendChild(changelogHeading);


		changelogEntries.forEach((entry,index)=>{
			const details=document.createElement('details');
			details.className='sc-changelog-entry';
			if(index===0)details.open=true;
			const summary=document.createElement('summary');
			const version=document.createElement('span');
			version.textContent='v'+entry.version;
			const date=document.createElement('span');
			date.className='sc-changelog-date';
			date.textContent=entry.date;
			summary.append(version,date);
			details.appendChild(summary);
			const content=document.createElement('div');
			content.className='sc-changelog-content';
			content.textContent=entry.notes;
			details.appendChild(content);
			const links=document.createElement('div');
			links.className='sc-changelog-version-links';
			entry.links.forEach((id,linkIndex)=>{
				const link=document.createElement('a');
				link.className='sc-changelog-version-link';
				link.href=`https://greasyfork.org/en/scripts/564652-simpcity-media-assistant-downloader?version=${encodeURIComponent(id)}`;
				link.target='_blank';
				link.rel='noopener noreferrer';
				link.textContent=entry.links.length>1?`View revision ${linkIndex+1} (${id}) on Greasy Fork`:'View this version on Greasy Fork';
				links.appendChild(link);
				if(linkIndex<entry.links.length-1)links.appendChild(document.createTextNode(' · '));
			});
			details.appendChild(links);
			state.changelogOverlay.body.appendChild(details);
		});


		changelogButton.addEventListener('click',()=>{
			state.changelogOverlay.open();
		});
}
