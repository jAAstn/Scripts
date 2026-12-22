import { getRoute, safeStorageGet, safeStorageSet, CONSTANTS, API_KEY_NAME, USER_ID_NAME, REMINDER_KEY, gmRequest, buildApiUrl, sleep } from './core.js';
import { API_MODAL_CSS } from './css.js';

// --- API-Zugang: lesen, prüfen, speichern, entfernen ------------------------
// Genutzt von Panel (Sektion „API key“), FastView++ und restoreDeletedPost.
// Die alten sync-Funktionen (GM_getValue/GM_setValue) sind der Hauptweg; die
// Promise-API (GM.getValue/GM.setValue) bleibt als Fallback erhalten.
const credCache = { apiKey: '', userId: '' };

const decodePart = (value) => {
    try { return decodeURIComponent(value); } catch { return value; }
};

// Akzeptiert die komplette Zeile aus rule34s Options-Seite
// („&api_key=…&user_id=…“) oder einen reinen API-Key, wenn die User-ID schon
// gespeichert ist. Liefert { ok: true, apiKey, userId } oder { ok: false, error }.
export const parseApiKeyInput = (input, existingUserId = '') => {
    const raw = String(input === undefined || input === null ? '' : input)
        .trim()
        .replace(/&amp;/g, '&')
        .replace(/^[?&]+/, '');
    if (!raw) return { ok: false, error: 'empty' };
    const keyMatch = raw.match(/(?:^|[&?])api_key=([^&\s]+)/i) || raw.match(/api_key=([^&\s]+)/i);
    const userMatch = raw.match(/(?:^|[&?])user_id=([^&\s]+)/i) || raw.match(/user_id=([^&\s]+)/i);
    let apiKey = keyMatch ? decodePart(keyMatch[1]).trim() : '';
    let userId = userMatch ? decodePart(userMatch[1]).trim() : '';
    if (!apiKey && /^[A-Za-z0-9]{16,200}$/.test(raw)) apiKey = raw;
    if (!userId && apiKey && existingUserId) userId = String(existingUserId).trim();
    if (!/^[A-Za-z0-9]{16,200}$/.test(apiKey)) return { ok: false, error: 'key' };
    if (!/^\d{1,12}$/.test(userId)) return { ok: false, error: 'user' };
    return { ok: true, apiKey, userId };
};

const readSync = (key, fallback = '') => {
    try {
        if (typeof GM_getValue === 'function') {
            const value = GM_getValue(key, fallback);
            if (value !== undefined && value !== null) return value;
        }
    } catch { /* storage can fail */ }
    if (key === API_KEY_NAME) return credCache.apiKey || fallback;
    if (key === USER_ID_NAME) return credCache.userId || fallback;
    return fallback;
};

const readAsync = async (key, fallback = '') => {
    try {
        if (typeof GM !== 'undefined' && GM && typeof GM.getValue === 'function') {
            const value = await GM.getValue(key, fallback);
            if (value !== undefined && value !== null) {
                if (key === API_KEY_NAME) credCache.apiKey = String(value);
                if (key === USER_ID_NAME) credCache.userId = String(value);
                return value;
            }
        }
    } catch { /* storage can fail */ }
    return readSync(key, fallback);
};

export const getStoredCredentialsSync = () => ({
    apiKey: String(readSync(API_KEY_NAME, '') || ''),
    userId: String(readSync(USER_ID_NAME, '') || ''),
});

export const getStoredCredentials = async () => ({
    apiKey: String((await readAsync(API_KEY_NAME, '')) || ''),
    userId: String((await readAsync(USER_ID_NAME, '')) || ''),
});

export const saveApiCredentials = async (apiKey, userId) => {
    const key = String(apiKey || '').trim();
    const id = String(userId || '').trim();
    if (!key || !id) return false;
    try {
        if (typeof GM_setValue === 'function') {
            GM_setValue(API_KEY_NAME, key);
            GM_setValue(USER_ID_NAME, id);
        } else if (typeof GM !== 'undefined' && GM && typeof GM.setValue === 'function') {
            await GM.setValue(API_KEY_NAME, key);
            await GM.setValue(USER_ID_NAME, id);
        } else {
            return false;
        }
        credCache.apiKey = key;
        credCache.userId = id;
        return true;
    } catch {
        return false;
    }
};

export const removeApiCredentials = async () => {
    const removeOne = async (key) => {
        try {
            if (typeof GM_deleteValue === 'function') { GM_deleteValue(key); return; }
            if (typeof GM !== 'undefined' && GM && typeof GM.deleteValue === 'function') { await GM.deleteValue(key); return; }
            if (typeof GM_setValue === 'function') { GM_setValue(key, ''); return; }
            if (typeof GM !== 'undefined' && GM && typeof GM.setValue === 'function') await GM.setValue(key, '');
        } catch { /* storage can fail */ }
    };
    await removeOne(API_KEY_NAME);
    await removeOne(USER_ID_NAME);
    credCache.apiKey = '';
    credCache.userId = '';
};

export const validateCredentials = async (apiKey, userId) => {
    if (!apiKey || !userId) return false;
    try {
        const testUrl = buildApiUrl({
            page: 'dapi',
            s: 'post',
            q: 'index',
            limit: 1,
            json: 1,
            api_key: apiKey,
            user_id: userId,
        });
        const response = await gmRequest(testUrl, { responseType: 'text', timeout: CONSTANTS.API_TIMEOUT_MS });
        if (!response || response.status !== 200) return false;
        let body = response.responseText;
        if (body === undefined || body === null) body = response.response;
        // Die rule34-dapi liefert eine JSON-Liste von Posts (auch `[]` bei
        // leerem Ergebnis). Alles andere (null, true, {}, Fehlerobjekte) ist
        // keine gültige Antwort und darf nicht als Erfolg gelten.
        const isValid = (payload) => {
            if (!Array.isArray(payload)) return false;
            return !payload.some(item => item && typeof item === 'object' &&
                (item.error || item.message || item.success === false));
        };
        if (typeof body === 'string') {
            const text = body.trim();
            if (!text) return false;
            try { return isValid(JSON.parse(text)); } catch { return false; }
        }
        if (body && typeof body === 'object') return isValid(body);
        return false;
    } catch {
        return false;
    }
};

// --- OPTIONS-SEITE ---------------------------------------------------------
const handleOptionsPage = async () => {
    if (!getRoute().isOptionsPage) return;
    const credTextarea = Array.from(document.querySelectorAll('textarea'))
        .find(ta => ta.value.includes('&api_key=') && ta.value.includes('&user_id='));
    if (!credTextarea) return;
    try {
        const parsed = parseApiKeyInput(credTextarea.value);
        if (!parsed.ok) return;
        const isValid = await validateCredentials(parsed.apiKey, parsed.userId);
        if (isValid) {
            await saveApiCredentials(parsed.apiKey, parsed.userId);
            const banner = document.createElement('div');
            banner.textContent = 'Rule34 Combined Scripts: API Key and User ID validated and saved!';
            Object.assign(banner.style, { backgroundColor: '#4CAF50', color: 'white', padding: '15px', textAlign: 'center', position: 'fixed', top: '0', left: '0', width: '100%', zIndex: '10000', fontSize: '16px' });
            document.body.prepend(banner);
            setTimeout(() => banner.remove(), CONSTANTS.BANNER_DISPLAY_MS);
        } else {
            alert('Invalid API credentials. Please check and try again.');
        }
    } catch (e) {
        console.error('[Userscript] Could not parse API credentials.', e);
    }
};

const showApiKeyPrompt = () => {
    const lastReminder = safeStorageGet(REMINDER_KEY);
    if (lastReminder && Date.now() - parseInt(lastReminder, 10) < 24 * 60 * 60 * 1000) return;

    // Modal-Styles zentral aus src/css.js
    GM_addStyle(API_MODAL_CSS);
    const overlay = document.createElement('div');
    overlay.id = 'r34-modal-overlay';
    overlay.innerHTML = `
        <div id="r34-modal-content">
            <p>For "Restore Deleted Post" and faster FastView++ lookups, this script can use a rule34 API key. You can also enter or change it later in the panel under "API key".</p>
            <div id="r34-modal-buttons">
                <button id="r34-manual-btn">Enter Manually</button>
                <button id="r34-generate-btn">Go to Options Page</button>
                <button id="r34-later-btn">Remind Later</button>
            </div>
            <div id="r34-manual-input" style="display: none;">
                <p style="font-size: 0.9em;">Copy the full text from the 'API Access Credentials' box and paste it here.</p>
                <input type="text" id="r34-credential-input" placeholder="&api_key=...&user_id=...">
                <button id="r34-save-manual-btn">Save & Reload</button>
            </div>
        </div>`;
    document.body.appendChild(overlay);

    document.getElementById('r34-generate-btn').addEventListener('click', () => { window.location.href = 'https://rule34.xxx/index.php?page=account&s=options'; });
    document.getElementById('r34-manual-btn').addEventListener('click', () => {
        document.getElementById('r34-modal-buttons').style.display = 'none';
        document.getElementById('r34-manual-input').style.display = 'block';
    });
    document.getElementById('r34-later-btn').addEventListener('click', () => {
        safeStorageSet(REMINDER_KEY, Date.now().toString());
        overlay.remove();
    });
    document.getElementById('r34-save-manual-btn').addEventListener('click', async () => {
        const credString = document.getElementById('r34-credential-input').value.trim();
        if (!credString) return;
        const existing = await getStoredCredentials();
        const parsed = parseApiKeyInput(credString, existing.userId);
        if (!parsed.ok) {
            alert('Invalid format. Please paste the full string.');
            return;
        }
        const isValid = await validateCredentials(parsed.apiKey, parsed.userId);
        if (isValid) {
            await saveApiCredentials(parsed.apiKey, parsed.userId);
            alert('API Key and User ID validated and saved! The page will now reload.');
            location.reload();
        } else {
            alert('Invalid credentials. Please check and try again.');
        }
    });
};

const checkApiKey = async () => {
    if (getRoute().isOptionsPage) return true;
    const { apiKey, userId } = await getStoredCredentials();
    if (!apiKey || !userId) {
        console.log('Rule34 Combined Scripts: API key or User ID not found. Displaying prompt.');
        showApiKeyPrompt();
        return false;
    }
    return true;
};

// --- RESTORE DELETED POST --------------------------------------------------
const restoreDeletedPost = async () => {
    try {
        const notice = document.querySelector('.status-notice');
        if (!notice || !notice.innerText.includes('This post was deleted.')) return;

        const postId = getRoute().id;

        // Idempotent: init.js ruft restoreDeletedPost() beim Start UND nach
        // jedem Route-Scan erneut auf. Ohne Guard wurde das Medium jedes Mal
        // neu eingesetzt und die "Restored"-Meldung mehrfach angehängt.
        // Der Marker hängt am Container – nach einem echten Re-Render der
        // Post-Ansicht ist er weg und die Restauration läuft korrekt erneut.
        const existingContainer = document.getElementById('fit-to-screen');
        if (existingContainer && existingContainer.dataset.r34thRestored === postId) return;
        if (!postId) return;

        const { apiKey, userId } = await getStoredCredentials();
        const apiUrl = buildApiUrl({
            page: 'dapi',
            s: 'post',
            q: 'index',
            id: postId,
            json: 1,
            api_key: apiKey,
            user_id: userId,
        });

        let attempts = 0;
        const maxAttempts = CONSTANTS.API_RETRY_ATTEMPTS;
        let response = null;

        // Fail-fast bei 4xx (außer 429), Retry mit Backoff nur bei 429/Netzwerkfehlern
        while (attempts < maxAttempts) {
            let res;
            try {
                res = await gmRequest(apiUrl);
            } catch (error) {
                console.debug(`API attempt ${attempts + 1} failed (network/timeout):`, error);
                attempts++;
                if (attempts < maxAttempts) await sleep(1000 * attempts);
                continue;
            }

            if (res.status === 200) { response = res; break; }
            if (res.status === 429) {
                const waitTime = Math.pow(2, attempts) * 1000;
                await sleep(waitTime);
                attempts++;
                continue;
            }
            if (res.status >= 400 && res.status < 500) {
                throw new Error(`API responded with ${res.status} (post not found or forbidden)`);
            }
            attempts++;
            if (attempts < maxAttempts) await sleep(1000 * attempts);
        }

        if (!response || response.status !== 200) throw new Error(`Failed after ${maxAttempts} attempts`);

        let data = response.response;
        if (typeof data === 'string') {
            try { data = JSON.parse(data); } catch { throw new Error('Invalid JSON in API response'); }
        }
        if (!data) throw new Error('Empty API response');
        const post = Array.isArray(data) ? data[0] : data;
        if (!post?.file_url) throw new Error(`Post not found: ${postId || 'unknown'}`);

        const isVideo = ['webm', 'mp4'].includes(post.file_url.split('.').pop().toLowerCase());
        const mediaElement = document.createElement(isVideo ? 'video' : 'img');
        mediaElement.src = post.file_url;
        Object.assign(mediaElement.style, { maxWidth: '95vw', maxHeight: '90vh', objectFit: 'contain', display: 'block' });
        if (isVideo) Object.assign(mediaElement, { controls: true, autoplay: true, loop: true, muted: true });

        const container = document.getElementById('fit-to-screen');
        if (container) {
            container.innerHTML = '';
            container.appendChild(mediaElement);
            container.dataset.r34thRestored = postId;
            notice.innerText += '\n[Userscript] Restored deleted media.';
        }
    } catch (err) {
        const notice = document.querySelector('.status-notice');
        if (notice) {
            const errorMsg = document.createElement('div');
            errorMsg.style.cssText = 'color:#ff6b6b;margin-top:10px;';
            errorMsg.textContent = '⚠️ Media could not be restored.';
            notice.appendChild(errorMsg);
        }
        console.warn('[Userscript] Could not restore deleted post:', err);
    }
};

export { handleOptionsPage, checkApiKey, restoreDeletedPost };
