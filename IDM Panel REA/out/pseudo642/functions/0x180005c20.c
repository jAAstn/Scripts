// rea decompile_all
// name: FUN_180005c20
// address: 0x180005c20
// body: available
// range: 0x180005c20-0x180005e1b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_180005c20(byte param_1,LPCWSTR param_2,uint param_3,byte param_4,LPWSTR param_5,
                  uint param_6)

{
  byte bVar1;
  byte bVar2;
  uint uVar3;
  bool bVar4;
  
  if ((int)param_3 < 0) {
    return 0xffffffff;
  }
  if (param_2 == (LPCWSTR)0x0) {
    return 0xffffffff;
  }
  if (param_5 == (LPWSTR)0x0) {
    return 0xffffffff;
  }
  if (param_6 == 0) {
    return 0xffffffff;
  }
  if (param_3 == 0) {
    return 0;
  }
  bVar2 = param_1;
  if (param_4 != 0x80) {
    bVar2 = param_4;
  }
  if (param_1 == bVar2) goto LAB_180005df1;
  if (param_1 == 0) {
    bVar4 = bVar2 == 1;
LAB_180005c9c:
    if (bVar4) {
LAB_180005df1:
      if (param_3 < param_6) {
        param_6 = param_3;
      }
      memcpy(param_5,param_2,(longlong)(int)((byte)(((char)bVar2 >> 7 & 1U) + 1) * param_6));
      return param_6;
    }
    uVar3 = param_6;
    if (bVar2 == 2) {
      do {
        param_3 = param_3 - 1;
        if (uVar3 == 0) break;
        bVar2 = (byte)*param_2;
        param_2 = (LPCWSTR)((longlong)param_2 + 1);
        if ((char)bVar2 < '\0') {
          if ((int)uVar3 < 2) break;
          bVar1 = (char)bVar2 >> 6;
          bVar2 = bVar2 & 0x3f | 0x80;
          *(byte *)param_5 = bVar1 | 0xc0;
          param_5 = (LPWSTR)((longlong)param_5 + 1);
          uVar3 = uVar3 - 1;
        }
        *(byte *)param_5 = bVar2;
        uVar3 = uVar3 - 1;
        param_5 = (LPWSTR)((longlong)param_5 + 1);
      } while (param_3 != 0);
      return param_6 - uVar3;
    }
  }
  else {
    if (param_1 == 1) {
      bVar4 = bVar2 == 0;
      goto LAB_180005c9c;
    }
    if (param_1 == 2) {
      uVar3 = param_6;
      if (bVar2 < 2) {
        while (param_3 = param_3 - 1, uVar3 != 0) {
          bVar2 = (byte)*param_2;
          param_2 = (LPCWSTR)((longlong)param_2 + 1);
          if ((bVar2 & 0xc0) == 0x80) break;
          if ((char)bVar2 < '\0') {
            if (param_3 == 0) break;
            if ((bVar2 & 0x3c) == 0) {
              bVar1 = *(byte *)param_2 & 0x3f | bVar2 << 6;
            }
            else {
              bVar1 = 0x3f;
            }
            *(byte *)param_5 = bVar1;
            while (bVar2 = bVar2 * '\x02', (char)bVar2 < '\0') {
              param_2 = (LPCWSTR)((longlong)param_2 + 1);
              param_3 = param_3 - 1;
              if (param_3 == 0) {
                uVar3 = uVar3 - 1;
                goto LAB_180005d60;
              }
            }
          }
          else {
            *(byte *)param_5 = bVar2;
          }
          uVar3 = uVar3 - 1;
          param_5 = (LPWSTR)((longlong)param_5 + 1);
          if (param_3 == 0) {
            return param_6 - uVar3;
          }
        }
LAB_180005d60:
        return param_6 - uVar3;
      }
      goto LAB_180005dc3;
    }
  }
  if (param_1 == 0xff) {
    uVar3 = WideCharToMultiByte(*(UINT *)(&DAT_18006a4bc + (longlong)(char)bVar2 * 4),0,param_2,
                                param_3,(LPSTR)param_5,param_6,(LPCSTR)0x0,(LPBOOL)0x0);
    return uVar3;
  }
LAB_180005dc3:
  if (bVar2 != 0xff) {
    return 0xffffffff;
  }
                    /* WARNING: Could not recover jumptable at 0x000180005dea. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  uVar3 = MultiByteToWideChar(*(UINT *)(&DAT_18006a4bc + (longlong)(char)param_1 * 4),0,
                              (LPCSTR)param_2,param_3,param_5,param_6);
  return uVar3;
}

