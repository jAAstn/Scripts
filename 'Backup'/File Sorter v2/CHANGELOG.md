# Changelog

## v2.5 – Height-Sort (domänenspezifisch)

### Neues Feature: Bildhöhe-Sortierung

Sortiert heruntergeladene Bilder basierend auf ihrer Höhe in verschiedene Ordner. Regeln werden pro Domain konfiguriert – unabhängig von den Spezial-Domains.

### Ablauf

```
Download-Event
    │
    ▼
Height-Rule für Domain? ──► JA: Bild?
    │                          │
    │                     JA: fetch → height
    │                          │
    │                  ┌───────┼───────┐
    │                  │       │       │
    │               both    above    below
    │                  │       │       │
    │              ≥1000?  ≥1000?  <1000?
    │               ╱  ╲     │       │
    │           Ordner A  Ordner B  Ordner
    │              │       │       │
    │              ▼       ▼       ▼
    │         suggest(folder/file)
    │              │
    │              ▼
    │         return (FERTIG)
    │
    ▼ NEIN
Spezial-Domain? ──► JA: Extension-Mapping
    │
    ▼ NEIN
Standard-Download
```

### Height-Rule Modi

| Modus | ≥ Schwelle | < Schwelle |
|-------|-----------|-----------|
| `both` | heightFolderAbove | heightFolderBelow |
| `above` | heightFolderAbove | Standard-Download |
| `below` | Standard-Download | heightFolderBelow |

### Konfiguration (Storage)

| Key | Typ | Standard | Beschreibung |
|-----|-----|----------|-------------|
| `heightThreshold` | number | 1000 | Schwelle in Pixeln |
| `heightFolderAbove` | string | `large_images` | Ordner für Bilder ≥ Schwelle |
| `heightFolderBelow` | string | `small_images` | Ordner für Bilder < Schwelle |
| `heightRules` | array | `[]` | `{domain, mode}` pro Eintrag |

### Popup-UI

- Neue Sektion „Bildhöhe sortieren" mit:
  - Schwelle (px)
  - ≥ Schwelle → Ordner
  - < Schwelle → Ordner
  - Regeln-Textarea (Format: `domain:mode`, eine pro Zeile)

### Beispiele

```
*.rule34.xxx:below
→ Bilder < 1000px → nn/small/
→ Bilder ≥ 1000px → Standard-Download

*.cdninstagram.com:both
→ Bilder < 1000px → nn/small/
→ Bilder ≥ 1000px → nn/large/
```

### Technik

- `getImageHeight()` nutzt `fetch()` mit `mode: "no-cors"` + `createImageBitmap()` im Service Worker
- Kein DOM/`URL.createObjectURL` nötig (MV3-konform)
- `host_permissions: ["<all_urls>"]` im Manifest

---

## v2.3 – Initial Release

- Automatische Download-Sortierung nach Dateiendung
- Spezial-Domains mit Glob-Patterns
- Popup-UI mit Toggle und Textarea
- Vitest-Tests (71 Tests)
