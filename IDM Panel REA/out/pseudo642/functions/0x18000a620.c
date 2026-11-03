// rea decompile_all
// name: FUN_18000a620
// address: 0x18000a620
// body: available
// range: 0x18000a620-0x18000a7fc inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int * FUN_18000a620(int *param_1,char *param_2,char *param_3,longlong param_4,byte param_5)

{
  byte *pbVar1;
  char cVar2;
  byte bVar3;
  uint uVar4;
  char *pcVar5;
  char *pcVar6;
  byte *pbVar7;
  int iVar8;
  size_t sVar9;
  char *pcVar10;
  byte *pbVar11;
  byte *pbVar12;
  short sVar13;
  
  pbVar1 = (byte *)(param_3 + param_4);
  sVar9 = strlen(param_2);
  pcVar10 = FUN_180009170(param_3,param_2,(char *)pbVar1);
  if (pcVar10 != (char *)0x0) {
    do {
      pbVar11 = (byte *)(pcVar10 + (sVar9 & 0xffffffff));
      pbVar12 = pbVar11;
      if (param_3 < pcVar10) {
        pcVar6 = pcVar10 + -1;
        if ((*(uint *)(&DAT_18006a4d0 + (ulonglong)(byte)pcVar10[-1] * 4) & 0x200) == 0) {
          do {
            pcVar5 = pcVar6;
            if (pcVar5 <= param_3) goto LAB_18000a760;
            pcVar6 = pcVar5 + -1;
          } while (((&DAT_18006a4d0)[(ulonglong)(byte)pcVar5[-1] * 4] & 1) != 0);
          if ((-1 < (int)(pcVar10 + -1) - (int)pcVar5) &&
             (((cVar2 = *pcVar5, cVar2 == '{' || (cVar2 == '[')) || (cVar2 == ','))))
          goto joined_r0x00018000a6ed;
        }
        else if (*pbVar11 == pcVar10[-1]) {
          pbVar11 = pbVar11 + 1;
          pbVar12 = pbVar11;
          goto joined_r0x00018000a6ed;
        }
      }
      else {
joined_r0x00018000a6ed:
        while( true ) {
          if (pbVar1 <= pbVar11) goto LAB_18000a702;
          bVar3 = *pbVar11;
          if (((&DAT_18006a4d0)[(ulonglong)bVar3 * 4] & 1) == 0) break;
          pbVar11 = pbVar11 + 1;
        }
        if ((int)pbVar11 - (int)pbVar12 < 0) break;
        pbVar12 = pbVar11 + 1;
        pbVar11 = pbVar12;
        if (bVar3 == 0x3a) {
          while( true ) {
            if (pbVar1 <= pbVar11) goto LAB_18000a702;
            if (((&DAT_18006a4d0)[(ulonglong)*pbVar11 * 4] & 1) == 0) break;
            pbVar11 = pbVar11 + 1;
          }
          if ((int)pbVar11 - (int)pbVar12 < 0) break;
          if (*pbVar11 == (byte)((param_5 ^ 1) * ' ' + 0x5b)) {
            sVar13 = 1;
            pbVar12 = pbVar11 + 1;
            do {
              iVar8 = (int)(pbVar11 + 1);
              if (pbVar1 <= pbVar12) {
                param_1[1] = 0;
                *param_1 = iVar8 - (int)param_3;
                return param_1;
              }
              bVar3 = *pbVar12;
              uVar4 = *(uint *)(&DAT_18006a4d0 + (ulonglong)bVar3 * 4);
              if ((uVar4 >> 9 & 1) == 0) {
                if ((uVar4 >> 10 & 1) == 0) {
                  if ((uVar4 >> 0xb & 1) != 0) {
                    sVar13 = sVar13 + -1;
                  }
                }
                else {
                  sVar13 = sVar13 + 1;
                }
              }
              else {
                pbVar7 = pbVar12 + 1;
                while ((pbVar12 = pbVar7, pbVar12 < pbVar1 && (*pbVar12 != bVar3))) {
                  pbVar7 = pbVar12 + 1;
                  if (*pbVar12 == 0x5c) {
                    pbVar7 = pbVar12 + 2;
                  }
                }
              }
              pbVar12 = pbVar12 + 1;
            } while (sVar13 != 0);
            param_1[1] = ((int)pbVar12 - iVar8) + -1;
            *param_1 = iVar8 - (int)param_3;
            return param_1;
          }
        }
      }
LAB_18000a760:
      pcVar10 = FUN_180009170((char *)pbVar11,param_2,(char *)pbVar1);
    } while (pcVar10 != (char *)0x0);
  }
LAB_18000a702:
  param_1[0] = 0;
  param_1[1] = 0;
  return param_1;
}

