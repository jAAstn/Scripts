// rea decompile_all
// name: FUN_1800037c0
// address: 0x1800037c0
// body: available
// range: 0x1800037c0-0x180003951 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800037c0(longlong param_1,uint param_2)

{
  longlong *plVar1;
  undefined8 *puVar2;
  size_t _Size;
  ushort uVar3;
  longlong lVar4;
  ushort uVar5;
  void *_Dst;
  undefined8 *puVar6;
  ulonglong uVar7;
  uint uVar8;
  uint uVar9;
  short sVar10;
  longlong *plVar11;
  ushort uVar12;
  
  uVar8 = 0x1f;
  if (param_2 != 0) {
    for (; param_2 >> uVar8 == 0; uVar8 = uVar8 - 1) {
    }
  }
  uVar9 = 0;
  if (param_2 != 0) {
    for (; (param_2 >> uVar9 & 1) == 0; uVar9 = uVar9 + 1) {
    }
  }
  puVar6 = (undefined8 *)(ulonglong)uVar9;
  if (uVar8 != uVar9) {
    uVar8 = uVar8 + 1;
  }
  uVar9 = 1 << ((byte)uVar8 & 0x1f);
  if ((*(uint *)(param_1 + 0x28) < uVar9) || (*(uint *)(param_1 + 0x34) < param_2)) {
    _Size = (ulonglong)uVar9 * 8;
    uVar5 = (short)((uVar9 - *(int *)(param_1 + 0x34)) / (param_2 - *(int *)(param_1 + 0x30))) + 1 +
            *(short *)(param_1 + 0x38);
    _Dst = malloc(_Size + (ulonglong)uVar5 * 8);
    if (_Dst == (void *)0x0) {
      return 0;
    }
    memset(_Dst,0,_Size);
    plVar11 = *(longlong **)(param_1 + 0x18);
    uVar3 = *(ushort *)(param_1 + 0x3a);
    uVar12 = 0;
    *(void **)(param_1 + 0x18) = (void *)(_Size + (longlong)_Dst);
    *(ushort *)(param_1 + 0x3a) = uVar5;
    plVar1 = plVar11 + uVar3;
    for (; plVar11 < plVar1; plVar11 = plVar11 + 1) {
      if ((ushort *)*plVar11 != (ushort *)0x0) {
        *(ushort *)*plVar11 = uVar12;
        uVar7 = (ulonglong)uVar12;
        uVar12 = uVar12 + 1;
        *(longlong *)(*(longlong *)(param_1 + 0x18) + uVar7 * 8) = *plVar11;
      }
    }
    plVar1 = (longlong *)
             (*(longlong *)(param_1 + 0x18) + (ulonglong)*(ushort *)(param_1 + 0x38) * 8);
    memset(plVar1,0,((ulonglong)*(ushort *)(param_1 + 0x3a) - (ulonglong)*(ushort *)(param_1 + 0x38)
                    ) * 8);
    if (*(undefined **)(param_1 + 0x10) != &DAT_1800847b8) {
      free(*(undefined **)(param_1 + 0x10));
    }
    plVar11 = *(longlong **)(param_1 + 0x18);
    puVar6 = (undefined8 *)(ulonglong)(uVar9 - 1);
    *(void **)(param_1 + 0x10) = _Dst;
    *(uint *)(param_1 + 0x28) = uVar9;
    *(byte *)(param_1 + 8) = (byte)uVar8;
    *(uint *)(param_1 + 0xc) = uVar9 - 1;
    for (; plVar11 < plVar1; plVar11 = plVar11 + 1) {
      lVar4 = *plVar11;
      if (lVar4 != 0) {
        puVar6 = (undefined8 *)(lVar4 + 0x10);
        sVar10 = *(short *)(lVar4 + 6);
        while (sVar10 != 0) {
          sVar10 = sVar10 + -1;
          if (*(uint *)(puVar6 + 1) != 0) {
            puVar2 = (undefined8 *)
                     (*(longlong *)(param_1 + 0x10) +
                     (ulonglong)(*(uint *)(puVar6 + 1) & *(uint *)(param_1 + 0xc)) * 8);
            *puVar6 = *puVar2;
            *puVar2 = puVar6;
          }
          puVar6 = (undefined8 *)((longlong)puVar6 + (ulonglong)*(uint *)(param_1 + 4));
        }
      }
    }
  }
  return CONCAT71((int7)((ulonglong)puVar6 >> 8),1);
}

