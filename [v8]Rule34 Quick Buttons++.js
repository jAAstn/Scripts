// ==UserScript==
// @name        Rule34 Quick Buttons++
// @namespace   miep
// @match       https://rule34.xxx/*
// @match       https://rule34.xxx/index.php?page=post&s=list&tags=*
// @match       https://rule34.xxx/index.php?page=post&s=view&id=*&tags=*
// @grant       none
// @version     8
// @author      jAstn (modified by Gemini)
// @description Adds quick tag buttons instantly using MutationObserver for dynamic pages.
// @icon        https://i.imgur.com/A4mCAUN.png
// @license     MIT
// @run-at      document-end
// ==/UserScript==

function initializeButtons() {
    const searchField = document.getElementsByName("tags")[0];

    // Berücksichtigt die verschiedenen Namen des Such-Buttons auf Haupt- und Unterseiten
    const searchButton = document.getElementsByName("tag-search")[0] || document.getElementsByName("searchDefault")[0] || document.querySelector('input[type="submit"]');

    if (!searchField) return; // Abbruch, falls das Suchfeld wider Erwarten nicht geladen ist

    let boxShadowHidden = false;

    // A list of special tags that should NOT be grouped within parentheses
    const EXCLUDE_TAGS = [
        "-animated",
        "-video",
        "height:>1000",
        "sort:score",
        "-animation",
        "-gif",
    ];

    function formatTagsWithTilde() {
        let tags = searchField.value
            .replace(/[()]/g, "")           // Remove parentheses
            .replace(/~/g, "")              // Remove existing tildes
            .trim()
            .split(/\s+/)
            .filter(Boolean);              // Filter out empty strings

        let groupedTags = [];
        let specialTags = [];

        for (let tag of tags) {
            if (EXCLUDE_TAGS.includes(tag)) {
                specialTags.push(tag);
            } else {
                groupedTags.push(tag);
            }
        }

        let groupedStr = groupedTags.length > 0 ? `( ${groupedTags.join(" ~ ")} )` : "";
        let specialStr = specialTags.join(" ");

        searchField.value = [groupedStr, specialStr].filter(Boolean).join(" ").trim();
        // Die automatische Suche wurde hier entfernt.
    }

    // Creates a toggle button
    function createButton(text, innerHTML, customHandler) {
        const button = document.createElement("button");
        button.innerHTML = innerHTML;
        button.style.cursor = "pointer";
        button.style.margin = "2px 5px 2px 0";
        button.onclick = function (event) {
            event.preventDefault(); // Verhindert, dass das Formular direkt abgesendet wird
            if (typeof customHandler === "function") {
                customHandler();
            } else {
                searchField.value += " " + text;
            }
        };
        return button;
    }

    // --- Create Buttons ---
    const TildeTagsButton = createButton("", "~ Tags", formatTagsWithTilde);
    const sortScoreanimatedButton = createButton("sort:score -animated -video height:>1000 -animation -gif", "Combined");
    const sortScoreButton = createButton("sort:score", "Sort by Score");
    const animatedButton = createButton("-animated -video -animation -gif", "No Animation");
    const HeightButton = createButton("height:>1000", "Height");

    // --- Add Buttons to the Page ---
    // Versucht den normalen Container zu finden (für Unterseiten)
    let tagSearchContainer = document.getElementsByClassName("tag-search")[0];

    // Wenn der Container nicht existiert (wie auf der Hauptseite), erstelle einen eigenen
    if (!tagSearchContainer) {
        const form = searchField.closest("form");
        if (form) {
            tagSearchContainer = document.createElement("div");
            tagSearchContainer.style.marginTop = "10px";
            tagSearchContainer.style.display = "flex";
            tagSearchContainer.style.justifyContent = "center"; // Zentriert die Buttons auf der Hauptseite
            tagSearchContainer.style.flexWrap = "wrap";
            form.appendChild(tagSearchContainer);
        }
    }

    // Buttons zum gefundenen oder neu erstellten Container hinzufügen
    if (tagSearchContainer) {
        tagSearchContainer.appendChild(TildeTagsButton);
        tagSearchContainer.appendChild(sortScoreanimatedButton);
        tagSearchContainer.appendChild(sortScoreButton);
        tagSearchContainer.appendChild(animatedButton);
        tagSearchContainer.appendChild(HeightButton);
    }
}

// --- Loader using MutationObserver ---
// Wir warten nun auf das Suchfeld ("tags") anstatt auf den Container,
// da das Suchfeld auf *jeder* Seite vorhanden ist.
const observer = new MutationObserver((mutations, obs) => {
    const searchField = document.getElementsByName("tags")[0];
    if (searchField) {
        initializeButtons();
        obs.disconnect();
    }
});

// Start observing
observer.observe(document.documentElement, {
    childList: true,
    subtree: true
});