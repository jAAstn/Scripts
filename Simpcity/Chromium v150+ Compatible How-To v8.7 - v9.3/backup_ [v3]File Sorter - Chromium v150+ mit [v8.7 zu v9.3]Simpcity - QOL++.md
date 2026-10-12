# Chromium Downloads-Problem zwischen Versionen

---

## 📤 Export Info
- **Title**: Chromium Downloads-Problem zwischen Versionen
- **Time**: 10/12/2026, 6:33:18 AM
- **Source**: Claude
- **URL**: https://claude.ai/chat/56f469ae-3cab-4510-b984-10513c1ade24

---

## 1. 🙋 User

zwischen der chromium version 142.0.7444.179 und der version wo ich mir sicher bin das es das es ein problem gibt 154.0.8037.97 scheint sich irgendwo zwischen diesen zwei versionen ein downloads probmen/ browsers API probem enstantten zu sein, wenn ich z.B auf142.0.7444.179 + Tampermonkey auf Download Mode: Browser API = niemals probleme gehabt, downloaded bild direkt von der jeweiligen URL154.0.8037.97+ Tampermonkey auf Download Mode: Browser API = auf vereinzelnten seiten "Forbidden"Download Mode: Default/Native = "Forbidden" wird nichtmehr wiedergegeben allerdings werden die bilder dann übere "blob:" geladen (was ich nicht möchte da andere extensions bei "blob:" dann wiederum nicht klappen
ich habe ebenfalls eine vermutung da mir das problem bis jz nur auf einer seite aufgefallen sist wo ich ein skript verwende  (simpctiy.js)schaue bitte genau über folgende zeile drüber die etwas damit zutun haben lönne

---

## 1. 🤖 Claude

> [Thoughts]
> **3 Befehle ausgeführt, dateien geteilt**
>
> 3 Befehle ausgeführt, dateien geteiltHat einen Befehl ausgeführtHat einen Befehl ausgeführtErstellen eines verbesserten Download-Fallbacks mit Fehlerbehandlung.Hat einen Befehl ausgeführtPresented file

Ich schaue mir zuerst das Skript an und suche alle Stellen, die mit Downloads, Headern oder Referer zu tun haben.

Du hast keine konkrete Zeile genannt, deshalb habe ich das ganze Skript nach Download-, Header- und Referer-Stellen durchsucht. Die Version 8.8 mit Änderung liegt als `Simpcity_-_QOL_v8_8.js` bei. Die Ursache selbst konnte ich aus den Screenshots nicht sicher bestimmen.

**Was im Skript relevant ist**

1. **Zeile 94 (`downloadImage`)**
  - `await GM_download({ url, name, saveAs: false })` im `try/catch` fängt nichts. `GM_download` gibt kein Promise zurück, Fehler kommen nur über `onerror`.
  - Das 403 “Forbidden” wird also komplett verschluckt und taucht nur in der Chrome-Downloadleiste auf.
  - Es gibt keinen `headers`-Parameter, der Download läuft also ohne Referer und ohne Origin. Das zeigen auch deine Screenshots (`Sec-Fetch-Site: none`, kein Referer).
2. **Zeilen 74–90 (Preflight-Check)**
  - Das Bild wird vorher per `new Image()` aus der Seite geladen, mit Referer `simpcity.cr`. Das ist ein anderer Request als der anschließende Download.
  - Bei Brave 142 kann der Download daher aus dem HTTP-Cache bedient worden sein. Das ist eine Vermutung. Deine Screenshots zeigen beide `If-None-Match` und `If-Modified-Since`, also Cache-Revalidierung.
  - In Chrome 155 trifft der Download möglicherweise nicht mehr den Cache und bekommt dann das 403 vom Server.
3. **Zeilen 197–230 (`getOriginalUrl`)**
  - Der Aufruf geht an `goonbox.cr/api/images/{id}` ohne `Authorization`. Laut deinem API-Screenshot ist der Endpunkt jetzt `/api/v1/images/{id}` und braucht `Bearer`-Key.
  - Das betrifft nur goonbox-Links ohne `.md`. Mit der Download-Änderung zwischen den Browsern hat es nichts zu tun, es ist aber ein eigener Fehler.

**Wichtig zu deinem Vergleich:** Die beiden Screenshots stammen aus unterschiedlichen Browsern.

- Der erste zeigt Chrome 155 (`"Google Chrome";v="155"`).
- Der zweite zeigt Brave 142 (`"Brave";v="142"`, `Accept-Language q=0.5`, Adblock-Tab).

Der Unterschied kann also von Brave gegenüber Chrome kommen und nicht von der Chromium-Version. Brave verändert Header und Cache-Verhalten. Teste dasselbe Skript in Chrome 142 oder in Brave mit neuerem Chromium, sonst weißt du nicht, was die Ursache ist.

**Was ich in Version 8.8 geändert habe**

- Die Browser-API läuft jetzt über `onload`/`onerror`/`ontimeout`.
- Bei einem Fehler wird er in die Konsole geloggt (`[Download] Browser-API fehlgeschlagen: …`). Dort siehst du dann, was Tampermonkey genau meldet.
- Nur dann gibt es einen Fallback über `GM_xmlhttpRequest` mit Referer. Dieser speichert die Datei über einen kurzlebigen Blob per `<a download>`.
- Normale Downloads laufen weiter über die Browser-API ohne Blob.
- Der Fallback ist ungetestet und nur als Notlösung gedacht.

Ich habe die Datei nur auf Syntax geprüft. Auf der Seite getestet habe ich sie nicht.

**Nächster Schritt:** Löse in Chrome 155 einen Fehlfall aus und schick mir die Konsolenzeile `[Download] Browser-API fehlgeschlagen: …`. Dann sehen wir, ob Tampermonkey `not_succeeded` meldet (Server-403) oder ob es an der Extension liegt. Danach können wir gezielt entscheiden, ob der Fallback bleibt oder ob wir die Goonbox-API mit Key einbauen.

Dein API-Key war im Screenshot komplett lesbar. Da du das Bild geteilt hast, widerrufe ihn am besten und erstelle einen neuen.

---

## 2. 🙋 User

das problem ist browser unabhängit, das gleiche problem habe ich auch wenn es brave v 155 ist,devtools:userscript.html?name=Simpcity-QOL%252B%252B.user.js&id=86a19a2b-9acb-46bb-95bb-0637121c9095:147 [Download] Browser-API fehlgeschlagen: not_succeeded {id: '01f161e6-f066-4e5e-b46a-eafd2a9b459a', error: 'not_succeeded'} https://simp6.cuckcapital.cr/images4/1836x2448_66f191d075ec4f52d12cbdd37c51126ebcf7c04e08cdffad.jpgsaveFile @ userscript.html?name=Simpcity-QOL%252B%252B.user.js&id=86a19a2b-9acb-46bb-95bb-0637121c9095:147await in saveFiledownloadImage @ userscript.html?name=Simpcity-QOL%252B%252B.user.js&id=86a19a2b-9acb-46bb-95bb-0637121c9095:94await in downloadImage(anonymous) @ userscript.html?name=Simpcity-QOL%252B%252B.user.js&id=86a19a2b-9acb-46bb-95bb-0637121c9095:458userscript.html?name=Simpcity-QOL%252B%252B.user.js&id=86a19a2b-9acb-46bb-95bb-0637121c9095:150 [Download] Fallback via XHR erfolgreich: 1836x2448_66f191d075ec4f52d12cbdd37c51126ebcf7c04e08cdffad.jpg

---

## 2. 🤖 Claude

> [Thoughts]
> **Testing whether setting a referer header fixes the download.**
>
> Testing whether setting a referer header fixes the download.
>
> **Hat einen Befehl ausgeführt, dateien geteilt**
>
> Hat einen Befehl ausgeführt, dateien geteiltHat einen Befehl ausgeführtPresented file

Dein Log hilft sehr. `not_succeeded` heißt, dass der Server den Request der Browser-API selbst abgelehnt hat (HTTP-Fehler). Der Fallback über `GM_xmlhttpRequest` mit `Referer` holt dieselbe URL erfolgreich. Der Fehler ist also nicht im Skript und auch nicht Chrome oder Brave, sondern serverseitig. Wahrscheinlich ist es ein Hotlink-Schutz, der Requests ohne Referer oder mit `Sec-Fetch-Site: none` ablehnt. Das ist eine Vermutung. Ich kann aus dem Log nicht ablesen, welcher Header es genau ist.

Das erklärt wohl auch, warum 142 früher ging. Entweder hat der Server den Schutz erst später aktiviert, oder das Verhalten von Tampermonkey oder der Browser-API hat sich geändert.

Ich baue Folgendes ein:

- **Referer-Header zuerst in der Browser-API versuchen.** Das ist ohne Blob. Ob Tampermonkey den `Referer` dort überhaupt durchlässt, ist ungewiss. Der Versuch zeigt es und kostet nichts.
- **Pro Host lernen, was funktioniert**, damit nicht bei jedem Download erst ein fehlgeschlagener Eintrag in der Chrome-Downloadliste landet.
- **Bekannte Problem-Hosts** (`cuckcapital.cr`) gehen direkt auf den Weg, der funktioniert.

Die neue Version ist `Simpcity_-_QOL_v8_9.js`. Die Syntax habe ich geprüft, auf der Seite getestet habe ich sie nicht.

**Ablauf pro Host**

- **`cuckcapital.cr`:** ist vorbelegt und geht direkt über XHR. Es gibt keinen fehlgeschlagenen Eintrag mehr in der Chrome-Downloadliste.
- **Unbekannter Host:** zuerst Browser-API plain, dann Browser-API mit `Referer`-Header, zuletzt XHR mit Blob. Was klappt, wird für den Host gemerkt, aber nur bis zum Seiten-Reload.
- **Konsole:** zeigt bei jedem Schritt, was passiert ist. Bei `Browser-API MIT Referer funktioniert fuer …` weißt du, dass es ohne Blob geht.

**Zum Blob**

- Das heißt, dass für `cuckcapital.cr` nur der Speichervorgang über einen `blob:`-Link läuft. Er wird nach 30 Sekunden wieder freigegeben.
- Das Bild wird weiterhin von der echten URL angezeigt. Das unterscheidet sich vom Native-Modus von Tampermonkey, bei dem die Bilder selbst über `blob:` laden.
- Wenn ein anderes Download-Tool genau diesen Download abfangen soll, sieht es aber nur die `blob:`-URL. Dann ist der Referer-Header-Weg die bessere Lösung, falls Tampermonkey ihn durchlässt. Dafür müsstest du `cuckcapital.cr` aus der vorbelegten Liste nehmen und einmal testen.

**Der eigentliche Test, den ich nicht machen kann:** Ich weiß nicht, ob der Server wirklich auf `Referer` prüft oder auf etwas anderes, zum Beispiel `Sec-Fetch-Site`. Die Browser-API kann `Referer` laut Chrome-Doku eventuell gar nicht setzen. Trag dazu in Zeile `const downloadStrategy = new Map([['cuckcapital.cr', 'xhr']]);` stattdessen `new Map()` ein, lade die Seite neu und starte einen Download. Dann zeigt die Konsole, ob Schritt 2 durchgeht. Schick mir die Zeilen, falls nicht, dann können wir den Fall abschließen.

Die Goonbox-API (`/api/images/{id}` ohne Key) habe ich noch nicht angefasst.

---

## 3. 🙋 User

ist es nicht machbar es direkt über die direkte url runterzuladen, anstatt oder blob:denn ich verwnede eine extension die z.B wenn die domain des downloads "cuckcapital." ist wie z.B "https://simp4.cuckcapital.cr/Screenshot_20220805-223942_Chrome.jpg" dann wird dieses gedownloadede bild in ein extra ordner runtergeladen "downloads/ERSTELLTER ORDNER/HIER DAS BILD", allerdings durch das blob: klappt die extension nichtmehr das A: blob: verhinterd das extension drauf zugreifen können B: anstatt die original domain des bildes wird die "standard" domain genommen wo es runtergeladen wird z.B "blob:https://simpcity.cr/7d4d7ca9-4e32-45a2-87d6-0888d445142a" und das wird dann nicht von der extension erkannt und somit downlaoded er ganz normal in denn "downloads" fodler

---

## 3. 🤖 Claude

> [Thoughts]
> **Drafting Referer-setting rules and a header-isolation test snippet.**
>
> Drafting Referer-setting rules and a header-isolation test snippet.Dachte 21 s nach
>
> Diagnosing a download permission error in the extension.
>
> Exploring extension-based workarounds to set a required header.
>
> Drafting a quick diagnostic to isolate the blocking header.
>
> Drafting Referer-setting rules and a header-isolation test snippet.

Direkt über die echte URL geht es nur, wenn der Server den Request der Browser-API akzeptiert, und der bekommt aktuell ein 403. Ein Blob scheidet bei deinem Setup aus, weil deine Extension an der URL erkennt, wohin der Download soll. Ein Download per `<a download>` aus der Seite hilft auch nicht, weil Chrome das `download`-Attribut bei fremden Domains ignoriert und das Bild nur öffnet.

Es bleiben zwei Wege.

**Weg 1: Tampermonkey lässt den Referer durch (nur ein Test).**

- Das ist der Schritt 2 in v8.9. Dort wird `GM_download` mit `headers: { Referer }` aufgerufen.
- Chrome erlaubt bei `chrome.downloads` laut Dokumentation nur Header, die auch XHR setzen darf, und `Referer` gehört nicht dazu. Ich halte es deshalb für unwahrscheinlich, dass es klappt. Aber ich kann es von hier aus nicht prüfen.
- Zum Testen musst du `cuckcapital.cr` aus der vorbelegten `downloadStrategy`-Map nehmen, wie in meiner letzten Antwort beschrieben.

**Weg 2: Referer per `declarativeNetRequest` setzen, in deiner eigenen Extension.**

- Du baust ja selbst Extensions. Wenn die Extension, die in den Ordner sortiert, deine ist, kann sie den Header für Requests an `cuckcapital.cr` selbst setzen. Die Download-URL bleibt dann die Original-URL, und deine Ordnerlogik greift wieder.
- Das ist ungetestet, ich kenne auch den Aufbau deiner Extension nicht. Der Kern wäre diese Regel:

js
```js
chrome.declarativeNetRequest.updateSessionRules({
  removeRuleIds: [1],
  addRules: [{
    id: 1, priority: 1,
    action: { type: 'modifyHeaders',
      requestHeaders: [{ header: 'referer', operation: 'set', value: 'https://simpcity.cr/' }] },
    condition: { requestDomains: ['cuckcapital.cr'],
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'image', 'other'] }
  }]
});
```

Im Manifest brauchst du dafür `declarativeNetRequest` und `declarativeNetRequestWithHostPermissions` unter `permissions` sowie `*://*.cuckcapital.cr/*` unter `host_permissions`.

**Vorher solltest du prüfen, ob der Referer überhaupt die Ursache ist.** Weg 2 hilft nicht, wenn der Server stattdessen `Sec-Fetch-Site` prüft. Diesen Header kann keine Extension ändern. Teste dazu den Request in einem kleinen Test-Userscript auf `simpcity.cr`, einmal mit und einmal ohne Referer:

js
```js
// ==UserScript==
// @name  Referer-Test
// @match https://simpcity.cr/*
// @grant GM_xmlhttpRequest
// @connect *
// ==/UserScript==
const url = 'https://simp6.cuckcapital.cr/images4/1836x2448_66f191d075ec4f52d12cbdd37c51126ebcf7c04e08cdffad.jpg';
for (const [label, headers] of [['MIT Referer', { Referer: 'https://simpcity.cr/' }], ['OHNE Referer', {}]]) {
  GM_xmlhttpRequest({ method: 'GET', url, headers, responseType: 'blob',
    onload: r => console.log(label, '→', r.status),
    onerror: () => console.log(label, '→ Fehler') });
}
```

- Wenn **mit** Referer `200` und **ohne** `403` kommt, ist der Referer die Ursache und Weg 2 sollte funktionieren.
- Wenn beide `200` sind, liegt es an etwas anderem. Dann brauche ich dieses Ergebnis, bevor ich etwas anderes vorschlage.

Schick mir die zwei Konsolenzeilen, dann wissen wir, welcher Weg realistisch ist.

---

## 4. 🙋 User

userscript.html?name=Referer-Test.user.js&id=fd56d21c-1739-44f1-8bdf-f0347138a875:11 OHNE Referer → 200userscript.html?name=Referer-Test.user.js&id=fd56d21c-1739-44f1-8bdf-f0347138a875:11 MIT Referer → 200

---

## 4. 🤖 Claude

> [Thoughts]
> **Planning header tests to isolate the blocking factor.**
>
> Planning header tests to isolate the blocking factor.
>
> **2 Befehle ausgeführt, dateien geteilt**
>
> 2 Befehle ausgeführt, dateien geteiltHat einen Befehl ausgeführtHat einen Befehl ausgeführtPresented file

Beides liefert `200`, der Referer ist also nicht die Ursache. Meine Vermutung dazu ist falsch. Der Server lehnt etwas anderes an der Download-Anfrage ab, nicht den fehlenden Referer.

In deinen beiden Header-Screenshots unterscheidet sich eine Zeile deutlich. Chrome 155 sendet im `Accept`-Header zusätzlich `image/jxl` und `application/signed-exchange`, Brave 142 nicht. Das passt zeitlich zu deinem Fenster zwischen 142 und 154, weil Chrome JPEG XL erst in neueren Versionen wieder unterstützt. Der Server könnte bei diesem `Accept` einen Fehler liefern (zum Beispiel beim Umwandeln des Bilds). Das ist eine Vermutung und nicht belegt. Dein Test-Userscript läuft per XHR mit `Accept: */*`, deshalb ging es dort durch.

Gute Nachricht für dein Problem: `Accept` darf man im `headers`-Feld von `GM_download` setzen, im Gegensatz zu `Referer`. Das wäre dann der Weg ohne Blob, direkt über die Original-URL. Ich habe den Schritt 2 entsprechend umgebaut.

Die neue Version ist `Simpcity_-_QOL_v9_0.js`. Die Syntax habe ich geprüft, auf der Seite getestet habe ich sie nicht.

**Was sie jetzt macht**

- Für `cuckcapital.cr` ruft sie `GM_download` mit `headers: { Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8' }` auf.
- Das ist die Original-URL ohne Blob, also sollte deine Ordner-Extension die Domain wieder erkennen.
- Wenn das nicht klappt, wechselt sie auf XHR mit Blob und merkt sich das für den Host bis zum Reload.

**So prüfst du es**

- Lade einen Download aus einem Post. In der Konsole steht entweder `Browser-API MIT Accept-Header funktioniert fuer …` oder eine Warnung mit dem Fallback.
- Bei Erfolg landet die Datei über deine Extension im richtigen Ordner.

**Falls es nicht funktioniert**

- Dann ist der `Accept`-Header nicht die Ursache oder Tampermonkey gibt ihn nicht an Chrome weiter. Ob Tampermonkey `Accept` in diesem Modus wirklich durchlässt, kann ich von hier aus nicht prüfen.
- Danach kommt als Nächstes `Sec-Fetch-Dest: document` und `Sec-Fetch-Mode: navigate` infrage. Der Server könnte Navigations-Requests ablehnen, und diese Header kann keine Extension ändern.
- Dann bleibt nur der Blob-Weg, oder du suchst bei Chrome (`chrome://flags`) nach einem JXL-Schalter und schaltest ihn aus. Das wäre ein Test, ob das `Accept` mit `image/jxl` wirklich der Auslöser ist.

Schick mir die Konsolenausgabe, wenn der Download wieder fehlschlägt.

---

## 5. 🙋 User

er läde immer noch mit blob: runterlocation.href klappt nicht das er dadurch zu goonbox.cr weiterleider, allerdings befindet sich das bild unter *.cuckcapital.crHTML beipsiel:<a href="https://goonbox.cr/img/ND7b27t" target="_blank" class="link link--external" rel="nofollow ugc noopener"><img src="[https://simp6.cuckcapital.cr/images4/1377x2448_72731fb67d74868c3d25ffc318994a601e416edf17dd96cd.jpg](https://simp6.cuckcapital.cr/images4/1377x2448_72731fb67d74868c3d25ffc318994a601e416edf17dd96cd.md.jpg)" data-url="[https://simp6.cuckcapital.cr/images4/1377x2448_72731fb67d74868c3d25ffc318994a601e416edf17dd96cd.jpg](https://simp6.cuckcapital.cr/images4/1377x2448_72731fb67d74868c3d25ffc318994a601e416edf17dd96cd.md.jpg)" class="bbImage " loading="lazy" alt="1377x2448_72731fb67d74868c3d25ffc318994a601e416edf17dd96cd.jpg" title="1377x2448_72731fb67d74868c3d25ffc318994a601e416edf17dd96cd.jpg" style="" width="" height="" decoding="async"></a>

---

## 5. 🤖 Claude

> [Thoughts]
> **Erstellen eines Testskripts und eines dateinamenbasierten Fallback-Plans.**
>
> Erstellen eines Testskripts und eines dateinamenbasierten Fallback-Plans.
>
> **Hat einen Befehl ausgeführt, dateien geteilt**
>
> Hat einen Befehl ausgeführt, dateien geteiltHat einen Befehl ausgeführtPresented file

Zu Punkt 2 vorab: `location.href` habe ich nur im XHR-Fallback als `Referer`-Header benutzt. Das löst keine Weiterleitung aus. Dein Test hat außerdem gezeigt, dass der Referer gar nicht nötig ist. Ich nehme ihn deshalb raus.

`Simpcity_-_QOL_v9_1.js` enthält nur diese Änderung: Der XHR-Fallback sendet keinen `Referer` mehr. Sonst ist es v9.0, ungetestet.

**Zu Punkt 1 (läuft immer noch über Blob)**

- Das heißt, dass auch der Schritt mit dem `Accept`-Header vom Server abgelehnt wurde und der Code auf den XHR-Fallback gegangen ist. Entweder ist `Accept` nicht die Ursache, oder Tampermonkey gibt den Header im Browser-API-Modus nicht an Chrome weiter. Aus deiner Beschreibung kann ich das nicht unterscheiden. In der Konsole steht dazu eine Zeile `Browser-API (Accept-Header) fehlgeschlagen: …`.
- Dein HTML-Beispiel erklärt etwas anderes: Im Post steht die Vorschau `….md.jpg`. Das Skript entfernt `.md` und lädt die Vollversion `….jpg`. Das ist eine andere Datei als die, die dein Browser ohnehin schon geladen hat.

**Statt weiter zu raten, ein Test, der den Auslöser eingrenzt.** Er läuft wie dein Referer-Test auf `simpcity.cr` und schickt dieselbe URL mit den Headern, die ein Navigations-Download sendet:

js
```js
// ==UserScript==
// @name  Header-Test
// @match https://simpcity.cr/*
// @grant GM_xmlhttpRequest
// @connect *
// ==/UserScript==
const url = 'https://simp6.cuckcapital.cr/images4/1836x2448_66f191d075ec4f52d12cbdd37c51126ebcf7c04e08cdffad.jpg';
const ACC_NEW = 'text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7';
const ACC_OLD = 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8';
const NAV = { 'Upgrade-Insecure-Requests': '1', 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Site': 'none', 'Sec-Fetch-User': '?1' };
const tests = [
  ['A: Accept neu (mit jxl)', { Accept: ACC_NEW }],
  ['B: Accept alt (ohne jxl)', { Accept: ACC_OLD }],
  ['C: Accept neu + Navigations-Header', { Accept: ACC_NEW, ...NAV }],
  ['D: Accept alt + Navigations-Header', { Accept: ACC_OLD, ...NAV }],
];
for (const [label, headers] of tests) {
  GM_xmlhttpRequest({ method: 'GET', url, headers, responseType: 'blob',
    onload: r => console.log(label, '→', r.status),
    onerror: () => console.log(label, '→ Fehler') });
}
```

**So wertest du es aus**

- **A = 403, B = 200:** der `Accept`-Header ist der Auslöser. Dann gibt Tampermonkey ihn im Browser-API-Modus nicht durch, und wir brauchen eine andere Lösung (siehe unten).
- **A und B = 200, C oder D = 403:** der Server lehnt Navigations-Requests ab. Das kann man aus einem Userscript heraus nicht ändern.
- **Alles 200:** der Test bildet den Fehler nicht nach. Möglich ist, dass Tampermonkey die `Sec-Fetch-*`-Header gar nicht setzt, dann sagt das Ergebnis nichts. Dann hilft nur der echte fehlgeschlagene Request über `chrome://net-export`.

**Plan B, der den Blob umgeht, wenn die Original-URL nicht durchgeht**

- Deine Extension erkennt den Zielordner an der Domain, und die geht im Blob verloren. Das Skript kennt die Domain aber noch. Es könnte sie im Dateinamen mitgeben, zum Beispiel `cuckcapital__bild.jpg`, und die Extension sortiert nach diesem Präfix.
- Das funktioniert nur, wenn die Extension Regeln nach Dateiname erlaubt. Welche Extension ist das, oder hast du sie selbst gebaut? Dann sage ich dir, ob und wie das geht.

Schick mir die vier Ergebniszeilen und die Antwort zur Extension.

---

## 6. 🙋 User

userscript.html?name=Referer-Test.user.js&id=fd56d21c-1739-44f1-8bdf-f0347138a875:11 MIT Referer → 200userscript.html?name=Referer-Test.user.js&id=fd56d21c-1739-44f1-8bdf-f0347138a875:11 OHNE Referer → 200userscript.html?name=Header-Test.user.js&id=ef570206-f882-4960-a930-892f0711d0cd:20 A: Accept neu (mit jxl) → 200userscript.html?name=Header-Test.user.js&id=ef570206-f882-4960-a930-892f0711d0cd:20 B: Accept alt (ohne jxl) → 200userscript.html?name=Header-Test.user.js&id=ef570206-f882-4960-a930-892f0711d0cd:20 C: Accept neu + Navigations-Header → 200userscript.html?name=Header-Test.user.js&id=ef570206-f882-4960-a930-892f0711d0cd:20 D: Accept alt + Navigations-Header → 200

---

## 6. 🤖 Claude

> [Thoughts]
> **Entwurf einer Debug-Extension zur Überwachung von Download-Anfragen.**
>
> Entwurf einer Debug-Extension zur Überwachung von Download-Anfragen.Dachte 14 s nach
>
> Reproduktion des Fehlers im Test schlägt fehl.
>
> Erwägung eines kleinen Debugging-Extensions zur Header-Analyse.
>
> Entwurf einer Debug-Extension zur Überwachung von Download-Anfragen.

Alle vier Varianten geben `200`. Damit ist meine Vermutung zu `Accept` und zu den Navigations-Headern nicht bestätigt. Referer, `Accept` und `Sec-Fetch-*` habe ich bisher geraten, und der Test hat keinen davon als Ursache gezeigt. Einschränkung: Ich weiß nicht, ob Tampermonkey die `Sec-Fetch-*`-Header beim XHR überhaupt setzt. Die Varianten C und D sagen deshalb nichts Sicheres.

Wir brauchen den echten fehlgeschlagenen Request. In den DevTools erscheint er nicht, weil `chrome.downloads` ihn im Browser-Hintergrund stellt. Weil du selbst Extensions baust, ist eine kleine Debug-Extension am einfachsten. Sie loggt Request und Antwort für `cuckcapital.cr` und zeigt die fehlgeschlagene Download-Anfrage neben dem funktionierenden XHR:

`manifest.json`

json
```json
{
  "manifest_version": 3,
  "name": "dl-debug",
  "version": "1",
  "permissions": ["webRequest"],
  "host_permissions": ["*://*.cuckcapital.cr/*"],
  "background": { "service_worker": "background.js" }
}
```

`background.js`

js
```js
const f = { urls: ['*://*.cuckcapital.cr/*'] };
const toObj = a => Object.fromEntries((a || []).map(h => [h.name, h.value]));
chrome.webRequest.onSendHeaders.addListener(d =>
  console.log('REQ', d.requestId, d.type, 'initiator=' + d.initiator, d.url, toObj(d.requestHeaders)),
  f, ['requestHeaders', 'extraHeaders']);
chrome.webRequest.onHeadersReceived.addListener(d =>
  console.log('RES', d.requestId, d.statusCode, d.url, toObj(d.responseHeaders)),
  f, ['responseHeaders', 'extraHeaders']);
```

**So gehst du vor**

1. Lade den Ordner unter `chrome://extensions` mit „Load unpacked“. Öffne danach die Service-Worker-Konsole der Extension.
2. Löse einen Download aus einem Post aus. Es entstehen zuerst der fehlgeschlagene Browser-API-Request und danach der XHR-Fallback.
3. Vergleiche die `REQ`-Zeile des fehlgeschlagenen Downloads (Status `403` in der `RES`-Zeile) mit der des erfolgreichen XHR.
4. Schick mir beide Paare. Lösche vorher den `Cookie`-Wert, falls er auftaucht.

Ich weiß nicht sicher, ob `webRequest` den Download der Browser-API überhaupt sieht. Falls nur der XHR geloggt wird, nehmen wir `chrome://net-export`. Das ist umständlicher, aber der Browser schreibt dort jeden Request mit.

Plan B mit dem Dateinamen-Präfix bleibt offen. Dafür brauche ich weiterhin den Namen deiner Ordner-Extension. Bei einer eigenen Extension würde ich dort auch die Abwicklung bei Blob-Downloads ergänzen.

---

## 6. 🤖 Claude

> [Thoughts]
> **Hat einen Befehl ausgeführt**
>
> Hat einen Befehl ausgeführtHat einen Befehl ausgeführtExploring routing downloads directly into folders without the sorter.

Ich werte das Net-Export-Log aus und suche die Requests an `cuckcapital`.

Das Log liefert den echten fehlgeschlagenen Request. Er ist eindeutig und widerlegt meine bisherigen Theorien.

**Der Request, der 403 bekommt (Quelle: die Extension `gcalen…`, vermutlich Tampermonkey)**

- Typ `main frame`, `sec-fetch-mode: navigate`, `sec-fetch-site: cross-site`, `sec-fetch-dest: empty`.
- Der `accept`-Header ist genau der, den ich gesetzt habe (`image/avif,image/webp,image/apng,image/*,*/*;q=0.8`). Tampermonkey reicht ihn also durch, und es gibt trotzdem 403.
- Die Antwort ist `HTTP/1.1 403` mit `content-type: application/json`, `server: cloudflare`, ohne `cf-cache-status`. Das sieht nach einer dynamischen Regel bei Cloudflare aus, nicht nach einem Fehler im Browser. Das ist eine Deutung, die Ursache der Regel steht nicht im Log.

**Die Requests, die durchgehen**

- Der erfolgreiche XHR-Fallback (`gcalen…`, Typ `other`) wurde komplett aus dem HTTP-Cache bedient. Er hat den Server nicht einmal erreicht.
- Eine andere Extension (`mciiogij…`) schickt einen `HEAD` mit `Range: bytes=0-`, `Sec-Fetch-Mode: cors`, `Accept: */*`. Das ergibt `206`. Das ist vermutlich deine Ordner-Extension, die die URL abfragt. Das ist geraten.

**Was daraus folgt**

- Der Server lehnt den Navigations-Request ab, nicht fehlenden Referer und nicht den `Accept`-Header. Das passt auch zu deinen Tests: Alle XHR-Varianten mit `Sec-Fetch-Mode: cors` gaben `200`.
- `Sec-Fetch-Mode` und `Sec-Fetch-Site` kann ein Userscript nicht ändern. Ob eine Extension per `declarativeNetRequest` `Sec-*`-Header ändern darf, weiß ich nicht. Das wäre ein Test, ich behaupte nicht, dass es geht.

**Was das Log nicht beantwortet:** warum 142 früher ging. Möglich sind zwei Dinge:

1. Der Server hat die Regel nach deinem letzten Test mit 142 eingeführt.
2. Chrome sendet bei Extension-Downloads inzwischen `cross-site` statt `none`.

**Entscheidender Test:** Mach denselben Download noch einmal in Brave 142 und exportiere wieder ein Net-Export-Log.

- Geht er durch, und das Log zeigt dort `sec-fetch-site: none`, dann liegt es an Chrome. Dann hilft keine Server-Seite, und wir suchen eine Lösung bei der Download-Art.
- Gibt er jetzt auch 403, hat der Server die Regel geändert. Dann ist die Browser-API bei diesem Host auf Dauer nicht mehr nutzbar.

**Wege ohne Blob, die ich sehe**

- **Dateinamen-Weg:** `GM_download` mit `name: 'DeinOrdner/bild.jpg'` legt die Datei direkt in einen Unterordner, ohne deine Extension. Das setzt aber voraus, dass der Download über die Browser-API klappt. Bei diesem Host tut er das gerade nicht.
- **Dateinamen-Präfix:** Das Skript kennt die Domain noch und kann sie in den Namen schreiben (`cuckcapital__bild.jpg`). Deine Extension müsste dann nach diesem Präfix sortieren, falls sie Regeln nach Dateiname kann.

Ich brauche zwei Dinge von dir: das Ergebnis des 142-Tests und den Namen der Ordner-Extension (oder ob sie von dir ist). Dann sage ich dir, welcher der beiden Wege realistisch ist.

---

## 7. 🙋 User

das ist die extension

---

## 7. 🤖 Claude

> [Thoughts]
> **Finalizing the marker helper and preparing test files.**
>
> Finalizing the marker helper and preparing test files.
>
> **5 Befehle ausgeführt, dateien geteilt**
>
> 5 Befehle ausgeführt, dateien geteiltHat einen Befehl ausgeführtBestätigt: Der Hostname einer Blob-URL ist leer. Ich baue jetzt die Änderungen in Extension und Userscript ein.Hat einen Befehl ausgeführtDie Dateien wurden nicht kopiert, weil die Shell die Klammer-Schreibweise nicht aufgelöst hat. Ich wiederhole das mit expliziten Befehlen.Hat einen Befehl ausgeführtTesting the download handler with mocked browser APIs.Mocking Chrome API to cover handleDownload logicHat einen Befehl ausgeführtUserscript-Teil für Blob-Download und XHR-Anfrage vorbereitenHat einen Befehl ausgeführtPresented 4 files

Jetzt sehe ich, warum der Blob bei dir sofort auffällt: `handleDownload` prüft `new URL(url).hostname`. Bei `blob:https://simpcity.cr/…` ist der Hostname leer, deshalb greift `isSpecialDomain` nie. Die Extension ist deine eigene, also lösen wir es dort. Das Skript schreibt den Quell-Host in den Dateinamen, und die Extension liest ihn bei Blob-Downloads daraus. Ich prüfe zuerst die Dateien und baue die Änderung dann ein.

Damit klappt das Sortieren bei Blob-Downloads wieder. Die Ursache war, dass `handleDownload` bei `blob:https://simpcity.cr/…` einen leeren Hostnamen bekommt (ich habe es nachgeprüft). `isSpecialDomain` greift dann nie, und die Datei landet im normalen Download-Ordner.

**Änderungen**

- **Userscript (`Simpcity_-_QOL_v9_2.js`):** `cuckcapital.cr` geht jetzt direkt über XHR. Der Browser-API-Weg wird dort nicht mehr versucht, weil er laut Log immer 403 liefert und nur einen fehlgeschlagenen Eintrag in der Download-Liste hinterlässt. Beim Blob-Download wird der Quell-Host als Marker vor den Dateinamen gesetzt, zum Beispiel `@@simp6.cuckcapital.cr@@bild.jpg`. Über `CONFIG.hostMarker` kannst du das abschalten.
- **Extension (`background.js`, `utils.js`):** Bei `blob:`-Downloads liest sie den Host aus diesem Marker. Danach läuft die normale Prüfung gegen deine Domain-Liste (`cuckcapital.*` passt), und die Datei geht in den Ordner `nn/`. Der Marker wird immer aus dem Namen entfernt, auch wenn die Domain nicht passt oder die Extension aus ist. Normale Downloads und Blob-Downloads ohne Marker verhalten sich wie vorher, ein Marker bei normalen URLs wird ignoriert.
- **Tests (`utils.test.js`):** Ich habe ein neues `parseHostMarker` ergänzt. Alle 87 Tests laufen durch. Dazu habe ich `handleDownload` mit einem Mock-Chrome simuliert (direkt, Blob mit Marker, fremder Host, Blob ohne Marker, Marker bei normaler URL). Alle fünf Fälle liefern das erwartete Ergebnis.

**So bringst du es in Betrieb**

1. Ersetze `background.js` und `utils.js` in der Extension und lade sie unter `chrome://extensions` neu. Die Tests gehören nach `tests/utils.test.js`. Das Manifest brauchst du nicht zu ändern, es werden keine neuen Berechtigungen gebraucht.
2. Ersetze das Userscript durch v9.2.
3. Lade ein Bild aus einem Post. Die Datei sollte unter `Downloads/nn/` landen, ohne `@@…@@` im Namen.

**Was ich nicht prüfen konnte:** Ich habe es nicht in einem echten Chrome mit Tampermonkey ausprobiert. Besonders offen ist, ob Chrome den `download`-Namen des `<a>`-Elements unverändert als Dateinamen an `onDeterminingFilename` weitergibt. Falls die Datei trotzdem im Download-Ordner liegt oder der Marker im Namen steht, schalte `DEBUG` in `background.js` auf `true` und schick mir die Zeile aus der Service-Worker-Konsole.

**Offen:** Der 142-Test steht noch aus. Er sagt dir, ob das 403 an Chrome oder am Server liegt. Für diese Lösung brauchst du ihn nicht, aber du weißt dann, ob sich beim nächsten Chrome-Update etwas ändert. Der Goonbox-API-Aufruf im Skript ist weiter unverändert.

---

## 8. 🙋 User

jz scheint es zu klappen, allerdings gibt es bei v9.2.js ein kleines problem und zwar läde er jetzt das bild runter wenn ich direkt drauf klicke, allerdings wenn ich rechtsklick drauf drücke (zoom-enabled) und dort dann das bild anklicke, navigiert er zwar wie er soll zum nächsten bild, wenn ich es im zoom anklicke allerdings ohne es herunterzuladen, das müsste noch behoben werden(zeile 467)HTML:<img src="https://simp6.cuckcapital.cr/images4/960x1280_f3073296c87bbb8ecf55a085b233c4446781da8f66a4a0aa.jpg" class="zoom-enabled" title="Klick = Download | ESC = Schließen | Mausrad/Pfeiltasten = Navigieren" style="max-width: 100%; max-height: 100%; cursor: pointer;">

---

## 8. 🤖 Claude

> [Thoughts]
> **3 Befehle ausgeführt**
>
> 3 Befehle ausgeführt
>
> **3 Befehle ausgeführt, dateien geteilt**
>
> 3 Befehle ausgeführt, dateien geteiltHat einen Befehl ausgeführtPinpointing the synthetic click event as the download blocker.Prüfe, ob der echte Klick den Body-Handler erneut auslöstHat einen Befehl ausgeführtFixing a double navigation bug triggered by image clicks.Fixing the blob-download click bug causing navigation skipsHat einen Befehl ausgeführtPresented file

Ich schaue mir den Klick-Handler im Zoom an, rund um Zeile 467.

Das Zoom-Bild erscheint erst nach dem 5-Sekunden-Timeout, weil jsdom Bilder nie lädt. Das ist ein Artefakt der Simulation. Ich warte entsprechend länger.

Die Ursache war ein Event-Problem, das nur im Zoom auftrat. Behoben ist es in `Simpcity_-_QOL_v9_3.js`.

**Ursache**

- Der Download über XHR und Blob (Version 9.2) löst am Ende einen Klick auf einen unsichtbaren `<a download>`-Anker aus.
- Dieser Klick läuft wie jeder andere durch den globalen `document.body`-Klick-Handler.
- Wenn der Zoom offen ist, ruft der Handler am Anfang `e.preventDefault()` auf. Damit wird der Download des Ankers abgebrochen.
- Außerdem löst der Anker-Klick den Handler ein zweites Mal aus. Dadurch wird zusätzlich `nextImage()` ausgeführt, und die Navigation springt ein Bild zu weit.
- Ohne Zoom trifft der Anker-Klick keinen der Fälle im Handler. Deshalb hat dort der direkte Klick funktioniert.

**Änderung**

- Der Anker bekommt ein Attribut `data-qol-download`, und der Klick-Handler ignoriert Events von diesem Anker (erste Zeilen im Handler).
- Zeile 467 war es nicht selbst, der Fehler lag am Anfang des Klick-Handlers, direkt davor. Die Zeile mit `downloadImage` im Zoom war korrekt.

**Geprüft habe ich es nur in einem simulierten DOM**

- Simuliert habe ich Rechtsklick, dann Klick auf das Zoom-Bild, mit drei Bildern im Post.
- Vorher (v9.2) kam: Anker-Download blockiert (`preventDefault`), und die Navigation ging von Bild 1 auf Bild 3.
- Jetzt (v9.3): Der Download läuft durch, und die Navigation geht von Bild 1 auf Bild 2 und von Bild 2 auf Bild 3.
- Nicht getestet ist es in deinem echten Chrome mit Tampermonkey. Probier es dort mit einem Zoom-Klick und prüfe, ob die Datei in `Downloads/nn/` landet und die Navigation um ein Bild weitergeht.

Das Alt+W-Kürzel (Zeile ~454) ruft ebenfalls `downloadImage` auf und läuft jetzt über denselben Weg. Es sollte damit auch im Zoom funktionieren, ich habe es aber nicht einzeln getestet.

---
