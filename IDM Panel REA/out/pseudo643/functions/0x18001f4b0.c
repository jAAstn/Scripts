// rea decompile_all
// name: FUN_18001f4b0
// address: 0x18001f4b0
// body: available
// range: 0x18001f4b0-0x18001f6dc inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_18001f4b0(uint *param_1,longlong param_2,int param_3)

{
  uint uVar1;
  bool bVar2;
  longlong lVar3;
  undefined8 uVar4;
  int iVar5;
  int iVar6;
  uint *puVar7;
  
  iVar5 = 0;
  if (0 < param_3) {
    do {
      puVar7 = param_1 + 8;
      bVar2 = false;
      if (param_1[6] == 1) {
        iVar6 = 8 - param_1[1];
        if (param_3 - iVar5 <= iVar6) {
          iVar6 = param_3 - iVar5;
        }
        memcpy((void *)((longlong)(int)param_1[1] + 0x29 + (longlong)param_1),
               (void *)(iVar5 + param_2),(longlong)iVar6);
        uVar1 = param_1[1];
        iVar5 = iVar5 + iVar6;
        if (iVar6 < (int)(8 - uVar1)) {
          param_1[1] = iVar6 + uVar1;
          return 0;
        }
        param_1[1] = 0;
        iVar6 = FUN_18001f320((ulonglong)uVar1,(undefined4 *)((longlong)param_1 + 0x29));
        *(longlong *)puVar7 = (longlong)iVar6;
        if (iVar6 == 1) {
          param_1[6] = 2;
          bVar2 = false;
        }
        else {
          bVar2 = true;
          if (iVar6 == 0) {
            *(char *)(param_1 + 10) = '\x01';
          }
          else {
            if (iVar6 < 9) {
              return 1;
            }
            *(longlong *)puVar7 = (longlong)iVar6 + -8;
          }
        }
      }
      if (param_1[6] == 2) {
        iVar6 = 8 - param_1[2];
        if (param_3 - iVar5 <= iVar6) {
          iVar6 = param_3 - iVar5;
        }
        memcpy((void *)((longlong)(int)param_1[2] + 0x31 + (longlong)param_1),
               (void *)(iVar5 + param_2),(longlong)iVar6);
        uVar1 = param_1[2];
        iVar5 = iVar5 + iVar6;
        if (iVar6 < (int)(8 - uVar1)) {
          param_1[2] = iVar6 + uVar1;
          return 0;
        }
        param_1[2] = 0;
        lVar3 = FUN_18001f330((ulonglong)uVar1,(undefined4 *)((longlong)param_1 + 0x31));
        *(longlong *)puVar7 = lVar3;
        if (lVar3 < 0x10) {
          return 1;
        }
        param_1[6] = 0;
        *(longlong *)puVar7 = lVar3 + -0x10;
LAB_18001f5fe:
        *param_1 = (uint)(*(int *)((longlong)param_1 + 0x2d) == 0x7461646d);
      }
      else {
        param_1[6] = 0;
        if (bVar2) goto LAB_18001f5fe;
      }
      iVar6 = param_3 - iVar5;
      if (((char)param_1[10] == '\0') &&
         (*(longlong *)(param_1 + 8) - *(longlong *)(param_1 + 4) < (longlong)iVar6)) {
        iVar6 = (int)(*(longlong *)(param_1 + 8) - *(longlong *)(param_1 + 4));
      }
      if (iVar6 == 0) {
        return 0;
      }
      if ((*param_1 != 0) &&
         (uVar4 = FUN_18001f370((longlong)param_1,iVar5 + param_2,iVar6), (int)uVar4 != 0)) {
        return 1;
      }
      lVar3 = *(longlong *)(param_1 + 4);
      iVar5 = iVar5 + iVar6;
      if ((*(longlong *)(param_1 + 8) - lVar3 == (longlong)iVar6) && ((char)param_1[10] == '\0')) {
        param_1[1] = 0;
        param_1[2] = 0;
        lVar3 = 0;
        param_1[6] = 1;
      }
      else {
        lVar3 = lVar3 + iVar6;
      }
      *(longlong *)(param_1 + 4) = lVar3;
    } while (iVar5 < param_3);
  }
  return 0;
}

