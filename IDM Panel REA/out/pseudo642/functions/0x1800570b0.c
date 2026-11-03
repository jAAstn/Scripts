// rea decompile_all
// name: FUN_1800570b0
// address: 0x1800570b0
// body: available
// range: 0x1800570b0-0x180057291 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_1800570b0(undefined2 param_1,undefined1 param_2,undefined8 *param_3,
                       undefined8 *param_4)

{
  longlong lVar1;
  uint uVar2;
  LPCWSTR pWVar3;
  undefined8 *puVar4;
  longlong lVar5;
  longlong *_Dst;
  ulonglong uVar6;
  undefined8 uVar7;
  ulonglong uVar8;
  _SYSTEMTIME local_28;
  
  uVar2 = *(uint *)(param_3 + 1);
  _Dst = malloc((ulonglong)uVar2 + 0x6e);
  uVar6 = 0;
  if (_Dst != (longlong *)0x0) {
    memset(_Dst,0,(ulonglong)uVar2 + 0x6e);
    _Dst[2] = 0;
    _Dst[1] = 0;
    *_Dst = 0;
    *(undefined2 *)(_Dst + 3) = 0;
    *(undefined1 *)((longlong)_Dst + 0x1a) = 0;
    *(undefined2 **)((longlong)_Dst + 0x1c) = &DAT_1800847c4;
    *(undefined2 *)((longlong)_Dst + 0x2c) = 0;
    *(undefined8 *)((longlong)_Dst + 0x24) = 0;
    *(undefined2 **)((longlong)_Dst + 0x34) = &DAT_1800847c4;
    *(undefined8 *)((longlong)_Dst + 0x3c) = 0;
    *(undefined2 *)((longlong)_Dst + 0x44) = 0;
    *(undefined2 **)((longlong)_Dst + 0x4c) = &DAT_1800847c4;
    *(undefined8 *)((longlong)_Dst + 0x54) = 0;
    *(undefined2 *)((longlong)_Dst + 0x5c) = 0xff;
    GetSystemTime(&local_28);
    uVar2 = *(uint *)(param_3 + 1);
    *(char *)((longlong)_Dst + 0x6d) = (char)uVar2;
    pWVar3 = (LPCWSTR)*param_3;
    *(short *)(_Dst + 3) = (short)uVar2 + 10;
    *(undefined1 *)((longlong)_Dst + 100) = 6;
    *(undefined2 *)((longlong)_Dst + 0x66) = param_1;
    *(undefined1 *)((longlong)_Dst + 0x6c) = param_2;
    *(WORD *)(_Dst + 0xd) =
         ((local_28.wYear - 0x7d1) * 0xc + local_28.wMonth) * 0x1f + -0x20 + local_28.wDay;
    FUN_180005c20(*(byte *)(param_3 + 2),pWVar3,uVar2,0x80,(LPWSTR)((longlong)_Dst + 0x6e),
                  uVar2 & 0xff);
    uVar6 = FUN_180058cd0((longlong)_Dst,(byte *)*param_4,*(uint *)(param_4 + 1),'\x01');
    if (*(uint *)(param_4 + 1) != 0) {
      uVar7 = FUN_180059a70((longlong)_Dst,(LPCWSTR)*param_4,*(uint *)(param_4 + 1));
      if ((char)uVar7 != '\0') {
        uVar8 = FUN_180003ff0((longlong *)(DAT_180084840 + 0x20b8));
        if ((char)uVar8 == '\0') {
          *(undefined4 *)((longlong)_Dst + 0x24) = 0;
          **(undefined1 **)((longlong)_Dst + 0x1c) = 0;
          *(undefined4 *)((longlong)_Dst + 0x3c) = 0;
          **(undefined1 **)((longlong)_Dst + 0x34) = 0;
        }
        else {
          *(undefined1 *)((longlong)_Dst + 0x1a) = 1;
        }
      }
    }
    lVar5 = DAT_180084840;
    lVar1 = DAT_180084840 + 0x2088;
    puVar4 = *(undefined8 **)(DAT_180084840 + 0x2090);
    *_Dst = lVar1;
    _Dst[1] = (longlong)puVar4;
    *puVar4 = _Dst;
    *(longlong **)(lVar5 + 0x2090) = _Dst;
    _Dst[2] = lVar1;
    *(int *)(lVar5 + 0x2098) = *(int *)(lVar5 + 0x2098) + 1;
    if (*(char *)(lVar5 + 0x2188) != '\0') {
      *(undefined1 *)(lVar5 + 0x2188) = 0;
      FUN_180035770((longlong *)(lVar5 + 0x2168));
    }
    FUN_180042070((undefined8 *)(lVar5 + 0x2438),'\x01');
    uVar6 = uVar6 & 0xff;
  }
  return uVar6;
}

