// ==WindhawkMod==
// @id              pinned-only-on-start-menu-fork
// @name            Pinned Only on Start Menu - Fork
// @description     Hides 'All apps' and 'Recommended' sections from the Start Menu.
// @version         1.0.3
// @author          Amat3rassu -> jAstn
// @github          https://github.com/Amat3rassu
// @include         StartMenuExperienceHost.exe
// @architecture    x86-64
// ==/WindhawkMod==

// ==WindhawkModReadme==
/*
# Pinned Only on Start Menu
This mod simplifies the Start Menu by removing secondary sections using native system policies.

### Features:
* **Hides "All apps":** Removes the button and the programs list.
* **Hides "Recommended":** Removes the section with recent files.

### Instructions:
* Enable the mod in Windhawk.
* **Restart explorer.exe** or your computer to apply changes.

---
**Author:** Amat3rassu
*/
// ==/WindhawkModReadme==

// ==WindhawkModSettings==
/*
- hide_all_apps: true
  $name: '"Alle Apps" ausblenden'
  $description: Entfernt die Schaltfläche und die Programmliste aus dem Startmenü.
- hide_recommended: true
  $name: '"Empfohlen" ausblenden'
  $description: Entfernt den Abschnitt mit den zuletzt verwendeten Dateien.
*/
// ==/WindhawkModSettings==

#include <windhawk_utils.h>

// Globale Variablen für den Einstellungs-Zustand
bool g_hideAllApps = true;
bool g_hideRecommended = true;

// Hilfsfunktion zum Laden der aktuellen YAML-Einstellungen
void LoadSettings() {
    g_hideAllApps = Wh_GetIntSetting(L"hide_all_apps");
    g_hideRecommended = Wh_GetIntSetting(L"hide_recommended");
}

using RegQueryValueExW_t = decltype(&RegQueryValueExW);
RegQueryValueExW_t RegQueryValueExW_Original;

/**
 * HOOK: Registry policy enforcement for the Start Menu.
 */
LSTATUS WINAPI RegQueryValueExW_Hook(HKEY hKey, LPCWSTR lpValueName, LPDWORD lpReserved, LPDWORD lpType, LPBYTE lpData, LPDWORD lpcbData) {
    if (lpValueName) {
        // Force hide "All apps" (falls in den Settings aktiviert)
        if (g_hideAllApps && lstrcmpiW(lpValueName, L"NoStartMenuMorePrograms") == 0) {
            if (lpType) *lpType = REG_DWORD;
            if (lpData && lpcbData && *lpcbData >= sizeof(DWORD)) {
                *(DWORD*)lpData = 1;
                *lpcbData = sizeof(DWORD);
            }
            return ERROR_SUCCESS;
        }
        
        // Force hide "Recommended" (falls in den Settings aktiviert)
        if (g_hideRecommended && lstrcmpiW(lpValueName, L"HideRecommendedSection") == 0) {
            if (lpType) *lpType = REG_DWORD;
            if (lpData && lpcbData && *lpcbData >= sizeof(DWORD)) {
                *(DWORD*)lpData = 1;
                *lpcbData = sizeof(DWORD);
            }
            return ERROR_SUCCESS;
        }
    }
    return RegQueryValueExW_Original(hKey, lpValueName, lpReserved, lpType, lpData, lpcbData);
}

// Wird asynchron vom Engine-Thread aufgerufen, wenn der Nutzer die Settings ändert
void Wh_ModSettingsChanged() {
    LoadSettings();
}

BOOL Wh_ModInit() {
    // --- TEB SCHUTZMASSNAHME START ---
    // Überprüfung zur Verhinderung des Ladens während des Prozessstarts
    #ifdef _WIN64
    const size_t OFFSET_SAME_TEB_FLAGS = 0x17EE; // Offset für 64-Bit Architektur [cite: 96]
    #else
    const size_t OFFSET_SAME_TEB_FLAGS = 0x0FCA; // Offset für 32-Bit (x86) Architektur 
    #endif

    // KORREKTUR: Dereferenzierung des Pointers (*) zum Auslesen des Wertes vor der Bit-Maskierung
    bool isInitialThread = (*(USHORT*)((BYTE*)NtCurrentTeb() + OFFSET_SAME_TEB_FLAGS)) & 0x0400;

    // Abbruch der Injektion, falls wir uns in der Startphase befinden
    if (isInitialThread) {
        return FALSE;
    }
    // --- TEB SCHUTZMASSNAHME ENDE ---

    // Einstellungen initial beim Laden des Mods abrufen
    LoadSettings();

    HMODULE kernelBase = GetModuleHandle(L"kernelbase.dll");
    if (kernelBase) {
        // Typsicheres Hooking anwenden anstelle des unsicheren C-Casts
        WindhawkUtils::SetFunctionHook(
            (RegQueryValueExW_t)GetProcAddress(kernelBase, "RegQueryValueExW"),
            RegQueryValueExW_Hook,
            &RegQueryValueExW_Original
        );
    }
    return TRUE;
}

void Wh_ModUninit() {}