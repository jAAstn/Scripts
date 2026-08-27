// ========== INSTAGRAM TWEAKS QOL+ – EINTRITTSMODUL ==========
// Die Import-Reihenfolge entspricht der Ausführungsreihenfolge: Jedes Modul
// registriert beim Import seine Seiteneffekte (Event-Listener, Observer, CSS)
// und seine abhängigen Module (selectors.js) werden dabei automatisch mit
// eingebunden.
//
// Reihenfolge orientiert sich an der Struktur der alten Einzeldatei:
// Navigation zuerst, dann Bild-/Feed-Verbesserungen, Scroll-Wall zuletzt.

// Navigation & Eingabe
import './reel-skip.js';
import './navigation.js';
import './rightclick-save.js';

// Bild-/Feed-Verbesserungen
import './original-res.js';
import './overlay-removal.js';
import './like-next.js';
import './memory-saver.js';
import './double-tap.js';

// Vollbild-Scroll-Wand (eigenständiger Block, bewusst zuletzt)
import './scroll-wall.js';
