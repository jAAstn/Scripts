// rea decompile_all
// name: FUN_18004f050
// address: 0x18004f050
// body: available
// range: 0x18004f050-0x18004f49a inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18004f050(undefined8 *param_1,longlong *param_2)

{
  int *piVar1;
  longlong lVar2;
  ulonglong uVar3;
  byte *pbVar4;
  uint uVar5;
  int iVar6;
  int iVar7;
  uint uVar8;
  ulonglong *puVar9;
  longlong *plVar10;
  char *_Str1;
  uint uVar11;
  uint uVar12;
  char *_Src;
  bool bVar13;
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
  uVar11 = 0;
  local_70 = (char *)&DAT_1800847c4;
  _Str1 = (char *)&DAT_1800847c4;
  local_68 = 0;
  uStack_64 = 0;
  local_88 = (char *)&DAT_1800847c4;
  local_80 = 0;
  local_58 = (byte *)&DAT_1800847c4;
  uVar12 = 1;
  local_50 = 0;
  local_78 = 0x100;
  local_48 = 0x100;
  while( true ) {
    puVar9 = (ulonglong *)FUN_180006d30(param_2,(int *)local_res10,uVar12,'\0');
    lVar2 = *param_2;
    uVar3 = *puVar9;
    local_60 = (undefined1)param_2[2];
    uVar8 = (uint)(uVar3 >> 0x20);
    if (((int)uVar8 < 1) ||
       ((uVar11 < uVar8 + 1 &&
        (uVar5 = FUN_180005e30(&local_70,uVar8 + 1), _Str1 = local_70, uVar11 = uStack_64,
        uVar5 == 0)))) break;
    _Str1[uVar3 >> 0x20] = '\0';
    local_68 = uVar8;
    memcpy(_Str1,(void *)((uVar3 & 0xffffffff) + lVar2),uVar3 >> 0x20);
    if (((10 < uVar8) && (iVar6 = _strnicmp(_Str1,"flashvars=\"",0xb), iVar6 == 0)) &&
       (_Str1[uVar8 - 1] == '\"')) {
      lVar2 = *(longlong *)(param_1[2] + 0x20);
      piVar1 = (int *)(lVar2 + 0x20);
      *piVar1 = *piVar1 + 1;
      iVar6 = *(int *)(lVar2 + 0x20);
      FUN_180006ed0((longlong *)&local_70,0,0xb);
      uVar11 = local_68 - 1;
      if (uVar11 < local_68) {
        local_70[uVar11] = '\0';
        local_68 = uVar11;
      }
      FUN_18000f4c0((longlong *)&local_70);
      _Str1 = local_70;
      uVar11 = 0;
      goto LAB_18004f1a0;
    }
    uVar12 = uVar12 + 1;
  }
  *_Str1 = '\0';
LAB_18004f44d:
  if (local_58 != (byte *)&DAT_1800847c4) {
    free(local_58);
  }
  if (local_88 != (char *)&DAT_1800847c4) {
    free(local_88);
  }
  if (_Str1 != (char *)&DAT_1800847c4) {
    free(_Str1);
  }
  return;
LAB_18004f1a0:
  puVar9 = (ulonglong *)FUN_180006d30(&local_70,(int *)local_res10,uVar11,'&');
  uVar3 = *puVar9;
  local_78 = CONCAT11(local_78._1_1_,local_60);
  iVar7 = (int)(uVar3 >> 0x20);
  if (iVar7 < 1) goto LAB_18004f42f;
  if ((local_80._4_4_ < iVar7 + 1U) && (uVar12 = FUN_180005e30(&local_88,iVar7 + 1U), uVar12 == 0))
  goto LAB_18004f42f;
  local_80 = CONCAT44(local_80._4_4_,iVar7);
  local_88[uVar3 >> 0x20] = '\0';
  memcpy(local_88,_Str1 + (uVar3 & 0xffffffff),uVar3 >> 0x20);
  if (0xb < (uint)local_80) {
    iVar7 = _strnicmp(local_88,"fmt_url_map=",0xc);
    if (iVar7 == 0) {
      FUN_180006ed0((longlong *)&local_88,0,0xc);
      FUN_18000e860(&local_88,'\0');
      uVar11 = 0;
      goto LAB_18004f2e0;
    }
  }
  bVar13 = DAT_180086e89 == '\b';
  uVar12 = 0x1a;
  if (bVar13) {
    uVar12 = 0x18;
  }
  if (uVar12 <= (uint)local_80) {
    iVar7 = _strnicmp(local_88,&DAT_180086e70,(ulonglong)uVar12);
    if (iVar7 == 0) {
      if ((bVar13) && (uVar12 != (uint)local_80)) {
        uVar8 = 0xff;
        if ((byte)(((&DAT_180086e70)[uVar12] | 0x20) + 0x9f) < 0x1a) {
          uVar8 = 0xdf;
        }
        if ((uVar8 & (int)(char)(local_88[uVar12] ^ (&DAT_180086e70)[uVar12])) != 0)
        goto LAB_18004f2aa;
      }
      if (local_88[0x1a] == '=') {
        FUN_180006ed0((longlong *)&local_88,0,0x1b);
        FUN_18000e860(&local_88,'\0');
        FUN_180053510(param_1,(longlong *)&local_88,&PTR_DAT_180083030,iVar6,0);
        FUN_1800554a0((longlong)param_1,iVar6);
        goto LAB_18004f44d;
      }
    }
  }
LAB_18004f2aa:
  uVar11 = uVar11 + 1;
  goto LAB_18004f1a0;
LAB_18004f42f:
  local_80 = local_80 & 0xffffffff00000000;
  *local_88 = '\0';
  FUN_1800554a0((longlong)param_1,iVar6);
  goto LAB_18004f44d;
LAB_18004f2e0:
  puVar9 = (ulonglong *)FUN_180006d30(&local_88,local_res18,uVar11,',');
  uVar3 = *puVar9;
  _Src = local_88 + (uVar3 & 0xffffffff);
  local_48 = CONCAT11(local_48._1_1_,(undefined1)local_78);
  iVar7 = (int)(uVar3 >> 0x20);
  if (iVar7 < 1) goto LAB_18004f3d3;
  if ((local_50._4_4_ < iVar7 + 1U) && (uVar12 = FUN_180005e30(&local_58,iVar7 + 1U), uVar12 == 0))
  goto LAB_18004f3d3;
  local_50 = CONCAT44(local_50._4_4_,iVar7);
  local_58[uVar3 >> 0x20] = 0;
  memcpy(local_58,_Src,uVar3 >> 0x20);
  pbVar4 = local_58;
  uVar12 = (uint)local_50;
  uVar8 = FUN_18000f840(local_58,(int *)local_res10,(uint)local_50);
  if (((uVar8 != 0) && (uVar8 < uVar12)) && (pbVar4[uVar8] == 0x7c)) {
    FUN_180006ed0((longlong *)&local_58,0,uVar8 + 1);
    plVar10 = FUN_180054a10(param_1,(undefined2 **)&local_58,&PTR_DAT_180083030,iVar6,local_res10[0]
                            ,0,'\0',0,0,'\0','\0',0,0,0);
    if (plVar10 != (longlong *)0x0) {
      *(short *)((longlong)param_1 + 0x26) = *(short *)((longlong)param_1 + 0x26) + 1;
    }
  }
  uVar11 = uVar11 + 1;
  goto LAB_18004f2e0;
LAB_18004f3d3:
  local_50 = local_50 & 0xffffffff00000000;
  *local_58 = 0;
  FUN_1800554a0((longlong)param_1,iVar6);
  goto LAB_18004f44d;
}

