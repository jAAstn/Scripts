// rea decompile_all
// name: FUN_180016d80
// address: 0x180016d80
// body: available
// range: 0x180016d80-0x180016f63 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180016d80(undefined2 *param_1,HANDLE param_2)

{
  if (param_2 == (HANDLE)0x0) {
    LOCK();
    param_2 = *(HANDLE *)(param_1 + 0x10b4);
    *(undefined8 *)(param_1 + 0x10b4) = 0;
    UNLOCK();
  }
  if ((DAT_180089930 != (code *)0x0) && (*(longlong *)(param_1 + 0x11c8) != 0)) {
    (*DAT_180089930)(*(undefined8 *)(param_1 + 0x11cc));
  }
  if (*(HANDLE *)(param_1 + 0x11dc) != (HANDLE)0xffffffffffffffff) {
    CloseHandle(*(HANDLE *)(param_1 + 0x11dc));
    *(undefined8 *)(param_1 + 0x11dc) = 0xffffffffffffffff;
  }
  if (*(SOCKET *)(param_1 + 0x11d4) != 0xffffffffffffffff) {
    closesocket(*(SOCKET *)(param_1 + 0x11d4));
    *(undefined8 *)(param_1 + 0x11d4) = 0xffffffffffffffff;
    *param_1 = 0;
  }
  FUN_180044160((longlong *)(param_1 + 0x11f4));
  FUN_180036200((longlong)(param_1 + 0x1080));
  FUN_18004bc70((longlong *)(param_1 + 0x898));
  FUN_18001ba80((longlong)param_1,'\x01');
  FUN_180038330();
  FUN_180047db0();
  if (*(HKEY *)(param_1 + 0x1114) != (HKEY)0x0) {
    RegCloseKey(*(HKEY *)(param_1 + 0x1114));
    *(undefined8 *)(param_1 + 0x1114) = 0;
  }
  if (*(HKEY *)(param_1 + 0x1110) != (HKEY)0x0) {
    RegCloseKey(*(HKEY *)(param_1 + 0x1110));
    *(undefined8 *)(param_1 + 0x1110) = 0;
  }
  if (*(longlong *)(param_1 + 0x11d8) != 0) {
    WSACloseEvent();
    *(undefined8 *)(param_1 + 0x11d8) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x11f0) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x11f0));
    *(undefined8 *)(param_1 + 0x11f0) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x11c8) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x11c8));
    *(undefined8 *)(param_1 + 0x11c8) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x110c) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x110c));
    *(undefined8 *)(param_1 + 0x110c) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x1108) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x1108));
    *(undefined8 *)(param_1 + 0x1108) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x10bc) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x10bc));
    *(undefined8 *)(param_1 + 0x10bc) = 0;
  }
  if (*(char *)(param_1 + 0x11d0) != '\0') {
    WSACleanup();
    *(undefined1 *)(param_1 + 0x11d0) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x10b8) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x10b8));
    *(undefined4 *)(param_1 + 0x10b2) = 0;
  }
  if (param_2 != (HANDLE)0x0) {
    CloseHandle(param_2);
    *(undefined4 *)(param_1 + 0x10b0) = 0;
  }
  if (DAT_1800898c0 == param_1) {
    DAT_1800898c0 = (undefined2 *)0x0;
  }
  return;
}

