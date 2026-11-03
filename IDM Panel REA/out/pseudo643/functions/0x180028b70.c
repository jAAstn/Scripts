// rea decompile_all
// name: FUN_180028b70
// address: 0x180028b70
// body: available
// range: 0x180028b70-0x180028fc6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong * FUN_180028b70(longlong param_1,longlong *param_2,int param_3,int param_4)

{
  longlong *plVar1;
  int *piVar2;
  longlong lVar3;
  void *_Src;
  char cVar4;
  int iVar5;
  uint uVar6;
  longlong *plVar7;
  longlong *plVar8;
  longlong *plVar9;
  uint uVar11;
  longlong lVar12;
  longlong *plVar13;
  uint uVar14;
  longlong *plVar15;
  longlong *_MaxCount;
  int iVar16;
  char *_Str1;
  longlong lVar17;
  int local_res18;
  undefined4 uStack0000000000000028;
  char *local_80;
  undefined8 local_78;
  undefined2 local_70;
  undefined8 *local_68 [5];
  ulonglong uVar10;
  
  _MaxCount = (longlong *)0x0;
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
  plVar7 = _MaxCount;
  if (param_2 != (longlong *)0x0) {
    plVar7 = *(longlong **)((longlong)*(int *)(*param_2 + 8) + 0xe0 + (longlong)param_2);
  }
  local_80 = (char *)&DAT_180089844;
  _Str1 = (char *)&DAT_180089844;
  uStack0000000000000028 = 0;
  local_78 = 0;
  local_70 = 0;
  local_res18 = param_3;
  if ((param_3 == 0) && (plVar7 != (longlong *)0x0)) {
    local_res18 = *(int *)((longlong)plVar7 + 0x34);
  }
  lVar12 = param_1;
  plVar8 = (longlong *)FUN_18004b9f0(*(longlong *)(param_1 + 0x20),param_1,0xf);
  plVar15 = _MaxCount;
  do {
    uVar14 = (uint)plVar15;
    if (plVar8 == (longlong *)0x0) {
      if ((lVar17 == 0) ||
         (plVar8 = (longlong *)FUN_18004b9f0(*(longlong *)(lVar17 + 0x20),lVar17,0xf),
         plVar8 == (longlong *)0x0)) {
        if (_Str1 != (char *)&DAT_180089844) {
          free(_Str1);
        }
        return plVar15;
      }
      lVar17 = 0;
    }
    plVar13 = plVar15;
    if (((plVar8 != plVar7) && (*(int *)((longlong)plVar8 + 0x44) == 0)) &&
       ((local_res18 < 1 ||
        ((*(int *)((longlong)plVar8 + 0x34) == 0 ||
         (local_res18 == *(int *)((longlong)plVar8 + 0x34))))))) {
      iVar5 = param_4;
      if (param_4 == 0) {
        iVar16 = (int)plVar8[7];
        if (iVar16 != 0) {
          plVar9 = FUN_1800380e0((longlong *)
                                 (*(longlong *)
                                   ((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8) + 0x68 +
                                   lVar12) + 0x40),iVar16);
          iVar5 = 0;
          if (plVar9 == (longlong *)0x0) goto LAB_180028cde;
        }
      }
      else {
LAB_180028cde:
        iVar16 = iVar5;
        *(int *)(plVar8 + 7) = iVar16;
      }
      if ((short)plVar8[8] == 0) {
        if ((iVar16 == 0) && ((int)plVar8[0x12] != 0)) {
          if (((int)_MaxCount == (int)plVar8[0x12]) &&
             (iVar5 = strncmp(_Str1,(char *)plVar8[0x11],(size_t)_MaxCount), iVar5 == 0)) {
            *(undefined4 *)(plVar8 + 7) = uStack0000000000000028;
          }
          else {
            plVar13 = *(longlong **)(plVar8[5] + 0x60);
            if (plVar13 != (longlong *)0x0) {
              (**(code **)(*plVar13 + 0x30))(plVar13,local_68,plVar8 + 0x11);
              lVar12 = FUN_18004ba40(*(longlong *)(param_1 + 0x20),
                                     *(int *)((longlong)*(int *)(*(longlong *)(param_1 + 0x18) + 8)
                                              + 0x44 + param_1),(longlong *)local_68,
                                     *(int *)((longlong)
                                              *(int *)(*(longlong *)(plVar8[5] + 0x18) + 8) + 0x70 +
                                             plVar8[5]),0x10);
              uStack0000000000000028 = 0;
              if (lVar12 != 0) {
                uStack0000000000000028 = *(undefined4 *)(lVar12 + 0x38);
              }
              *(undefined4 *)(plVar8 + 7) = uStack0000000000000028;
              uVar11 = *(uint *)(plVar8 + 0x12);
              _MaxCount = (longlong *)(ulonglong)uVar11;
              _Src = (void *)plVar8[0x11];
              local_70 = CONCAT11(local_70._1_1_,(char)plVar8[0x13]);
              if ((int)uVar11 < 1) {
LAB_180028df4:
                _MaxCount = (longlong *)0x0;
                local_78 = local_78 & 0xffffffff00000000;
                *_Str1 = '\0';
              }
              else {
                if ((local_78._4_4_ < uVar11 + 1) &&
                   (uVar6 = FUN_180006060(&local_80,uVar11 + 1), _Str1 = local_80, uVar6 == 0))
                goto LAB_180028df4;
                local_78 = CONCAT44(local_78._4_4_,uVar11);
                *(char *)((longlong)_MaxCount + (longlong)_Str1) = '\0';
                memcpy(_Str1,_Src,(size_t)_MaxCount);
              }
              if (local_68[0] != &DAT_180089844) {
                free(local_68[0]);
              }
            }
          }
        }
        lVar12 = FUN_18004b0b0(*(longlong *)(plVar8[5] + 0x20),*(int *)((longlong)plVar8 + 0x44));
        if (lVar12 == 0) {
          plVar13 = (longlong *)0x0;
        }
        else {
          plVar13 = (longlong *)
                    ((longlong)*(int *)(*(longlong *)(lVar12 + 0x18) + 8) + 0x18 + lVar12);
        }
        lVar12 = FUN_1800015f8(plVar13,(int)plVar13 - (int)lVar12,0x180088178,0x1800881a0,0);
        if (lVar12 == 0) {
          plVar9 = malloc(0x28);
          if (plVar9 != (longlong *)0x0) {
            plVar9[1] = (longlong)&DAT_180078428;
            *(undefined4 *)(plVar9 + 4) = 1;
            *plVar9 = (longlong)RequestedLink::vftable;
            plVar9[2] = (longlong)plVar8;
            plVar9[3] = (longlong)param_2;
            if (param_2 != (longlong *)0x0) {
              piVar2 = (int *)((longlong)param_2 +
                              (longlong)
                              *(int *)(*(longlong *)
                                        ((longlong)param_2 + (longlong)*(int *)(*param_2 + 8) + 8) +
                                      4) + 8 + (longlong)*(int *)(*param_2 + 8));
              *piVar2 = *piVar2 + 1;
            }
            piVar2 = (int *)((longlong)*(int *)(*(longlong *)(plVar9[2] + 8) + 4) + 8 + plVar9[2]);
            *piVar2 = *piVar2 + 1;
            uVar10 = FUN_18001cc70(lVar3,plVar9);
            cVar4 = (char)uVar10;
            goto LAB_180028f29;
          }
          uVar10 = FUN_18001cc70(lVar3,(longlong *)0x0);
          plVar13 = (longlong *)(ulonglong)(uVar14 + 1);
          lVar12 = param_1;
          if ((char)uVar10 == '\0') {
            plVar13 = plVar15;
          }
        }
        else if (plVar8 == (longlong *)0x0) {
          uVar10 = FUN_18001cc70(lVar3,(longlong *)0x0);
          uVar11 = uVar14 + 1;
          if ((char)uVar10 == '\0') {
            uVar11 = uVar14;
          }
          plVar13 = (longlong *)(ulonglong)uVar11;
          lVar12 = param_1;
        }
        else {
          piVar2 = (int *)((longlong)*(int *)(plVar8[1] + 4) + 8 + (longlong)plVar8);
          *piVar2 = *piVar2 + 1;
          uVar10 = FUN_18001cc70(lVar3,plVar8);
          cVar4 = (char)uVar10;
          plVar9 = plVar8;
LAB_180028f29:
          plVar1 = plVar9 + 1;
          plVar13 = (longlong *)(ulonglong)(uVar14 + 1);
          if (cVar4 == '\0') {
            plVar13 = plVar15;
          }
          piVar2 = (int *)((longlong)*(int *)(*plVar1 + 4) + (longlong)plVar1);
          *piVar2 = *piVar2 + -1;
          lVar12 = param_1;
          if (*piVar2 == 0) {
            if (plVar1 == (longlong *)0x0) {
              plVar9 = (longlong *)0x0;
            }
            if (plVar9 != (longlong *)0x0) {
              (**(code **)*plVar9)(plVar9,1);
            }
          }
        }
      }
    }
    plVar8 = FUN_180029440((longlong)plVar8,0xf);
    plVar15 = plVar13;
  } while( true );
}

