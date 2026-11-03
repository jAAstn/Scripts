// rea decompile_all
// name: FUN_1800499a0
// address: 0x1800499a0
// body: available
// range: 0x1800499a0-0x180049ebe inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 *
FUN_1800499a0(longlong param_1,longlong param_2,undefined2 **param_3,int param_4,undefined2 param_5,
             char param_6,longlong *param_7)

{
  int *piVar1;
  uint uVar2;
  int iVar3;
  int iVar4;
  void *_Dst;
  longlong *plVar5;
  longlong *plVar6;
  char cVar7;
  short sVar8;
  int iVar9;
  uint uVar10;
  ulonglong uVar11;
  undefined8 *puVar12;
  longlong lVar13;
  longlong lVar14;
  undefined8 *puVar15;
  undefined2 *puVar16;
  undefined **ppuVar17;
  short sVar18;
  undefined2 **ppuVar19;
  bool bVar20;
  undefined2 *local_58;
  uint local_50;
  uint local_4c;
  undefined1 local_48;
  undefined1 local_47;
  
  if (*(int *)(param_3 + 1) == 0) {
    return (undefined8 *)0x0;
  }
  local_50 = FUN_180006aa0((longlong *)param_3,0x23,0,0xffffffff,'\0');
  if (((int)local_50 < 1) ||
     (puVar16 = *param_3,
     ((&DAT_18006a4d0)[(ulonglong)*(byte *)((ulonglong)(local_50 + 1) + (longlong)puVar16) * 4] &
     0x1e) == 0)) {
    puVar16 = *param_3;
    local_50 = 0;
  }
  uVar2 = *(uint *)(param_3 + 1);
  if (((int)uVar2 < 0) || (uVar2 <= local_50)) {
    local_50 = uVar2;
  }
  local_48 = *(undefined1 *)(param_3 + 2);
  local_47 = 0;
  if (0 < (int)local_50) {
    local_4c = local_50 + 0x10;
    local_58 = malloc((ulonglong)local_4c);
    if (local_58 != (undefined2 *)0x0) {
      *(undefined1 *)((ulonglong)local_50 + (longlong)local_58) = 0;
      memcpy(local_58,puVar16,(ulonglong)local_50);
      goto LAB_180049aad;
    }
  }
  local_58 = &DAT_1800847c4;
  local_50 = 0;
  local_4c = 0;
LAB_180049aad:
  ppuVar19 = &local_58;
  if (local_50 == 0) {
    ppuVar19 = param_3;
  }
  lVar13 = (longlong)*(int *)(*(longlong *)(param_2 + 0x18) + 8);
  iVar3 = *(int *)(lVar13 + 0x44 + param_2);
  if (*(longlong *)(param_2 + 0x60) == 0) {
    sVar18 = 0;
  }
  else {
    sVar18 = *(short *)(*(longlong *)(param_2 + 0x60) + 10);
  }
  iVar4 = *(int *)(lVar13 + 0x70 + param_2);
  if (iVar4 != 0) {
    ppuVar17 = (undefined **)(param_7 + 3);
    if (param_7 == (longlong *)0x0) {
      ppuVar17 = &PTR_DAT_180083030;
    }
    lVar13 = *(longlong *)(param_1 + 0x30);
    if (lVar13 != param_1 + 0x28) {
      puVar15 = (undefined8 *)(lVar13 + -0x10);
      if (lVar13 == 0) {
        puVar15 = (undefined8 *)0x0;
      }
      while (puVar15 != (undefined8 *)0x0) {
        if (*(char *)(puVar15 + 10) == param_6) {
          lVar13 = puVar15[5];
          lVar14 = (longlong)*(int *)(*(longlong *)(lVar13 + 0x18) + 8);
          if ((*(int *)(lVar14 + 0x44 + lVar13) == iVar3) &&
             (*(int *)(lVar14 + 0x70 + lVar13) == iVar4)) {
            if (*(longlong *)(lVar13 + 0x60) == 0) {
              sVar8 = 0;
            }
            else {
              sVar8 = *(short *)(*(longlong *)(lVar13 + 0x60) + 10);
            }
            if (sVar8 == sVar18) {
              lVar13 = puVar15[0x1d];
              uVar2 = *(uint *)(ppuVar17 + 1);
              if (lVar13 == 0) {
                bVar20 = uVar2 == 0;
              }
              else if ((uVar2 == *(uint *)(lVar13 + 0x20)) &&
                      (iVar9 = strncmp(*ppuVar17,*(char **)(lVar13 + 0x18),(ulonglong)uVar2),
                      iVar9 == 0)) {
                bVar20 = true;
              }
              else {
                bVar20 = false;
              }
              if (bVar20) {
                if (*(int *)((longlong)puVar15 + 0x44) == 0) {
                  if (sVar18 == 0) {
                    uVar11 = FUN_18000b780((longlong *)ppuVar19,puVar15 + 0xb,'\x01',0,0,(byte *)0x0
                                          );
                    cVar7 = (char)uVar11;
                  }
                  else {
                    cVar7 = (**(code **)(**(longlong **)(param_2 + 0x60) + 0x28))
                                      (*(longlong **)(param_2 + 0x60),ppuVar19,puVar15 + 0xb,puVar15
                                      );
                  }
                }
                else if ((*(uint *)(ppuVar19 + 1) == *(uint *)(puVar15 + 0xc)) &&
                        (iVar9 = strncmp((char *)*ppuVar19,(char *)puVar15[0xb],
                                         (ulonglong)*(uint *)(ppuVar19 + 1)), iVar9 == 0)) {
                  cVar7 = '\x01';
                }
                else {
                  cVar7 = '\0';
                }
                if (cVar7 != '\0') {
                  FUN_18001f300((longlong)puVar15,param_2,param_4);
                  uVar2 = *(uint *)(ppuVar19 + 1);
                  puVar16 = *ppuVar19;
                  *(undefined1 *)(puVar15 + 0xd) = *(undefined1 *)(ppuVar19 + 2);
                  if (((int)uVar2 < 1) ||
                     ((*(uint *)((longlong)puVar15 + 100) < uVar2 + 1 &&
                      (uVar10 = FUN_180005e30(puVar15 + 0xb,uVar2 + 1), uVar10 == 0)))) {
                    *(undefined4 *)(puVar15 + 0xc) = 0;
                    *(undefined1 *)puVar15[0xb] = 0;
                  }
                  else {
                    _Dst = (void *)puVar15[0xb];
                    *(uint *)(puVar15 + 0xc) = uVar2;
                    *(undefined1 *)((ulonglong)uVar2 + (longlong)_Dst) = 0;
                    memcpy(_Dst,puVar16,(ulonglong)uVar2);
                  }
                  *(undefined2 *)(puVar15 + 8) = param_5;
                  if (param_7 != (longlong *)0x0) {
                    (**(code **)(*param_7 + 8))(param_7,puVar15[0x1d]);
                    plVar5 = (longlong *)puVar15[0x1d];
                    if (param_7 != plVar5) {
                      if (plVar5 != (longlong *)0x0) {
                        piVar1 = (int *)((longlong)*(int *)(plVar5[1] + 4) + 8 + (longlong)plVar5);
                        *piVar1 = *piVar1 + -1;
                        if (*piVar1 == 0) {
                          (**(code **)*plVar5)(plVar5,1);
                        }
                      }
                      puVar15[0x1d] = param_7;
                      piVar1 = (int *)((longlong)*(int *)(param_7[1] + 4) + 8 + (longlong)param_7);
                      *piVar1 = *piVar1 + 1;
                    }
                  }
                  goto LAB_180049e77;
                }
              }
            }
          }
        }
        lVar13 = puVar15[3];
        if (lVar13 == param_1 + 0x28) break;
        puVar15 = (undefined8 *)(lVar13 + -0x10);
        if (lVar13 == 0) {
          puVar15 = (undefined8 *)0x0;
        }
      }
    }
  }
  if (4999 < *(int *)(param_1 + 0x38)) {
    lVar13 = *(longlong *)(param_1 + 0x28);
    if (lVar13 != param_1 + 0x28) {
      puVar15 = (undefined8 *)(lVar13 + -0x10);
      if (lVar13 == 0) {
        puVar15 = (undefined8 *)0x0;
      }
      do {
        do {
          puVar12 = puVar15;
          if (puVar12 == (undefined8 *)0x0) goto LAB_180049df3;
          lVar13 = puVar12[2];
          if (lVar13 == param_1 + 0x28) {
            puVar15 = (undefined8 *)0x0;
          }
          else {
            puVar15 = (undefined8 *)(lVar13 + -0x10);
            if (lVar13 == 0) {
              puVar15 = (undefined8 *)0x0;
            }
          }
        } while ((*(int *)((longlong)*(int *)(puVar12[1] + 4) + 8 + (longlong)puVar12) != 1) ||
                (puVar12[4] == 0));
        plVar5 = (longlong *)puVar12[3];
        *plVar5 = lVar13;
        *(longlong **)(lVar13 + 8) = plVar5;
        puVar12[4] = 0;
        *(int *)(param_1 + 0x38) = *(int *)(param_1 + 0x38) + -1;
        piVar1 = (int *)((longlong)*(int *)(puVar12[1] + 4) + 8 + (longlong)puVar12);
        *piVar1 = *piVar1 + -1;
      } while ((*piVar1 != 0) || ((**(code **)*puVar12)(puVar12,1), 4999 < *(int *)(param_1 + 0x38))
              );
    }
  }
LAB_180049df3:
  puVar15 = (undefined8 *)0x0;
  LOCK();
  piVar1 = (int *)(*(longlong *)(param_1 + 0x18) + 0x2ef0);
  iVar3 = *piVar1;
  *piVar1 = *piVar1 + 1;
  UNLOCK();
  puVar12 = malloc(0xf8);
  if ((puVar12 != (undefined8 *)0x0) &&
     (puVar15 = FUN_180048ee0(puVar12,param_2,iVar3 + 1,ppuVar19,param_6,param_4,param_5,
                              (longlong)param_7), puVar15 != (undefined8 *)0x0)) {
    plVar5 = puVar15 + 2;
    plVar6 = *(longlong **)(param_1 + 0x30);
    puVar15[3] = plVar6;
    *plVar5 = param_1 + 0x28;
    *plVar6 = (longlong)plVar5;
    *(longlong **)(param_1 + 0x30) = plVar5;
    puVar15[4] = param_1 + 0x28;
    *(int *)(param_1 + 0x38) = *(int *)(param_1 + 0x38) + 1;
  }
LAB_180049e77:
  if (local_58 != &DAT_1800847c4) {
    free(local_58);
  }
  return puVar15;
}

