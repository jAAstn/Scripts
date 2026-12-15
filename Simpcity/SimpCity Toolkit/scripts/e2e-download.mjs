// =============================================================================
// E2E: SimpCity-Thumbnail -> goonbox-Original -> echter Seiten-Download
// =============================================================================
// Startet ein echtes Chromium (nicht das branding-beschränkte Chrome) mit der
// entpackten Erweiterung, importiert image-tools-domains.json, serviert eine
// saubere Thread-Seite unter der echten Origin https://simpcity.cr und klickt
// das Thumbnail per CDP-Maus. Geprüft werden Download-Item, Referer, Dateiname,
// Bytes und Bildmaße.
//
// Voraussetzungen:
//   - Chromium/Chrome-for-Testing (Chrome Stable lädt MV3-Erweiterungen seit
//     137 nicht mehr zuverlässig per --load-extension)
//   - openssl im PATH (nur für das lokale TLS-Zertifikat)
//   - Port 443 lokal frei (der Fixture-Server läuft auf 127.0.0.1:443)
//
// Installation des Browsers (einmalig):
//   npx --yes @puppeteer/browsers install chromium@latest --path "$TEMP/sct-browsers"
//   SCT_CHROMIUM="$TEMP/sct-browsers/chromium/<build>/chrome-win/chrome.exe" npm run e2e
//
// Das echte SimpCity-Threads hinter Login liegen, wird die Thread-Seite lokal
// unter der echten SimpCity-Origin ausgeliefert. goonbox-API und CDN-Original
// sind echt; der Test beweist den Extension-Klick-/Downloadpfad, nicht die
// Forum-Session.
// =============================================================================

import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import https from "node:https";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { imageDimensionsFromBytes } from "../shared/original.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const EXTENSION_DIR = path.resolve(HERE, "..");
const RESULT_FILE = path.join(HERE, "e2e-download.result.json");
const LOG_FILE = path.join(HERE, "e2e-download.log");
const PAGE_URL = "https://simpcity.cr/threads/e2e-test.1/";
const THUMB =
  "https://simp6.cuckcapital.cr/panda/th/f22958f9-2c4b-4834-aaf4-afd488f13825.jpg";
const GOONBOX = "https://goonbox.cr/img/sVTEOoJMAmT";
const API_URL = "https://goonbox.cr/api/images/sVTEOoJMAmT";
const ORIGINAL =
  "https://simp6.cuckcapital.cr/panda/e05f6a09-128e-4bbc-89b8-d765d2439382.jpg?s=sda1L0oWPe-zogI8k_EPGUDkwFiA9vwQ8joT0vHSbQg";
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/161.0.0.0 Safari/537.36";

const KEEP = process.env.SCT_KEEP === "1";
const TMP_ROOT = process.env.TEMP || os.tmpdir();
const RUN_ID = `${Date.now()}`;
const PROFILE_DIR = path.join(TMP_ROOT, `sct-e2e-profile-${RUN_ID}`);
const DOWNLOAD_DIR = path.join(TMP_ROOT, `sct-e2e-downloads-${RUN_ID}`);
const TLS_DIR = path.join(TMP_ROOT, `sct-e2e-tls-${RUN_ID}`);
const CHROME_LOG = path.join(TMP_ROOT, `sct-e2e-chrome-${RUN_ID}.log`);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const logLines = [];
function log(...args) {
  const line = args.map((value) => (typeof value === "string" ? value : JSON.stringify(value))).join(" ");
  logLines.push(line);
  console.log(line);
}

class CDP {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect(timeout = 10000) {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("CDP connect timeout")), timeout);
      this.ws.addEventListener(
        "open",
        () => {
          clearTimeout(timer);
          resolve();
        },
        { once: true },
      );
      this.ws.addEventListener(
        "error",
        () => {
          clearTimeout(timer);
          reject(new Error("CDP WebSocket error"));
        },
        { once: true },
      );
    });
    this.ws.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        clearTimeout(pending.timer);
        if (message.error) pending.reject(new Error(message.error.message));
        else pending.resolve(message.result);
        return;
      }
      for (const listener of [...(this.listeners.get(message.method) || [])]) {
        listener(message.params);
      }
    });
  }

  send(method, params = {}, timeout = 30000) {
    const id = ++this.nextId;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout: ${method}`));
      }, timeout);
      this.pending.set(id, { resolve, reject, timer });
    });
  }

  once(method, timeout = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`CDP event timeout: ${method}`)), timeout);
      const listener = (params) => {
        clearTimeout(timer);
        const list = this.listeners.get(method) || [];
        this.listeners.set(method, list.filter((item) => item !== listener));
        resolve(params);
      };
      this.listeners.set(method, [...(this.listeners.get(method) || []), listener]);
    });
  }

  close() {
    try {
      this.ws?.close();
    } catch {
      /* schon zu */
    }
  }
}

async function cdpHttp(port, route, options = {}) {
  const response = await fetch(`http://127.0.0.1:${port}${route}`, options);
  if (!response.ok) throw new Error(`CDP HTTP ${route}: ${response.status}`);
  return response.json();
}

async function getVersion(port) {
  return cdpHttp(port, "/json/version");
}

async function getTargets(port) {
  return cdpHttp(port, "/json/list");
}

async function newPage(port, url) {
  return cdpHttp(port, `/json/new?${encodeURIComponent(url)}`, { method: "PUT" });
}

async function connectPage(port, url) {
  const target = await newPage(port, url);
  const cdp = new CDP(target.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  return { target, cdp };
}

async function evaluate(cdp, expression, options = {}) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
    ...options,
  });
  if (result.exceptionDetails) {
    throw new Error(
      result.exceptionDetails.exception?.description ||
        result.exceptionDetails.text ||
        "Runtime.evaluate fehlgeschlagen",
    );
  }
  return result.result?.value;
}

function findChromium() {
  const candidates = [];
  if (process.env.SCT_CHROMIUM) candidates.push(process.env.SCT_CHROMIUM);
  for (const base of [
    path.join(TMP_ROOT, "sct-browsers", "chromium"),
    path.join(os.homedir(), ".cache", "puppeteer", "chromium"),
    path.join(process.env.LOCALAPPDATA || "", "Chromium"),
  ]) {
    try {
      for (const build of fs.readdirSync(base)) {
        for (const leaf of ["chrome-win", "chrome-win64"]) {
          const candidate = path.join(base, build, leaf, "chrome.exe");
          if (fs.existsSync(candidate)) candidates.push(candidate);
        }
      }
    } catch {
      /* Verzeichnis fehlt */
    }
  }
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error(
    "Kein Chromium/Chrome-for-Testing gefunden. Setze SCT_CHROMIUM auf chromium.exe oder installiere:\n" +
      '  npx --yes @puppeteer/browsers install chromium@latest --path "$TEMP/sct-browsers"',
  );
}

function makeCertificate() {
  fs.mkdirSync(TLS_DIR, { recursive: true });
  const cert = process.env.SCT_TLS_CERT || path.join(TLS_DIR, "cert.pem");
  const key = process.env.SCT_TLS_KEY || path.join(TLS_DIR, "key.pem");
  if (fs.existsSync(cert) && fs.existsSync(key)) return { cert, key };
  const openssl = process.env.SCT_OPENSSL || "openssl";
  const result = spawnSync(
    openssl,
    [
      "req",
      "-x509",
      "-newkey",
      "rsa:2048",
      "-nodes",
      "-keyout",
      key,
      "-out",
      cert,
      "-days",
      "2",
      "-subj",
      "/CN=simpcity.cr",
      "-addext",
      "subjectAltName=DNS:simpcity.cr",
    ],
    { stdio: "ignore", windowsHide: true },
  );
  if (result.status !== 0 || !fs.existsSync(cert) || !fs.existsSync(key)) {
    throw new Error(
      `openssl konnte kein Testzertifikat erzeugen (Status ${result.status}). ` +
        "Setze SCT_TLS_CERT/SCT_TLS_KEY oder installiere openssl.",
    );
  }
  return { cert, key };
}

function fixtureHtml() {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="referrer" content="unsafe-url"><title>SimpCity E2E thread</title>
<style>
html,body{margin:0;background:#15171b;color:#e8e8e8;font:16px/1.4 sans-serif}
main{padding:24px}
#sct-e2e-link{display:inline-block}
#sct-e2e-img{display:block;width:120px;height:auto;border:0}
</style></head>
<body><main><h1>SimpCity E2E thread</h1>
<a id="sct-e2e-link" href="${GOONBOX}" target="_blank" rel="noopener noreferrer">
  <img id="sct-e2e-img" class="bbImage" src="${THUMB}" width="501" height="999" alt="SimpCity test thumbnail">
</a></main></body></html>`;
}

function startFixtureServer(cert, key) {
  return new Promise((resolve, reject) => {
    const server = https.createServer(
      { cert: fs.readFileSync(cert), key: fs.readFileSync(key) },
      (req, res) => {
        log(`FIXTURE ${req.method} ${req.url}`);
        if (req.url === "/preflight.txt") {
          res.writeHead(200, {
            "Content-Type": "text/plain; charset=utf-8",
            "Content-Disposition": `attachment; filename="sct-preflight-${RUN_ID}.txt"`,
            "Cache-Control": "no-store",
          });
          res.end("preflight\n");
          return;
        }
        res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        });
        res.end(fixtureHtml());
      },
    );
    server.once("error", reject);
    server.listen(443, "127.0.0.1", () => resolve(server));
  });
}

function readExtensionIdFromProfile(profileDir) {
  for (const name of ["Secure Preferences", "Preferences"]) {
    const file = path.join(profileDir, "Default", name);
    try {
      const data = JSON.parse(fs.readFileSync(file, "utf8"));
      const settings = data?.extensions?.settings || {};
      for (const [id, entry] of Object.entries(settings)) {
        const manifestName = entry?.manifest?.name || "";
        const entryPath = entry?.path || "";
        if (manifestName === "SimpCity Toolkit" || /SimpCity Toolkit[\\/]*$/.test(entryPath)) {
          return id;
        }
      }
    } catch {
      /* Datei fehlt/noch gesperrt */
    }
  }
  return "";
}

async function waitForExtensionId(profileDir, timeout = 15000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    const id = readExtensionIdFromProfile(profileDir);
    if (id) return id;
    await sleep(300);
  }
  return "";
}

async function findServiceWorker(port, timeout = 15000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    try {
      const targets = await getTargets(port);
      const target = targets.find(
        (entry) =>
          entry.type === "service_worker" &&
          entry.url.includes("/background/service-worker.js"),
      );
      if (target) return target;
    } catch {
      /* Chrome noch nicht bereit */
    }
    await sleep(300);
  }
  return null;
}

async function getDownloads(port) {
  const target = await findServiceWorker(port, 3000);
  if (!target) return null;
  const cdp = new CDP(target.webSocketDebuggerUrl);
  try {
    await cdp.connect();
    await cdp.send("Runtime.enable");
    return await evaluate(
      cdp,
      `(async () => {
        const items = await chrome.downloads.search({ limit: 25, orderBy: ["-startTime"] });
        return items.map((item) => ({
          id: item.id, url: item.url, finalUrl: item.finalUrl, state: item.state,
          error: item.error, referrer: item.referrer, filename: item.filename,
          mime: item.mime, bytesReceived: item.bytesReceived, fileSize: item.fileSize,
          startTime: item.startTime
        }));
      })()`,
    );
  } finally {
    cdp.close();
  }
}

function probeOriginal(referer) {
  return new Promise((resolve, reject) => {
    const headers = { "User-Agent": USER_AGENT, Accept: "image/*,*/*;q=0.8" };
    if (referer) headers.Referer = referer;
    const request = https.get(ORIGINAL, { headers }, (response) => {
      const info = {
        status: response.statusCode,
        type: response.headers["content-type"] || "",
        bytes: Number(response.headers["content-length"]) || 0,
      };
      response.destroy();
      resolve(info);
    });
    request.setTimeout(20000, () => request.destroy(new Error("CDN-Timeout")));
    request.on("error", reject);
  });
}

async function main() {
  const evidence = {
    startedAt: new Date().toISOString(),
    pageUrl: PAGE_URL,
    forcedDownloadMode: "page",
    fixtureNote:
      "Thread-Seite lokal unter echter https://simpcity.cr-Origin; echte goonbox-API und echtes CDN-Original.",
  };
  let browser;
  let server;
  let browserCdp;
  let pageCdp;

  try {
    const chromium = findChromium();
    const cert = makeCertificate();
    server = await startFixtureServer(cert.cert, cert.key);
    log("PASS fixture server on https://simpcity.cr (127.0.0.1:443)");
    log(`BROWSER ${chromium}`);

    fs.mkdirSync(path.join(PROFILE_DIR, "Default"), { recursive: true });
    fs.mkdirSync(DOWNLOAD_DIR, { recursive: true });
    fs.writeFileSync(
      path.join(PROFILE_DIR, "Default", "Preferences"),
      JSON.stringify({
        download: {
          default_directory: DOWNLOAD_DIR,
          prompt_for_download: false,
          directory_upgrade: true,
        },
      }),
    );

    const chromeArgs = [
      "--headless=new",
      "--remote-debugging-port=0",
      "--remote-allow-origins=*",
      `--user-data-dir=${PROFILE_DIR}`,
      `--disable-extensions-except=${EXTENSION_DIR}`,
      `--load-extension=${EXTENSION_DIR}`,
      `--user-agent=${USER_AGENT}`,
      "--host-resolver-rules=MAP simpcity.cr 127.0.0.1",
      "--ignore-certificate-errors",
      "--disable-blink-features=AutomationControlled",
      "--lang=en-US",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-component-update",
      "--window-size=1200,900",
      "about:blank",
    ];
    const chromeLog = fs.openSync(CHROME_LOG, "w");
    browser = spawn(chromium, chromeArgs, {
      stdio: ["ignore", chromeLog, chromeLog],
      windowsHide: true,
    });
    log(`CHROME PID ${browser.pid}`);

    let port = 0;
    const debugPortFile = path.join(PROFILE_DIR, "DevToolsActivePort");
    const portDeadline = Date.now() + 20000;
    while (Date.now() < portDeadline) {
      if (browser.exitCode !== null) {
        throw new Error(`Chromium beendet (Code ${browser.exitCode}); siehe ${CHROME_LOG}`);
      }
      try {
        const text = fs.readFileSync(debugPortFile, "utf8").trim().split(/\r?\n/);
        port = Number(text[0]);
        if (port > 0) break;
      } catch {
        /* noch nicht geschrieben */
      }
      await sleep(250);
    }
    if (!port) throw new Error("DevToolsActivePort wurde nicht geschrieben.");
    log(`CDP PORT ${port}`);

    let version = null;
    const versionDeadline = Date.now() + 15000;
    while (Date.now() < versionDeadline) {
      try {
        version = await getVersion(port);
        break;
      } catch {
        await sleep(250);
      }
    }
    if (!version) throw new Error("CDP /json/version nicht erreichbar.");
    evidence.browser = version.Browser;
    evidence.userAgent = version["User-Agent"];
    log(`BROWSER VERSION ${version.Browser}`);
    log(`BROWSER UA ${version["User-Agent"]}`);

    browserCdp = new CDP(version.webSocketDebuggerUrl);
    await browserCdp.connect();
    try {
      await browserCdp.send("Browser.setDownloadBehavior", {
        behavior: "allow",
        downloadPath: DOWNLOAD_DIR,
        eventsEnabled: true,
      });
    } catch (error) {
      log(`WARN Browser.setDownloadBehavior: ${error.message}`);
    }

    const extensionId =
      (await waitForExtensionId(PROFILE_DIR)) ||
      (await findServiceWorker(port, 5000))?.url.match(/chrome-extension:\/\/([a-p]+)\//)?.[1] ||
      "";
    if (!extensionId) throw new Error("Extension-ID nicht gefunden.");
    evidence.extensionId = extensionId;
    log(`EXTENSION ${extensionId}`);

    const options = await connectPage(
      port,
      `chrome-extension://${extensionId}/options/options.html`,
    );
    await sleep(800);
    const imported = await evaluate(
      options.cdp,
      `(async () => {
        const preset = await (await fetch(chrome.runtime.getURL("image-tools-domains.json"))).json();
        const saved = await chrome.runtime.sendMessage({ type: "save-settings", settings: preset });
        if (!saved?.ok) return { ok: false, error: saved?.error };
        const current = await chrome.runtime.sendMessage({ type: "get-settings" });
        const settings = current.settings;
        settings.download.mode = "page";
        const page = await chrome.runtime.sendMessage({ type: "save-settings", settings });
        return {
          ok: Boolean(page?.ok), error: page?.error || "",
          sites: page?.settings?.sites?.length || 0,
          headers: page?.settings?.headers?.length || 0,
          mode: page?.settings?.download?.mode || "",
          simpcity: page?.settings?.sites?.find((site) => site.id === "simpcity") || null
        };
      })()`,
    );
    if (!imported?.ok) throw new Error(`Preset-Import fehlgeschlagen: ${imported?.error || "unbekannt"}`);
    evidence.imported = imported;
    log(
      `PASS preset imported: ${imported.sites} sites, ${imported.headers} header rules, mode=${imported.mode}`,
    );
    options.cdp.close();

    const apiPage = await connectPage(port, API_URL);
    let expected = null;
    const apiDeadline = Date.now() + 25000;
    while (Date.now() < apiDeadline) {
      const text = await evaluate(apiPage.cdp, "document.body?.innerText || ''");
      try {
        const payload = JSON.parse(text);
        if (payload?.image?.original_url) {
          expected = payload.image;
          break;
        }
      } catch {
        /* Cloudflare-Challenge oder noch nicht geladen */
      }
      await sleep(500);
    }
    apiPage.cdp.close();
    if (!expected) throw new Error("goonbox-API lieferte kein JSON (Cloudflare-Challenge?).");
    evidence.api = {
      status: "200",
      mime: expected.mime,
      size_bytes: expected.size_bytes,
      width: expected.width,
      height: expected.height,
      original_filename: expected.original_filename,
      original_url: expected.original_url,
    };
    log(
      `PASS goonbox API ${expected.width}x${expected.height}, ${expected.size_bytes} bytes, ${expected.original_filename}`,
    );

    evidence.withoutReferer = await probeOriginal("");
    evidence.withReferer = await probeOriginal(PAGE_URL);
    log(
      `ORIGINAL without referer ${evidence.withoutReferer.status}, with SimpCity referer ${evidence.withReferer.status} ` +
        `(${evidence.withReferer.bytes} bytes)`,
    );
    if (evidence.withoutReferer.status !== 403) {
      throw new Error(
        `Erwartet 403 ohne Referer, bekommen ${evidence.withoutReferer.status}.`,
      );
    }
    if (evidence.withReferer.status !== 200) {
      throw new Error(
        `Erwartet 200 mit SimpCity-Referer, bekommen ${evidence.withReferer.status}.`,
      );
    }

    const page = await connectPage(port, "about:blank");
    pageCdp = page.cdp;
    try {
      await pageCdp.send("Page.setDownloadBehavior", {
        behavior: "allow",
        downloadPath: DOWNLOAD_DIR,
      });
    } catch (error) {
      throw new Error(`Temp-Downloadverzeichnis nicht setzbar: ${error.message}`);
    }

    // Fail closed: Bevor die NSFW-Datei angeklickt wird, mit einer harmlosen
    // Textdatei beweisen, dass Page.setDownloadBehavior wirklich in den
    // temporären Ordner schreibt. Ein bloßes "Befehl akzeptiert" reicht nicht.
    const preflightName = `sct-preflight-${RUN_ID}.txt`;
    const preflightPath = path.join(DOWNLOAD_DIR, preflightName);
    const preflightPage = await connectPage(port, "about:blank");
    try {
      await preflightPage.cdp.send("Page.setDownloadBehavior", {
        behavior: "allow",
        downloadPath: DOWNLOAD_DIR,
      });
      await preflightPage.cdp.send("Page.navigate", {
        url: "https://simpcity.cr/preflight.txt",
      });
      const preflightDeadline = Date.now() + 5000;
      while (Date.now() < preflightDeadline && !fs.existsSync(preflightPath)) {
        await sleep(100);
      }
      if (!fs.existsSync(preflightPath)) {
        throw new Error(
          `Temp-Downloadverzeichnis nicht bestätigt: ${preflightName} fehlt in ${DOWNLOAD_DIR}. ` +
            "Der NSFW-Klick wurde abgebrochen; prüfe Page.setDownloadBehavior/Port 443.",
        );
      }
      evidence.preflight = { filename: preflightName, inTemp: true };
      await fsp.rm(preflightPath, { force: true });
      log(`PASS temp download preflight ${preflightName}`);
    } finally {
      preflightPage.cdp.close();
    }
    const loaded = pageCdp.once("Page.loadEventFired", 45000);
    await pageCdp.send("Page.navigate", { url: PAGE_URL });
    await loaded.catch(() => {});
    await sleep(2500);
    const pageInfo = await evaluate(
      pageCdp,
      `({ url: location.href, title: document.title, ready: document.readyState })`,
    );
    evidence.pageBefore = pageInfo;
    log(`PASS page ${pageInfo.url} (${pageInfo.title})`);
    if (pageInfo.url !== PAGE_URL) throw new Error(`Falsche Seite: ${pageInfo.url}`);

    const clickPoint = await evaluate(
      pageCdp,
      `(() => {
        const img = document.querySelector("#sct-e2e-img");
        if (!img) return null;
        const rect = img.getBoundingClientRect();
        const x = rect.left + Math.min(rect.width / 2, 40);
        const y = rect.top + Math.min(rect.height / 2, 40);
        const hit = document.elementFromPoint(x, y);
        return { x, y, hit: hit?.id || hit?.tagName || "", rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height }, viewport: [innerWidth, innerHeight] };
      })()`,
    );
    if (!clickPoint) throw new Error("Fixture-Thumbnail fehlt.");
    if (clickPoint.hit !== "sct-e2e-img") {
      throw new Error(`Klickpunkt trifft ${clickPoint.hit}, nicht das Thumbnail.`);
    }
    evidence.click = clickPoint;
    log(`PASS click point ${clickPoint.x},${clickPoint.y} on #sct-e2e-img`);

    await pageCdp.send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x: clickPoint.x,
      y: clickPoint.y,
    });
    await pageCdp.send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      x: clickPoint.x,
      y: clickPoint.y,
      button: "left",
      buttons: 1,
      clickCount: 1,
    });
    await pageCdp.send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      x: clickPoint.x,
      y: clickPoint.y,
      button: "left",
      buttons: 0,
      clickCount: 1,
    });

    let item = null;
    const downloadDeadline = Date.now() + 45000;
    while (Date.now() < downloadDeadline) {
      const items = await getDownloads(port);
      const candidate = (items || []).find(
        (entry) => entry.url === ORIGINAL || entry.finalUrl === ORIGINAL,
      );
      if (candidate) {
        item = candidate;
        if (candidate.state === "complete" || candidate.state === "interrupted") break;
      }
      await sleep(500);
    }
    if (!item) {
      const after = await evaluate(
        pageCdp,
        `({ url: location.href, toast: document.querySelector(".sct-toast")?.textContent || "", frames: [...document.querySelectorAll("iframe")].map((frame) => frame.src) })`,
      );
      evidence.pageAfter = after;
      throw new Error(`Kein Download-Item für ${ORIGINAL}; Seite: ${JSON.stringify(after)}`);
    }
    evidence.download = item;
    log(`DOWNLOAD ${item.state} ${item.url}`);
    log(
      `DOWNLOAD referrer=${item.referrer || "-"} filename=${item.filename || "-"} bytes=${item.bytesReceived ?? item.fileSize ?? "-"}`,
    );
    if (item.state !== "complete") {
      throw new Error(`Download ${item.state}: ${item.error || "unbekannt"}`);
    }
    if (!String(item.url).startsWith("http") || String(item.url).startsWith("blob:")) {
      throw new Error(`Download-URL ist keine echte http(s)-URL: ${item.url}`);
    }
    if (item.url !== ORIGINAL) {
      throw new Error(`Download-URL ist nicht das Original: ${item.url}`);
    }
    if (item.finalUrl !== ORIGINAL) {
      throw new Error(`Download-finalUrl ist nicht das Original: ${item.finalUrl || "(leer)"}`);
    }
    if (item.referrer !== PAGE_URL) {
      throw new Error(`Download-Referer ist nicht die Thread-Seite: ${item.referrer || "(leer)"}`);
    }
    if (!item.filename) throw new Error("Download hat keinen Dateinamen.");

    const pageAfter = await evaluate(
      pageCdp,
      `({ url: location.href, title: document.title, toast: document.querySelector(".sct-toast")?.textContent || "", frames: [...document.querySelectorAll("iframe")].map((frame) => frame.src) })`,
    );
    evidence.pageAfter = pageAfter;
    log(`PASS page stayed open at ${pageAfter.url}`);
    if (pageAfter.url !== PAGE_URL) {
      throw new Error(`Thread-Seite wurde verlassen: ${pageAfter.url}`);
    }
    if (!pageAfter.toast.startsWith("Download: ") || /nicht bestätigt|gestartet/i.test(pageAfter.toast)) {
      throw new Error(`Kein bestätigter Seiten-Download-Toast: ${pageAfter.toast || "(leer)"}`);
    }

    const relative = path.relative(DOWNLOAD_DIR, path.resolve(item.filename));
    evidence.fileInsideTemp = Boolean(relative && !relative.startsWith("..") && !path.isAbsolute(relative));
    if (!evidence.fileInsideTemp) {
      throw new Error(`Download landete außerhalb des Testordners: ${item.filename}`);
    }
    const stat = await fsp.stat(item.filename);
    const bytes = await fsp.readFile(item.filename);
    const dims = imageDimensionsFromBytes(bytes.subarray(0, 65536));
    const fileEvidence = {
      filename: item.filename,
      basename: path.basename(item.filename),
      size: stat.size,
      sha256: crypto.createHash("sha256").update(bytes).digest("hex"),
      width: dims?.width || 0,
      height: dims?.height || 0,
    };
    evidence.file = fileEvidence;
    log(
      `FILE ${fileEvidence.basename} ${fileEvidence.size} bytes ${fileEvidence.width}x${fileEvidence.height} sha256=${fileEvidence.sha256}`,
    );

    if (fileEvidence.basename !== expected.original_filename) {
      throw new Error(
        `Dateiname ${fileEvidence.basename} != API-Originalname ${expected.original_filename}`,
      );
    }
    if (fileEvidence.size !== Number(expected.size_bytes)) {
      throw new Error(
        `Dateigröße ${fileEvidence.size} != API ${expected.size_bytes}`,
      );
    }
    if (fileEvidence.size <= 100_000) {
      throw new Error(`Datei ist zu klein (${fileEvidence.size} Bytes), vermutlich Thumbnail.`);
    }
    if (
      dims?.width !== Number(expected.width) ||
      dims?.height !== Number(expected.height)
    ) {
      throw new Error(
        `Bildmaße ${dims?.width}x${dims?.height} != API ${expected.width}x${expected.height}`,
      );
    }
    evidence.passed = true;
    evidence.finishedAt = new Date().toISOString();
    log("PASS E2E: echter Original-Download, richtiger Referer, API-Name, API-Größe, Thread offen.");
  } catch (error) {
    evidence.passed = false;
    evidence.error = String(error?.stack || error);
    log(`FAIL ${error?.message || error}`);
    throw error;
  } finally {
    try {
      browserCdp?.close();
    } catch {
      /* egal */
    }
    try {
      pageCdp?.close();
    } catch {
      /* egal */
    }
    if (server) server.close();
    if (browser?.pid) {
      if (process.platform === "win32") {
        spawnSync("taskkill", ["/PID", String(browser.pid), "/T", "/F"], {
          stdio: "ignore",
          windowsHide: true,
        });
      } else {
        browser.kill("SIGTERM");
      }
      // Chrome gibt das Profil unter Windows erst kurz nach taskkill frei.
      await sleep(1000);
    }
    await fsp.mkdir(HERE, { recursive: true });
    await fsp.writeFile(RESULT_FILE, JSON.stringify(evidence, null, 2));
    await fsp.writeFile(LOG_FILE, logLines.join("\n") + "\n");
    if (!KEEP) {
      for (const dir of [PROFILE_DIR, DOWNLOAD_DIR, TLS_DIR]) {
        await fsp
          .rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 })
          .catch(() => {});
      }
      await fsp.rm(CHROME_LOG, { force: true }).catch(() => {});
    } else {
      log(`KEEP profile=${PROFILE_DIR} downloads=${DOWNLOAD_DIR} tls=${TLS_DIR}`);
    }
  }
}

main().catch(async (error) => {
  console.error(error);
  process.exitCode = 1;
});
