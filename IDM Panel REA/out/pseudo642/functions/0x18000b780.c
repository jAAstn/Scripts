// rea decompile_all
// name: FUN_18000b780
// address: 0x18000b780
// body: available
// range: 0x18000b780-0x18000bcc2 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18000b780(longlong *param_1,longlong *param_2,char param_3,uint param_4,int param_5,
                       byte *param_6)

{
  undefined1 *puVar1;
  undefined1 *puVar2;
  int iVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  ulonglong uVar8;
  undefined4 extraout_var_01;
  undefined4 extraout_var_02;
  undefined4 extraout_var_03;
  undefined4 extraout_var_04;
  undefined8 uVar9;
  byte bVar10;
  uint uVar11;
  ulonglong uVar12;
  ulonglong uVar13;
  byte bVar14;
  ulonglong local_res8;
  ulonglong local_res10;
  uint local_res20 [2];
  undefined1 *local_288 [2];
  undefined **local_278;
  undefined1 *local_270;
  undefined8 local_268;
  undefined1 local_260 [264];
  undefined **local_158;
  undefined1 *local_150;
  undefined8 local_148;
  undefined1 local_140 [264];
  
  local_res20[0] = param_4;
  if (*(uint *)(param_1 + 1) == *(uint *)(param_2 + 1)) {
    iVar3 = strncmp((char *)*param_1,(char *)*param_2,(ulonglong)*(uint *)(param_1 + 1));
    if (iVar3 == 0) {
      return CONCAT71((int7)(CONCAT44(extraout_var,iVar3) >> 8),1);
    }
  }
  uVar4 = FUN_180006aa0(param_1,0x3a,0,0xffffffff,'\0');
  uVar5 = FUN_180006aa0(param_2,0x3a,0,0xffffffff,'\0');
  uVar8 = CONCAT44(extraout_var_00,uVar5);
  uVar12 = (ulonglong)uVar5;
  if (((int)uVar4 < 2) || ((int)uVar5 < 2)) goto LAB_18000bc94;
  if (uVar4 != uVar5) {
    if (param_3 == '\0') goto LAB_18000bc94;
    uVar6 = -(uVar4 - uVar5);
    if ((int)uVar6 < 0) {
      uVar6 = uVar4 - uVar5;
    }
    uVar8 = (ulonglong)uVar6;
    if (1 < (int)uVar6) goto LAB_18000bc94;
    if (uVar5 < uVar4) {
      bVar14 = *(byte *)(uVar12 + *param_1);
    }
    else {
      bVar14 = *(byte *)((ulonglong)uVar4 + *param_2);
    }
    uVar8 = (ulonglong)(bVar14 + 0x20);
    bVar10 = (byte)(bVar14 + 0x20);
    if (0x19 < (byte)(bVar14 + 0xbf)) {
      bVar10 = bVar14;
    }
    if (bVar10 != 0x73) goto LAB_18000bc94;
  }
  if (uVar4 < uVar5) {
    uVar12 = (ulonglong)uVar4;
  }
  iVar3 = _strnicmp((char *)*param_1,(char *)*param_2,uVar12);
  uVar8 = CONCAT44(extraout_var_01,iVar3);
  if (iVar3 != 0) {
LAB_18000bc94:
    return uVar8 & 0xffffffffffffff00;
  }
  uVar8 = (ulonglong)(uVar4 + 4);
  if (*(uint *)(param_1 + 1) < uVar4 + 4) goto LAB_18000bc94;
  uVar8 = (ulonglong)(uVar4 + 1);
  if (*(char *)(uVar8 + *param_1) != '/') goto LAB_18000bc94;
  uVar8 = (ulonglong)(uVar4 + 2);
  uVar4 = uVar4 + 3;
  if ((*(char *)(uVar8 + *param_1) != '/') ||
     (uVar8 = (ulonglong)(uVar5 + 4), *(uint *)(param_2 + 1) < uVar5 + 4)) goto LAB_18000bc94;
  uVar8 = (ulonglong)(uVar5 + 1);
  if (*(char *)(uVar8 + *param_2) != '/') goto LAB_18000bc94;
  uVar8 = (ulonglong)(uVar5 + 2);
  uVar5 = uVar5 + 3;
  if (*(char *)(uVar8 + *param_2) != '/') goto LAB_18000bc94;
  uVar6 = FUN_180006aa0(param_1,0x2f,uVar4,0xffffffff,'\0');
  uVar7 = FUN_180006aa0(param_2,0x2f,uVar5,0xffffffff,'\0');
  if ((int)uVar6 < 0) {
    uVar6 = *(uint *)(param_1 + 1);
  }
  if ((int)uVar7 < 0) {
    uVar7 = *(uint *)(param_2 + 1);
  }
  uVar8 = (ulonglong)(uVar7 - uVar5);
  if (((uVar6 - uVar4 != uVar7 - uVar5) || (*(uint *)(param_1 + 1) < uVar4)) ||
     (*(uint *)(param_2 + 1) < uVar5)) goto LAB_18000bc94;
  iVar3 = _strnicmp((char *)((longlong)(int)uVar4 + *param_1),
                    (char *)((longlong)(int)uVar5 + *param_2),(ulonglong)(uVar6 - uVar4));
  uVar8 = CONCAT44(extraout_var_02,iVar3);
  if (iVar3 != 0) goto LAB_18000bc94;
  uVar4 = FUN_180006aa0(param_1,0x3f,uVar6,0xffffffff,'\0');
  uVar5 = FUN_180006aa0(param_2,0x3f,uVar7,0xffffffff,'\0');
  if (((param_5 == 0) && (param_6 == (byte *)0x0)) &&
     (uVar8 = (ulonglong)(uVar4 >> 0x1f) ^ 1, (byte)uVar8 != (byte)((byte)(uVar5 >> 0x1f) ^ 1)))
  goto LAB_18000bc94;
  if ((int)uVar4 < 0) {
    uVar4 = *(uint *)(param_1 + 1);
  }
  if ((int)uVar5 < 0) {
    uVar5 = *(uint *)(param_2 + 1);
  }
  uVar11 = uVar4 - uVar6;
  local_res20[0] = uVar5 - uVar7;
  uVar8 = (ulonglong)local_res20[0];
  local_res8 = CONCAT44(local_res8._4_4_,uVar11);
  if (((uVar11 != local_res20[0]) || (*(uint *)(param_1 + 1) < uVar6)) ||
     (*(uint *)(param_2 + 1) < uVar7)) goto LAB_18000bc94;
  iVar3 = strncmp((char *)((longlong)(int)uVar6 + *param_1),
                  (char *)((longlong)(int)uVar7 + *param_2),(ulonglong)uVar11);
  uVar8 = CONCAT44(extraout_var_03,iVar3);
  if (iVar3 != 0) goto LAB_18000bc94;
  if ((param_5 == 0) && (param_6 == (byte *)0x0)) {
    if (*(uint *)(param_1 + 1) < uVar4) {
      return 0xffffff00;
    }
    if (*(uint *)(param_2 + 1) < uVar5) {
      return 0;
    }
    iVar3 = strncmp((char *)((longlong)(int)uVar4 + *param_1),
                    (char *)((longlong)(int)uVar5 + *param_2),0xffffffff);
    return CONCAT71((int7)(CONCAT44(extraout_var_04,iVar3) >> 8),iVar3 == 0);
  }
  local_148 = 0x100;
  local_150 = local_140;
  local_158 = AutoBuffer<256>::vftable;
  local_270 = local_260;
  local_278 = AutoBuffer<256>::vftable;
  local_268 = 0x100;
  uVar9 = FUN_18000bcd0(param_1,param_6,(ulonglong)uVar4,(longlong *)&local_158,(uint *)&local_res10
                        ,(int *)&local_res8);
  if (((char)uVar9 != '\0') &&
     (uVar9 = FUN_18000bcd0(param_2,param_6,(ulonglong)uVar5,(longlong *)&local_278,
                            (uint *)local_288,(int *)local_res20), puVar2 = local_270,
     puVar1 = local_288[0], (char)uVar9 != '\0')) {
    uVar8 = local_res10 & 0xffffffff;
    if (((int)local_res10 == (int)local_288[0]) && ((uint)local_res8 == local_res20[0])) {
      local_288[0] = local_150;
      local_res8 = 0;
      local_res10 = uVar8;
      if (uVar8 != 0) {
        uVar12 = (ulonglong)puVar1 & 0xffffffff;
        do {
          uVar13 = 0;
          uVar4 = *(uint *)(local_288[0] + local_res8 * 8);
          uVar5 = *(uint *)(local_288[0] + local_res8 * 8 + 4);
          if (uVar12 != 0) {
            do {
              if (uVar5 == *(uint *)(puVar2 + uVar13 * 8 + 4)) {
                uVar6 = *(uint *)(puVar2 + uVar13 * 8);
                if (((uVar4 <= *(uint *)(param_1 + 1)) && (uVar6 <= *(uint *)(param_2 + 1))) &&
                   (iVar3 = strncmp((char *)((longlong)(int)uVar4 + *param_1),
                                    (char *)((longlong)(int)uVar6 + *param_2),(ulonglong)uVar5),
                   uVar8 = local_res10, iVar3 == 0)) goto LAB_18000bc0e;
              }
              uVar13 = uVar13 + 1;
              uVar8 = local_res10;
            } while (uVar13 < uVar12);
          }
          if (uVar13 == uVar12) goto LAB_18000bc38;
LAB_18000bc0e:
          local_res8 = local_res8 + 1;
        } while (local_res8 < uVar8);
      }
      uVar8 = 1;
      goto LAB_18000bc3f;
    }
  }
LAB_18000bc38:
  uVar8 = 0;
LAB_18000bc3f:
  local_278 = MemBuffer::vftable;
  if (local_270 == local_260) {
    local_270 = (undefined1 *)0x0;
  }
  if (local_270 != (undefined1 *)0x0) {
    free(local_270);
  }
  local_158 = MemBuffer::vftable;
  if (local_150 == local_140) {
    local_150 = (undefined1 *)0x0;
  }
  if (local_150 == (undefined1 *)0x0) {
    return uVar8;
  }
  free(local_150);
  return uVar8;
}

