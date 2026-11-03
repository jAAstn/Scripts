// rea decompile_all
// name: FUN_18002f4c0
// address: 0x18002f4c0
// body: available
// range: 0x18002f4c0-0x18002f685 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18002f4c0(undefined8 *param_1,longlong *param_2,char *param_3,ulonglong param_4)

{
  byte bVar1;
  longlong lVar2;
  uint uVar3;
  int iVar4;
  size_t sVar5;
  void *_Dst;
  ulonglong uVar6;
  uint uVar7;
  uint uVar8;
  
  sVar5 = param_4 & 0xffffffff;
  if ((param_4 >> 0x1f & 1) != 0) {
    sVar5 = strlen(param_3);
  }
  uVar6 = 0;
  uVar7 = 0;
  uVar3 = FUN_180006aa0(param_2,10,0,0xffffffff,'\0');
  if (-1 < (int)uVar3) {
    while( true ) {
      uVar7 = (int)uVar6 + (int)sVar5;
      if (((((uVar7 < uVar3) && (*(char *)((ulonglong)uVar7 + *param_2) == ':')) &&
           (param_3 != (char *)0x0)) && ((uVar6 >> 0x1f == 0 && (uVar7 <= *(uint *)(param_2 + 1)))))
         && (iVar4 = _strnicmp((char *)((longlong)(int)uVar6 + *param_2),param_3,sVar5 & 0xffffffff)
            , iVar4 == 0)) break;
      uVar7 = uVar3 + 1;
      uVar6 = (ulonglong)uVar7;
      uVar3 = FUN_180006aa0(param_2,10,uVar7,0xffffffff,'\0');
      if ((int)uVar3 < 0) goto LAB_18002f5e7;
    }
    lVar2 = *param_2;
    uVar6 = (ulonglong)(uVar3 - 1);
    bVar1 = (&DAT_18006a4d0)[(ulonglong)*(byte *)(uVar6 + lVar2) * 4];
    while ((bVar1 & 1) != 0) {
      uVar3 = (uint)uVar6;
      uVar6 = (ulonglong)(uVar3 - 1);
      bVar1 = (&DAT_18006a4d0)[(ulonglong)*(byte *)(uVar6 + lVar2) * 4];
    }
    while( true ) {
      uVar7 = uVar7 + 1;
      if (uVar3 <= uVar7) break;
      if (((&DAT_18006a4d0)[(ulonglong)*(byte *)((ulonglong)uVar7 + lVar2) * 4] & 1) == 0) break;
    }
  }
LAB_18002f5e7:
  uVar8 = uVar3 - uVar7;
  if ((int)uVar3 < 0) {
    uVar8 = 0;
  }
  uVar3 = (int)param_2[1] - uVar7;
  if (((int)uVar3 < 0) || (uVar3 <= uVar8)) {
    uVar8 = uVar3;
  }
  lVar2 = *param_2;
  *(char *)(param_1 + 2) = (char)param_2[2];
  *(undefined1 *)((longlong)param_1 + 0x11) = 0;
  if (0 < (int)uVar8) {
    *(uint *)((longlong)param_1 + 0xc) = uVar8 + 0x10;
    _Dst = malloc((ulonglong)(uVar8 + 0x10));
    *param_1 = _Dst;
    if (_Dst != (void *)0x0) {
      *(undefined1 *)((ulonglong)uVar8 + (longlong)_Dst) = 0;
      memcpy(_Dst,(void *)((int)uVar7 + lVar2),(ulonglong)uVar8);
      *(uint *)(param_1 + 1) = uVar8;
      return param_1;
    }
  }
  *param_1 = &DAT_1800847c4;
  param_1[1] = 0;
  return param_1;
}

