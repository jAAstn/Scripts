// =============================================================================
// Tests für utils.js – Pure-Function-Bereich
// =============================================================================
// Diese Tests prüfen die drei reinen Funktionen aus utils.js.
// Sie sind die einzigen Funktionen, die komplett ohne chrome.*-Mocks getestet
// werden können.
// =============================================================================

import { describe, test, expect } from "vitest";
import { globToRegex, flattenFolderMapping, sanitizeFilename, parseHostMarker } from "../utils.js";

// ===========================================================================
// globToRegex
// ===========================================================================
describe("globToRegex", () => {
  // --- Apex-Pattern (genau 1 Punkt, ohne "*-Prefix") ----------------------
  describe("Apex-Pattern (z. B. reddit.com)", () => {
    test.each([
      ["reddit.com", "reddit.com"],
      ["reddit.com", "www.reddit.com"],
      ["reddit.com", "old.reddit.com"],
      ["reddit.com", "i.reddit.com"],
    ])("'%s' matcht Host '%s'", (pattern, host) => {
      expect(globToRegex(pattern).test(host)).toBe(true);
    });

    test.each([
      ["reddit.com", "reddit.com.de"],   // anderer TLD
      ["reddit.com", "reddit.org"],
      ["reddit.com", "deep.i.reddit.com"], // zu tief
      ["reddit.com", ""],
      ["reddit.com", "reddit"],
    ])("'%s' matcht NICHT '%s'", (pattern, host) => {
      expect(globToRegex(pattern).test(host)).toBe(false);
    });
  });

  // --- Explizites Subdomain-Pattern ("*.X") -------------------------------
  describe("Subdomain-Pattern (z. B. *.reddit.com)", () => {
    test.each([
      ["*.reddit.com", "www.reddit.com"],
      ["*.reddit.com", "old.reddit.com"],
      ["*.reddit.com", "a.b.reddit.com"],
    ])("'%s' matcht Host '%s'", (pattern, host) => {
      expect(globToRegex(pattern).test(host)).toBe(true);
    });

    test("'*.reddit.com' matcht NICHT die Apex 'reddit.com'", () => {
      // Wichtig: Da `^.*\\.reddit\\.com$` ein literal eckiges `.` verlangt,
      // matcht das Muster nur echte Subdomains (`www.reddit.com`), NICHT die
      // Apex. Das ist gutes Verhalten — die Apex benötigt kein explizites
      // *. und wird vom normalen Apex-Pattern abgedeckt.
      expect(globToRegex("*.reddit.com").test("reddit.com")).toBe(false);
    });

    test.each([
      ["*.reddit.com", "reddit.com.de"],
      ["*.reddit.com", "reddit.org"],
      ["*.reddit.com", "notreddit.com"],
    ])("'%s' matcht NICHT '%s'", (pattern, host) => {
      expect(globToRegex(pattern).test(host)).toBe(false);
    });
  });

  // --- Tieferer Host (2+ Punkte) ------------------------------------------
  describe("Tieferer Host (z. B. i.redd.it)", () => {
    test.each([
      ["i.redd.it", "i.redd.it"],
      ["a.b.c.example.com", "a.b.c.example.com"],
    ])("'%s' matcht exakt '%s'", (pattern, host) => {
      expect(globToRegex(pattern).test(host)).toBe(true);
    });

    test.each([
      ["i.redd.it", "www.i.redd.it"],   // subdomain soll NICHT matchen
      ["i.redd.it", "old.i.redd.it"],
      ["i.redd.it", "i.redd.it.de"],
    ])("'%s' matcht NICHT '%s'", (pattern, host) => {
      expect(globToRegex(pattern).test(host)).toBe(false);
    });
  });

  // --- Globale Wildcards --------------------------------------------------
  describe("Wildcards", () => {
    test("'*' matcht jeden Host", () => {
      const re = globToRegex("*");
      expect(re.test("anything.example.com")).toBe(true);
    });

    test("'*foo' matcht alles was mit foo endet", () => {
      const re = globToRegex("*foo");
      expect(re.test("afoo")).toBe(true);
      expect(re.test("bar")).toBe(false);
    });
  });

  // --- Case-Insensitivity -------------------------------------------------
  describe("Case-Insensitivity", () => {
    test.each([
      ["REDDIT.COM", "reddit.com"],
      ["Reddit.Com", "www.reddit.com"],
      ["*.Example.com", "www.example.com"],
    ])("Pattern '%s' matcht Host '%s'", (pattern, host) => {
      expect(globToRegex(pattern).test(host)).toBe(true);
    });
  });

  // --- Escape-Verhalten (REGRESSION-TEST für den ursprünglichen Bug) ------
  describe("Escape-Verhalten für Regex-Sonderzeichen", () => {
    test.each([
      // [pattern, host, shouldMatch]
      ["a+b.com", "a+b.com", true],       // '+' wird literal behandelt
      ["a+b.com", "aaab.com", false],     // '+' ist KEIN Quantifier (\w+)
      ["foo(bar).com", "foo(bar).com", true],
      ["foo()bar.com", "foobar.com", false], // Klammern sind literal, keine Gruppe
      ["foo|bar.com", "foo|bar.com", true],
      ["foo|bar.com", "barfoo.com", false], // '|' ist kein Regex-OR
      ["x^y.com", "x^y.com", true],
      ["x.com?x=1", "x.com?x=1", true],
    ])("Sonderzeichen '%s' wird literal behandelt (Host '%s', erwartet %s)", (pattern, host, expected) => {
      expect(globToRegex(pattern).test(host)).toBe(expected);
    });

    // REGRESSION: "[", "]" dürfen die RegExp-Engine nicht zerschießen
    test.each([
      ["[reddit.com", "[reddit.com"],
      ["reddit.com]", "reddit.com]"],
      ["[a-z]", "[a-z]"],
      ["x[*]y.com", "x[*]y.com"],
    ])("Bracket-Pattern '%s' wird korrekt escaped", (pattern, host) => {
      expect(() => globToRegex(pattern)).not.toThrow();
      expect(globToRegex(pattern).test(host)).toBe(true);
    });

    test("'*.x.com' matcht nicht 'axcom'", () => {
      expect(globToRegex("*.x.com").test("axcom")).toBe(false);
    });
  });

  // --- Empty / Degenerierte Patterns -------------------------------------
  describe("Degenerierte Patterns", () => {
    test("Empty string erzeugt valide Regex (matcht nur empty)", () => {
      const re = globToRegex("");
      expect(re.test("")).toBe(true);
      expect(re.test("a")).toBe(false);
    });

    test("Nur Punkt (degeneriertes Apex-Pattern) matcht nur '.' selbst", () => {
      // 1 Punkt → wird als Apex behandelt. Regex entspricht ^([^.]+\\.)?\\.$ – d.h.
      // genau der String "." matcht, alles andere nicht.
      const re = globToRegex(".");
      expect(re.test(".")).toBe(true);
      expect(re.test("example.com")).toBe(false);
      expect(re.test("a.b")).toBe(false);
    });
  });

  // --- Source-Inspektion --------------------------------------------------
  // Hinweis: Wir verzichten bewusst auf `re.source`-Assertions, weil sie an die
  // konkrete String-Darstellung der Regex koppeln. Stattdessen deckten die
  // behavioral Tests oben alle relevanten Fälle bereits ab.
});

// ===========================================================================
// flattenFolderMapping
// ===========================================================================
describe("flattenFolderMapping", () => {
  test("invertiert die Gruppen-Struktur korrekt", () => {
    const input = {
      Bilder: [".jpg", ".jpeg", ".png"],
      Dokumente: [".pdf", ".docx"],
    };
    expect(flattenFolderMapping(input)).toEqual({
      ".jpg": "Bilder",
      ".jpeg": "Bilder",
      ".png": "Bilder",
      ".pdf": "Dokumente",
      ".docx": "Dokumente",
    });
  });

  test("Extension-Casing wird zu Lowercase normalisiert", () => {
    const input = { Bilder: [".JPG", ".Png"] };
    expect(flattenFolderMapping(input)).toEqual({
      ".jpg": "Bilder",
      ".png": "Bilder",
    });
  });

  test("überspringt nicht-Array-Werte", () => {
    const input = {
      Bilder: [".jpg"],
      Falsch: "kein Array",
      AuchFalsch: { weird: true },
    };
    expect(flattenFolderMapping(input)).toEqual({ ".jpg": "Bilder" });
  });

  test("überspringt nicht-String-Einträge im Array", () => {
    const input = {
      Bilder: [".jpg", 42, null, undefined, true, ".png"],
    };
    expect(flattenFolderMapping(input)).toEqual({
      ".jpg": "Bilder",
      ".png": "Bilder",
    });
  });

  test("überspringt Strings ohne führenden Punkt", () => {
    // z. B. fehlerhafte mappings wie "jpg" statt ".jpg"
    const input = { Bilder: ["jpg", ".png"] };
    expect(flattenFolderMapping(input)).toEqual({ ".png": "Bilder" });
  });

  test("letztes Mapping gewinnt bei doppelten Extensions", () => {
    const input = {
      A: [".jpg"],
      B: [".jpg"],
    };
    expect(flattenFolderMapping(input)).toEqual({ ".jpg": "B" });
  });

  test("Leerer Input → leerer Output", () => {
    expect(flattenFolderMapping({})).toEqual({});
  });

  test.each([null, undefined, "string", 42, true])(
    "Robust gegen kaputtes Input '%s'",
    (badInput) => {
      expect(flattenFolderMapping(badInput)).toEqual({});
    },
  );
});

// ===========================================================================
// sanitizeFilename
// ===========================================================================
describe("sanitizeFilename", () => {
  test("einfacher Dateiname bleibt erhalten", () => {
    expect(sanitizeFilename("image.jpg")).toBe("image.jpg");
  });

  test.each([
    ["C:\\Users\\foo\\image.jpg", "image.jpg"],
    ["C:/Users/foo/image.jpg", "image.jpg"],
    ["/home/user/image.jpg", "image.jpg"],
    ["./relative/path/file.png", "file.png"],
    ["subdir/file.png", "file.png"],
  ])("Pfad-Trenner werden entfernt: '%s' → '%s'", (input, expected) => {
    expect(sanitizeFilename(input)).toBe(expected);
  });

  test.each([
    ["C:/a\\b/c\\d.png", "d.png"],
    ["\\\\server\\share\\file.pdf", "file.pdf"],
  ])("Mixed Separators funktionieren", (input, expected) => {
    expect(sanitizeFilename(input)).toBe(expected);
  });

  test.each(["", ".", ".."])("Edge-Case '%s' wird zu leerem String", (input) => {
    expect(sanitizeFilename(input)).toBe("");
  });

  test.each([
    [null, "null"],
    [undefined, "undefined"],
    [42, "42"],
    [{}, "{}"],
    [[], "[]"],
  ])("Robust gegen nicht-String-Input '%s'", (input) => {
    expect(sanitizeFilename(input)).toBe("");
  });

  test("Dateinamen mit Sonderzeichen bleiben erhalten", () => {
    expect(sanitizeFilename("Datei (2026) [final].pdf")).toBe(
      "Datei (2026) [final].pdf",
    );
  });

  test("Unicode-Dateinamen bleiben erhalten", () => {
    expect(sanitizeFilename("C:\\Users\\Jürgen\\Bilder\\Übung.jpg")).toBe(
      "Übung.jpg",
    );
  });
});

// ===========================================================================
// parseHostMarker
// ===========================================================================
describe("parseHostMarker", () => {
  test("liest Host und Dateinamen", () => {
    expect(parseHostMarker("@@simp6.cuckcapital.cr@@bild.jpg")).toEqual({
      host: "simp6.cuckcapital.cr",
      filename: "bild.jpg",
    });
  });

  test("Host wird zu Lowercase normalisiert", () => {
    expect(parseHostMarker("@@SIMP6.CuckCapital.cr@@a.png").host).toBe(
      "simp6.cuckcapital.cr",
    );
  });

  test("Dateiname darf selbst '@@' enthalten", () => {
    expect(parseHostMarker("@@a.b.c@@x@@y.jpg")).toEqual({
      host: "a.b.c",
      filename: "x@@y.jpg",
    });
  });

  test.each([
    "bild.jpg",
    "@@@@bild.jpg",
    "@@host@@",
    "@@.host@@bild.jpg",
    "@@host.@@bild.jpg",
    "@@ho st@@bild.jpg",
    "x@@host@@bild.jpg",
  ])("kein gueltiger Marker: '%s'", (input) => {
    expect(parseHostMarker(input)).toBeNull();
  });

  test.each([null, undefined, 42, {}, []])(
    "Robust gegen nicht-String-Input '%s'",
    (input) => {
      expect(parseHostMarker(input)).toBeNull();
    },
  );

  test("passt zu den Domain-Patterns", () => {
    const { host } = parseHostMarker("@@simp6.cuckcapital.cr@@bild.jpg");
    expect(globToRegex("cuckcapital.*").test(host)).toBe(true);
  });
});