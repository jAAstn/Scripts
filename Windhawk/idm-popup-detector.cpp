#include <windows.h>
#include <shellapi.h>
#include <process.h>
#include <windhawk_api.h>
#include <windhawk_utils.h>
#include <string>
#include <utility>
#include <vector>
#include <cwchar>

// ==WindhawkMod==
// @id              idm-popup-detector
// @name            IDM Popup Detector
// @description     Erkennt das "Download File Info"-Fenster in IDM, entfernt doppelte Dateiendungen, bricht Downloads still ab, wenn die Datei (Name_2.*) bereits existiert (auch im Queue-Modus) und raeumt _2-Eintraege aus der IDM-Liste auf (auch beim Oeffnen aus dem Tray)
// @version         1.6
// @author          jAstn
// @github          https://github.com/jAAstn/Scripts/
// @include         IDMan.exe
// @compilerOptions -luser32 -lshell32
// ==/WindhawkMod==

// ==WindhawkModSettings==
/*
- AutoCancelDuplicates: true
  $name: Duplikate automatisch abbrechen
  $description: Popup gar nicht erst anzeigen und Download still abbrechen, wenn "_2." vor der Endung steht (= Datei existiert bereits)
- QueueDuplicateProtection: true
  $name: Duplikate auch im Queue-Modus blockieren
  $description: 'Blockiert Downloads mit "_2"-Namen auch per Dateisystem (CreateFile/MoveFile/CopyFile), wenn das Popup deaktiviert ist. Hinweis: Der Queue-Eintrag bleibt ggf. als Fehler liegen, da IDM keine API zum Entfernen bietet.'
- ShowNotification: true
  $name: Benachrichtigung bei abgebrochenen Duplikaten
  $description: Zeigt eine stumme Tray-/Toast-Benachrichtigung an, wenn ein Duplikat-Download abgebrochen wurde (max. 1 pro Datei und 60 Sekunden)
- NotificationDurationSec: 2
  $name: Anzeigedauer der Benachrichtigung (Sekunden)
  $description: Nach dieser Zeit wird der Toast vorzeitig ausgeblendet (Windows-Standard sind ca. 5-10 Sekunden; 1-300)
- ListScanNotify: true
  $name: Benachrichtigung bei _2-Eintraegen in der IDM-Liste
  $description: Scannt die IDM-Liste bei jedem Anzeigen des Hauptfensters (auch aus dem Tray) und meldet alle Eintraege mit "_2"-Namen als Toast
- ListAutoRemove: true
  $name: _2-Eintraege automatisch aus der Liste entfernen
  $description: 'Entfernt gemeldete Eintraege automatisch (Entf-Taste an die Liste). Nur moeglich, wenn der Speicherpfad in der Zeile steht und die Basisdatei ohne "_2" existiert - sonst wird nur benachrichtigt. Confirm-Dialog wird automatisch mit "Ja" bestaetigt, ein Haken "Datei von Festplatte loeschen" wird erzwungen ENTFERNT.'
*/
// ==/WindhawkModSettings==


// ======================================================================
// 0. Einstellungen
// ======================================================================
bool g_autoCancelDuplicates;
bool g_queueDuplicateProtection;
bool g_showNotification;
UINT g_notificationDurationSec = 2;
bool g_listScanNotify;
bool g_listAutoRemove;

void LoadSettings() {
    g_autoCancelDuplicates      = Wh_GetIntSetting(L"AutoCancelDuplicates") != 0;
    g_queueDuplicateProtection  = Wh_GetIntSetting(L"QueueDuplicateProtection") != 0;
    g_showNotification          = Wh_GetIntSetting(L"ShowNotification") != 0;
    g_listScanNotify            = Wh_GetIntSetting(L"ListScanNotify") != 0;
    g_listAutoRemove            = Wh_GetIntSetting(L"ListAutoRemove") != 0;

    // Anzeigedauer: gegen negative/unsinnige Werte absichern
    int sec = Wh_GetIntSetting(L"NotificationDurationSec");
    if (sec < 1) sec = 1;
    if (sec > 300) sec = 300;
    g_notificationDurationSec = (UINT)sec;
}

void Wh_ModSettingsChanged() {
    LoadSettings();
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

using CreateFileW_t = decltype(&CreateFileW);
CreateFileW_t CreateFileW_Original;

using CopyFileW_t = decltype(&CopyFileW);
CopyFileW_t CopyFileW_Original;

using CopyFileExW_t = decltype(&CopyFileExW);
CopyFileExW_t CopyFileExW_Original;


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

// "video_720p_2.mp4" -> "video_720p.mp4" (Basisdatei ohne IDM-Duplikat-Suffix)
bool MakeBaseName(std::wstring& wstr) {
    size_t lastDot = wstr.find_last_of(L'.');
    if (lastDot == std::wstring::npos || lastDot < 2) return false;
    if (wstr.compare(lastDot - 2, 2, L"_2") != 0) return false;
    wstr.erase(lastDot - 2, 2);
    return true;
}


// ======================================================================
// 3. Tray-Benachrichtigung (stummer Toast via Shell_NotifyIcon)
//    Läuft in einem eigenen Thread, damit in den Hooks keine
//    Fenster-/Shell-Aufrufe stattfinden.
// ======================================================================
const UINT WM_APP_NOTIFYICON = WM_APP + 0; // Tray-Icon-Callbacks (werden ignoriert)
const UINT WM_APP_DUPLICATE  = WM_APP + 1; // "Duplikat abgebrochen"-Meldung
const UINT WM_APP_SCANLIST   = WM_APP + 2; // Liste scannen
const UINT IDT_DISMISS_TIMER = 1;          // Timer zum frühen Ausblenden
const UINT IDT_RESCAN_TIMER  = 2;          // Re-Scans (600ms-Takt)

HWND g_notifWindow = nullptr;
bool g_notifClassRegistered = false;
bool g_trayIconAdded = false;
HANDLE g_notifThread = nullptr;
HANDLE g_notifReadyEvent = nullptr;
int g_scanRoundsLeft = 0;

// NEU (v1.7.1): 1-Sekunden-Throttle, damit jedes Öffnen des Hauptfensters
// (auch aus dem Tray) einen Scan auslöst - ohne One-Shot-Marker
volatile ULONGLONG g_lastMainScanTick = 0;

// Zeitfenster, in dem auf den Loesch-Confirm-Dialog reagiert wird
volatile ULONGLONG g_deletePendingUntil = 0;

// Deduplication - max. 1 Toast pro Text und 60 Sekunden
SRWLOCK g_notifyLock = SRWLOCK_INIT;
std::wstring g_lastNotifiedText;
ULONGLONG g_lastNotifiedTick = 0;

// Vorwärtsdeklaration (Definition folgt in Abschnitt 6)
void ScanQueueList();

LRESULT CALLBACK NotifierWndProc(HWND hWnd, UINT msg, WPARAM wParam, LPARAM lParam) {
    switch (msg) {
        case WM_APP_DUPLICATE: {
            std::wstring* pText = (std::wstring*)lParam;
            if (pText) {
                NOTIFYICONDATAW nid = {};
                nid.cbSize = sizeof(nid);
                nid.hWnd = hWnd;
                nid.uID = 1;
                nid.uFlags = NIF_INFO;
                nid.dwInfoFlags = NIIF_INFO | NIIF_RESPECT_QUIET_TIME | NIIF_NOSOUND;
                lstrcpynW(nid.szInfoTitle, L"IDM: Download abgebrochen", ARRAYSIZE(nid.szInfoTitle));
                lstrcpynW(nid.szInfo, pText->c_str(), ARRAYSIZE(nid.szInfo));
                Shell_NotifyIconW(NIM_MODIFY, &nid);
                delete pText;

                // Toast nach X Sekunden vorzeitig ausblenden
                // (dokumentierter Weg: NIM_MODIFY mit NIF_INFO + leerem szInfo;
                //  uTimeout wird seit Windows Vista ignoriert)
                SetTimer(hWnd, IDT_DISMISS_TIMER, g_notificationDurationSec * 1000, nullptr);
            }
            return 0;
        }

        case WM_APP_SCANLIST:
            // Erst sofort scannen, dann 10x im 600ms-Takt nachladen
            // (die Liste füllt sich nach dem Fensteröffnen evtl. verzögert).
            // Ein neuer Auftrag setzt die laufende Serie zurück.
            g_scanRoundsLeft = 10;
            ScanQueueList();
            SetTimer(hWnd, IDT_RESCAN_TIMER, 600, nullptr);
            return 0;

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
            else if (wParam == IDT_RESCAN_TIMER) {
                ScanQueueList();
                if (--g_scanRoundsLeft <= 0) {
                    KillTimer(hWnd, IDT_RESCAN_TIMER);
                }
            }
            return 0;

        case WM_CLOSE:
            KillTimer(hWnd, IDT_DISMISS_TIMER);
            KillTimer(hWnd, IDT_RESCAN_TIMER);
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

// Wird aus den Hooks aufgerufen - hier passiert ausschliesslich ein
// PostMessage; alles andere erledigt der Notifier-Thread asynchron.
void NotifyDuplicateText(std::wstring text, const WCHAR* title) {
    if (!g_showNotification) return;
    if (!g_notifWindow || !IsWindow(g_notifWindow)) return;

    // Gleicher Text innerhalb von 60 Sekunden nur 1x melden
    ULONGLONG now = GetTickCount64();
    AcquireSRWLockExclusive(&g_notifyLock);
    if (_wcsicmp(text.c_str(), g_lastNotifiedText.c_str()) == 0 &&
        now - g_lastNotifiedTick < 60000) {
        ReleaseSRWLockExclusive(&g_notifyLock);
        return;
    }
    g_lastNotifiedText = text;
    g_lastNotifiedTick = now;
    ReleaseSRWLockExclusive(&g_notifyLock);

    // Fuer den Toast aus einem Pfad nur den Dateinamen anzeigen
    size_t lastSlash = text.find_last_of(L"\\/");
    if (lastSlash != std::wstring::npos) {
        text.erase(0, lastSlash + 1);
    }

    std::wstring* pText = new std::wstring(std::move(text));
    if (!PostMessageW(g_notifWindow, WM_APP_DUPLICATE, (WPARAM)title, (LPARAM)pText)) {
        delete pText;
    }
}


// ======================================================================
// 4. Datei-System Hooks
// ======================================================================
// CreateFileW - blockiert den Download DIREKT beim Anlegen der
// Zieldatei (spart Traffic, wichtig im Queue-Modus ohne Popup).
// Filter: Schreibzugriff + Neuanlage, damit normale Lese-Oeffnungen
// (Antivirus, Explorer-Vorschau) einer echten "_2"-Datei NICHT blockiert werden.
HANDLE WINAPI CreateFileW_Hook(LPCWSTR lpFileName, DWORD dwDesiredAccess, DWORD dwShareMode,
                               LPSECURITY_ATTRIBUTES lpSecurityAttributes, DWORD dwCreationDisposition,
                               DWORD dwFlagsAndAttributes, HANDLE hTemplateFile) {
    if (g_queueDuplicateProtection && lpFileName &&
        (dwDesiredAccess & GENERIC_WRITE) &&
        (dwCreationDisposition == CREATE_NEW || dwCreationDisposition == CREATE_ALWAYS))
    {
        // Billiger Vorcheck, bevor std::wstring gebaut wird (CreateFileW feuert haeufig)
        if (wcsrchr(lpFileName, L'.') && IsDuplicateDownloadName(lpFileName)) {
            Wh_Log(L"[IDM Mod] CreateFileW blockiert (Duplikat, Queue-Modus): %s", lpFileName);
            NotifyDuplicateText(lpFileName, L"IDM: Download abgebrochen");
            SetLastError(ERROR_FILE_EXISTS);
            return INVALID_HANDLE_VALUE;
        }
    }
    return CreateFileW_Original(lpFileName, dwDesiredAccess, dwShareMode, lpSecurityAttributes,
                                dwCreationDisposition, dwFlagsAndAttributes, hTemplateFile);
}

// MoveFile- und CopyFile-Hooks: blockieren das finale Ablegen einer "_2"-Datei
// mit ehrlicher Fehlerantwort (KEIN Fake-Erfolg - sonst meldet IDM einen
// "abgeschlossenen" Download ohne Datei).
BOOL WINAPI MoveFileW_Hook(LPCWSTR lpExistingFileName, LPCWSTR lpNewFileName) {
    if (lpNewFileName) {
        if (g_queueDuplicateProtection && IsDuplicateDownloadName(lpNewFileName)) {
            Wh_Log(L"[IDM Mod] MoveFileW blockiert (Duplikat): %s", lpNewFileName);
            NotifyDuplicateText(lpNewFileName, L"IDM: Download abgebrochen");
            SetLastError(ERROR_FILE_EXISTS);
            return FALSE;
        }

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
        if (g_queueDuplicateProtection && IsDuplicateDownloadName(lpNewFileName)) {
            Wh_Log(L"[IDM Mod] MoveFileExW blockiert (Duplikat): %s", lpNewFileName);
            NotifyDuplicateText(lpNewFileName, L"IDM: Download abgebrochen");
            SetLastError(ERROR_FILE_EXISTS);
            return FALSE;
        }

        std::wstring newPath(lpNewFileName);
        if (CleanDoubleExtension(newPath)) {
            Wh_Log(L"[IDM Mod] MoveFileExW korrigiert! Zieldatei: %s", newPath.c_str());
            return MoveFileExW_Original(lpExistingFileName, newPath.c_str(), dwFlags);
        }
    }
    return MoveFileExW_Original(lpExistingFileName, lpNewFileName, dwFlags);
}

BOOL WINAPI CopyFileW_Hook(LPCWSTR lpExistingFileName, LPCWSTR lpNewFileName, BOOL bFailIfExists) {
    if (g_queueDuplicateProtection && lpNewFileName && IsDuplicateDownloadName(lpNewFileName)) {
        Wh_Log(L"[IDM Mod] CopyFileW blockiert (Duplikat): %s", lpNewFileName);
        NotifyDuplicateText(lpNewFileName, L"IDM: Download abgebrochen");
        SetLastError(ERROR_FILE_EXISTS);
        return FALSE;
    }
    return CopyFileW_Original(lpExistingFileName, lpNewFileName, bFailIfExists);
}

BOOL WINAPI CopyFileExW_Hook(LPCWSTR lpExistingFileName, LPCWSTR lpNewFileName,
                             LPPROGRESS_ROUTINE lpProgressRoutine, LPVOID lpData,
                             LPBOOL pbCancel, DWORD dwCopyFlags) {
    if (g_queueDuplicateProtection && lpNewFileName && IsDuplicateDownloadName(lpNewFileName)) {
        Wh_Log(L"[IDM Mod] CopyFileExW blockiert (Duplikat): %s", lpNewFileName);
        NotifyDuplicateText(lpNewFileName, L"IDM: Download abgebrochen");
        SetLastError(ERROR_FILE_EXISTS);
        return FALSE;
    }
    return CopyFileExW_Original(lpExistingFileName, lpNewFileName, lpProgressRoutine,
                                lpData, pbCancel, dwCopyFlags);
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
    BOOL isShow       = (nCmdShow == SW_SHOW || nCmdShow == SW_SHOWNORMAL || nCmdShow == SW_SHOWNA);
    // NEU (v1.7.1): Umfasst jetzt auch SW_RESTORE (Tray-Klick!), SW_SHOWMAXIMIZED usw.
    BOOL isShowingAny = (nCmdShow != SW_HIDE && nCmdShow != SW_MINIMIZE);

    // Duplikat-Check VOR dem Anzeigen -> Popup bleibt komplett unsichtbar
    if (g_autoCancelDuplicates && isShow && IsDownloadFileInfoDialog(hWnd))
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
                NotifyDuplicateText(dup.fileName, L"IDM: Download abgebrochen");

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

    // Confirm-Dialog nach unserem Listen-Loeschen abfangen
    // (NEU v1.7.1: jetzt auch bei SW_RESTORE u.a., nicht nur SW_SHOW)
    if (isShowingAny && g_deletePendingUntil > 0 && GetTickCount64() < g_deletePendingUntil &&
        !IsDownloadFileInfoDialog(hWnd))
    {
        WCHAR dlgClass[64];
        if (GetClassNameW(hWnd, dlgClass, ARRAYSIZE(dlgClass)) > 0 && wcscmp(dlgClass, L"#32770") == 0) {
            g_deletePendingUntil = 0; // nur den ersten Dialog behandeln

            WCHAR dlgTitle[256];
            GetWindowTextW(hWnd, dlgTitle, ARRAYSIZE(dlgTitle));
            Wh_Log(L"[IDM Mod] Loesch-Confirm-Dialog: \"%s\"", dlgTitle);

            HWND yesButton = nullptr;
            HWND child = nullptr;
            while ((child = FindWindowExW(hWnd, child, L"Button", nullptr)) != nullptr) {
                WCHAR btnText[256], cls[32];
                GetWindowTextW(child, btnText, ARRAYSIZE(btnText));
                GetClassNameW(child, cls, ARRAYSIZE(cls));

                // Sicherheitsnetz: Checkbox "Datei von Festplatte loeschen"
                // IMMER abwählen, egal wie ihr Standardzustand ist
                LONG style = (LONG)GetWindowLongPtrW(child, GWL_STYLE);
                if ((style & BS_AUTOCHECKBOX) == BS_AUTOCHECKBOX) {
                    std::wstring lower(btnText);
                    for (auto& c : lower) c = (WCHAR)towlower(c);
                    if (lower.find(L"disk") != std::wstring::npos ||
                        lower.find(L"festplatte") != std::wstring::npos ||
                        lower.find(L"datei") != std::wstring::npos)
                    {
                        SendMessageW(child, BM_SETCHECK, BST_UNCHECKED, 0);
                        Wh_Log(L"[IDM Mod] Checkbox abgewaehlt: \"%s\"", btnText);
                    }
                    continue;
                }

                // Ja-Button suchen (Englisch/Deutsch, ggf. mit &-Kuerzel)
                std::wstring lower(btnText);
                for (auto& c : lower) c = (WCHAR)towlower(c);
                if (lower == L"yes" || lower == L"&yes" || lower == L"ja" || lower == L"&ja") {
                    yesButton = child;
                }
            }

            if (yesButton) {
                Wh_Log(L"[IDM Mod] Bestaetige Loeschen mit \"Ja\"");
                PostMessageW(yesButton, BM_CLICK, 0, 0);
            } else {
                Wh_Log(L"[IDM Mod] Kein Ja-Button gefunden - Dialog bleibt offen");
            }
        }
    }

    BOOL result = ShowWindow_Original(hWnd, nCmdShow);

    // Bestehende Logik: doppelte Endungen im UI korrigieren
    if (isShow && IsDownloadFileInfoDialog(hWnd)) {
        EnumChildWindows(hWnd, EnumChildProc, 0);
    }

    // NEU (v1.7.1): IDM-Hauptfenster angezeigt? -> IMMER scannen (auch aus dem
    // Tray via SW_RESTORE). Erkennung wie die funktionierende Referenz-Mod:
    // #32770 + kein Owner + Menueleiste. 1s-Throttle statt One-Shot-Marker.
    if (isShowingAny && (g_listScanNotify || g_listAutoRemove)) {
        WCHAR cls[64];
        if (GetClassNameW(hWnd, cls, ARRAYSIZE(cls)) > 0 && wcscmp(cls, L"#32770") == 0 &&
            GetWindow(hWnd, GW_OWNER) == nullptr &&
            GetMenu(hWnd) != nullptr &&
            !IsDownloadFileInfoDialog(hWnd) &&
            !IsIconic(hWnd))
        {
            ULONGLONG now = GetTickCount64();
            if (now - g_lastMainScanTick >= 1000) {
                g_lastMainScanTick = now;
                Wh_Log(L"[IDM Mod] IDM-Hauptfenster sichtbar - scanne Liste auf _2-Eintraege...");
                if (g_notifWindow && IsWindow(g_notifWindow)) {
                    PostMessageW(g_notifWindow, WM_APP_SCANLIST, 0, 0);
                }
            }
        }
    }

    return result;
}


// ======================================================================
// 6. IDM-Liste scannen & _2-Eintraege melden/entfernen
//    (läuft im Notifier-Thread; die Mod-Datei steckt IN IDMan.exe,
//     daher funktionieren die LVM_-Messages ohne Cross-Process-Marshaling)
// ======================================================================
// Liest eine Zelle der Liste (Spalte col, Zeile i)
bool GetListCell(HWND hList, int i, int col, WCHAR* buf, int cchBuf) {
    LVITEMW lv = {};
    lv.iSubItem = col;
    lv.mask = LVIF_TEXT;
    lv.pszText = buf;
    lv.cchTextMax = cchBuf;
    buf[0] = L'\0';
    return SendMessageW(hList, LVM_GETITEMTEXTW, (WPARAM)i, (LPARAM)&lv) > 0;
}

void ScanQueueList() {
    if (!g_listScanNotify && !g_listAutoRemove) return;

    // IDM-Hauptfenster finden (#32770 mit Menueleiste, kein Owner)
    HWND mainWnd = nullptr;
    HWND w = nullptr;
    while ((w = FindWindowExW(nullptr, w, L"#32770", nullptr)) != nullptr) {
        if (GetMenu(w) != nullptr && GetWindow(w, GW_OWNER) == nullptr) { mainWnd = w; break; }
    }
    if (!mainWnd) return;

    // Listen-Steuerelement im Hauptfenster suchen
    HWND hList = nullptr;
    HWND child = nullptr;
    while ((child = FindWindowExW(mainWnd, child, nullptr, nullptr)) != nullptr) {
        WCHAR cls[64];
        if (GetClassNameW(child, cls, ARRAYSIZE(cls)) > 0 &&
            (wcscmp(cls, L"SysListView32") == 0 || wcsstr(cls, L"ListView") != nullptr))
        {
            hList = child;
            break;
        }
    }
    if (!hList) {
        Wh_Log(L"[IDM Mod] Keine ListView im Hauptfenster gefunden");
        return;
    }

    int count = (int)SendMessageTimeoutW(hList, LVM_GETITEMCOUNT, 0, 0,
                                         SMTO_ABORTIFHUNG, 500, nullptr);
    if (count <= 0) return;

    // Spaltenzahl ermitteln (max. 16)
    int cols = 1;
    HWND hHdr = FindWindowExW(hList, nullptr, L"SysHeader32", nullptr);
    if (hHdr) {
        cols = (int)SendMessageW(hHdr, HDM_GETITEMCOUNT, 0, 0);
        if (cols < 1) cols = 1;
        if (cols > 16) cols = 16;
    }

    WCHAR cell[1024];
    std::vector<int> rowsToDelete;
    std::wstring notifyNames;
    int matched = 0;

    for (int i = 0; i < count; i++) {
        if (!GetListCell(hList, i, 0, cell, ARRAYSIZE(cell)) || !cell[0]) continue;
        std::wstring rowName(cell);
        if (!IsDuplicateDownloadName(rowName)) continue;

        // Pfad-Spalte suchen (irgendeine Zelle mit ":\")
        std::wstring rowPath;
        for (int c = 1; c < cols && rowPath.empty(); c++) {
            if (GetListCell(hList, i, c, cell, ARRAYSIZE(cell)) && cell[0]) {
                std::wstring t(cell);
                if (t.find(L":\\") != std::wstring::npos) rowPath = t;
            }
        }
        if (rowPath.empty() && rowName.find(L":\\") != std::wstring::npos) rowPath = rowName;

        // Verifikation: Basisdatei (ohne "_2") muss im Zielordner existieren.
        // Ohne Pfad oder ohne gefundene Basisdatei wird NICHTS geloescht.
        bool verified = false;
        if (!rowPath.empty()) {
            std::wstring base = rowName;
            size_t slash = base.find_last_of(L"\\/");
            if (slash != std::wstring::npos) base.erase(0, slash + 1);
            if (MakeBaseName(base)) {
                size_t pSlash = rowPath.find_last_of(L"\\/");
                if (pSlash != std::wstring::npos) {
                    std::wstring candidate = rowPath.substr(0, pSlash + 1) + base;
                    if (GetFileAttributesW(candidate.c_str()) != INVALID_FILE_ATTRIBUTES) {
                        verified = true;
                    }
                }
            }
        }

        matched++;
        if (notifyNames.size() < 150) {
            size_t slash = rowName.find_last_of(L"\\/");
            std::wstring n = (slash != std::wstring::npos) ? rowName.substr(slash + 1) : rowName;
            if (!notifyNames.empty()) notifyNames += L", ";
            notifyNames += n;
        }

        Wh_Log(L"[IDM Mod] Listeneintrag mit _2: \"%s\" (Basisdatei %s)",
               rowName.c_str(), verified ? L"existiert -> loeschbar" : L"NICHT verifiziert");

        if (verified) rowsToDelete.push_back(i);
    }

    if (matched == 0) return;

    // Toast mit den gefundenen Eintraegen
    WCHAR buf[384];
    swprintf_s(buf, ARRAYSIZE(buf), L"%d Duplikat-Eintraege in der IDM-Liste:\n%s",
               matched, notifyNames.c_str());
    NotifyDuplicateText(buf, L"IDM: _2-Eintraege gefunden");

    // Auto-Entfernen: nur verifizierte Zeilen, Auswahl vorher leeren!
    if (g_listAutoRemove && !rowsToDelete.empty()) {
        // 1) ALLE bestehenden Markierungen aufheben (sonst loescht Entf
        //    auch Eintraege, die der Nutzer selektiert hat!)
        LVITEMW lv = {};
        lv.mask = LVIF_STATE;
        lv.state = 0;
        lv.stateMask = LVIS_SELECTED;
        for (int i = 0; i < count; i++) {
            lv.iItem = i;
            SendMessageTimeoutW(hList, LVM_SETITEMSTATE, (WPARAM)i, (LPARAM)&lv,
                                SMTO_ABORTIFHUNG, 500, nullptr);
        }

        // 2) Verifizierte _2-Zeilen selektieren
        lv.state = LVIS_SELECTED;
        for (int row : rowsToDelete) {
            lv.iItem = row;
            SendMessageTimeoutW(hList, LVM_SETITEMSTATE, (WPARAM)row, (LPARAM)&lv,
                                SMTO_ABORTIFHUNG, 500, nullptr);
        }

        // 3) Entf-Taste an die Liste -> IDM-Loeschbefehl
        //    (bei unvollstaendigen Downloads kommt IDM's Confirm-Dialog,
        //     den der ShowWindow-Hook automatisch mit "Ja" beantwortet;
        //     der "Festplatte"-Haken wird dort erzwungen abgewaehlt)
        Wh_Log(L"[IDM Mod] Loesche %d verifizierte Eintraege aus der Liste", (int)rowsToDelete.size());
        g_deletePendingUntil = GetTickCount64() + 10000;
        PostMessageW(hList, WM_KEYDOWN, VK_DELETE, 0x002E0001);
        PostMessageW(hList, WM_KEYUP, VK_DELETE, 0xC02E0001);
        // Fallback: auch ans Hauptfenster (falls IDM den Key uebergeordnet verarbeitet)
        PostMessageW(mainWnd, WM_KEYDOWN, VK_DELETE, 0x002E0001);
        PostMessageW(mainWnd, WM_KEYUP, VK_DELETE, 0xC02E0001);
    }
}


// ======================================================================
// 7. Initialisierung & Cleanup
// ======================================================================
BOOL Wh_ModInit() {
    Wh_Log(L"[IDM Mod] Initialisiere Bulletproof Mod...");

    LoadSettings();

    // UI Hook setzen
    WindhawkUtils::SetFunctionHook(ShowWindow, ShowWindow_Hook, &ShowWindow_Original);

    // FileSystem Hooks setzen (Der ultimative Schutz)
    WindhawkUtils::SetFunctionHook(MoveFileW, MoveFileW_Hook, &MoveFileW_Original);
    WindhawkUtils::SetFunctionHook(MoveFileExW, MoveFileExW_Hook, &MoveFileExW_Original);

    // Hooks fuer den Queue-Modus (ohne Popup)
    WindhawkUtils::SetFunctionHook(CreateFileW, CreateFileW_Hook, &CreateFileW_Original);
    WindhawkUtils::SetFunctionHook(CopyFileW, CopyFileW_Hook, &CopyFileW_Original);
    WindhawkUtils::SetFunctionHook(CopyFileExW, CopyFileExW_Hook, &CopyFileExW_Original);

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