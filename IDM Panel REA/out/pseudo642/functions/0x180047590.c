// rea decompile_all
// name: FUN_180047590
// address: 0x180047590
// body: available
// range: 0x180047590-0x1800477a8 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180047590(uint param_1)

{
  uint *puVar1;
  BOOL BVar2;
  int iVar3;
  int iVar4;
  uint *_Memory;
  uint *puVar5;
  uint *puVar6;
  uint *puVar7;
  uint *puVar8;
  ulonglong uVar9;
  uint *puVar10;
  uint local_res10 [2];
  DWORD local_58;
  undefined4 local_54;
  uint *local_50;
  undefined **local_48;
  uint *local_40;
  uint *local_38;
  
  puVar8 = (uint *)(ulonglong)param_1;
  if ((DAT_1800848a8 == (code *)0x0) ||
     (BVar2 = ProcessIdToSessionId(param_1,&local_58), BVar2 == 0)) {
    return 0;
  }
  local_48 = MemBuffer::vftable;
  _Memory = malloc(0x40000);
  puVar5 = (uint *)0x0;
  local_38 = (uint *)(ulonglong)(-(uint)(_Memory != (uint *)0x0) & 0x40000);
  while (puVar6 = puVar5, local_40 = _Memory, _Memory != (uint *)0x0) {
    local_54 = SUB84(local_38,0);
    local_50 = _Memory;
    iVar3 = (*DAT_1800848a8)(0x35,&local_58,0x10,local_res10);
    puVar1 = local_38;
    _Memory = local_40;
    if (-1 < iVar3) {
      iVar3 = 0x19;
      uVar9 = (ulonglong)local_res10[0];
      puVar7 = local_40;
      goto LAB_1800476e0;
    }
    if ((iVar3 != -0x3ffffffc) || ((uint *)(ulonglong)local_res10[0] <= local_38)) break;
    puVar6 = (uint *)(ulonglong)(local_res10[0] + 0x8000);
    if (local_38 < puVar6) {
      (*(code *)local_48[1])(&local_48,0);
      _Memory = malloc((size_t)puVar6);
      local_38 = puVar5;
      if (_Memory != (uint *)0x0) {
        local_38 = puVar6;
      }
    }
  }
LAB_18004776b:
  local_48 = MemBuffer::vftable;
  if (_Memory != (uint *)0x0) {
    free(_Memory);
  }
  return (ulonglong)puVar6 & 0xffffffff;
LAB_1800476e0:
  if (*(uint **)(puVar7 + 0x14) == puVar8) {
    puVar10 = puVar6;
    if (puVar5 != (uint *)0x0) {
      if (((puVar7[1] == 0) || (puVar7[0x18] == 0)) ||
         (*(longlong *)(puVar5 + 8) <= *(longlong *)(puVar7 + 8))) goto LAB_18004776b;
      if (((ushort)puVar7[0xe] != (ushort)puVar5[0xe]) ||
         ((puVar10 = puVar8, (ushort)puVar7[0xe] != 0 &&
          (iVar4 = memcmp(*(void **)(puVar7 + 0x10),*(void **)(puVar5 + 0x10),
                          (ulonglong)(ushort)puVar5[0xe]), iVar4 != 0)))) goto LAB_18004776b;
    }
    puVar6 = puVar10;
    if (iVar3 == 0) goto LAB_18004776b;
    puVar8 = *(uint **)(puVar7 + 0x16);
    puVar5 = puVar7;
    puVar7 = _Memory;
    iVar3 = iVar3 + -1;
  }
  else {
    uVar9 = (ulonglong)*puVar7;
    puVar7 = (uint *)((longlong)puVar7 + uVar9);
  }
  if (((int)uVar9 == 0) || ((uint *)((longlong)puVar1 + (longlong)_Memory) < puVar7 + 0x40))
  goto LAB_18004776b;
  goto LAB_1800476e0;
}

