// rea decompile_all
// name: FUN_180039340
// address: 0x180039340
// body: available
// range: 0x180039340-0x1800394d4 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180039340(longlong *param_1)

{
  longlong *plVar1;
  ulonglong uVar2;
  ulonglong uVar3;
  int iVar4;
  longlong lVar5;
  char cVar6;
  char *buf;
  size_t _Size;
  
  if (param_1[0x8e] != -1) {
    plVar1 = param_1 + 0x86;
    do {
      lVar5 = FUN_180003340(plVar1,param_1[0x87] + 0x1000);
      buf = (char *)0x0;
      if (lVar5 != 0) {
        buf = (char *)(param_1[0x87] + *plVar1);
      }
      iVar4 = recv(param_1[0x8e],buf,(int)param_1[0x88] - (int)param_1[0x87],0);
      if (iVar4 == 0) {
        cVar6 = '\0';
LAB_1800394b8:
        FUN_1800395e0((longlong)param_1,cVar6);
        return;
      }
      if (iVar4 == -1) {
        iVar4 = WSAGetLastError();
        if (iVar4 == 0x2733) {
          return;
        }
        cVar6 = '\x01';
        goto LAB_1800394b8;
      }
      lVar5 = FUN_180003340(plVar1,param_1[0x87] + (longlong)iVar4);
      if ((lVar5 != 0) && (*plVar1 + param_1[0x87] != 0)) {
        param_1[0x87] = (longlong)iVar4 + param_1[0x87];
      }
      if (*plVar1 != 0) {
        *(undefined1 *)(*plVar1 + param_1[0x87]) = 0;
      }
      if ((char)param_1[0x82] < '\x06') {
        FUN_180039690(param_1);
      }
      else {
        FUN_18003a590(param_1);
      }
      uVar2 = param_1[0x87];
      uVar3 = param_1[0x8c];
      _Size = uVar2 - uVar3;
      if ((_Size == 0) || ((param_1[0x88] - uVar2 < 0x1000 && (0xfff < param_1[0x88] - _Size)))) {
        if (((int)uVar3 < 1) || (uVar2 <= uVar3)) {
          if ((uVar2 != 0) && (uVar3 != 0)) {
            param_1[0x87] = 0;
          }
        }
        else {
          param_1[0x87] = _Size;
          memmove((void *)*plVar1,(void *)(*plVar1 + uVar3),_Size);
        }
        param_1[0x8c] = 0;
      }
    } while (param_1[0x8e] != -1);
  }
  return;
}

