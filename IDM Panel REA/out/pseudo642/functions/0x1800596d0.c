// rea decompile_all
// name: FUN_1800596d0
// address: 0x1800596d0
// body: available
// range: 0x1800596d0-0x180059908 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_1800596d0(longlong *param_1)

{
  longlong *plVar1;
  byte bVar2;
  longlong *plVar3;
  longlong *plVar4;
  longlong lVar5;
  void *pvVar6;
  void *_Dst;
  int iVar7;
  uint uVar8;
  uint uVar9;
  uint *puVar10;
  
  lVar5 = DAT_180084840;
  plVar1 = (longlong *)(DAT_180084840 + 0x2088);
  iVar7 = *(int *)(DAT_180084840 + 0x2098) * 0x11 + *(int *)(DAT_180084840 + 0x20a8);
  *param_1 = (longlong)&DAT_1800847c4;
  param_1[1] = 0;
  *(undefined2 *)(param_1 + 2) = 0;
  if ((0 < iVar7) && (uVar8 = iVar7 + 1, uVar8 != 0)) {
    FUN_180005e30(param_1,uVar8);
  }
  plVar3 = (longlong *)*plVar1;
  if (plVar3 != plVar1) {
    do {
      if (plVar3 == (longlong *)0x0) break;
      if (((*(char *)((longlong)plVar3 + 0x65) != '\0') &&
          (*(char *)((longlong)plVar3 + 0x1a) != '\0')) &&
         (*(char *)((longlong)plVar3 + 100) == '\x06')) {
        if (((int)param_1[1] != 0) &&
           ((uVar8 = (int)param_1[1] + 2, uVar8 <= *(uint *)((longlong)param_1 + 0xc) ||
            (uVar8 = FUN_180005e30(param_1,uVar8), uVar8 != 0)))) {
          *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x7c;
          *(int *)(param_1 + 1) = (int)param_1[1] + 1;
          *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0;
        }
        FUN_1800077a0(param_1,(uint)*(ushort *)((longlong)plVar3 + 0x66));
        uVar8 = (int)param_1[1] + 2;
        if ((uVar8 <= *(uint *)((longlong)param_1 + 0xc)) ||
           (uVar8 = FUN_180005e30(param_1,uVar8), uVar8 != 0)) {
          *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0x3a;
          *(int *)(param_1 + 1) = (int)param_1[1] + 1;
          *(undefined1 *)((ulonglong)*(uint *)(param_1 + 1) + *param_1) = 0;
        }
        bVar2 = *(byte *)((longlong)plVar3 + 0x6d);
        if ((bVar2 != 0) &&
           ((uVar8 = (int)param_1[1] + 1 + (uint)bVar2, uVar8 <= *(uint *)((longlong)param_1 + 0xc)
            || (uVar8 = FUN_180005e30(param_1,uVar8), uVar8 != 0)))) {
          pvVar6 = (void *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
          *(uint *)(param_1 + 1) = *(uint *)(param_1 + 1) + (uint)bVar2;
          *(undefined1 *)((ulonglong)bVar2 + (longlong)pvVar6) = 0;
          memcpy(pvVar6,(void *)((longlong)plVar3 + 0x6e),(ulonglong)bVar2);
        }
      }
      plVar4 = (longlong *)*plVar3;
      plVar1 = plVar3 + 2;
      plVar3 = plVar4;
    } while (plVar4 != (longlong *)*plVar1);
  }
  puVar10 = (uint *)(param_1 + 1);
  if (*(int *)(lVar5 + 0x20a8) != 0) {
    if ((*puVar10 != 0) &&
       ((uVar8 = *puVar10 + 2, uVar8 <= *(uint *)((longlong)param_1 + 0xc) ||
        (uVar8 = FUN_180005e30(param_1,uVar8), uVar8 != 0)))) {
      *(undefined1 *)((ulonglong)*puVar10 + *param_1) = 0x7c;
      *puVar10 = *puVar10 + 1;
      *(undefined1 *)((ulonglong)*puVar10 + *param_1) = 0;
    }
    uVar8 = *(uint *)(lVar5 + 0x20a8);
    pvVar6 = *(void **)(lVar5 + 0x20a0);
    if (0 < (int)uVar8) {
      uVar9 = uVar8 * 3;
      if (((int)*(char *)(lVar5 + 0x20b0) << 8 | (int)(char)param_1[2]) != 0x102) {
        uVar9 = uVar8;
      }
      uVar9 = *(uint *)(param_1 + 1) + 1 + uVar9;
      if ((uVar9 <= *(uint *)((longlong)param_1 + 0xc)) ||
         (uVar9 = FUN_180005e30(param_1,uVar9), uVar9 != 0)) {
        uVar9 = *(uint *)(param_1 + 1);
        _Dst = (void *)(*param_1 + (ulonglong)uVar9);
        *(uint *)(param_1 + 1) = uVar9 + uVar8;
        *(undefined1 *)((ulonglong)uVar8 + (longlong)_Dst) = 0;
        memcpy(_Dst,pvVar6,(ulonglong)uVar8);
      }
    }
  }
  return param_1;
}

