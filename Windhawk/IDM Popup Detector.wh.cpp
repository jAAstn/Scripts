#include <windows.h>
#include <windhawk_api.h>
#include <windhawk_utils.h>
#include <string>

// ==WindhawkMod==
// @id              idm-popup-detector
// @name            IDM Popup Detector
// @description     Erkennt das "Download File Info"-Fenster in IDM und entfernt doppelte Dateiendungen (Bulletproof Edition)
// @version         1.2.1
// @author          jAstn
// @github          https://github.com/jAAstn
// @include         IDMan.exe
// @compilerOptions -luser32
// ==/WindhawkMod==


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


// ======================================================================
// 3. Datei-System Hooks (Greifen ein, wenn IDM den Download abschließt)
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
// 4. UI Hook (Simuliert nun echte Tastatureingaben des Nutzers!)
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

BOOL WINAPI ShowWindow_Hook(HWND hWnd, int nCmdShow) {
    BOOL result = ShowWindow_Original(hWnd, nCmdShow);
    
    if (nCmdShow == SW_SHOW || nCmdShow == SW_SHOWNORMAL || nCmdShow == SW_SHOWNA) {
        WCHAR title[512];
        if (GetWindowTextW(hWnd, title, ARRAYSIZE(title)) > 0) {
            WCHAR className[256];
            GetClassNameW(hWnd, className, ARRAYSIZE(className));

            if (wcscmp(className, L"#32770") == 0) {
                if (wcsstr(title, L"Download File Info") != nullptr || 
                    wcsstr(title, L"Dateidownloadinfo") != nullptr ||
                    wcsstr(title, L"Download-Dateiinfo") != nullptr ||
                    wcsstr(title, L"Datei herunterladen") != nullptr) 
                {
                    EnumChildWindows(hWnd, EnumChildProc, 0);
                }
            }
        }
    }
    return result;
}


// ======================================================================
// 5. Initialisierung & Cleanup
// ======================================================================
BOOL Wh_ModInit() {
    Wh_Log(L"[IDM Mod] Initialisiere Bulletproof Mod...");

    // Die "isInitialThread"-Blockade wurde hier komplett entfernt, 
    // damit der Mod auch beim Autostart von IDM sofort lädt!

    // UI Hook setzen
    WindhawkUtils::SetFunctionHook(ShowWindow, ShowWindow_Hook, &ShowWindow_Original);
    
    // FileSystem Hooks setzen (Der ultimative Schutz)
    WindhawkUtils::SetFunctionHook(MoveFileW, MoveFileW_Hook, &MoveFileW_Original);
    WindhawkUtils::SetFunctionHook(MoveFileExW, MoveFileExW_Hook, &MoveFileExW_Original);

    Wh_Log(L"[IDM Mod] Alle Hooks erfolgreich aktiviert!");
    return TRUE;
}

void Wh_ModUninit() {
    Wh_Log(L"[IDM Mod] Mod wird entladen...");
}
