import { readFile } from "node:fs/promises";
import vm from "node:vm";

export const contentSource = await readFile(
  new URL("../../content/content.js", import.meta.url),
  "utf8",
);

export class FakeElement {
  constructor(tag = "DIV", props = {}) {
    this.tagName = String(tag).toUpperCase();
    this.style = {};
    this.dataset = {};
    this.attributes = {};
    this.children = [];
    this.classes = new Set();
    this.classList = {
      add: (...names) => names.forEach((name) => this.classes.add(name)),
      remove: (...names) => names.forEach((name) => this.classes.delete(name)),
      toggle: (name, force) => {
        const on = force === undefined ? !this.classes.has(name) : Boolean(force);
        if (on) this.classes.add(name);
        else this.classes.delete(name);
        return on;
      },
      contains: (name) => this.classes.has(name),
    };
    this.textContent = "";
    this.offsetWidth = 1;
    this.offsetHeight = 1;
    this.isConnected = Boolean(props.isConnected);
    Object.assign(this, props);
  }

  appendChild(child) {
    this.children.push(child);
    child.parentNode = this;
    child.isConnected = true;
    return child;
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }

  removeAttribute(name) {
    delete this.attributes[name];
  }

  addEventListener() {}

  matches() {
    return false;
  }

  querySelector() {
    return null;
  }

  closest(selector) {
    if (selector === "a[href]" && this.tagName === "A" && this.href) return this;
    return null;
  }

  getBoundingClientRect() {
    return (
      this.rect || { left: 10, top: 20, width: 200, height: 300, right: 210, bottom: 320 }
    );
  }
}

/**
 * Minimales Dokument: Capture-Listener laufen vor Bubble-Listenern, und
 * `stopPropagation()` verhindert die Bubble-Phase – genau die Eigenschaft,
 * die für fremde Seiten-Skripte zählt.
 */
export function createDocument() {
  const listeners = new Map();
  const body = new FakeElement("BODY", { isConnected: true });
  const document = {
    hidden: false,
    body,
    documentElement: body,
    createElement(tag) {
      return new FakeElement(tag);
    },
    addEventListener(type, handler, options) {
      const capture = options === true || Boolean(options?.capture);
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push({ handler, capture });
    },
    dispatch(type, event) {
      const entries = listeners.get(type) || [];
      event.stopPropagation = () => {
        event.propagationStopped = true;
      };
      event.stopImmediatePropagation = () => {
        event.propagationStopped = true;
      };
      event.preventDefault = () => {
        event.defaultPrevented = true;
      };
      for (const entry of entries) if (entry.capture) entry.handler(event);
      if (event.propagationStopped) return;
      for (const entry of entries) if (!entry.capture) entry.handler(event);
    },
  };
  return document;
}

export function createWindow() {
  const window = { addEventListener() {}, innerWidth: 1280, innerHeight: 800 };
  window.top = window;
  return window;
}

export function createChrome({ site = {}, info = {}, download = {} } = {}) {
  const received = { download: null, probes: [] };
  const config = {
    ok: true,
    enabled: true,
    site: {
      id: "test",
      pattern: "example.com",
      hover: true,
      download: false,
      ignoreThumbs: true,
      minWidth: 0,
      minHeight: 0,
      minDownloadHeight: 0,
      selectors: [],
      excludeSelectors: [],
      fileLinks: false,
      ...site,
    },
    info: {
      maxWidth: 520,
      maxHeight: 240,
      font: 12,
      opacity: 0.85,
      showSize: false,
      showType: false,
      anchor: "element",
      ...info,
    },
    download: {
      bestQuality: false,
      resolveSource: false,
      fileExtensions: ["jpg", "pdf"],
      ...download,
    },
  };

  return {
    received,
    runtime: {
      sendMessage(message) {
        if (message.type === "site-config") return Promise.resolve(config);
        if (message.type === "download") {
          received.download = message;
          // Nie auflösen: Der Test prüft nur den Start, nicht den Verlauf.
          return new Promise(() => {});
        }
        if (message.type === "probe") {
          received.probes.push(message);
          return Promise.resolve({ ok: true, size: 0 });
        }
        if (message.type === "best-image") return Promise.resolve({ ok: false });
        return Promise.resolve(null);
      },
    },
    storage: { onChanged: { addListener() {} } },
  };
}

export async function loadContentScript(document, window, chrome) {
  const sandbox = {
    window,
    document,
    chrome,
    location: { href: "https://example.com/page" },
    Element: FakeElement,
    URL,
    setTimeout,
    clearTimeout,
    console,
    requestAnimationFrame: (callback) => {
      callback();
      return 1;
    },
    getComputedStyle: () => ({ backgroundImage: "none" }),
  };
  vm.createContext(sandbox);
  vm.runInContext(contentSource, sandbox, { filename: "content/content.js" });
  // `loadConfig()` fragt den Service Worker und bindet danach die Listener.
  await new Promise((resolve) => setImmediate(resolve));
  return sandbox;
}

export function overlayOf(document) {
  return document.body.children.find((child) => child.className === "sct-overlay");
}
