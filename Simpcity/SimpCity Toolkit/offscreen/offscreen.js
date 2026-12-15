// =============================================================================
// Offscreen – einziger Kontext, der Blob-URLs erzeugen darf
// =============================================================================

const created = new Map(); // blobUrl -> timestamp
const LIFETIME = 3 * 60 * 1000;

function base64ToBlob(base64, mime) {
  const binary = atob(String(base64 || ""));
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new Blob([bytes], { type: mime || "application/octet-stream" });
}

function revoke(blobUrl) {
  try {
    URL.revokeObjectURL(blobUrl);
  } catch (error) {
    /* schon weg */
  }
  created.delete(blobUrl);
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "make-blob") {
    try {
      const blob = base64ToBlob(message.base64, message.mime);
      const blobUrl = URL.createObjectURL(blob);
      created.set(blobUrl, Date.now());
      setTimeout(() => {
        if (created.has(blobUrl)) revoke(blobUrl);
      }, LIFETIME);
      sendResponse({ ok: true, blobUrl, bytes: blob.size });
    } catch (error) {
      sendResponse({ ok: false, error: String(error?.message || error) });
    }
    return false;
  }

  if (message?.type === "revoke-blob") {
    revoke(String(message.url || ""));
    sendResponse({ ok: true });
    return false;
  }

  return false;
});
