// rea decompile_all
// name: FUN_1800066c0
// address: 0x1800066c0
// body: available
// range: 0x1800066c0-0x18000696b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_1800066c0(longlong *param_1,char *param_2,char *param_3)

{
  void *_Src;
  longlong lVar1;
  size_t sVar2;
  size_t sVar3;
  char *pcVar4;
  char *pcVar5;
  char *pcVar6;
  uint uVar7;
  int iVar8;
  void *_Dst;
  ulonglong uVar9;
  uint uVar10;
  char *pcVar11;
  
  uVar7 = *(uint *)(param_1 + 1);
  if ((((uVar7 == 0) || (param_2 == (char *)0x0)) || (*param_2 == '\0')) || ((int)uVar7 < 1)) {
LAB_180006955:
    iVar8 = 0;
  }
  else {
    pcVar4 = (char *)*param_1;
    iVar8 = 0;
    pcVar11 = pcVar4 + uVar7;
    sVar2 = strlen(param_2);
    if (param_3 == (char *)0x0) {
      uVar7 = 0;
    }
    else {
      sVar3 = strlen(param_3);
      uVar7 = (uint)sVar3;
      if ((uint)sVar2 < uVar7) {
        pcVar5 = pcVar11;
        pcVar4 = FUN_180009170(pcVar4,param_2,pcVar11);
        if (pcVar4 != (char *)0x0) {
          uVar9 = sVar2 & 0xffffffff;
          lVar1 = *param_1;
          iVar8 = 1;
          for (pcVar5 = FUN_180009170(pcVar4 + uVar9,param_2,pcVar5); pcVar5 != (char *)0x0;
              pcVar5 = FUN_180009170(pcVar5 + uVar9,param_2,pcVar11)) {
            iVar8 = iVar8 + 1;
          }
          uVar10 = (uVar7 - (uint)sVar2) * iVar8;
          uVar7 = (int)param_1[1] + 1 + uVar10;
          if ((uVar7 <= *(uint *)((longlong)param_1 + 0xc)) ||
             (uVar7 = FUN_180005e30(param_1,uVar7), uVar7 != 0)) {
            _Dst = (void *)((longlong)((int)pcVar4 - (int)lVar1) + *param_1);
            _Src = (void *)((longlong)_Dst + uVar9);
            uVar7 = *(uint *)(param_1 + 1);
            lVar1 = *param_1;
            pcVar11 = (char *)((ulonglong)uVar10 + (longlong)_Src);
            memmove(pcVar11,_Src,(ulonglong)(((int)((ulonglong)uVar7 + lVar1) - (int)_Src) + 1));
            pcVar5 = (char *)((ulonglong)uVar10 + (ulonglong)uVar7 + lVar1);
            uVar9 = sVar3 & 0xffffffff;
            *(uint *)(param_1 + 1) = (int)param_1[1] + uVar10;
            memmove(_Dst,param_3,uVar9);
            pcVar4 = FUN_180009170(pcVar11,param_2,pcVar5);
            if (pcVar4 == (char *)0x0) {
              return iVar8;
            }
            do {
              uVar7 = (int)pcVar4 - (int)pcVar11;
              memmove((void *)((longlong)_Dst + uVar9),pcVar11,(ulonglong)uVar7);
              _Dst = (void *)((ulonglong)uVar7 + (longlong)((longlong)_Dst + uVar9));
              memmove(_Dst,param_3,uVar9);
              pcVar11 = pcVar4 + (sVar2 & 0xffffffff);
              pcVar4 = FUN_180009170(pcVar11,param_2,pcVar5);
            } while (pcVar4 != (char *)0x0);
            return iVar8;
          }
        }
        goto LAB_180006955;
      }
    }
    pcVar6 = FUN_180009170(pcVar4,param_2,pcVar11);
    pcVar5 = pcVar4;
    if (pcVar6 != (char *)0x0) {
      do {
        uVar9 = (ulonglong)(uint)((int)pcVar6 - (int)pcVar5);
        if (pcVar4 < pcVar5) {
          memmove(pcVar4,pcVar5,uVar9);
        }
        pcVar4 = pcVar4 + uVar9;
        if (uVar7 != 0) {
          memmove(pcVar4,param_3,(ulonglong)uVar7);
          pcVar4 = pcVar4 + uVar7;
        }
        pcVar5 = pcVar6 + (sVar2 & 0xffffffff);
        iVar8 = iVar8 + 1;
        pcVar6 = FUN_180009170(pcVar5,param_2,pcVar11);
      } while (pcVar6 != (char *)0x0);
      if (pcVar4 < pcVar5) {
        memmove(pcVar4,pcVar5,(ulonglong)(((int)pcVar11 - (int)pcVar5) + 1));
        *(int *)(param_1 + 1) = ((int)param_1[1] - (int)pcVar5) + (int)pcVar4;
      }
    }
  }
  return iVar8;
}

