// rea decompile_all
// name: FUN_180034e40
// address: 0x180034e40
// body: available
// range: 0x180034e40-0x180034fb6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180034e40(longlong param_1)

{
  ulonglong uVar1;
  int iVar2;
  ulonglong *puVar3;
  char *_Str1;
  undefined8 *puVar4;
  undefined8 *puVar5;
  longlong lVar6;
  uint uVar7;
  ulonglong _Size;
  uint local_res8 [2];
  
  lVar6 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  puVar3 = (ulonglong *)FUN_18000c650(local_res8,(longlong *)(param_1 + 0x70 + lVar6));
  lVar6 = *(longlong *)(lVar6 + 0x70 + param_1);
  uVar1 = *puVar3;
  _Size = uVar1 >> 0x20;
  uVar7 = (uint)(uVar1 >> 0x20);
  if ((int)uVar7 < 1) {
LAB_180034edc:
    _Str1 = (char *)&DAT_1800847c4;
    _Size = 0;
LAB_180034ee1:
    if (2 < (uint)_Size) {
      iVar2 = strncmp(_Str1,"/dk/\b",3);
      if ((iVar2 == 0) && (((uint)_Size == 3 || (_Str1[3] == '/')))) {
        iVar2 = 2;
        goto LAB_180034f18;
      }
    }
  }
  else {
    _Str1 = malloc((ulonglong)(uVar7 + 0x10));
    if (_Str1 == (char *)0x0) goto LAB_180034edc;
    _Str1[_Size] = '\0';
    memcpy(_Str1,(void *)((uVar1 & 0xffffffff) + lVar6),_Size);
    if (uVar7 < 7) goto LAB_180034ee1;
    iVar2 = strncmp(_Str1,"/video/",7);
    if (iVar2 != 0) goto LAB_180034ee1;
    iVar2 = 1;
LAB_180034f18:
    puVar4 = malloc(0x2c8);
    if (puVar4 != (undefined8 *)0x0) {
      puVar4 = FUN_180010290(puVar4,param_1,1,1);
      if (puVar4 != (undefined8 *)0x0) {
        if (iVar2 == 1) {
          FUN_1800276c0((longlong)puVar4,'\0');
        }
        puVar5 = malloc(0x20);
        if (puVar5 == (undefined8 *)0x0) {
          puVar4[0xc] = 0;
        }
        else {
          *(undefined1 *)(puVar5 + 1) = 0;
          *puVar5 = MyCDNParser::vftable;
          puVar5[2] = puVar4;
          *(int *)((longlong)puVar5 + 0x1c) = iVar2;
          *(undefined2 *)((longlong)puVar5 + 10) = 5;
          puVar4[0xc] = puVar5;
        }
      }
      goto LAB_180034f8d;
    }
  }
  puVar4 = (undefined8 *)0x0;
LAB_180034f8d:
  if (_Str1 != (char *)&DAT_1800847c4) {
    free(_Str1);
  }
  return puVar4;
}

