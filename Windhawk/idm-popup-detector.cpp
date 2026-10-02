#include <windows.h>
#include <shellapi.h>
#include <process.h>
#include <windhawk_api.h>
#include <windhawk_utils.h>
#include <string>
#include <utility>
#include <cwchar>

// ==WindhawkMod==
// @id              idm-popup-detector
// @name            IDM Popup Detector
// @description     Erkennt das "Download File Info"-Fenster in IDM, entfernt doppelte Dateiendungen und bricht Downloads still ab, wenn die Datei (Name_2.*) bereits existiert - optional mit stummer Tray-Benachrichtigung
// @version         1.5.1
// @author          jAstn
// @github          https://github.com/jAAstn
// @include         IDMan.exe
// @compilerOptions -luser32 -lshell32
// ==/WindhawkMod==

// ==WindhawkModSettings==
/*
- AutoCancelDuplicates: true
  $name: Duplikate automatisch abbrechen
  $description: Popup gar nicht erst anzeigen und Download still abbrechen, wenn "_2." vor der Endung steht (= Datei existiert bereits)
- ShowNotification: true
  $name: Benachrichtigung bei abgebrochenen Duplikaten
  $description: Zeigt eine stumme Tray-/Toast-Benachrichtigung an, wenn ein Duplikat-Download abgebrochen wurde
- NotificationDurationSec: 2
  $name: Anzeigedauer der Benachrichtigung (Sekunden)
  $description: Nach dieser Zeit wird der Toast vorzeitig ausgeblendet (Windows-Standard sind ca. 5-10 Sekunden; 1-300)
*/
// ==/WindhawkModSettings==


// ======================================================================
// 0. Einstellungen
// ======================================================================
bool g_autoCancelDuplicates;
bool g_showNotification;
UINT g_notificationDurationSec = 2;

void LoadSettings() {
    g_autoCancelDuplicates = Wh_GetIntSetting(L"AutoCancelDuplicates") != 0;
    g_showNotification     = Wh_GetIntSetting(L"ShowNotification") != 0;

    // Anzeigedauer: gegen negative/unsinnige Werte absichern
    int sec = Wh_GetIntSetting(L"NotificationDurationSec");
    if (sec < 1) sec = 1;
    if (sec > 300) sec = 300;
    g_notificationDurationSec = (UINT)sec;
}

void Wh_ModSettingsChanged() {
    LoadSettings(); // Dauer gilt ab der naechsten Benachrichtigung
}


// ======================================================================
// 1. Definitionen der Original-Pointer
// ======================================================================
using ShowWindow_t = decltype(&ShowWindow);
ShowWindow_t ShowWindow_Original;

using MoveFileW_t = decltype(&MoveFileW);
MoveFileW_t MoveFileW_Original;

using MoveFileExW_t = decltype(&MoveFileExW);
MoveFileExW_t MoveFileExW_Original;


// ======================================================================
// 2. Intelligente Kern-Logik zur Erkennung doppelter Endungen
// ======================================================================
bool CleanDoubleExtension(std::wstring& wstr) {
    size_t lastDot = wstr.find_last_of(L'.');
    if (lastDot == std::wstring::npos || lastDot == 0) return false;

    // Verhindern, dass wir einen Punkt im Verzeichnispfad fangen (z.B. C:\Ordner.mp4\Datei.mp4)
    size_t lastSlash = wstr.find_last_of(L"\\/");
    if (lastSlash != std::wstring::npos && lastDot < lastSlash) return false;

    std::wstring ext1 = wstr.substr(lastDot); // z.B. ".mp4"
    size_t secondLastDot = wstr.find_last_of(L'.', lastDot - 1);

    if (secondLastDot != std::wstring::npos) {
        if (lastSlash != std::wstring::npos && secondLastDot < lastSlash) return false;

        std::wstring ext2 = wstr.substr(secondLastDot, lastDot - secondLastDot);
        if (_wcsicmp(ext1.c_str(), ext2.c_str()) == 0) {
            wstr.erase(lastDot); // Die letzte Endung abschneiden
            return true;
        }
    }
    return false;
}

// Prüft, ob der Name auf "_2.<ext>" endet (IDM vergibt "_2", wenn die
// Datei im Zielordner schon existiert). Beispiel: video_720p_2.mp4
bool IsDuplicateDownloadName(std::wstring wstr) {
    // Erst eine evtl. doppelte Endung korrigieren ("name_2.mp4.mp4" -> "name_2.mp4")
    CleanDoubleExtension(wstr);

    size_t lastDot = wstr.find_last_of(L'.');
    if (lastDot == std::wstring::npos || lastDot < 2) return false;

    size_t lastSlash = wstr.find_last_of(L"\\/");
    if (lastSlash != std::wstring::npos && lastDot < lastSlash) return false;

    // "_2" muss unmittelbar vor dem letzten Punkt stehen
    return wstr.compare(lastDot - 2, 2, L"_2") == 0;
}


// ======================================================================
// 3. Tray-Benachrichtigung (stummer Toast via Shell_NotifyIcon)
//    Läuft in einem eigenen Thread, damit im ShowWindow-Hook keine
//    Fenster-/Shell-Aufrufe stattfinden.
// ======================================================================
const UINT WM_APP_NOTIFYICON = WM_APP + 0; // Tray-Icon-Callbacks (werden ignoriert)
const UINT WM_APP_DUPLICATE  = WM_APP + 1; // "Duplikat abgebrochen"-Meldung
const UINT IDT_DISMISS_TIMER = 1;          // Timer zum frühen Ausblenden

HWND g_notifWindow = nullptr;
bool g_notifClassRegistered = false;
bool g_trayIconAdded = false;
HANDLE g_notifThread = nullptr;
HANDLE g_notifReadyEvent = nullptr;

LRESULT CALLBACK NotifierWndProc(HWND hWnd, UINT msg, WPARAM wParam, LPARAM lParam) {
    switch (msg) {
        case WM_APP_DUPLICATE: {
            std::wstring* pName = (std::wstring*)lParam;
            if (pName) {
                NOTIFYICONDATAW nid = {};
                nid.cbSize = sizeof(nid);
                nid.hWnd = hWnd;
                nid.uID = 1;
                nid.uFlags = NIF_INFO;
                nid.dwInfoFlags = NIIF_INFO | NIIF_RESPECT_QUIET_TIME | NIIF_NOSOUND;
                lstrcpynW(nid.szInfoTitle, L"IDM: Download abgebrochen", ARRAYSIZE(nid.szInfoTitle));
                swprintf_s(nid.szInfo, ARRAYSIZE(nid.szInfo),
                           L"Datei existiert bereits (Duplikat):\n%s", pName->c_str());
                Shell_NotifyIconW(NIM_MODIFY, &nid);
                delete pName;

                // Toast nach X Sekunden vorzeitig ausblenden
                // (dokumentierter Weg: NIM_MODIFY mit NIF_INFO + leerem szInfo;
                //  uTimeout wird seit Windows Vista ignoriert)
                SetTimer(hWnd, IDT_DISMISS_TIMER, g_notificationDurationSec * 1000, nullptr);
            }
            return 0;
        }

        case WM_TIMER:
            if (wParam == IDT_DISMISS_TIMER) {
                KillTimer(hWnd, IDT_DISMISS_TIMER);

                NOTIFYICONDATAW nid = {};
                nid.cbSize = sizeof(nid);
                nid.hWnd = hWnd;
                nid.uID = 1;
                nid.uFlags = NIF_INFO;
                nid.szInfo[0] = L'\0'; // leere Info = Banner entfernen
                Shell_NotifyIconW(NIM_MODIFY, &nid);
            }
            return 0;

        case WM_CLOSE:
            KillTimer(hWnd, IDT_DISMISS_TIMER);
            DestroyWindow(hWnd);
            return 0;

        case WM_DESTROY:
            if (g_trayIconAdded) {
                NOTIFYICONDATAW nid = {};
                nid.cbSize = sizeof(nid);
                nid.hWnd = hWnd;
                nid.uID = 1;
                Shell_NotifyIconW(NIM_DELETE, &nid);
                g_trayIconAdded = false;
            }
            PostQuitMessage(0);
            return 0;
    }
    return DefWindowProcW(hWnd, msg, wParam, lParam);
}

// Erstellt das versteckte Helferfenster + Tray-Icon (NUR im Notifier-Thread!)
bool EnsureNotifierOnThisThread() {
    if (g_notifWindow && IsWindow(g_notifWindow)) return true;

    if (!g_notifClassRegistered) {
        WNDCLASSEXW wc = {};
        wc.cbSize = sizeof(wc);
        wc.lpfnWndProc = NotifierWndProc;
        wc.hInstance = GetModuleHandleW(nullptr);
        wc.lpszClassName = L"IDMDupNotifier";
        if (RegisterClassExW(&wc) == 0 && GetLastError() != ERROR_CLASS_ALREADY_EXISTS) {
            Wh_Log(L"[IDM Mod] Konnte Notifier-Klasse nicht registrieren (%u)", GetLastError());
            return false;
        }
        g_notifClassRegistered = true;
    }

    // Verstecktes Top-Level-Fenster (KEIN HWND_MESSAGE - Ballon-Tips brauchen ein echtes Fenster!)
    g_notifWindow = CreateWindowExW(0, L"IDMDupNotifier", L"IDM Dup Notifier",
                                    WS_OVERLAPPED, 0, 0, 0, 0,
                                    nullptr, nullptr, GetModuleHandleW(nullptr), nullptr);
    if (!g_notifWindow) {
        Wh_Log(L"[IDM Mod] Konnte Notifier-Fenster nicht erstellen (%u)", GetLastError());
        return false;
    }

    NOTIFYICONDATAW nid = {};
    nid.cbSize = sizeof(nid);
    nid.hWnd = g_notifWindow;
    nid.uID = 1;
    nid.uFlags = NIF_MESSAGE | NIF_ICON | NIF_TIP;
    nid.uCallbackMessage = WM_APP_NOTIFYICON;
    nid.hIcon = LoadIconW(nullptr, IDI_INFORMATION); // geteiltes System-Icon, kein DestroyIcon
    lstrcpynW(nid.szTip, L"IDM Popup Detector", ARRAYSIZE(nid.szTip));
    g_trayIconAdded = Shell_NotifyIconW(NIM_ADD, &nid) != FALSE;

    if (!g_trayIconAdded) {
        Wh_Log(L"[IDM Mod] Tray-Icon konnte nicht hinzugefuegt werden (%u)", GetLastError());
    }
    return true;
}

unsigned WINAPI NotifierThreadProc(LPVOID) {
    if (EnsureNotifierOnThisThread()) {
        SetEvent(g_notifReadyEvent);

        MSG msg;
        while (GetMessageW(&msg, nullptr, 0, 0) > 0) {
            TranslateMessage(&msg);
            DispatchMessageW(&msg);
        }
    } else {
        SetEvent(g_notifReadyEvent);
        return 1;
    }
    return 0;
}

// Wird aus dem ShowWindow-Hook aufgerufen - hier passiert ausschliesslich
// ein PostMessage; alles andere erledigt der Notifier-Thread asynchron.
void NotifyDuplicateCancelled(const std::wstring& fileName) {
    if (!g_showNotification) return;
    if (!g_notifWindow || !IsWindow(g_notifWindow)) return;

    // Nur den Dateinamen anzeigen, nicht den kompletten Pfad
    // "D:\D HH\D R34VIDS\video_720p_2.mp4" -> "video_720p_2.mp4"
    std::wstring nameOnly = fileName;
    size_t lastSlash = nameOnly.find_last_of(L"\\/");
    if (lastSlash != std::wstring::npos) {
        nameOnly.erase(0, lastSlash + 1);
    }

    std::wstring* pName = new std::wstring(std::move(nameOnly));
    if (!PostMessageW(g_notifWindow, WM_APP_DUPLICATE, 0, (LPARAM)pName)) {
        delete pName;
    }
}


// ======================================================================
// 4. Datei-System Hooks (Greifen ein, wenn IDM den Download abschließt)
// ======================================================================
BOOL WINAPI MoveFileW_Hook(LPCWSTR lpExistingFileName, LPCWSTR lpNewFileName) {
    if (lpNewFileName) {
        std::wstring newPath(lpNewFileName);
        if (CleanDoubleExtension(newPath)) {
            Wh_Log(L"[IDM Mod] MoveFileW korrigiert! Zieldatei: %s", newPath.c_str());
            return MoveFileW_Original(lpExistingFileName, newPath.c_str());
        }
    }
    return MoveFileW_Original(lpExistingFileName, lpNewFileName);
}

BOOL WINAPI MoveFileExW_Hook(LPCWSTR lpExistingFileName, LPCWSTR lpNewFileName, DWORD dwFlags) {
    if (lpNewFileName) {
        std::wstring newPath(lpNewFileName);
        if (CleanDoubleExtension(newPath)) {
            Wh_Log(L"[IDM Mod] MoveFileExW korrigiert! Zieldatei: %s", newPath.c_str());
            return MoveFileExW_Original(lpExistingFileName, newPath.c_str(), dwFlags);
        }
    }
    return MoveFileExW_Original(lpExistingFileName, lpNewFileName, dwFlags);
}


// ======================================================================
// 5. UI Hook (Simuliert nun echte Tastatureingaben des Nutzers!)
// ======================================================================
BOOL CALLBACK EnumChildProc(HWND hwnd, LPARAM lParam) {
    WCHAR text[2048];
    if (GetWindowTextW(hwnd, text, ARRAYSIZE(text)) > 0) {
        std::wstring wstr(text);

        if (wstr.find(L":\\") != std::wstring::npos || wstr.find(L"\\\\") == 0) {
            size_t originalLen = wstr.length();

            if (CleanDoubleExtension(wstr)) {
                // TRICK: Anstatt nur den Text zu ändern, simulieren wir eine Nutzereingabe!
                SendMessageW(hwnd, EM_SETSEL, (WPARAM)wstr.length(), (LPARAM)originalLen);
                SendMessageW(hwnd, EM_REPLACESEL, TRUE, (LPARAM)L"");

                Wh_Log(L"[IDM Mod] UI-Feld via Nutzersimulation korrigiert. Neuer Pfad: %s", wstr.c_str());
            }
        }
    }
    return TRUE;
}

// Sucht das "Save As"-Feld und prüft, ob dort ein "_2"-Duplikat steht
struct DuplicateCheckResult {
    bool isDuplicate = false;
    std::wstring fileName;
};

BOOL CALLBACK FindDuplicateSaveAsProc(HWND hwnd, LPARAM lParam) {
    WCHAR className[256];
    if (GetClassNameW(hwnd, className, ARRAYSIZE(className)) == 0 ||
        wcscmp(className, L"Edit") != 0) {
        return TRUE;
    }

    WCHAR text[2048];
    if (GetWindowTextW(hwnd, text, ARRAYSIZE(text)) <= 0) return TRUE;

    std::wstring wstr(text);
    bool isSaveAsField =
        wstr.find(L":\\") != std::wstring::npos ||   // vollständiger Pfad
        (wstr.find(L"\\") == std::wstring::npos &&   // oder nackter Dateiname
         wstr.find(L"/") == std::wstring::npos &&
         wstr.find(L":") == std::wstring::npos &&
         wstr.find(L".") != std::wstring::npos);

    if (isSaveAsField && IsDuplicateDownloadName(wstr)) {
        DuplicateCheckResult* result = (DuplicateCheckResult*)lParam;
        result->isDuplicate = true;
        result->fileName = wstr;
        return FALSE; // Duplikat gefunden -> Enumeration abbrechen
    }
    return TRUE;
}

// Fenstererkennung, case-insensitive (IDM schreibt "Download file Info"!)
bool IsDownloadFileInfoDialog(HWND hWnd) {
    WCHAR className[256];
    if (GetClassNameW(hWnd, className, ARRAYSIZE(className)) == 0 ||
        wcscmp(className, L"#32770") != 0) {
        return false;
    }

    WCHAR title[512];
    if (GetWindowTextW(hWnd, title, ARRAYSIZE(title)) <= 0) return false;

    std::wstring lower(title);
    for (auto& c : lower) c = (WCHAR)towlower(c);

    return lower.find(L"download file info") != std::wstring::npos ||
           lower.find(L"dateidownloadinfo") != std::wstring::npos ||
           lower.find(L"download-dateiinfo") != std::wstring::npos ||
           lower.find(L"datei herunterladen") != std::wstring::npos;
}

BOOL WINAPI ShowWindow_Hook(HWND hWnd, int nCmdShow) {
    // Duplikat-Check VOR dem Anzeigen -> Popup bleibt komplett unsichtbar
    if (g_autoCancelDuplicates &&
        (nCmdShow == SW_SHOW || nCmdShow == SW_SHOWNORMAL || nCmdShow == SW_SHOWNA) &&
        IsDownloadFileInfoDialog(hWnd))
    {
        DuplicateCheckResult dup;
        EnumChildWindows(hWnd, FindDuplicateSaveAsProc, (LPARAM)&dup);

        if (dup.isDuplicate) {
            // Marker verhindert doppelte Meldungen/Abbrüche, falls IDM
            // ShowWindow für denselben Dialog mehrfach aufruft
            if (!GetPropW(hWnd, L"IDMDupCancelPending")) {
                SetPropW(hWnd, L"IDMDupCancelPending", (HANDLE)1);
                Wh_Log(L"[IDM Mod] Duplikat erkannt (_2) - Datei existiert bereits, Download wird still abgebrochen: %s",
                       dup.fileName.c_str());

                // stummer Toast (asynchron im Notifier-Thread)
                NotifyDuplicateCancelled(dup.fileName);

                // "Cancel"/ESC simulieren -> Download wird nicht gestartet
                PostMessageW(hWnd, WM_COMMAND, MAKEWPARAM(IDCANCEL, 0), 0);
            }

            // Falls das Fenster schon sichtbar ist: sofort verstecken
            BOOL result = TRUE;
            if (IsWindowVisible(hWnd)) {
                result = ShowWindow_Original(hWnd, SW_HIDE);
            }

            // Original-Show-Aufruf bewusst NICHT ausführen
            return result;
        }
    }

    BOOL result = ShowWindow_Original(hWnd, nCmdShow);

    // Bestehende Logik: doppelte Endungen im UI korrigieren
    if (nCmdShow == SW_SHOW || nCmdShow == SW_SHOWNORMAL || nCmdShow == SW_SHOWNA) {
        if (IsDownloadFileInfoDialog(hWnd)) {
            EnumChildWindows(hWnd, EnumChildProc, 0);
        }
    }
    return result;
}


// ======================================================================
// 6. Initialisierung & Cleanup
// ======================================================================
BOOL Wh_ModInit() {
    Wh_Log(L"[IDM Mod] Initialisiere Bulletproof Mod...");

    LoadSettings();

    // UI Hook setzen
    WindhawkUtils::SetFunctionHook(ShowWindow, ShowWindow_Hook, &ShowWindow_Original);

    // FileSystem Hooks setzen (Der ultimative Schutz)
    WindhawkUtils::SetFunctionHook(MoveFileW, MoveFileW_Hook, &MoveFileW_Original);
    WindhawkUtils::SetFunctionHook(MoveFileExW, MoveFileExW_Hook, &MoveFileExW_Original);

    // Notifier-Thread mit eigener Message-Loop starten (Fenster + Tray-Icon
    // werden dort erstellt, niemals innerhalb eines Hook-Aufrufs)
    g_notifReadyEvent = CreateEventW(nullptr, TRUE, FALSE, nullptr);
    g_notifThread = (HANDLE)_beginthreadex(nullptr, 0, NotifierThreadProc, nullptr, 0, nullptr);
    if (!g_notifThread) {
        Wh_Log(L"[IDM Mod] Notifier-Thread konnte nicht gestartet werden - keine Benachrichtigungen");
    }

    Wh_Log(L"[IDM Mod] Alle Hooks erfolgreich aktiviert!");
    return TRUE;
}

void Wh_ModUninit() {
    // Notifier sauber runterfahren (Fenster + Tray-Icon), BEVOR die Hooks entfernt werden
    if (g_notifReadyEvent) {
        WaitForSingleObject(g_notifReadyEvent, 2000);
    }
    if (g_notifWindow && IsWindow(g_notifWindow)) {
        SendMessageTimeoutW(g_notifWindow, WM_CLOSE, 0, 0, SMTO_ABORTIFHUNG, 1000, nullptr);
    }
    if (g_notifThread) {
        WaitForSingleObject(g_notifThread, 2000);
        CloseHandle(g_notifThread);
        g_notifThread = nullptr;
    }
    if (g_notifReadyEvent) {
        CloseHandle(g_notifReadyEvent);
        g_notifReadyEvent = nullptr;
    }

    Wh_Log(L"[IDM Mod] Mod wird entladen...");
}