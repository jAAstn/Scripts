// rea decompile_all
// name: FUN_180062a80
// address: 0x180062a80
// body: available
// range: 0x180062a80-0x180062eff inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180062a80(ulonglong *param_1,int param_2)

{
  uint uVar1;
  uint uVar2;
  undefined4 uVar3;
  bool bVar4;
  int iVar5;
  int iVar6;
  char *pcVar7;
  void *pvVar8;
  char *pcVar9;
  ulonglong *puVar10;
  int iVar11;
  uint uVar12;
  uint local_res8;
  
  bVar4 = true;
  uVar12 = local_res8;
  do {
    pcVar9 = (char *)*param_1;
    pcVar7 = (char *)param_1[1];
    uVar1 = *(uint *)((longlong)param_1 + 0x24);
    if (pcVar9 < pcVar7) {
      do {
        if ((*pcVar9 == '|') || (*pcVar9 == param_2)) break;
        FUN_180062f00(param_1);
        pcVar9 = (char *)*param_1;
        pcVar7 = (char *)param_1[1];
      } while (pcVar9 < pcVar7);
    }
    uVar2 = *(uint *)((longlong)param_1 + 0x24);
    if (uVar2 == uVar1) {
      if ((int)param_1[2] == 0) {
        *(undefined4 *)(param_1 + 2) = 0xe;
      }
      *param_1 = (ulonglong)&DAT_1800892a8;
      param_1[1] = (ulonglong)&DAT_1800892a8;
LAB_180062e33:
      if (!bVar4) {
        puVar10 = param_1 + 3;
        if ((int)param_1[2] == 0) {
          *(uint *)(*puVar10 + (longlong)(int)local_res8 * 4) =
               uVar2 - local_res8 | *(uint *)(*puVar10 + (longlong)(int)local_res8 * 4) & 0x7c000000
          ;
        }
        iVar11 = *(int *)((longlong)param_1 + 0x24);
        if ((int)param_1[2] == 0) {
          iVar5 = (int)param_1[4];
          if ((iVar5 <= iVar11) && (iVar6 = ((iVar5 + 1) / 2) * 3, iVar5 < iVar6)) {
            pvVar8 = realloc((void *)*puVar10,(longlong)iVar6 << 2);
            if (pvVar8 == (void *)0x0) {
              if ((int)param_1[2] == 0) {
                *(int *)(param_1 + 2) = 0xc;
              }
              *param_1 = (ulonglong)&DAT_1800892a8;
              param_1[1] = (ulonglong)&DAT_1800892a8;
            }
            else {
              *puVar10 = (ulonglong)pvVar8;
              *(int *)(param_1 + 4) = iVar6;
            }
          }
          *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
               iVar11 - uVar12 | 0x48000000;
          *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        }
      }
      return;
    }
    if ((pcVar7 <= pcVar9) || (*pcVar9 != '|')) goto LAB_180062e33;
    *param_1 = (ulonglong)(pcVar9 + 1);
    puVar10 = param_1 + 2;
    if (bVar4) {
      if ((int)*puVar10 == 0) {
        iVar11 = (int)param_1[4];
        if (iVar11 <= (int)uVar2) {
          iVar5 = iVar11 + 1;
          if (iVar5 < 0) {
            iVar5 = iVar11 + 2;
          }
          iVar5 = (iVar5 >> 1) * 3;
          if (iVar11 < iVar5) {
            pvVar8 = realloc((void *)param_1[3],(longlong)iVar5 << 2);
            if (pvVar8 == (void *)0x0) {
              if ((int)*puVar10 == 0) {
                *(int *)puVar10 = 0xc;
              }
              *param_1 = (ulonglong)&DAT_1800892a8;
              param_1[1] = (ulonglong)&DAT_1800892a8;
            }
            else {
              param_1[3] = (ulonglong)pvVar8;
              *(int *)(param_1 + 4) = iVar5;
            }
          }
        }
        *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
             (uVar2 - uVar1) + 1 | 0x3c000000;
        *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
        uVar3 = *(undefined4 *)(param_1[3] + (longlong)(int)uVar2 * 4);
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x3c)) {
          *(int *)((longlong)param_1 + 0x3c) = *(int *)((longlong)param_1 + 0x3c) + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 100)) {
          *(int *)((longlong)param_1 + 100) = *(int *)((longlong)param_1 + 100) + 1;
        }
        if ((int)uVar1 <= (int)param_1[8]) {
          *(int *)(param_1 + 8) = (int)param_1[8] + 1;
        }
        if ((int)uVar1 <= (int)param_1[0xd]) {
          *(int *)(param_1 + 0xd) = (int)param_1[0xd] + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x44)) {
          *(int *)((longlong)param_1 + 0x44) = *(int *)((longlong)param_1 + 0x44) + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x6c)) {
          *(int *)((longlong)param_1 + 0x6c) = *(int *)((longlong)param_1 + 0x6c) + 1;
        }
        if ((int)uVar1 <= (int)param_1[9]) {
          *(int *)(param_1 + 9) = (int)param_1[9] + 1;
        }
        if ((int)uVar1 <= (int)param_1[0xe]) {
          *(int *)(param_1 + 0xe) = (int)param_1[0xe] + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x4c)) {
          *(int *)((longlong)param_1 + 0x4c) = *(int *)((longlong)param_1 + 0x4c) + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x74)) {
          *(int *)((longlong)param_1 + 0x74) = *(int *)((longlong)param_1 + 0x74) + 1;
        }
        if ((int)uVar1 <= (int)param_1[10]) {
          *(int *)(param_1 + 10) = (int)param_1[10] + 1;
        }
        if ((int)uVar1 <= (int)param_1[0xf]) {
          *(int *)(param_1 + 0xf) = (int)param_1[0xf] + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x54)) {
          *(int *)((longlong)param_1 + 0x54) = *(int *)((longlong)param_1 + 0x54) + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x7c)) {
          *(int *)((longlong)param_1 + 0x7c) = *(int *)((longlong)param_1 + 0x7c) + 1;
        }
        if ((int)uVar1 <= (int)param_1[0xb]) {
          *(int *)(param_1 + 0xb) = (int)param_1[0xb] + 1;
        }
        if ((int)uVar1 <= (int)param_1[0x10]) {
          *(int *)(param_1 + 0x10) = (int)param_1[0x10] + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x5c)) {
          *(int *)((longlong)param_1 + 0x5c) = *(int *)((longlong)param_1 + 0x5c) + 1;
        }
        if ((int)uVar1 <= *(int *)((longlong)param_1 + 0x84)) {
          *(int *)((longlong)param_1 + 0x84) = *(int *)((longlong)param_1 + 0x84) + 1;
        }
        memmove((void *)(param_1[3] + (longlong)(int)(uVar1 + 1) * 4),
                (void *)((longlong)(int)uVar1 * 4 + param_1[3]),
                (longlong)(int)(~uVar1 + *(int *)((longlong)param_1 + 0x24)) << 2);
        *(undefined4 *)((longlong)(int)uVar1 * 4 + param_1[3]) = uVar3;
      }
      bVar4 = false;
      local_res8 = uVar1;
      uVar12 = uVar1;
    }
    puVar10 = param_1 + 2;
    iVar11 = *(int *)((longlong)param_1 + 0x24);
    if ((int)*puVar10 == 0) {
      iVar5 = (int)param_1[4];
      if (iVar5 <= iVar11) {
        iVar6 = iVar5 + 1;
        if (iVar6 < 0) {
          iVar6 = iVar5 + 2;
        }
        iVar6 = (iVar6 >> 1) * 3;
        if (iVar5 < iVar6) {
          pvVar8 = realloc((void *)param_1[3],(longlong)iVar6 << 2);
          if (pvVar8 == (void *)0x0) {
            if ((int)*puVar10 == 0) {
              *(int *)puVar10 = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
          }
          else {
            param_1[3] = (ulonglong)pvVar8;
            *(int *)(param_1 + 4) = iVar6;
          }
        }
      }
      *(uint *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) =
           iVar11 - uVar12 | 0x40000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
      iVar11 = *(int *)((longlong)param_1 + 0x24);
    }
    puVar10 = param_1 + 2;
    uVar12 = iVar11 - 1;
    if ((int)*puVar10 == 0) {
      *(uint *)(param_1[3] + (longlong)(int)local_res8 * 4) =
           iVar11 - local_res8 | *(uint *)(param_1[3] + (longlong)(int)local_res8 * 4) & 0x7c000000;
    }
    local_res8 = *(uint *)((longlong)param_1 + 0x24);
    if ((int)*puVar10 == 0) {
      iVar11 = (int)param_1[4];
      if (iVar11 <= (int)local_res8) {
        iVar5 = iVar11 + 1;
        if (iVar5 < 0) {
          iVar5 = iVar11 + 2;
        }
        iVar5 = (iVar5 >> 1) * 3;
        if (iVar11 < iVar5) {
          pvVar8 = realloc((void *)param_1[3],(longlong)iVar5 << 2);
          if (pvVar8 == (void *)0x0) {
            if ((int)*puVar10 == 0) {
              *(undefined4 *)(param_1 + 2) = 0xc;
            }
            *param_1 = (ulonglong)&DAT_1800892a8;
            param_1[1] = (ulonglong)&DAT_1800892a8;
          }
          else {
            param_1[3] = (ulonglong)pvVar8;
            *(int *)(param_1 + 4) = iVar5;
          }
        }
      }
      *(undefined4 *)(param_1[3] + (longlong)*(int *)((longlong)param_1 + 0x24) * 4) = 0x44000000;
      *(int *)((longlong)param_1 + 0x24) = *(int *)((longlong)param_1 + 0x24) + 1;
    }
  } while( true );
}

