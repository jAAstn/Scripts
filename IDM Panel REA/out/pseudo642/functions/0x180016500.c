// rea decompile_all
// name: FUN_180016500
// address: 0x180016500
// body: available
// range: 0x180016500-0x1800166e4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180016500(longlong param_1,HANDLE param_2)

{
  if (param_2 == (HANDLE)0x0) {
    LOCK();
    param_2 = *(HANDLE *)(param_1 + 0x21b8);
    *(undefined8 *)(param_1 + 0x21b8) = 0;
    UNLOCK();
  }
  if ((DAT_1800858b0 != (code *)0x0) && (*(longlong *)(param_1 + 0x23e0) != 0)) {
    (*DAT_1800858b0)(*(undefined8 *)(param_1 + 0x23e8));
  }
  if (*(HANDLE *)(param_1 + 0x2408) != (HANDLE)0xffffffffffffffff) {
    CloseHandle(*(HANDLE *)(param_1 + 0x2408));
    *(undefined8 *)(param_1 + 0x2408) = 0xffffffffffffffff;
  }
  if (*(SOCKET *)(param_1 + 0x23f8) != 0xffffffffffffffff) {
    closesocket(*(SOCKET *)(param_1 + 0x23f8));
    *(undefined8 *)(param_1 + 0x23f8) = 0xffffffffffffffff;
    *(undefined2 *)(param_1 + 4) = 0;
  }
  FUN_1800425f0((longlong *)(param_1 + 0x2438));
  FUN_180035390(param_1 + 0x2168);
  FUN_18004a190((longlong *)(param_1 + 0x1138));
  FUN_18001b380(param_1,'\x01');
  FUN_1800373e0();
  FUN_180045f00();
  if (*(HKEY *)(param_1 + 0x2278) != (HKEY)0x0) {
    RegCloseKey(*(HKEY *)(param_1 + 0x2278));
    *(undefined8 *)(param_1 + 0x2278) = 0;
  }
  if (*(HKEY *)(param_1 + 0x2270) != (HKEY)0x0) {
    RegCloseKey(*(HKEY *)(param_1 + 0x2270));
    *(undefined8 *)(param_1 + 0x2270) = 0;
  }
  if (*(longlong *)(param_1 + 0x2400) != 0) {
    WSACloseEvent();
    *(undefined8 *)(param_1 + 0x2400) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x2430) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x2430));
    *(undefined8 *)(param_1 + 0x2430) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x23e0) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x23e0));
    *(undefined8 *)(param_1 + 0x23e0) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x2268) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x2268));
    *(undefined8 *)(param_1 + 0x2268) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x2260) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x2260));
    *(undefined8 *)(param_1 + 0x2260) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x21c8) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x21c8));
    *(undefined8 *)(param_1 + 0x21c8) = 0;
  }
  if (*(char *)(param_1 + 0x23f0) != '\0') {
    WSACleanup();
    *(undefined1 *)(param_1 + 0x23f0) = 0;
  }
  if (*(HANDLE *)(param_1 + 0x21c0) != (HANDLE)0x0) {
    CloseHandle(*(HANDLE *)(param_1 + 0x21c0));
    *(undefined4 *)(param_1 + 0x21b4) = 0;
  }
  if (param_2 != (HANDLE)0x0) {
    CloseHandle(param_2);
    *(undefined4 *)(param_1 + 0x21b0) = 0;
  }
  if (DAT_180084840 == param_1) {
    DAT_180084840 = 0;
  }
  return;
}

