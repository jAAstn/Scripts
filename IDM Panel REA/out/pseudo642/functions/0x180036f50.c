// rea decompile_all
// name: FUN_180036f50
// address: 0x180036f50
// body: available
// range: 0x180036f50-0x1800370ff inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180036f50(longlong *param_1,int param_2,ulonglong param_3,longlong param_4,
                       tagRECT *param_5,int *param_6)

{
  int *piVar1;
  longlong *plVar2;
  longlong lVar3;
  longlong lVar4;
  void *_Memory;
  bool bVar5;
  longlong *plVar6;
  undefined7 extraout_var;
  undefined7 uVar9;
  undefined7 extraout_var_00;
  undefined8 *puVar8;
  undefined7 extraout_var_01;
  undefined7 extraout_var_02;
  ulonglong extraout_RAX;
  int iVar10;
  uint uVar11;
  ulonglong uVar7;
  
  plVar6 = FUN_180037190(param_1,param_2);
  if (plVar6 == (longlong *)0x0) {
    uVar7 = 0;
    if (param_4 != 0) {
      bVar5 = FUN_180037270();
      uVar7 = CONCAT71(extraout_var_00,bVar5);
      if (bVar5) {
        if ((*param_6 < param_6[2]) && (param_6[1] < param_6[3])) {
          bVar5 = true;
        }
        else {
          bVar5 = false;
        }
        puVar8 = malloc(0xc0);
        uVar7 = 0;
        if (puVar8 != (undefined8 *)0x0) {
          uVar11 = (uint)param_3 | 4;
          if (bVar5) {
            uVar11 = (uint)param_3;
          }
          puVar8 = FUN_180036490(puVar8,param_2,uVar11,param_4,&param_5->left);
          uVar7 = 0;
          if (puVar8 != (undefined8 *)0x0) {
            plVar2 = (longlong *)param_1[1];
            plVar6 = puVar8 + 1;
            puVar8[2] = plVar2;
            *plVar6 = (longlong)param_1;
            *plVar2 = (longlong)plVar6;
            param_1[1] = (longlong)plVar6;
            puVar8[3] = param_1;
            *(int *)(param_1 + 2) = (int)param_1[2] + 1;
            FUN_180036c00((longlong)puVar8,param_6,'\0');
            uVar9 = extraout_var_01;
            if ((*(char *)((longlong)puVar8 + 0x75) == '\0') ||
               (bVar5 = FUN_180036a70((longlong)puVar8), uVar9 = extraout_var_02, bVar5))
            goto LAB_180036fb4;
            *puVar8 = PanelController::vftable;
            lVar3 = puVar8[3];
            if (lVar3 != 0) {
              plVar2 = (longlong *)puVar8[2];
              lVar4 = *plVar6;
              *plVar2 = lVar4;
              *(longlong **)(lVar4 + 8) = plVar2;
              puVar8[3] = 0;
              piVar1 = (int *)(lVar3 + 0x10);
              *piVar1 = *piVar1 + -1;
            }
            iVar10 = *(int *)(puVar8 + 0x11);
            do {
              bVar5 = iVar10 != 0;
              iVar10 = iVar10 + -1;
            } while (bVar5);
            *(undefined4 *)(puVar8 + 0x11) = 0xffffffff;
            _Memory = (void *)puVar8[0x10];
            if ((_Memory != (void *)((longlong)puVar8 + 0x94)) && (_Memory != (void *)0x0)) {
              free(_Memory);
            }
            free(puVar8);
            uVar7 = extraout_RAX;
          }
        }
      }
    }
    return uVar7 & 0xffffffffffffff00;
  }
  FUN_180036d20((longlong)plVar6,param_5);
  FUN_180036c00((longlong)plVar6,param_6,'\0');
  FUN_180036ba0((longlong)plVar6,~(byte)(param_3 >> 7) & 1,'\0');
  uVar9 = extraout_var;
LAB_180036fb4:
  return CONCAT71(uVar9,2);
}

