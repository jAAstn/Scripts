// rea decompile_all
// name: FUN_180003630
// address: 0x180003630
// body: available
// range: 0x180003630-0x18000378e inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180003630(uint *param_1,char *param_2,undefined1 *param_3)

{
  undefined8 *puVar1;
  short sVar2;
  uint uVar3;
  uint uVar4;
  int iVar5;
  ulonglong uVar6;
  longlong lVar7;
  ushort uVar8;
  undefined8 *_Size;
  undefined8 *puVar9;
  undefined8 *puVar10;
  
  uVar3 = *param_1;
  _Size = (undefined8 *)(ulonglong)uVar3;
  puVar9 = (undefined8 *)param_3;
  uVar4 = FUN_180009340(param_2,(longlong)_Size);
  puVar1 = (undefined8 *)(*(longlong *)(param_1 + 4) + (ulonglong)(param_1[3] & uVar4) * 8);
  for (puVar10 = *(undefined8 **)(*(longlong *)(param_1 + 4) + (ulonglong)(param_1[3] & uVar4) * 8);
      puVar10 != (undefined8 *)0x0; puVar10 = (undefined8 *)*puVar10) {
    if (((*(uint *)(puVar10 + 1) == uVar4) && (uVar3 != 0)) &&
       (puVar9 = _Size, iVar5 = memcmp(puVar10 + 2,param_2,(size_t)_Size), iVar5 == 0)) {
      *param_3 = 1;
      return puVar9;
    }
  }
  lVar7 = *(longlong *)(param_1 + 8);
  *param_3 = 0;
  if (lVar7 == 0) {
    uVar8 = 0;
    if (*(ushort *)((longlong)param_1 + 0x3a) != 0) {
      puVar9 = *(undefined8 **)(param_1 + 6);
      do {
        lVar7 = puVar9[uVar8];
        if ((lVar7 != 0) && (*(short *)(lVar7 + 4) != 0)) {
          *(longlong *)(param_1 + 8) = lVar7;
          break;
        }
        uVar8 = uVar8 + 1;
      } while (uVar8 < *(ushort *)((longlong)param_1 + 0x3a));
    }
    if (*(longlong *)(param_1 + 8) == 0) {
      uVar6 = FUN_180003790((longlong)param_1,0);
      if ((char)uVar6 == '\0') {
        return puVar9;
      }
      lVar7 = *(longlong *)(param_1 + 8);
      if (lVar7 == 0) {
        return puVar9;
      }
    }
  }
  puVar10 = *(undefined8 **)(lVar7 + 8);
  if (puVar10 == (undefined8 *)0x0) {
    puVar10 = (undefined8 *)
              ((ulonglong)param_1[1] * (ulonglong)*(ushort *)(lVar7 + 6) + 0x10 + lVar7);
    *(ushort *)((longlong)puVar10 + 0xc) = *(ushort *)(lVar7 + 6);
    *(short *)(lVar7 + 6) = *(short *)(lVar7 + 6) + 1;
  }
  else {
    *(undefined8 *)(lVar7 + 8) = *puVar10;
  }
  *(uint *)(puVar10 + 1) = uVar4;
  *puVar10 = *puVar1;
  *puVar1 = puVar10;
  *(short *)(lVar7 + 4) = *(short *)(lVar7 + 4) + -1;
  sVar2 = *(short *)(lVar7 + 4);
  param_1[0xc] = param_1[0xc] + 1;
  if ((sVar2 == 0) && (*(longlong *)(param_1 + 8) == lVar7)) {
    param_1[8] = 0;
    param_1[9] = 0;
  }
  return puVar10;
}

