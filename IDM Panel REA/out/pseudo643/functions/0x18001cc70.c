// rea decompile_all
// name: FUN_18001cc70
// address: 0x18001cc70
// body: available
// range: 0x18001cc70-0x18001d1b3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18001cc70(longlong param_1,longlong *param_2)

{
  uint *puVar1;
  char cVar2;
  bool bVar3;
  int iVar4;
  uint uVar5;
  longlong *plVar6;
  ulonglong *puVar7;
  undefined8 *_Dst;
  undefined8 *_Dst_00;
  ulonglong uVar8;
  longlong lVar9;
  undefined8 *puVar10;
  ulonglong uVar11;
  HWND hWnd;
  HWND pHVar12;
  longlong lVar13;
  longlong lVar14;
  uint *puVar15;
  longlong local_res8;
  undefined4 local_res10 [2];
  undefined4 local_res18 [2];
  undefined4 local_res20 [2];
  undefined8 *local_178;
  undefined8 local_170;
  undefined1 local_168;
  undefined1 local_167;
  undefined8 local_160;
  longlong local_158;
  undefined8 *local_150;
  undefined8 local_148;
  undefined1 local_140;
  undefined1 local_13f;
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
  plVar6 = (longlong *)(**(code **)(*param_2 + 0x38))(param_2);
  puVar7 = (ulonglong *)FUN_18000c650((uint *)&local_158,plVar6,'\0');
  lVar14 = *plVar6;
  lVar13 = 0;
  local_13f = 1;
  uVar8 = *puVar7;
  local_140 = (undefined1)plVar6[2];
  iVar4 = (int)(uVar8 >> 0x20);
  if (iVar4 < 1) {
LAB_18001cd08:
    _Dst = &DAT_180089844;
    local_150 = &DAT_180089844;
    local_148 = 0;
  }
  else {
    local_148._4_4_ = iVar4 + 0x10;
    _Dst = malloc((ulonglong)local_148._4_4_);
    if (_Dst == (undefined8 *)0x0) goto LAB_18001cd08;
    local_148 = CONCAT44(local_148._4_4_,iVar4);
    *(undefined1 *)((longlong)_Dst + (uVar8 >> 0x20)) = 0;
    local_150 = _Dst;
    memcpy(_Dst,(void *)((uVar8 & 0xffffffff) + lVar14),uVar8 >> 0x20);
  }
  plVar6 = (longlong *)(**(code **)(*param_2 + 0x40))(param_2);
  puVar7 = (ulonglong *)FUN_18000c650(local_78,plVar6,'\0');
  local_167 = 1;
  uVar8 = *puVar7;
  local_158 = *plVar6;
  local_168 = (undefined1)plVar6[2];
  iVar4 = (int)(uVar8 >> 0x20);
  if (iVar4 < 1) {
LAB_18001cd86:
    _Dst_00 = &DAT_180089844;
    local_170 = 0;
    local_178 = &DAT_180089844;
  }
  else {
    local_170._4_4_ = iVar4 + 0x10;
    _Dst_00 = malloc((ulonglong)local_170._4_4_);
    if (_Dst_00 == (undefined8 *)0x0) goto LAB_18001cd86;
    local_170 = CONCAT44(local_170._4_4_,iVar4);
    *(undefined1 *)((longlong)_Dst_00 + (uVar8 >> 0x20)) = 0;
    local_178 = _Dst_00;
    memcpy(_Dst_00,(void *)((uVar8 & 0xffffffff) + local_158),uVar8 >> 0x20);
  }
  lVar14 = local_res8;
  uVar8 = FUN_18000f460((ulonglong *)&local_150,(longlong *)(local_res8 + 0x1270));
  if (((char)uVar8 == '\0') &&
     (uVar8 = FUN_18000f460((ulonglong *)&local_178,(longlong *)(lVar14 + 0x1270)),
     (char)uVar8 == '\0')) {
    cVar2 = (**(code **)(*param_2 + 0x68))(param_2);
    if (cVar2 != '\0') {
      plVar6 = (longlong *)(**(code **)(*param_2 + 0x58))(param_2);
      lVar9 = FUN_1800015f8(plVar6,0,0x1800881f0,0x180088218,0);
      if (lVar9 != 0) {
        uVar8 = (**(code **)(*param_2 + 0x50))(param_2);
        if (((uVar8 & 1) != 0) && ((*(uint *)(lVar9 + 0x30) & 0x400) != 0)) {
          puVar10 = (undefined8 *)(**(code **)(*param_2 + 0x38))(param_2);
          iVar4 = FUN_1800446d0(puVar10);
          if ((*(uint *)(lVar9 + 0x34) >> (iVar4 - 1U & 0x1f) & 1) != 0) goto LAB_18001d176;
        }
        uVar11 = FUN_180041fd0(lVar9,param_2);
        uVar8 = uVar11 & 0xff;
        if ((char)uVar11 != '\0') goto LAB_18001d179;
      }
    }
    uVar5 = (**(code **)(*param_2 + 0x48))(param_2);
    uVar8 = (ulonglong)uVar5;
    FUN_180048e30((longlong *)&local_178,uVar5);
    uVar8 = FUN_180007e40(&local_178,uVar8);
    puVar10 = local_178;
    if ((uVar8 >> 0x1f & 1) == 0) {
      iVar4 = (int)uVar8 + 8;
      lVar9 = FUN_18000f9d0((byte *)((longlong)local_178 + (longlong)iVar4 * 2),(int *)&local_res8,
                            (int)local_170 - iVar4);
      if ((int)lVar9 != 0) {
        uVar5 = (DWORD)local_res8;
      }
    }
    if (puVar10 != &DAT_180089844) {
      free((void *)((longlong)puVar10 + -4));
    }
    hWnd = FUN_180048040(uVar5);
    uVar8 = 0;
    if (hWnd != (HWND)0x0) {
      iVar4 = GetClassNameW(hWnd,&local_70,0xf);
      lVar9 = lVar13;
      if (iVar4 != 0) {
        do {
          if ((local_6e[lVar9 + -1] != L"AOL Child"[lVar9]) ||
             (local_6e[lVar9] != L"AOL Child"[lVar9 + 1])) goto LAB_18001cf3e;
          lVar9 = lVar9 + 2;
        } while (lVar9 != 10);
        pHVar12 = FindWindowExW(hWnd,(HWND)0x0,L"__oxFrame.class__",(LPCWSTR)0x0);
        if (pHVar12 != (HWND)0x0) {
          hWnd = pHVar12;
        }
      }
LAB_18001cf3e:
      bVar3 = FUN_1800381c0();
      if (bVar3) {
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
        local_160 = 0;
        local_res18[0] = 0;
        local_res20[0] = 0xc;
        cVar2 = (**(code **)(*param_2 + 0x10))
                          (param_2,&local_138,local_res10,&local_160,local_res18,local_res20);
        if (cVar2 != '\0') {
          lVar13 = (*DAT_180089900)(lVar14,local_res20[0],0,hWnd,0,0,0,local_res18[0],local_138,
                                    uStack_130,local_128,uStack_120,local_118,uStack_110,local_108,
                                    uStack_100,local_f8,uStack_f0,local_e8,uStack_e0,0,local_160,
                                    local_d8,uStack_d0,local_c8,uStack_c0,local_b8,uStack_b0,
                                    local_a8,uStack_a0,local_98,uStack_90,local_88,uStack_80,
                                    local_res10[0]);
        }
        puVar15 = local_78;
        lVar14 = 0x18;
        uVar8 = (ulonglong)(-(lVar13 != 0) & 2);
        do {
          puVar1 = puVar15 + -2;
          puVar15 = puVar15 + -2;
          SysFreeString(*(BSTR *)puVar1);
          lVar14 = lVar14 + -1;
        } while (lVar14 != 0);
      }
      else {
        uVar8 = 0;
      }
    }
  }
  else {
LAB_18001d176:
    uVar8 = 1;
  }
LAB_18001d179:
  if (_Dst_00 != &DAT_180089844) {
    free(_Dst_00);
  }
  if (_Dst != &DAT_180089844) {
    free(_Dst);
  }
  return uVar8;
}

