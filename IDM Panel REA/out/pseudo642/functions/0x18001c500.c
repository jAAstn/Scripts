// rea decompile_all
// name: FUN_18001c500
// address: 0x18001c500
// body: available
// range: 0x18001c500-0x18001cac2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


byte FUN_18001c500(longlong param_1,longlong *param_2)

{
  BSTR bstrString;
  char cVar1;
  bool bVar2;
  int iVar3;
  longlong *plVar4;
  ulonglong *puVar5;
  undefined2 *puVar6;
  longlong lVar7;
  undefined8 *puVar8;
  HWND hWnd;
  HWND pHVar9;
  longlong lVar10;
  longlong lVar11;
  undefined2 *_Memory;
  byte bVar12;
  ulonglong uVar13;
  uint uVar14;
  undefined2 *_Memory_00;
  longlong local_res8;
  undefined4 local_res10 [2];
  undefined4 local_res18 [2];
  undefined4 local_res20 [2];
  undefined2 *local_188;
  undefined8 local_180;
  undefined1 local_178;
  undefined1 local_177;
  undefined2 *local_170;
  undefined8 local_168;
  undefined1 local_160;
  undefined1 local_15f;
  ulonglong local_158;
  undefined8 local_150;
  longlong local_148 [2];
  undefined8 local_138;
  undefined8 uStack_130;
  undefined8 local_128;
  undefined8 uStack_120;
  undefined8 local_118;
  undefined8 uStack_110;
  undefined8 local_108;
  undefined8 uStack_100;
  undefined8 local_f8;
  undefined8 uStack_f0;
  undefined8 local_e8;
  undefined8 uStack_e0;
  undefined8 local_d8;
  undefined8 uStack_d0;
  undefined8 local_c8;
  undefined8 uStack_c0;
  undefined8 local_b8;
  undefined8 uStack_b0;
  undefined8 local_a8;
  undefined8 uStack_a0;
  undefined8 local_98;
  undefined8 uStack_90;
  undefined8 local_88;
  undefined8 uStack_80;
  uint local_78 [2];
  WCHAR local_70;
  wchar_t local_6e [23];
  
  local_res8 = param_1;
  plVar4 = (longlong *)(**(code **)(*param_2 + 0x38))(param_2);
  puVar5 = (ulonglong *)FUN_18000c540((uint *)local_148,plVar4,'\0');
  local_160 = (undefined1)plVar4[2];
  lVar10 = 0;
  uVar13 = *puVar5;
  local_158 = *plVar4;
  iVar3 = (int)(uVar13 >> 0x20);
  if (iVar3 < 1) {
LAB_18001c5d4:
    _Memory = &DAT_1800847c4;
    local_15f = 1;
    local_170 = &DAT_1800847c4;
    local_168 = 0;
  }
  else {
    uVar14 = iVar3 + 0x10;
    puVar6 = malloc((ulonglong)uVar14);
    if (puVar6 == (undefined2 *)0x0) goto LAB_18001c5d4;
    *(undefined1 *)((longlong)puVar6 + (uVar13 >> 0x20)) = 0;
    memcpy(puVar6,(void *)((uVar13 & 0xffffffff) + local_158),uVar13 >> 0x20);
    local_15f = 1;
    if (uVar14 == 0) {
      local_168 = 0;
      local_170 = &DAT_1800847c4;
      _Memory = &DAT_1800847c4;
      if (puVar6 != &DAT_1800847c4) {
        free(puVar6);
      }
    }
    else {
      local_168 = CONCAT44(uVar14,iVar3);
      _Memory = puVar6;
      local_170 = puVar6;
    }
  }
  plVar4 = (longlong *)(**(code **)(*param_2 + 0x40))(param_2);
  puVar5 = (ulonglong *)FUN_18000c540(local_78,plVar4,'\0');
  local_178 = (undefined1)plVar4[2];
  local_158 = *puVar5;
  local_148[0] = *plVar4;
  uVar13 = local_158 >> 0x20;
  iVar3 = (int)(local_158 >> 0x20);
  if (iVar3 < 1) {
LAB_18001c68f:
    _Memory_00 = &DAT_1800847c4;
    local_177 = 1;
    local_188 = &DAT_1800847c4;
    local_180 = 0;
  }
  else {
    uVar14 = iVar3 + 0x10;
    puVar6 = malloc((ulonglong)uVar14);
    if (puVar6 == (undefined2 *)0x0) goto LAB_18001c68f;
    *(undefined1 *)((longlong)puVar6 + uVar13) = 0;
    memcpy(puVar6,(void *)((local_158 & 0xffffffff) + local_148[0]),uVar13);
    local_177 = 1;
    if (uVar14 == 0) {
      local_180 = 0;
      local_188 = &DAT_1800847c4;
      _Memory_00 = &DAT_1800847c4;
      if (puVar6 != &DAT_1800847c4) {
        free(puVar6);
      }
    }
    else {
      local_180 = CONCAT44(uVar14,iVar3);
      _Memory_00 = puVar6;
      local_188 = puVar6;
    }
  }
  lVar11 = local_res8;
  uVar13 = FUN_18000f0d0((ulonglong *)&local_170,(longlong *)(local_res8 + 0x1260));
  if (((char)uVar13 != '\0') ||
     (uVar13 = FUN_18000f0d0((ulonglong *)&local_188,(longlong *)(lVar11 + 0x1260)),
     (char)uVar13 != '\0')) {
LAB_18001ca85:
    bVar12 = 1;
    goto LAB_18001ca88;
  }
  cVar1 = (**(code **)(*param_2 + 0x68))(param_2);
  if (cVar1 != '\0') {
    lVar7 = (**(code **)(*param_2 + 0x58))(param_2);
    if (lVar7 == 0) {
      if (*(longlong *)(lVar11 + 0x2e80) == 0) goto LAB_18001c763;
      bVar12 = FUN_18001cad0(lVar11,param_2);
    }
    else {
      uVar13 = (**(code **)(*param_2 + 0x50))(param_2);
      if (((uVar13 & 1) != 0) && ((*(uint *)(lVar7 + 0x28) & 0x400) != 0)) {
        puVar8 = (undefined8 *)(**(code **)(*param_2 + 0x38))(param_2);
        iVar3 = FUN_180042b30(puVar8);
        if ((*(uint *)(lVar7 + 0x2c) >> (iVar3 - 1U & 0x1f) & 1) != 0) goto LAB_18001ca85;
      }
      uVar13 = FUN_180040940(lVar7,param_2);
      bVar12 = (byte)uVar13;
    }
    if (bVar12 != 0) goto LAB_18001ca88;
  }
LAB_18001c763:
  uVar14 = (**(code **)(*param_2 + 0x48))(param_2);
  uVar13 = (ulonglong)uVar14;
  FUN_180047300((longlong *)&local_188,uVar14);
  uVar13 = FUN_180007c10(&local_188,uVar13);
  puVar6 = local_188;
  if ((uVar13 >> 0x1f & 1) == 0) {
    iVar3 = (int)uVar13 + 8;
    lVar7 = FUN_18000f8d0((byte *)(local_188 + iVar3),(int *)&local_res8,(int)local_180 - iVar3);
    if ((int)lVar7 != 0) {
      uVar14 = (DWORD)local_res8;
    }
  }
  if (puVar6 != &DAT_1800847c4) {
    free(puVar6 + -2);
  }
  hWnd = FUN_180046190(uVar14);
  if (hWnd == (HWND)0x0) {
    bVar12 = 0;
  }
  else {
    iVar3 = GetClassNameW(hWnd,&local_70,0xf);
    lVar7 = lVar10;
    if (iVar3 != 0) {
      do {
        if ((local_6e[lVar7 + -1] != L"AOL Child"[lVar7]) ||
           (local_6e[lVar7] != L"AOL Child"[lVar7 + 1])) goto LAB_18001c84e;
        lVar7 = lVar7 + 2;
      } while (lVar7 != 10);
      pHVar9 = FindWindowExW(hWnd,(HWND)0x0,L"__oxFrame.class__",(LPCWSTR)0x0);
      if (pHVar9 != (HWND)0x0) {
        hWnd = pHVar9;
      }
    }
LAB_18001c84e:
    bVar2 = FUN_180037270();
    if (bVar2) {
      local_138 = 0;
      uStack_130 = 0;
      local_128 = 0;
      uStack_120 = 0;
      local_118 = 0;
      uStack_110 = 0;
      local_108 = 0;
      uStack_100 = 0;
      local_f8 = 0;
      uStack_f0 = 0;
      local_e8 = 0;
      uStack_e0 = 0;
      local_d8 = 0;
      uStack_d0 = 0;
      local_c8 = 0;
      uStack_c0 = 0;
      local_b8 = 0;
      uStack_b0 = 0;
      local_a8 = 0;
      uStack_a0 = 0;
      local_98 = 0;
      uStack_90 = 0;
      local_88 = 0;
      uStack_80 = 0;
      local_res10[0] = 0;
      local_150 = 0;
      local_res18[0] = 0;
      local_res20[0] = 0xc;
      cVar1 = (**(code **)(*param_2 + 0x10))
                        (param_2,&local_138,local_res10,&local_150,local_res18,local_res20);
      if (cVar1 != '\0') {
        lVar10 = (*DAT_180084870)(lVar11,local_res20[0],0,hWnd,0,0,0,local_res18[0],local_138,
                                  uStack_130,local_128,uStack_120,local_118,uStack_110,local_108,
                                  uStack_100,local_f8,uStack_f0,local_e8,uStack_e0,0,local_150,
                                  local_d8,uStack_d0,local_c8,uStack_c0,local_b8,uStack_b0,local_a8,
                                  uStack_a0,local_98,uStack_90,local_88,uStack_80,local_res10[0]);
      }
      puVar8 = &uStack_80;
      lVar11 = 0x18;
      bVar12 = -(lVar10 != 0) & 2;
      do {
        bstrString = (BSTR)*puVar8;
        puVar8 = puVar8 + -1;
        SysFreeString(bstrString);
        lVar11 = lVar11 + -1;
      } while (lVar11 != 0);
    }
    else {
      bVar12 = 0;
    }
  }
LAB_18001ca88:
  if (_Memory_00 != &DAT_1800847c4) {
    free(_Memory_00);
  }
  if (_Memory != &DAT_1800847c4) {
    free(_Memory);
  }
  return bVar12;
}

