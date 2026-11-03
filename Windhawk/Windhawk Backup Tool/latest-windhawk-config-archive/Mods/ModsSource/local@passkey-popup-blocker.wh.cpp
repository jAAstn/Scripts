// ==WindhawkMod==
// @id              passkey-popup-blocker
// @name            "Sign in with a passkey" popup blocker
// @description     Blocks the Windows Security passkey dialog. "Always block" deactivates it completely; otherwise only prompts that appear without a recent click/tap or Enter/Space are blocked.
// @version         3.2.0
// @author          mode0192
// @github          https://github.com/mode0192
// @include         chrome.exe
// @include         helium.exe
// @license         CC-BY-NC-SA-4.0
// @compilerOptions -luser32 -ladvapi32
// ==/WindhawkMod==

// ==WindhawkModReadme==
/*
# Block "Sign in with a passkey" Popup
## Description
Blocks the **Windows Security passkey dialog** (`webauthn.dll`) in browsers.

Two modes:

| Mode | Setting | Behavior |
| :--- | :--- | :--- |
| **Full deactivation** (default) | `Always block: true` | Every Windows passkey dialog is answered with "cancelled" immediately. No dialog ever appears, even right after a click. |
| **Intent detection** (original 3.1.0 behavior) | `Always block: false` | The dialog is blocked unless there was a click/tap or Enter/Space within the last *Interaction Timeout* ms (default 800ms). |

Blocked dialogs make the website's passkey request fail, so sites fall back to their
normal password login. That is expected.

### What this mod does NOT remove
The in-browser suggestion bubble (e.g. the entry **"Use passkey from another device"**
that pops up next to a login field) is Chromium/Brave user interface, not Windows UI.
It is rendered by the browser's password manager before any `webauthn.dll` call happens,
so no hook on `webauthn.dll` can hide it. Turn it off in the browser instead:

* Chrome / Helium / Edge / Opera: `chrome://password-manager/settings` (passkey options off),
  `chrome://flags` -> search "passkeys" and disable passkey-related entries.
* Brave: `brave://password-manager/settings` (passkey options off).

## Features
* **Full deactivation**: `Always block` returns a cancel error without any timing check.
* **Both WebAuthn entry points are hooked**:
  `WebAuthNAuthenticatorGetAssertion` (sign in) **and**
  `WebAuthNAuthenticatorMakeCredential` (create a passkey) — the original 3.1.0 mod only
  hooked the first one, so the "Create a passkey" dialog still got through.
* **Intent detection** (optional): allows the dialog only after a recent click/tap or Enter/Space.
* **Multi-process reliable (Chromium browsers)**: intent is synced across browser processes
  using shared memory, so a click in one process is visible to the WebAuthn call in another.
* **Privacy first**: no keylogging, no data transmission, no page content access.

## Settings
### Always block (default: on)
Complete deactivation of the Windows passkey dialog. Turn it off to get the
original click-window behavior. Changing this setting requires a browser restart.
### Interaction Timeout (ms)
Default: **800ms** (max **10000ms**) — only used when "Always block" is off.
### Block Behavior
Error code returned when blocking:
- **User Cancelled (Recommended)** -> `NTE_USER_CANCELLED`
- **Not Found (Compatibility)** -> `NTE_NOT_FOUND`

## Supported Browsers
Chrome, Edge, Brave, Opera / Opera GX, Vivaldi, Thorium, Chromium, **Helium**,
Firefox and forks (Waterfox, LibreWolf).

Note: Windhawk matches processes by executable name. Helium on Windows is commonly
installed as `chrome.exe` (already matched); if your installation was renamed to
`helium.exe`, this mod now covers that too.

## Credits
* **Author**: [mode0192](https://github.com/mode0192) (original 3.1.0)
* **License**: CC BY-NC-SA 4.0 (Free for personal use, no commercial sale)

## Changelog
**3.2.0**
* **Added**: `Always block` setting — full, unconditional deactivation of the Windows passkey dialog.
* **Added**: Hook for `WebAuthNAuthenticatorMakeCredential`, so passkey *creation* dialogs are blocked too.
* **Added**: `@include helium.exe`.
* **Changed**: `*out` is set to `nullptr` when a call is blocked, so the browser never dereferences a stale pointer.
*/
// ==/WindhawkModReadme==

// ==WindhawkModSettings==
/*
- always_block: true
  $name: Always block (full deactivation)
  $description: "Blocks every Windows Security passkey dialog immediately, even right after a click. Turn off to restore the original click-window behavior. Requires a browser restart."

- timeout: 800
  $name: Interaction Timeout (ms)
  $description: "Time window after click/keypress to allow popup. Only used when 'Always block' is off. Default 800ms."

- block_result: user_cancelled
  $name: Block Behavior
  $description: "Error code returned when blocking."
  $options:
    - user_cancelled: User Cancelled (Recommended)
    - not_found: Not Found (Compatibility)
*/
// ==/WindhawkModSettings==

#include <windows.h>
#include <winerror.h>
#include <windhawk_utils.h>
#include <wchar.h>

#define DEFAULT_TIMEOUT 800
#define MAX_TIMEOUT     10000

// ---------------------------------------------------------------------------
// Shared state — syncs user intent across Chromium's per-tab/sandboxed
// processes. Uses a named file mapping with a NULL DACL so sandboxed
// renderer processes can access it.
// ---------------------------------------------------------------------------
#pragma pack(push, 4)
struct SharedState {
    volatile LONG lastTick; // DWORD-width; 0 == "never interacted"
};
#pragma pack(pop)

static HANDLE       g_hMap   = nullptr;
static SharedState* g_pState = nullptr;
static LONG         g_localTick = 0; // fallback if shared memory fails

static int  g_timeoutMs    = DEFAULT_TIMEOUT;
static bool g_blockAsCancel = true;
static bool g_alwaysBlock  = true;

// ---------------------------------------------------------------------------
// Typedefs
// ---------------------------------------------------------------------------
typedef BOOL    (WINAPI *PeekMessageW_t)(LPMSG, HWND, UINT, UINT, UINT);
typedef BOOL    (WINAPI *GetMessageW_t) (LPMSG, HWND, UINT, UINT);
typedef HRESULT (WINAPI *WebAuthNGetAssertion_t)(HWND, LPCWSTR, void*, void*, void**);
typedef HRESULT (WINAPI *WebAuthNMakeCredential_t)(HWND, LPCWSTR, void*, void*, void**);

static PeekMessageW_t         g_origPeekW   = nullptr;
static GetMessageW_t          g_origGetW    = nullptr;
static WebAuthNGetAssertion_t g_origWebAuthn = nullptr;
static WebAuthNMakeCredential_t g_origWebAuthnMC = nullptr;
static HMODULE                g_hWebAuthn   = nullptr;

// ---------------------------------------------------------------------------
// Shared Memory (syncs user intent across browser processes)
// ---------------------------------------------------------------------------
static void InitSharedMemory() {
    wchar_t path[MAX_PATH];
    GetModuleFileNameW(nullptr, path, _countof(path));

    const wchar_t* exeName = wcsrchr(path, L'\\');
    exeName = exeName ? exeName + 1 : path;

    DWORD sessionId = 0;
    ProcessIdToSessionId(GetCurrentProcessId(), &sessionId);

    wchar_t mapName[MAX_PATH + 64];
    swprintf_s(mapName, _countof(mapName), L"Local\\wh_passkey_%s_%u", exeName, sessionId);

    // NULL DACL: Required for Chrome/Edge sandbox processes to access shared memory
    SECURITY_DESCRIPTOR sd;
    InitializeSecurityDescriptor(&sd, SECURITY_DESCRIPTOR_REVISION);
    SetSecurityDescriptorDacl(&sd, TRUE, nullptr, FALSE);
    SECURITY_ATTRIBUTES sa = { sizeof(sa), &sd, FALSE };

    g_hMap = CreateFileMappingW(INVALID_HANDLE_VALUE, &sa, PAGE_READWRITE,
                                0, sizeof(SharedState), mapName);
    if (!g_hMap) return;

    g_pState = static_cast<SharedState*>(
        MapViewOfFile(g_hMap, FILE_MAP_ALL_ACCESS, 0, 0, sizeof(SharedState)));

    if (!g_pState) {
        CloseHandle(g_hMap);
        g_hMap = nullptr;
    }
}

static void CleanupSharedMemory() {
    if (g_pState) { UnmapViewOfFile(g_pState); g_pState = nullptr; }
    if (g_hMap)   { CloseHandle(g_hMap);        g_hMap  = nullptr; }
}

static inline void SetLastTick(DWORD tick) {
    if (g_pState)
        InterlockedExchange(&g_pState->lastTick, static_cast<LONG>(tick));
    else
        InterlockedExchange(&g_localTick, static_cast<LONG>(tick));
}

static inline DWORD GetLastTick() {
    // InterlockedOr with 0 is an atomic read on LONG-aligned memory
    return static_cast<DWORD>(
        g_pState ? InterlockedOr(&g_pState->lastTick, 0)
                 : InterlockedOr(&g_localTick, 0));
}

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------
static void LoadSettings() {
    // Windhawk has no Wh_GetBoolSetting - bool settings are read as int (0/1).
    g_alwaysBlock = Wh_GetIntSetting(L"always_block") != 0;

    g_timeoutMs = Wh_GetIntSetting(L"timeout");
    if (g_timeoutMs <= 0 || g_timeoutMs > MAX_TIMEOUT)
        g_timeoutMs = DEFAULT_TIMEOUT;

    PCWSTR result = Wh_GetStringSetting(L"block_result");
    g_blockAsCancel = !(result && wcscmp(result, L"not_found") == 0);
    if (result) Wh_FreeStringSetting(result);
}

// ---------------------------------------------------------------------------
// Intent Detection
// ---------------------------------------------------------------------------
static inline bool IsIntentMsg(UINT msg, WPARAM wp) {
    switch (msg) {
        // Mouse / touch
        case WM_LBUTTONDOWN:   case WM_LBUTTONUP:
        case WM_NCLBUTTONDOWN: case WM_NCLBUTTONUP:
        case WM_POINTERDOWN:   case WM_POINTERUP:
            return true;
        // Keyboard: Enter and Space only (not arbitrary keystrokes)
        case WM_KEYDOWN:   case WM_KEYUP:
        case WM_SYSKEYDOWN: case WM_SYSKEYUP:
            return (wp == VK_RETURN || wp == VK_SPACE);
    }
    return false;
}

// ---------------------------------------------------------------------------
// Message loop hooks
// ---------------------------------------------------------------------------
static BOOL WINAPI HookPeekMessageW(LPMSG m, HWND w, UINT a, UINT b, UINT r) {
    BOOL ok = g_origPeekW(m, w, a, b, r);
    if (ok && m && IsIntentMsg(m->message, m->wParam))
        SetLastTick(GetTickCount());
    return ok;
}

static BOOL WINAPI HookGetMessageW(LPMSG m, HWND w, UINT a, UINT b) {
    BOOL ok = g_origGetW(m, w, a, b);
    if (ok > 0 && m && IsIntentMsg(m->message, m->wParam))
        SetLastTick(GetTickCount());
    return ok;
}

// ---------------------------------------------------------------------------
// Blocking decision (shared by both WebAuthn entry points)
// ---------------------------------------------------------------------------
static inline bool ShouldBlock() {
    // Full deactivation: never let the dialog through.
    if (g_alwaysBlock)
        return true;

    const DWORD now  = GetTickCount();
    const DWORD last = GetLastTick();

    // DWORD subtraction is wraparound-safe (handles ~49-day tick rollover).
    // last == 0 means "never interacted" — always block in that case.
    if (last == 0)
        return true;

    return (now - last) >= static_cast<DWORD>(g_timeoutMs);
}

static inline HRESULT BlockedResult(void** out) {
    if (out)
        *out = nullptr;
    return g_blockAsCancel ? NTE_USER_CANCELLED : NTE_NOT_FOUND;
}

// ---------------------------------------------------------------------------
// WebAuthn Hooks (the actual blocker)
// ---------------------------------------------------------------------------
static HRESULT WINAPI HookWebAuthn(HWND hwnd, LPCWSTR rpId,
                                   void* cd, void* opt, void** out) {
    if (ShouldBlock())
        return BlockedResult(out);
    return g_origWebAuthn(hwnd, rpId, cd, opt, out);
}

// Passkey *creation* dialog ("Create a passkey"). 3.1.0 did not hook this.
static HRESULT WINAPI HookWebAuthnMakeCredential(HWND hwnd, LPCWSTR rpId,
                                                 void* cd, void* opt, void** out) {
    if (ShouldBlock())
        return BlockedResult(out);
    return g_origWebAuthnMC(hwnd, rpId, cd, opt, out);
}

// ---------------------------------------------------------------------------
// Windhawk lifecycle
// ---------------------------------------------------------------------------
BOOL Wh_ModInit() {
    LoadSettings();
    InitSharedMemory();

    // Hook WebAuthn first — this is the critical path; bail out if it fails
    g_hWebAuthn = LoadLibraryExW(L"webauthn.dll", nullptr,
                                 LOAD_LIBRARY_SEARCH_SYSTEM32);
    if (!g_hWebAuthn) {
        CleanupSharedMemory();
        return FALSE;
    }

    void* pWA = reinterpret_cast<void*>(
        GetProcAddress(g_hWebAuthn, "WebAuthNAuthenticatorGetAssertion"));
    if (!pWA || !Wh_SetFunctionHook(pWA, reinterpret_cast<void*>(HookWebAuthn),
                                    reinterpret_cast<void**>(&g_origWebAuthn))) {
        FreeLibrary(g_hWebAuthn);
        g_hWebAuthn = nullptr;
        CleanupSharedMemory();
        return FALSE;
    }

    // Best effort: also block the passkey creation dialog. If this export is
    // missing on an old Windows build, sign-in blocking still works.
    void* pMC = reinterpret_cast<void*>(
        GetProcAddress(g_hWebAuthn, "WebAuthNAuthenticatorMakeCredential"));
    if (pMC) {
        Wh_SetFunctionHook(pMC, reinterpret_cast<void*>(HookWebAuthnMakeCredential),
                           reinterpret_cast<void**>(&g_origWebAuthnMC));
    }

    // Hook Unicode message loops for intent detection
    HMODULE hUser = GetModuleHandleW(L"user32.dll");
    if (hUser) {
        void* pPeekW = reinterpret_cast<void*>(GetProcAddress(hUser, "PeekMessageW"));
        void* pGetW  = reinterpret_cast<void*>(GetProcAddress(hUser, "GetMessageW"));

        if (pPeekW) Wh_SetFunctionHook(pPeekW, reinterpret_cast<void*>(HookPeekMessageW),
                                       reinterpret_cast<void**>(&g_origPeekW));
        if (pGetW)  Wh_SetFunctionHook(pGetW,  reinterpret_cast<void*>(HookGetMessageW),
                                       reinterpret_cast<void**>(&g_origGetW));
    }

    return TRUE;
}

void Wh_ModUninit() {
    CleanupSharedMemory();
    if (g_hWebAuthn) {
        FreeLibrary(g_hWebAuthn);
        g_hWebAuthn = nullptr;
    }
}

void Wh_ModSettingsChanged() {
    LoadSettings();
}