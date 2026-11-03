// rea decompile_all
// name: FUN_18003bde0
// address: 0x18003bde0
// body: available
// range: 0x18003bde0-0x18003c0fc inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Restarted to delay deadcode elimination for space: register */

void FUN_18003bde0(longlong param_1,uint param_2,undefined8 param_3,ulonglong param_4,char *param_5)

{
  undefined1 auVar1 [16];
  undefined1 auVar2 [16];
  undefined1 auVar3 [16];
  undefined1 auVar4 [16];
  undefined1 auVar5 [16];
  double dVar6;
  double dVar7;
  int iVar8;
  uint uVar9;
  longlong *plVar10;
  longlong lVar11;
  ulonglong uVar12;
  float fVar13;
  uint local_res10 [2];
  int local_res18;
  float local_res20;
  int local_48 [4];
  
  local_48[2] = 0;
  local_48[3] = 0;
  local_48[0] = 0;
  local_48[1] = 0;
  local_res18 = 0;
  local_res10[0] = param_2;
  if (DAT_180084808 == (code *)0x0) {
    iVar8 = sscanf(param_5,"%u:%d:%d:%d:%d:%g:%d",local_res10,local_48);
  }
  else {
    iVar8 = (*DAT_180084808)(param_5,"%u:%d:%d:%d:%d:%g:%d",&PTR_DAT_1800822e8,local_res10);
  }
  if (5 < iVar8) {
    uVar12 = (ulonglong)local_res10[0];
    plVar10 = FUN_180037190((longlong *)(param_1 + 0x178),local_res10[0]);
    if (plVar10 == (longlong *)0x0) {
      FUN_180040720(param_1,uVar12);
    }
    else {
      if ((local_res20 != 0.0) && (local_res20 != 1.0)) {
        fVar13 = (float)local_48[0] * local_res20 + 0.5;
        dVar6 = (double)fVar13;
        lVar11 = (longlong)fVar13;
        if ((lVar11 != -0x8000000000000000) && ((double)lVar11 != dVar6)) {
          auVar1._8_4_ = SUB84(dVar6,0);
          auVar1._0_8_ = dVar6;
          auVar1._12_4_ = (int)((ulonglong)dVar6 >> 0x20);
          uVar9 = movmskpd((int)plVar10,auVar1);
          dVar6 = (double)(longlong)(lVar11 - (ulonglong)(uVar9 & 1));
        }
        fVar13 = (float)local_48[1] * local_res20 + 0.5;
        dVar7 = (double)fVar13;
        lVar11 = (longlong)fVar13;
        if ((lVar11 != -0x8000000000000000) && ((double)lVar11 != dVar7)) {
          auVar2._8_4_ = SUB84(dVar7,0);
          auVar2._0_8_ = dVar7;
          auVar2._12_4_ = (int)((ulonglong)dVar7 >> 0x20);
          uVar9 = movmskpd((int)dVar6,auVar2);
          dVar7 = (double)(longlong)(lVar11 - (ulonglong)(uVar9 & 1));
        }
        local_48[1] = (int)dVar7;
        local_48[0] = (int)dVar6;
        fVar13 = (float)local_48[2] * local_res20 + 0.5;
        dVar6 = (double)fVar13;
        lVar11 = (longlong)fVar13;
        if ((lVar11 != -0x8000000000000000) && ((double)lVar11 != dVar6)) {
          auVar3._8_4_ = SUB84(dVar6,0);
          auVar3._0_8_ = dVar6;
          auVar3._12_4_ = (int)((ulonglong)dVar6 >> 0x20);
          uVar9 = movmskpd((int)dVar7,auVar3);
          dVar6 = (double)(longlong)(lVar11 - ((ulonglong)uVar9 & 0xffffffff00000001));
        }
        fVar13 = (float)local_48[3] * local_res20 + 0.5;
        dVar7 = (double)fVar13;
        lVar11 = (longlong)fVar13;
        if ((lVar11 != -0x8000000000000000) && ((double)lVar11 != dVar7)) {
          auVar4._8_4_ = SUB84(dVar7,0);
          auVar4._0_8_ = dVar7;
          auVar4._12_4_ = (int)((ulonglong)dVar7 >> 0x20);
          uVar9 = movmskpd((int)dVar6,auVar4);
          dVar7 = (double)(longlong)(lVar11 - ((ulonglong)uVar9 & 0xffffffff00000001));
        }
        local_48[3] = (int)dVar7;
        local_48[2] = (int)dVar6;
        fVar13 = (float)local_res18 * local_res20 + 0.5;
        dVar6 = (double)fVar13;
        lVar11 = (longlong)fVar13;
        if ((lVar11 != -0x8000000000000000) && ((double)lVar11 != dVar6)) {
          auVar5._8_4_ = SUB84(dVar6,0);
          auVar5._0_8_ = dVar6;
          auVar5._12_4_ = (int)((ulonglong)dVar6 >> 0x20);
          uVar9 = movmskpd((int)dVar7,auVar5);
          dVar6 = (double)(longlong)(lVar11 - ((ulonglong)uVar9 & 0xffffffff00000001));
        }
        local_res18 = (int)dVar6;
      }
      FUN_180036dc0((longlong)plVar10,local_res18);
      FUN_180036c00((longlong)plVar10,local_48,(byte)(param_4 >> 8) & 1);
      if (((param_4 & 0x80) != 0) || ((param_4 & 0x40) != 0)) {
        FUN_180036ba0((longlong)plVar10,(param_4 & 0x80) != 0,'\0');
      }
    }
    return;
  }
  FUN_180038260(param_1,'\x01');
  FUN_180037dc0(param_1);
  return;
}

