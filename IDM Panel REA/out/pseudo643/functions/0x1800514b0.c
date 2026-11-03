// rea decompile_all
// name: FUN_1800514b0
// address: 0x1800514b0
// body: available
// range: 0x1800514b0-0x180051902 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_1800514b0(undefined8 *param_1,longlong *param_2)

{
  int *piVar1;
  longlong lVar2;
  ulonglong uVar3;
  byte *pbVar4;
  uint uVar5;
  int iVar6;
  uint uVar7;
  ulonglong *puVar8;
  longlong *plVar9;
  char *_Str1;
  uint uVar10;
  uint uVar11;
  char *_Src;
  bool bVar12;
  uint local_res10 [2];
  int local_res18 [2];
  char *local_88;
  undefined8 local_80;
  undefined2 local_78;
  char *local_70;
  uint local_68;
  uint uStack_64;
  undefined1 local_60;
  undefined1 local_5f;
  byte *local_58;
  undefined8 local_50;
  undefined2 local_48;
  
  local_5f = 1;
  uVar10 = 0;
  local_70 = (char *)&DAT_180089844;
  _Str1 = (char *)&DAT_180089844;
  local_68 = 0;
  uStack_64 = 0;
  local_88 = (char *)&DAT_180089844;
  local_80 = 0;
  local_58 = (byte *)&DAT_180089844;
  uVar11 = 1;
  local_50 = 0;
  local_78 = 0x100;
  local_48 = 0x100;
  while( true ) {
    puVar8 = (ulonglong *)FUN_180006f60(param_2,(int *)local_res10,uVar11,'\0');
    lVar2 = *param_2;
    uVar3 = *puVar8;
    local_60 = (undefined1)param_2[2];
    uVar7 = (uint)(uVar3 >> 0x20);
    if (((int)uVar7 < 1) ||
       ((uVar10 < uVar7 + 1 &&
        (uVar5 = FUN_180006060(&local_70,uVar7 + 1), _Str1 = local_70, uVar10 = uStack_64,
        uVar5 == 0)))) break;
    _Str1[uVar3 >> 0x20] = '\0';
    local_68 = uVar7;
    memcpy(_Str1,(void *)((uVar3 & 0xffffffff) + lVar2),uVar3 >> 0x20);
    if (((10 < uVar7) && (iVar6 = _strnicmp(_Str1,"flashvars=\"",0xb), iVar6 == 0)) &&
       (_Str1[uVar7 - 1] == '\"')) {
      lVar2 = *(longlong *)(param_1[2] + 0x20);
      piVar1 = (int *)(lVar2 + 0x20);
      *piVar1 = *piVar1 + 1;
      local_res10[0] = *(uint *)(lVar2 + 0x20);
      FUN_180007100((longlong *)&local_70,0,0xb);
      uVar10 = local_68 - 1;
      if (uVar10 < local_68) {
        local_70[uVar10] = '\0';
        local_68 = uVar10;
      }
      FUN_18000f1d0((longlong *)&local_70);
      _Str1 = local_70;
      uVar10 = 0;
      goto LAB_180051600;
    }
    uVar11 = uVar11 + 1;
  }
  *_Str1 = '\0';
LAB_1800518b5:
  if (local_58 != (byte *)&DAT_180089844) {
    free(local_58);
  }
  if (local_88 != (char *)&DAT_180089844) {
    free(local_88);
  }
  if (_Str1 != (char *)&DAT_180089844) {
    free(_Str1);
  }
  return;
LAB_180051600:
  puVar8 = (ulonglong *)FUN_180006f60(&local_70,local_res18,uVar10,'&');
  uVar3 = *puVar8;
  local_78 = CONCAT11(local_78._1_1_,local_60);
  iVar6 = (int)(uVar3 >> 0x20);
  if (iVar6 < 1) goto LAB_180051893;
  if ((local_80._4_4_ < iVar6 + 1U) && (uVar11 = FUN_180006060(&local_88,iVar6 + 1U), uVar11 == 0))
  goto LAB_180051893;
  local_80 = CONCAT44(local_80._4_4_,iVar6);
  local_88[uVar3 >> 0x20] = '\0';
  memcpy(local_88,_Str1 + (uVar3 & 0xffffffff),uVar3 >> 0x20);
  uVar11 = (uint)local_80;
  if (0xb < (uint)local_80) {
    iVar6 = _strnicmp(local_88,"fmt_url_map=",0xc);
    if (iVar6 == 0) {
      FUN_180007100((longlong *)&local_88,0,0xc);
      FUN_18000e980(&local_88,'\0');
      uVar10 = local_res10[0];
      uVar11 = 0;
      goto LAB_180051740;
    }
    uVar11 = (uint)local_80;
  }
  bVar12 = DAT_18008b031 == '\b';
  uVar7 = 0x1a;
  if (bVar12) {
    uVar7 = 0x18;
  }
  if (uVar7 <= uVar11) {
    iVar6 = _strnicmp(local_88,&DAT_18008b018,(ulonglong)uVar7);
    if (iVar6 == 0) {
      if ((bVar12) && (uVar7 != uVar11)) {
        uVar11 = 0xff;
        if ((byte)(((&DAT_18008b018)[uVar7] | 0x20) + 0x9f) < 0x1a) {
          uVar11 = 0xdf;
        }
        if ((uVar11 & (int)(char)(local_88[uVar7] ^ (&DAT_18008b018)[uVar7])) != 0)
        goto LAB_18005170c;
      }
      if (local_88[0x1a] == '=') {
        FUN_180007100((longlong *)&local_88,0,0x1b);
        FUN_18000e980(&local_88,'\0');
        uVar10 = local_res10[0];
        FUN_180056750(param_1,(longlong *)&local_88,&PTR_DAT_180088028,local_res10[0],0);
        FUN_180058950((longlong)param_1,uVar10);
        goto LAB_1800518b5;
      }
    }
  }
LAB_18005170c:
  uVar10 = uVar10 + 1;
  goto LAB_180051600;
LAB_180051893:
  local_80 = local_80 & 0xffffffff00000000;
  *local_88 = '\0';
  FUN_180058950((longlong)param_1,local_res10[0]);
  goto LAB_1800518b5;
LAB_180051740:
  puVar8 = (ulonglong *)FUN_180006f60(&local_88,local_res18,uVar11,',');
  uVar3 = *puVar8;
  _Src = local_88 + (uVar3 & 0xffffffff);
  local_48 = CONCAT11(local_48._1_1_,(undefined1)local_78);
  iVar6 = (int)(uVar3 >> 0x20);
  if (iVar6 < 1) goto LAB_180051833;
  if ((local_50._4_4_ < iVar6 + 1U) && (uVar7 = FUN_180006060(&local_58,iVar6 + 1U), uVar7 == 0))
  goto LAB_180051833;
  local_50 = CONCAT44(local_50._4_4_,iVar6);
  local_58[uVar3 >> 0x20] = 0;
  memcpy(local_58,_Src,uVar3 >> 0x20);
  pbVar4 = local_58;
  uVar7 = (uint)local_50;
  uVar5 = FUN_18000f940(local_58,(int *)local_res10,(uint)local_50);
  if (((uVar5 != 0) && (uVar5 < uVar7)) && (pbVar4[uVar5] == 0x7c)) {
    FUN_180007100((longlong *)&local_58,0,uVar5 + 1);
    plVar9 = FUN_180057e40(param_1,(undefined8 **)&local_58,&PTR_DAT_180088028,uVar10,local_res10[0]
                           ,0,'\0',0,0,'\0','\0',0,0,0);
    if (plVar9 != (longlong *)0x0) {
      *(short *)((longlong)param_1 + 0x2c) = *(short *)((longlong)param_1 + 0x2c) + 1;
    }
  }
  uVar11 = uVar11 + 1;
  goto LAB_180051740;
LAB_180051833:
  local_50 = local_50 & 0xffffffff00000000;
  *local_58 = 0;
  FUN_180058950((longlong)param_1,uVar10);
  goto LAB_1800518b5;
}

