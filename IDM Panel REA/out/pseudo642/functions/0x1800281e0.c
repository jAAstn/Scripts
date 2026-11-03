// rea decompile_all
// name: FUN_1800281e0
// address: 0x1800281e0
// body: available
// range: 0x1800281e0-0x180028661 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_1800281e0(longlong param_1,longlong *param_2,int param_3,int param_4)

{
  longlong *plVar1;
  int *piVar2;
  longlong lVar3;
  longlong lVar4;
  void *_Src;
  byte bVar5;
  int iVar6;
  uint uVar7;
  longlong *plVar8;
  longlong *plVar9;
  longlong *plVar10;
  uint uVar11;
  longlong lVar12;
  longlong *plVar13;
  uint uVar14;
  longlong *plVar15;
  int iVar16;
  char *_Str1;
  longlong lVar17;
  longlong *_MaxCount;
  int local_res18;
  undefined4 local_98;
  char *local_80;
  undefined8 local_78;
  undefined2 local_70;
  undefined2 *local_68 [5];
  
  plVar15 = (longlong *)0x0;
  lVar3 = *(longlong *)(*(longlong *)(param_1 + 0x20) + 0x18);
  if ((param_3 < 1) || (*(char *)(param_1 + 0x2e) != '\0')) {
    lVar17 = 0;
  }
  else {
    lVar12 = (longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8);
    lVar17 = *(longlong *)(lVar12 + 0xf0 + param_1);
    if ((lVar17 == 0) || (*(char *)(lVar17 + 0x2e) == '\0')) {
      lVar17 = *(longlong *)(lVar12 + 0xe8 + param_1);
    }
  }
  plVar8 = plVar15;
  if (param_2 != (longlong *)0x0) {
    plVar8 = *(longlong **)((longlong)*(int *)(*param_2 + 8) + 0xe0 + (longlong)param_2);
  }
  local_80 = (char *)&DAT_1800847c4;
  _Str1 = (char *)&DAT_1800847c4;
  local_98 = 0;
  local_78 = 0;
  local_70 = 0;
  local_res18 = param_3;
  if ((param_3 == 0) && (plVar8 != (longlong *)0x0)) {
    local_res18 = *(int *)((longlong)plVar8 + 0x34);
  }
  lVar12 = param_1;
  plVar9 = (longlong *)FUN_180049f10(*(longlong *)(param_1 + 0x20),param_1,0xf);
  _MaxCount = plVar15;
LAB_1800282bb:
  uVar14 = (uint)plVar15;
  if (plVar9 == (longlong *)0x0) {
    if ((lVar17 == 0) ||
       (plVar9 = (longlong *)FUN_180049f10(*(longlong *)(lVar17 + 0x20),lVar17,0xf),
       plVar9 == (longlong *)0x0)) {
      if (_Str1 != (char *)&DAT_1800847c4) {
        free(_Str1);
      }
      return plVar15;
    }
    lVar17 = 0;
  }
  plVar13 = plVar15;
  if (((plVar9 != plVar8) && (*(int *)((longlong)plVar9 + 0x44) == 0)) &&
     ((local_res18 < 1 ||
      ((*(int *)((longlong)plVar9 + 0x34) == 0 || (local_res18 == *(int *)((longlong)plVar9 + 0x34))
       ))))) {
    iVar6 = param_4;
    if (param_4 == 0) {
      iVar16 = (int)plVar9[7];
      if ((iVar16 != 0) &&
         (lVar4 = *(longlong *)
                   ((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8) + 0x68 + lVar12),
         lVar4 != 0)) {
        plVar10 = FUN_180037190((longlong *)(lVar4 + 0x178),iVar16);
        iVar6 = 0;
        if (plVar10 == (longlong *)0x0) goto LAB_180028350;
      }
    }
    else {
LAB_180028350:
      iVar16 = iVar6;
      *(int *)(plVar9 + 7) = iVar16;
    }
    if ((short)plVar9[8] != 0) goto LAB_180028623;
    if ((iVar16 == 0) && ((int)plVar9[0x12] != 0)) {
      if (((int)_MaxCount == (int)plVar9[0x12]) &&
         (iVar6 = strncmp(_Str1,(char *)plVar9[0x11],(size_t)_MaxCount), iVar6 == 0)) {
        *(undefined4 *)(plVar9 + 7) = local_98;
      }
      else {
        plVar13 = *(longlong **)(plVar9[5] + 0x60);
        if (plVar13 != (longlong *)0x0) {
          (**(code **)(*plVar13 + 0x30))(plVar13,local_68,plVar9 + 0x11);
          lVar12 = FUN_180049f60(*(longlong *)(param_1 + 0x20),
                                 *(int *)((longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8) +
                                          0x44 + param_1),(longlong *)local_68,
                                 *(int *)((longlong)*(int *)(*(longlong *)(plVar9[5] + 0x18) + 8) +
                                          0x70 + plVar9[5]),0x10);
          local_98 = 0;
          if (lVar12 != 0) {
            local_98 = *(undefined4 *)(lVar12 + 0x38);
          }
          *(undefined4 *)(plVar9 + 7) = local_98;
          uVar11 = *(uint *)(plVar9 + 0x12);
          _MaxCount = (longlong *)(ulonglong)uVar11;
          _Src = (void *)plVar9[0x11];
          local_70 = CONCAT11(local_70._1_1_,(char)plVar9[0x13]);
          if ((int)uVar11 < 1) {
LAB_180028460:
            _MaxCount = (longlong *)0x0;
            local_78 = local_78 & 0xffffffff00000000;
            *_Str1 = '\0';
          }
          else {
            if ((local_78._4_4_ < uVar11 + 1) &&
               (uVar7 = FUN_180005e30(&local_80,uVar11 + 1), _Str1 = local_80, uVar7 == 0))
            goto LAB_180028460;
            local_78 = CONCAT44(local_78._4_4_,uVar11);
            *(char *)((longlong)_MaxCount + (longlong)_Str1) = '\0';
            memcpy(_Str1,_Src,(size_t)_MaxCount);
          }
          if (local_68[0] != &DAT_1800847c4) {
            free(local_68[0]);
          }
        }
      }
    }
    lVar12 = FUN_1800495d0(*(longlong *)(plVar9[5] + 0x20),*(int *)((longlong)plVar9 + 0x44));
    if (lVar12 == 0) {
      plVar13 = (longlong *)0x0;
    }
    else {
      plVar13 = (longlong *)((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8) + 0x18 + lVar12);
    }
    lVar12 = FUN_1800015f8(plVar13,(int)plVar13 - (int)lVar12,0x180083178,0x1800831a0,0);
    if (lVar12 == 0) {
      plVar10 = malloc(0x28);
      if (plVar10 != (longlong *)0x0) {
        plVar10[1] = (longlong)&DAT_1800740b8;
        *(undefined4 *)(plVar10 + 4) = 1;
        *plVar10 = (longlong)RequestedLink::vftable;
        plVar10[2] = (longlong)plVar9;
        plVar10[3] = (longlong)param_2;
        if (param_2 != (longlong *)0x0) {
          piVar2 = (int *)((longlong)param_2 +
                          (longlong)
                          *(int *)(*(longlong *)
                                    ((longlong)param_2 + (longlong)*(int *)(*param_2 + 8) + 8) + 4)
                          + 8 + (longlong)*(int *)(*param_2 + 8));
          *piVar2 = *piVar2 + 1;
        }
        piVar2 = (int *)((longlong)*(int *)(*(longlong *)(plVar10[2] + 8) + 4) + 8 + plVar10[2]);
        *piVar2 = *piVar2 + 1;
        bVar5 = FUN_18001c500(lVar3,plVar10);
        goto LAB_1800285ac;
      }
      bVar5 = FUN_18001c500(lVar3,(longlong *)0x0);
      plVar13 = (longlong *)(ulonglong)(uVar14 + 1);
      lVar12 = param_1;
      if (bVar5 == 0) {
        plVar13 = plVar15;
      }
      goto LAB_180028623;
    }
    if (plVar9 == (longlong *)0x0) {
      bVar5 = FUN_18001c500(lVar3,(longlong *)0x0);
      uVar11 = uVar14 + 1;
      if (bVar5 == 0) {
        uVar11 = uVar14;
      }
      plVar15 = (longlong *)(ulonglong)uVar11;
      lVar12 = param_1;
      plVar9 = FUN_180028ae0(0);
      goto LAB_1800282bb;
    }
    piVar2 = (int *)((longlong)*(int *)(plVar9[1] + 4) + 8 + (longlong)plVar9);
    *piVar2 = *piVar2 + 1;
    bVar5 = FUN_18001c500(lVar3,plVar9);
    plVar10 = plVar9;
LAB_1800285ac:
    plVar1 = plVar10 + 1;
    plVar13 = (longlong *)(ulonglong)(uVar14 + 1);
    if (bVar5 == 0) {
      plVar13 = plVar15;
    }
    plVar15 = plVar13;
    piVar2 = (int *)((longlong)*(int *)(*plVar1 + 4) + (longlong)plVar1);
    *piVar2 = *piVar2 + -1;
    plVar13 = plVar15;
    lVar12 = param_1;
    if (*piVar2 != 0) goto LAB_180028623;
    if (plVar1 == (longlong *)0x0) {
      plVar10 = (longlong *)0x0;
    }
    if (plVar10 != (longlong *)0x0) {
      (**(code **)*plVar10)(plVar10,1);
      plVar9 = FUN_180028ae0((longlong)plVar9);
      goto LAB_1800282bb;
    }
  }
LAB_180028623:
  plVar15 = plVar13;
  plVar9 = FUN_180028ae0((longlong)plVar9);
  goto LAB_1800282bb;
}

