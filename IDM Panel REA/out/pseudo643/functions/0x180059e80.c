// rea decompile_all
// name: FUN_180059e80
// address: 0x180059e80
// body: available
// range: 0x180059e80-0x18005a1d7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

longlong * FUN_180059e80(longlong *param_1,longlong *param_2,uint *param_3)

{
  longlong lVar1;
  bool bVar2;
  bool bVar3;
  uint uVar4;
  undefined8 uVar5;
  undefined8 *puVar6;
  size_t sVar7;
  longlong lVar8;
  void *pvVar9;
  uint uVar10;
  uint uVar11;
  uint uVar12;
  char *_Str;
  int iVar13;
  ulonglong uVar14;
  char cVar15;
  uint uVar16;
  undefined8 *puVar17;
  undefined4 local_res10 [2];
  uint *local_res18;
  ulonglong local_res20;
  uint *local_78;
  longlong lStack_70;
  uint local_68;
  uint local_64;
  uint auStack_60 [8];
  
  iVar13 = 0;
  lStack_70 = 0;
  local_res18 = param_3;
  local_78 = param_3;
  FUN_18005a2a0((longlong *)&local_78);
  bVar2 = FUN_18005a3c0(-1);
  lVar8 = lStack_70;
  bVar3 = FUN_18005a3c0(lStack_70);
  while (bVar3 != bVar2) {
    iVar13 = iVar13 + *(int *)(lVar8 + 0x20);
    FUN_18005a2a0((longlong *)&local_78);
    lVar8 = lStack_70;
    bVar3 = FUN_18005a3c0(lStack_70);
  }
  iVar13 = (int)param_2[1] + iVar13;
  param_1[1] = 0;
  *(undefined2 *)(param_1 + 2) = 0;
  *param_1 = (longlong)&DAT_180089844;
  if ((0 < iVar13) && (uVar10 = iVar13 + 1, uVar10 != 0)) {
    FUN_180006060(param_1,uVar10);
  }
  local_res10[0] = 0;
  uVar14 = 0;
  local_68 = 0;
  local_64 = *(uint *)(param_2 + 1);
  uVar5 = FUN_180067b20(&DAT_180089948,(char *)*param_2,3,(int *)&local_68,4);
  _DAT_180089968 = (int)uVar5;
  do {
    if (_DAT_180089968 != 0) {
      _Str = (char *)(uVar14 + *param_2);
      if (_Str != (char *)0x0) {
        sVar7 = strlen(_Str);
        iVar13 = (int)sVar7;
        if ((0 < iVar13) &&
           ((uVar10 = *(uint *)(param_1 + 1) + 1 + iVar13,
            uVar10 <= *(uint *)((longlong)param_1 + 0xc) ||
            (uVar10 = FUN_180006060(param_1,uVar10), uVar10 != 0)))) {
          uVar10 = *(uint *)(param_1 + 1);
          pvVar9 = (void *)(*param_1 + (ulonglong)uVar10);
          *(uint *)(param_1 + 1) = uVar10 + iVar13;
          *(undefined1 *)((sVar7 & 0xffffffff) + (longlong)pvVar9) = 0;
          memcpy(pvVar9,_Str,sVar7 & 0xffffffff);
        }
      }
      return param_1;
    }
    uVar16 = local_68 - (int)uVar14;
    lVar8 = *param_2;
    local_res20 = (ulonglong)(auStack_60[2] >> 0x1f);
    uVar10 = auStack_60[(local_res20 ^ 1) * 2];
    uVar12 = auStack_60[(local_res20 ^ 1) * 2 + 1];
    if (0 < (int)uVar16) {
      uVar4 = *(uint *)(param_1 + 1);
      uVar11 = uVar4 + 1 + uVar16;
      if (*(uint *)((longlong)param_1 + 0xc) < uVar11) {
        uVar4 = FUN_180006060(param_1,uVar11);
        if (uVar4 == 0) goto LAB_180059fe1;
        uVar4 = *(uint *)(param_1 + 1);
      }
      lVar1 = *param_1;
      *(uint *)(param_1 + 1) = uVar4 + uVar16;
      *(undefined1 *)((ulonglong)uVar16 + (longlong)(lVar1 + (ulonglong)uVar4)) = 0;
      memcpy((void *)(lVar1 + (ulonglong)uVar4),(void *)(uVar14 + lVar8),(ulonglong)uVar16);
    }
LAB_180059fe1:
    if (uVar12 - uVar10 == 3) {
      strncpy((char *)local_res10,(char *)((ulonglong)uVar10 + *param_2),3);
      puVar6 = FUN_1800035b0(local_res18,(char *)local_res10);
      puVar17 = puVar6 + 3;
      if (puVar6 == (undefined8 *)0x0) {
        puVar17 = (undefined8 *)0x0;
      }
      if (puVar17 != (undefined8 *)0x0) {
        cVar15 = (char)local_res20;
        if (cVar15 == '\0') {
          uVar14 = (ulonglong)local_68;
          lVar8 = *param_2;
          uVar10 = (auStack_60[2] - local_68) - 4;
          if ((0 < (int)uVar10) &&
             ((uVar12 = (int)param_1[1] + 1 + uVar10, uVar12 <= *(uint *)((longlong)param_1 + 0xc)
              || (uVar12 = FUN_180006060(param_1,uVar12), uVar12 != 0)))) {
            pvVar9 = (void *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
            *(uint *)(param_1 + 1) = *(uint *)(param_1 + 1) + uVar10;
            *(undefined1 *)((ulonglong)uVar10 + (longlong)pvVar9) = 0;
            memcpy(pvVar9,(void *)(uVar14 + lVar8 + 2),(ulonglong)uVar10);
          }
          cVar15 = (char)local_res20;
        }
        local_78 = (uint *)*puVar17;
        lStack_70 = puVar17[1];
        uVar14 = puVar17[1];
        iVar13 = (int)uVar14;
        if (0 < iVar13) {
          uVar10 = *(uint *)(param_1 + 1);
          uVar12 = uVar10 + 1 + iVar13;
          if (*(uint *)((longlong)param_1 + 0xc) < uVar12) {
            uVar10 = FUN_180006060(param_1,uVar12);
            if (uVar10 == 0) goto LAB_18005a0cc;
            uVar10 = *(uint *)(param_1 + 1);
          }
          lVar8 = *param_1;
          uVar14 = uVar14 & 0xffffffff;
          *(uint *)(param_1 + 1) = uVar10 + iVar13;
          *(undefined1 *)(uVar14 + (longlong)(lVar8 + (ulonglong)uVar10)) = 0;
          memcpy((void *)(lVar8 + (ulonglong)uVar10),local_78,uVar14);
        }
LAB_18005a0cc:
        if (cVar15 == '\0') {
          uVar14 = (ulonglong)auStack_60[3];
          lVar8 = *param_2;
          uVar10 = (local_64 - auStack_60[3]) - 3;
          if ((0 < (int)uVar10) &&
             ((uVar12 = (int)param_1[1] + 1 + uVar10, uVar12 <= *(uint *)((longlong)param_1 + 0xc)
              || (uVar12 = FUN_180006060(param_1,uVar12), uVar12 != 0)))) {
            pvVar9 = (void *)(*param_1 + (ulonglong)*(uint *)(param_1 + 1));
            *(uint *)(param_1 + 1) = *(uint *)(param_1 + 1) + uVar10;
            *(undefined1 *)((ulonglong)uVar10 + (longlong)pvVar9) = 0;
            memcpy(pvVar9,(void *)(uVar14 + lVar8 + 1),(ulonglong)uVar10);
          }
        }
      }
    }
    uVar14 = (ulonglong)local_64;
    local_68 = local_64;
    local_64 = *(uint *)(param_2 + 1);
    uVar5 = FUN_180067b20(&DAT_180089948,(char *)*param_2,3,(int *)&local_68,4);
    _DAT_180089968 = (int)uVar5;
  } while( true );
}

