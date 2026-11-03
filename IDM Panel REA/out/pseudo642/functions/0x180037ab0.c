// rea decompile_all
// name: FUN_180037ab0
// address: 0x180037ab0
// body: available
// range: 0x180037ab0-0x180037cb4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180037ab0(longlong param_1)

{
  ulonglong uVar1;
  BOOL BVar2;
  DWORD DVar3;
  HANDLE hFile;
  longlong lVar4;
  LPVOID lpBuffer;
  longlong *plVar5;
  size_t _Size;
  ulonglong uVar6;
  DWORD local_res8 [2];
  
  hFile = *(HANDLE *)(param_1 + 0x128);
  if (hFile != (HANDLE)0xffffffffffffffff) {
    do {
      local_res8[0] = 0;
      if (*(char *)(param_1 + 0x170) == '\0') {
        lVar4 = FUN_180003280((longlong *)(param_1 + 0x60),*(longlong *)(param_1 + 0x68) + 0x1000);
        lpBuffer = (LPVOID)0x0;
        if (lVar4 != 0) {
          lpBuffer = (LPVOID)(*(longlong *)(param_1 + 0x60) + *(longlong *)(param_1 + 0x68));
        }
        BVar2 = ReadFile(*(HANDLE *)(param_1 + 0x128),lpBuffer,
                         *(int *)(param_1 + 0x70) - *(int *)(param_1 + 0x68),local_res8,
                         (LPOVERLAPPED)(param_1 + 0x130));
        if (BVar2 == 0) {
          DVar3 = GetLastError();
          if (DVar3 == 0x3e5) {
            *(undefined1 *)(param_1 + 0x170) = 1;
            return;
          }
          goto LAB_180037c85;
        }
      }
      else {
        BVar2 = GetOverlappedResult(hFile,(LPOVERLAPPED)(param_1 + 0x130),local_res8,0);
        if (BVar2 == 0) {
          DVar3 = GetLastError();
          if (DVar3 == 0x3e4) {
            return;
          }
          goto LAB_180037c85;
        }
        *(undefined1 *)(param_1 + 0x170) = 0;
      }
      plVar5 = (longlong *)(param_1 + 0x60);
      if (local_res8[0] == 0) {
LAB_180037c85:
        FUN_180037dc0(param_1);
        return;
      }
      uVar6 = (ulonglong)local_res8[0];
      lVar4 = FUN_180003280(plVar5,*(longlong *)(param_1 + 0x68) + (ulonglong)local_res8[0]);
      if ((lVar4 != 0) && (*plVar5 + *(longlong *)(param_1 + 0x68) != 0)) {
        *(ulonglong *)(param_1 + 0x68) = *(longlong *)(param_1 + 0x68) + uVar6;
      }
      if (*plVar5 != 0) {
        *(undefined1 *)(*plVar5 + *(longlong *)(param_1 + 0x68)) = 0;
      }
      FUN_180037e40(param_1);
      uVar6 = *(ulonglong *)(param_1 + 0x68);
      uVar1 = *(ulonglong *)(param_1 + 0x90);
      _Size = uVar6 - uVar1;
      if ((_Size == 0) ||
         ((*(longlong *)(param_1 + 0x70) - uVar6 < 0x1000 &&
          (0xfff < *(longlong *)(param_1 + 0x70) - _Size)))) {
        if (((int)uVar1 < 1) || (uVar6 <= uVar1)) {
          if ((uVar6 != 0) && (uVar1 != 0)) {
            *(undefined8 *)(param_1 + 0x68) = 0;
          }
        }
        else {
          *(size_t *)(param_1 + 0x68) = _Size;
          memmove(*(void **)(param_1 + 0x60),(void *)((longlong)*(void **)(param_1 + 0x60) + uVar1),
                  _Size);
        }
        *(undefined8 *)(param_1 + 0x90) = 0;
      }
      hFile = *(HANDLE *)(param_1 + 0x128);
    } while (hFile != (HANDLE)0xffffffffffffffff);
  }
  return;
}

