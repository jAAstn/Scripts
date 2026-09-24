// ========== RECHTSKLICK ZUM SPEICHERN ERLAUBT ==========
// Blendet Werbe-/Overlay-Elemente aus (CSS) und verhindert das Standard-
// Kontextmenü, damit Rechtsklick-Speichern in Browsern funktioniert,
// die das per CSS unterbinden wollen.
		(function() {
			"use strict";
			const css = `
        /* 1) Nicht-interaktive Klick-F\xE4nger-Overlays neben dem Bild-Container deaktivieren */
        ._aagu + div,
        ._aagv + div {
            pointer-events: none !important;
        }

        /* 2) Carousel-Navigation garantiert klickbar */
        ._aagu + div button,
        ._aagv + div button,
        [aria-label="Next"],
        [aria-label="Previous"] {
            pointer-events: auto !important;
        }

        /* 3) Bilder selbst empfangen Klicks/Rechtsklicks */
        ._aagv img,
        ._aagu img,
        article img {
            pointer-events: auto !important;
            user-select: auto !important;
        }
    `;
			if (typeof GM_addStyle !== "undefined") {
				GM_addStyle(css);
			} else {
				const style = document.createElement("style");
				style.type = "text/css";
				style.appendChild(document.createTextNode(css));
				(document.head || document.documentElement).appendChild(style);
			}
			document.addEventListener('contextmenu', e => {
				if (e.target.closest('img')) e.preventDefault();
			}, true);
			// document.addEventListener("contextmenu", (e) => e.preventDefault());
		})();
