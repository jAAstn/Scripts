// ==WindhawkMod==
// @id              hide-taskbar-tooltips-ultimate
// @name            Taskbar & Tray Tooltips ausblenden (Ultimate)
// @description     Verbannt alle Text-Tooltips auf der Taskleiste zuverlässig aus dem sichtbaren Bereich, behält Thumbnails.
// @version         1.3.0
// @author          Dein Name
// @include         explorer.exe
// @compilerOptions -luser32
// ==/WindhawkMod==

#include <windhawk_utils.h>

using ShowWindow_t = decltype(&ShowWindow);
ShowWindow_t ShowWindow_Original;

using SetWindowPos_t = decltype(&SetWindowPos);
SetWindowPos_t SetWindowPos_Original;

// Neue, unfehlbare Logik: Geometrische Kollisionsabfrage
bool IsMouseOverTaskbarArea() {
    POINT pt;
    if (!GetCursorPos(&pt)) return false;

    // 1. Haupt-Taskleiste prüfen
    HWND hTaskbar = FindWindowW(L"Shell_TrayWnd", NULL);
    if (hTaskbar) {
        RECT rc;
        if (GetWindowRect(hTaskbar, &rc) && PtInRect(&rc, pt)) return true;
    }
    
    // 2. Taskleiste auf Zweitmonitoren prüfen
    HWND hSecTaskbar = FindWindowW(L"Shell_SecondaryTrayWnd", NULL);
    if (hSecTaskbar) {
        RECT rc;
        if (GetWindowRect(hSecTaskbar, &rc) && PtInRect(&rc, pt)) return true;
    }

    // 3. Klassisches Overflow-Menü (System Tray)
    HWND hOverflow = FindWindowW(L"NotifyIconOverflowWindow", NULL);
    if (hOverflow && IsWindowVisible(hOverflow)) {
        RECT rc;
        if (GetWindowRect(hOverflow, &rc) && PtInRect(&rc, pt)) return true;
    }

    // 4. Modernes Win11 XAML Overflow-Menü
    HWND hOverflowWin11 = FindWindowW(L"TopLevelWindowForOverflowXaml", NULL);
    if (hOverflowWin11 && IsWindowVisible(hOverflowWin11)) {
        RECT rc;
        if (GetWindowRect(hOverflowWin11, &rc) && PtInRect(&rc, pt)) return true;
    }
    
    return false;
}

BOOL WINAPI SetWindowPos_Hook(HWND hWnd, HWND hWndInsertAfter, int X, int Y, int cx, int cy, UINT uFlags) {
    WCHAR className[256];
    if (GetClassNameW(hWnd, className, ARRAYSIZE(className))) {
        bool isStandardTooltip = (wcscmp(className, L"tooltips_class32") == 0);
        bool isXamlPopup = (wcscmp(className, L"Xaml_WindowedPopupClass") == 0);

        if (isStandardTooltip || isXamlPopup) {
            // Reale Höhe des Popups bestimmen
            int currentHeight = cy;
            if (uFlags & SWP_NOSIZE) {
                RECT rect;
                if (GetWindowRect(hWnd, &rect)) {
                    currentHeight = rect.bottom - rect.top;
                }
            }

            // Wenn das Fenster flacher als 130 Pixel ist (Thumbnails sind i.d.R. > 200)
            if (currentHeight > 0 && currentHeight < 130) {
                // ... und die Maus sich räumlich über der Taskleiste befindet
                if (IsMouseOverTaskbarArea()) {
                    
                    // DIE VERBANNUNG: Fenster extrem weit außerhalb des Bildschirms positionieren
                    X = -30000;
                    Y = -30000;
                    uFlags &= ~SWP_NOMOVE; // Erzwingt, dass unsere neuen Koordinaten akzeptiert werden
                    
                    // Bei klassischen Tooltips greift zusätzlich das HIDE-Flag
                    if (isStandardTooltip) {
                        uFlags &= ~SWP_SHOWWINDOW;
                        uFlags |= SWP_HIDEWINDOW;
                    }
                }
            }
        }
    }
    return SetWindowPos_Original(hWnd, hWndInsertAfter, X, Y, cx, cy, uFlags);
}

BOOL WINAPI ShowWindow_Hook(HWND hWnd, int nCmdShow) {
    if (nCmdShow == SW_SHOW || nCmdShow == SW_SHOWNORMAL || nCmdShow == SW_SHOWNOACTIVATE) {
        WCHAR className[256];
        if (GetClassNameW(hWnd, className, ARRAYSIZE(className))) {
            if (wcscmp(className, L"tooltips_class32") == 0 || wcscmp(className, L"Xaml_WindowedPopupClass") == 0) {
                RECT rect;
                if (GetWindowRect(hWnd, &rect)) {
                    int height = rect.bottom - rect.top;
                    if (height > 0 && height < 130) {
                        if (IsMouseOverTaskbarArea()) {
                            return FALSE; // Anzeige direkt abwürgen
                        }
                    }
                }
            }
        }
    }
    return ShowWindow_Original(hWnd, nCmdShow);
}

BOOL Wh_ModInit() {
    // TEB-Schutzmaßnahme gegen Endlosschleifen beim Start der explorer.exe
#ifdef _WIN64
    const size_t OFFSET_SAME_TEB_FLAGS = 0x17EE;
#else
    const size_t OFFSET_SAME_TEB_FLAGS = 0x0FCA;
#endif
    
    bool isInitialThread = *(USHORT*)((BYTE*)NtCurrentTeb() + OFFSET_SAME_TEB_FLAGS) & 0x0400;
    if (isInitialThread) {
        return FALSE; 
    }

    // Registrieren der Hooks
    WindhawkUtils::SetFunctionHook(ShowWindow, ShowWindow_Hook, &ShowWindow_Original);
    WindhawkUtils::SetFunctionHook(SetWindowPos, SetWindowPos_Hook, &SetWindowPos_Original);

    return TRUE;
}