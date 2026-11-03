// rea decompile_all
// name: FUN_18005e600
// address: 0x18005e600
// body: available
// range: 0x18005e600-0x18005e90c inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18005e600(ulonglong *param_1,longlong *param_2)

{
  ulonglong *puVar1;
  char *pcVar2;
  char *pcVar3;
  bool bVar4;
  char cVar5;
  char cVar6;
  int iVar7;
  undefined8 uVar8;
  undefined *puVar9;
  byte *pbVar10;
  uint uVar11;
  byte bVar12;
  byte *pbVar13;
  ulonglong *puVar14;
  
  pbVar13 = (byte *)param_1[1];
  pbVar10 = (byte *)*param_1;
  bVar4 = false;
  if (pbVar10 < pbVar13) {
    bVar12 = *pbVar10;
    if (bVar12 == 0x2d) {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 0xb;
      }
      *param_1 = (ulonglong)&DAT_180084228;
      param_1[1] = (ulonglong)&DAT_180084228;
      return;
    }
    if (bVar12 == 0x5b) {
      if (pbVar13 <= pbVar10 + 1) goto LAB_18005e85b;
      bVar12 = pbVar10[1];
    }
    else {
      if (bVar12 != 0x5c) goto LAB_18005e85b;
      if (pbVar10 + 1 < pbVar13) {
        bVar12 = pbVar10[1];
        bVar4 = true;
      }
      else {
        bVar12 = 0;
        bVar4 = true;
      }
    }
    if (bVar12 == 0x3a) {
      pbVar10 = pbVar10 + 2;
      *param_1 = (ulonglong)pbVar10;
      puVar1 = param_1 + 2;
      if (pbVar13 <= pbVar10) {
        if ((int)*puVar1 == 0) {
          *(int *)puVar1 = 7;
        }
        *param_1 = (ulonglong)&DAT_180084228;
        pbVar10 = &DAT_180084228;
        param_1[1] = (ulonglong)&DAT_180084228;
      }
      if ((*pbVar10 == 0x2d) || (*pbVar10 == 0x5d)) {
        if ((int)*puVar1 == 0) {
          *(int *)puVar1 = 4;
        }
        *param_1 = (ulonglong)&DAT_180084228;
        param_1[1] = (ulonglong)&DAT_180084228;
      }
      puVar14 = param_1 + 2;
      FUN_18005e220((longlong *)param_1,param_2,'\0');
      pcVar3 = (char *)*param_1;
      if (pcVar3 < (char *)param_1[1]) {
        if (((pcVar3 + 1 < (char *)param_1[1]) && (*pcVar3 == ':')) && (pcVar3[1] == ']')) {
          *param_1 = (ulonglong)(pcVar3 + 2);
          return;
        }
      }
      else {
        if ((int)*puVar1 == 0) {
          *(int *)puVar14 = 7;
        }
        *param_1 = (ulonglong)&DAT_180084228;
      }
      if ((int)*puVar14 == 0) {
        *(int *)puVar14 = 4;
      }
      param_1[1] = (ulonglong)&DAT_180084228;
      *param_1 = (ulonglong)&DAT_180084228;
      return;
    }
    if (bVar12 == 0x3d) {
      pbVar10 = pbVar10 + 2;
      *param_1 = (ulonglong)pbVar10;
      puVar1 = param_1 + 2;
      if (pbVar13 <= pbVar10) {
        if ((int)*puVar1 == 0) {
          *(int *)puVar1 = 7;
        }
        *param_1 = (ulonglong)&DAT_180084228;
        pbVar10 = &DAT_180084228;
        param_1[1] = (ulonglong)&DAT_180084228;
      }
      if ((*pbVar10 == 0x2d) || (*pbVar10 == 0x5d)) {
        if ((int)*puVar1 == 0) {
          *(int *)puVar1 = 3;
        }
        *param_1 = (ulonglong)&DAT_180084228;
        param_1[1] = (ulonglong)&DAT_180084228;
      }
      puVar14 = param_1 + 2;
      puVar9 = FUN_18005e410((longlong *)param_1,0x3d);
      pbVar13 = (byte *)(((ulonglong)puVar9 & 0xff) + *param_2);
      *pbVar13 = *pbVar13 | *(byte *)(param_2 + 1);
      *(char *)((longlong)param_2 + 9) = *(char *)((longlong)param_2 + 9) + (char)puVar9;
      pcVar3 = (char *)*param_1;
      if (pcVar3 < (char *)param_1[1]) {
        if (((pcVar3 + 1 < (char *)param_1[1]) && (*pcVar3 == '=')) && (pcVar3[1] == ']')) {
          *param_1 = (ulonglong)(pcVar3 + 2);
          return;
        }
      }
      else {
        if ((int)*puVar1 == 0) {
          *(int *)puVar14 = 7;
        }
        *param_1 = (ulonglong)&DAT_180084228;
      }
      if ((int)*puVar14 == 0) {
        *(int *)puVar14 = 3;
      }
      param_1[1] = (ulonglong)&DAT_180084228;
      *param_1 = (ulonglong)&DAT_180084228;
      return;
    }
    if (((bVar4) && (iVar7 = isalpha((uint)bVar12), iVar7 != 0)) &&
       (uVar8 = FUN_18005e220((longlong *)param_1,param_2,bVar12), (int)uVar8 != 0)) {
      *param_1 = *param_1 + 2;
      return;
    }
  }
LAB_18005e85b:
  puVar9 = FUN_18005e540((longlong *)param_1);
  cVar5 = (char)puVar9;
  uVar11 = (uint)cVar5;
  pcVar3 = (char *)*param_1;
  if (((pcVar3 < (char *)param_1[1]) && (*pcVar3 == '-')) &&
     ((pcVar2 = pcVar3 + 1, pcVar2 < (char *)param_1[1] && (*pcVar2 != ']')))) {
    *param_1 = (ulonglong)pcVar2;
    if (*pcVar2 == '-') {
      *param_1 = (ulonglong)(pcVar3 + 2);
      cVar6 = '-';
    }
    else {
      puVar9 = FUN_18005e540((longlong *)param_1);
      cVar6 = (char)puVar9;
    }
    bVar4 = cVar6 < cVar5;
    cVar5 = cVar6;
    if (bVar4) {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 0xb;
      }
      *param_1 = (ulonglong)&DAT_180084228;
      param_1[1] = (ulonglong)&DAT_180084228;
    }
  }
  for (; (int)uVar11 <= (int)cVar5; uVar11 = uVar11 + 1) {
    pbVar13 = (byte *)(*param_2 + (ulonglong)(uVar11 & 0xff));
    *pbVar13 = *pbVar13 | *(byte *)(param_2 + 1);
    *(char *)((longlong)param_2 + 9) = *(char *)((longlong)param_2 + 9) + (char)uVar11;
  }
  return;
}

