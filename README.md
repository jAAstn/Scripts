[v11.74]+++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition - v11.74) +++

// CHANGELOG 11.74:
// OPT: Globales 'wheel'-Event dynamisch an den Fullscreen-Status gekoppelt. Das Event
//      (mit passive: false) wird jetzt nur noch registriert, wenn der Vollbildmodus aktiv ist,
//      was Performance-Warnungen und Ruckler beim normalen Scrollen der Seite verhindert.
// OPT: MutationObserver für den Auto-Scroll auf Micro-Performance getrimmt. Ein neuer
//      Quick-Check prüft vorab, ob die neu eingefügten Nodes überhaupt Video-Elemente
//      enthalten könnten, bevor der 250ms-Debounce-Timer gestartet wird.
// REFACTOR: HUD-Styling von Inline-Styles (style.cssText) komplett in das globale
//           Stylesheet ausgelagert. Verbessert die Lesbarkeit und senkt den Rendering-Overhead.
// CHANGELOG 11.73:
// FIX: Blockiertes Mouse-4 Fullscreen-Toggle bei aktiven nativen HTML5 Video-Controls behoben.
//      Klicks auf die Timeline/Steuerungsleiste im User-Agent #shadow-root verschluckten
//      zuvor 'pointerdown'-Events und machten einen zusätzlichen Linksklick im Video nötig.
// OPT: Multi-Event-Handling (pointerdown, mousedown, mouseup) mit intelligentem
//      300ms Debounce-Schutz integriert, um Mouse-4-Eingaben trotz Shadow-DOM-Fokus abzufangen.
// FIX: Fokus-Bereinigung (.blur()) auf document.activeElement beim Verlassen des
//      Fullscreens erzwungen, damit die Media-Leiste nicht länger fälschlicherweise markiert bleibt.
// CHANGELOG 11.72b:
// OPT: requestAnimationFrame (Throttling) direkt in showHUD-Funktion integriert.
// CHANGELOG 11.72:
// FIX: HUD-Anzeige auf direkten Video-Tabs (z.B. pixeldrain.eu.cc) repariert.
// FIX: HUD-Anzeige auf direkten Video-Tabs repariert. Wo das Video ohne Wrapper geladen wird
//      Native <video>-Fullscreen-Aufrufe werden nun durch den Host-Wrapper
//      ersetzt, damit das Overlay sichtbar bleibt, inkl. angepasster Blacklist-Regel.
// CHANGELOG 11.71:
// FIX: Auto-Scroll bei Hintergrund-Tabs (Background Tabs) repariert (z.B. fileditchfiles.me).
//      Scroll-Vorgang pausiert via Page Visibility API (visibilitychange), bis der
//      Nutzer den Tab aktiv fokussiert. Verhindert ins Leere laufende Retries.
// OPT: Layout-Shift Korrektur hinzugefügt. Das Script lauscht nun auf 'loadedmetadata',
//      um nach plötzlichen Größenänderungen des Videos sauber nachzuscrollen.
// OPT: Retry-Schleife für dynamische Seiten von 10 auf 15 Versuche erhöht.
// CHANGELOG 11.70:
// REFACTOR: Globaler HTMLVideoElement.requestFullscreen Prototype-Patch entfernt.
//           Mouse-4 nutzt jetzt gezielte Fullscreen-Targets: Iframe, Player-Container,
//           Player-API oder temporären Fullscreen-Host.
// NEW: Temporärer .video-control-fullscreen-host ersetzt den alten permanenten Wrapper-Fallback.
//      Host wird beim Fullscreen-Exit automatisch zurückgebaut.
// FIX: HUD hängt jetzt strikt am aktiven document.fullscreenElement.
// FIX: Wheel-Steuerung nutzt das aktive Fullscreen-Video statt global document.querySelector('video').
// OPT: Auto-Scroll MutationObserver ist wieder aktiv, aber debounced.
// OPT: findBestVideo() cached den besten Treffer und filtert Preview-/Thumbnail-Videos früher.
// OPT: Context-Menu-Observer läuft nur noch während Fullscreen aktiv ist und ist enger scoped.
// CLEANUP: Site-Regeln für Mouse-4, Auto-Scroll und manuelle Scroll-Overrides zentralisiert.
// CHANGELOG 11.60:
// FIX: Pornone.com Videoseiten (/XYZ/XYZ2/XYZ3/?:#related[1-5])) – Mouse‑4 ignoriert jetzt Klicks
//      auf Vorschaubilder im .js‑related Container. Kein ungewollter Fullscreen mehr.
// CHANGELOG 11.55:
// FIX: .jw player CONTEXT MENU
// CHANGELOG 11.5:
// FIX: Cyberfile.me (Plyr) – Spezieller Handler verhindert Wrapper‑Kollision.
//      Fullscreen, HUD, Scroll & Volume funktionieren jetzt zuverlässig.
// CHANGELOG 11.4:
// FIX: Gofile.io Album‑Wechsel – Fullscreen funktioniert jetzt zuverlässig für jedes Video.
//      Der Maus‑4‑Handler nutzt gezielte Fullscreen‑Targets und überspringt die Button‑Suche.
// CHANGELOG : Eingefügt : 11.3
// FIX : Kompatibilität mit pornone.com & ähnlichen Seiten hergestellt.
//       - Deaktivierung von Observers auf problematischen Seiten
//       - Elimination von Race Conditions mit seiteninternen JS-Funktionen
//       - Spezifischer Error-Handler für "classList of null" Fehler
// CHANGELOG : Eingefügt : 11.2
// FIX : Auto-Scroll Regression aus v11.1 behoben. findBestVideo() erfordert wieder
//       offsetWidth >= MIN_VIDEO_WIDTH — verhindert Scroll auf versteckte/Mini-Videos.
//       waitForVideoAndScroll() startet jetzt mit 500ms Delay statt sofort.
// CHANGELOG : Eingefügt : 11.1
// NEW : Auto-Scroll komplett überarbeitet. Drei parallele Mechanismen statt einem:
//       1. Priorisierte Selector-Liste findet Videos auch bevor offsetWidth gesetzt ist.
//       2. Retry-Schleife (10x × 500ms) für dynamisch geladene Seiten & SPAs.
//       3. MutationObserver scrollt nach, wenn Videos erst nach dem load-Event per JS eingefügt werden.
//       Preview-Filter übernommen aus altem Script.
// CHANGELOG : Eingefügt : 10.6
// NEW : Universeller Auto-Scroll (initiale Version).
// CHANGELOG : Eingefügt : 10.5
// NEW : Laser-Fokus Heuristik! Allgemeine Klassen wie "wrap" oder "container" werden ignoriert.
