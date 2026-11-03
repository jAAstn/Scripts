#include <windows.h>
#include <windhawk_api.h>

// ==WindhawkMod==
// @id              instant-circumflex
// @name            Zirkumflex-Zeichen ( ^ ) (Anti-Deadkey)
// @description     Deaktiviert die Tottasten-Funktion für das Zirkumflex-Zeichen (^). Es wird sofort bei Tastendruck eingefügt.
// @version         1.0.0
// @author          jAstn
// @github          https://github.com/jAAstn
// @include         *
// @compilerOptions -luser32
// ==/WindhawkMod==

// ==WindhawkModReadme==
// # Instant Circumflex
//
// Dieser Mod hebt die sogenannte "Tottasten" (Dead Key) Funktion für das
// Zirkumflex-Zeichen (^) auf dem deutschen Tastaturlayout auf.
// 
// Normalerweise wartet Windows auf einen zweiten Tastendruck (z.B. ein 'a' für 'â' 
// oder ein zweites '^' für '^^'). Durch diesen Mod wird das Zeichen sofort 
// beim ersten Anschlag in das Textfeld geschrieben. 
// Die Tastenkombination Shift + ^ für das Grad-Zeichen (°) bleibt unberührt und funktioniert weiterhin.
// ==/WindhawkModReadme==


// ======================================================================
// 1. Definitionen der Original-Pointer
// ======================================================================
using TranslateMessage_t = decltype(&TranslateMessage);
TranslateMessage_t TranslateMessage_Original;

using ToUnicode_t = decltype(&ToUnicode);
ToUnicode_t ToUnicode_Original;

using ToUnicodeEx_t = decltype(&ToUnicodeEx);
ToUnicodeEx_t ToUnicodeEx_Original;


// ======================================================================
// 2. Haupt-Logik: Nachrichtenübersetzung abfangen
// ======================================================================
BOOL WINAPI TranslateMessage_Hook(const MSG *lpMsg) {
    // Prüfen, ob überhaupt eine Taste heruntergedrückt wird
    if (lpMsg && lpMsg->message == WM_KEYDOWN) {
        
        // VK_OEM_5 ist die Taste oben links (^ / °) auf deutschen Tastaturen
        if (lpMsg->wParam == VK_OEM_5) {
            
            // Status der Modifikator-Tasten abfragen. 
            // GetKeyState liefert einen Wert < 0, wenn die Taste gerade gedrückt gehalten wird.
            SHORT shiftState = GetKeyState(VK_SHIFT);
            SHORT ctrlState  = GetKeyState(VK_CONTROL);
            SHORT altState   = GetKeyState(VK_MENU);

            // Wir wollen nur eingreifen, wenn KEINE dieser Tasten gedrückt ist.
            // (Damit z.B. Shift + ^ ganz normal das Grad-Zeichen ° erzeugen kann!)
            if (shiftState >= 0 && ctrlState >= 0 && altState >= 0) {
                
                // Wir posten direkt ein fertiges, normales Zeichen ('^') an das Fenster
                PostMessageW(lpMsg->hwnd, WM_CHAR, (WPARAM)L'^', lpMsg->lParam);
                
                // Wir geben TRUE zurück. Das sagt Windows: "Wir haben die Taste schon verarbeitet."
                // Dadurch wird der Original-Aufruf übersprungen und die Tottaste (Dead-Key) wird nie aktiviert.
                return TRUE; 
            }
        }
    }
    
    // Für alle anderen Tasten: Ganz normales Windows-Verhalten
    return TranslateMessage_Original(lpMsg);
}

// ======================================================================
// 3. Fallback für moderne/komplexere Apps (z.B. Qt, einige Spiele)
// ======================================================================
int WINAPI ToUnicodeEx_Hook(
    UINT wVirtKey, UINT wScanCode, const BYTE *lpKeyState,
    LPWSTR pwszBuff, int cchBuff, UINT wFlags, HKL dwhkl) 
{
    if (wVirtKey == VK_OEM_5) {
        // Gleiche Prüfung: Ist weder Shift (0x80) noch Strg noch Alt gedrückt?
        if (!(lpKeyState[VK_SHIFT] & 0x80) && 
            !(lpKeyState[VK_CONTROL] & 0x80) && 
            !(lpKeyState[VK_MENU] & 0x80)) 
        {
            if (cchBuff > 0) {
                pwszBuff[0] = L'^';
                if (cchBuff > 1) {
                    pwszBuff[1] = L'\0'; // String sauber beenden
                }
                // Rückgabe '1' signalisiert dem System: "1 fertiges Zeichen geschrieben, kein Dead-Key (-1)"
                return 1; 
            }
        }
    }
    return ToUnicodeEx_Original(wVirtKey, wScanCode, lpKeyState, pwszBuff, cchBuff, wFlags, dwhkl);
}

int WINAPI ToUnicode_Hook(
    UINT wVirtKey, UINT wScanCode, const BYTE *lpKeyState,
    LPWSTR pwszBuff, int cchBuff, UINT wFlags) 
{
    if (wVirtKey == VK_OEM_5) {
        if (!(lpKeyState[VK_SHIFT] & 0x80) && 
            !(lpKeyState[VK_CONTROL] & 0x80) && 
            !(lpKeyState[VK_MENU] & 0x80)) 
        {
            if (cchBuff > 0) {
                pwszBuff[0] = L'^';
                if (cchBuff > 1) pwszBuff[1] = L'\0';
                return 1; 
            }
        }
    }
    return ToUnicode_Original(wVirtKey, wScanCode, lpKeyState, pwszBuff, cchBuff, wFlags);
}


// ======================================================================
// 4. Initialisierung des Mods
// ======================================================================
BOOL Wh_ModInit() {
    Wh_Log(L"[Instant Circumflex] Mod wird in Prozess geladen...");

    // Hooks global aktivieren
    Wh_SetFunctionHook((void*)TranslateMessage, (void*)TranslateMessage_Hook, (void**)&TranslateMessage_Original);
    Wh_SetFunctionHook((void*)ToUnicode, (void*)ToUnicode_Hook, (void**)&ToUnicode_Original);
    Wh_SetFunctionHook((void*)ToUnicodeEx, (void*)ToUnicodeEx_Hook, (void**)&ToUnicodeEx_Original);

    return TRUE;
}

void Wh_ModUninit() {
    Wh_Log(L"[Instant Circumflex] Mod entladen.");
}