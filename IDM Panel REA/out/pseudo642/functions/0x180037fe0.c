// rea decompile_all
// name: FUN_180037fe0
// address: 0x180037fe0
// body: available
// range: 0x180037fe0-0x180038168 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180037fe0(longlong param_1)

{
  ulonglong uVar1;
  ulonglong uVar2;
  int iVar3;
  longlong lVar4;
  char cVar5;
  char *buf;
  size_t _Size;
  
  if (*(longlong *)(param_1 + 0xa0) != -1) {
    do {
      lVar4 = FUN_180003280((undefined8 *)(param_1 + 0x60),*(longlong *)(param_1 + 0x68) + 0x1000);
      buf = (char *)0x0;
      if (lVar4 != 0) {
        buf = (char *)(*(longlong *)(param_1 + 0x68) + *(longlong *)(param_1 + 0x60));
      }
      iVar3 = recv(*(SOCKET *)(param_1 + 0xa0),buf,
                   *(int *)(param_1 + 0x70) - *(int *)(param_1 + 0x68),0);
      if (iVar3 == 0) {
        cVar5 = '\0';
LAB_18003814c:
        FUN_180038260(param_1,cVar5);
        return;
      }
      if (iVar3 == -1) {
        iVar3 = WSAGetLastError();
        if (iVar3 == 0x2733) {
          return;
        }
        cVar5 = '\x01';
        goto LAB_18003814c;
      }
      lVar4 = FUN_180003280((undefined8 *)(param_1 + 0x60),
                            *(longlong *)(param_1 + 0x68) + (longlong)iVar3);
      if ((lVar4 != 0) && (*(longlong *)(param_1 + 0x60) + *(longlong *)(param_1 + 0x68) != 0)) {
        *(longlong *)(param_1 + 0x68) = (longlong)iVar3 + *(longlong *)(param_1 + 0x68);
      }
      if (*(longlong *)(param_1 + 0x60) != 0) {
        *(undefined1 *)(*(longlong *)(param_1 + 0x60) + *(longlong *)(param_1 + 0x68)) = 0;
      }
      if (*(char *)(param_1 + 0x38) < '\x06') {
        FUN_180038310(param_1);
      }
      else {
        FUN_180039270(param_1);
      }
      uVar1 = *(ulonglong *)(param_1 + 0x68);
      uVar2 = *(ulonglong *)(param_1 + 0x90);
      _Size = uVar1 - uVar2;
      if ((_Size == 0) ||
         ((*(longlong *)(param_1 + 0x70) - uVar1 < 0x1000 &&
          (0xfff < *(longlong *)(param_1 + 0x70) - _Size)))) {
        if (((int)uVar2 < 1) || (uVar1 <= uVar2)) {
          if ((uVar1 != 0) && (uVar2 != 0)) {
            *(undefined8 *)(param_1 + 0x68) = 0;
          }
        }
        else {
          *(size_t *)(param_1 + 0x68) = _Size;
          memmove(*(void **)(param_1 + 0x60),(void *)((longlong)*(void **)(param_1 + 0x60) + uVar2),
                  _Size);
        }
        *(undefined8 *)(param_1 + 0x90) = 0;
      }
    } while (*(longlong *)(param_1 + 0xa0) != -1);
  }
  return;
}

