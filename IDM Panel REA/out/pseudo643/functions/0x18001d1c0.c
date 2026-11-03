// rea decompile_all
// name: FUN_18001d1c0
// address: 0x18001d1c0
// body: available
// range: 0x18001d1c0-0x18001d3e7 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


longlong *
FUN_18001d1c0(longlong param_1,longlong *param_2,longlong *param_3,longlong param_4,uint param_5,
             char param_6)

{
  uint uVar1;
  void *_Src;
  undefined8 *puVar2;
  bool bVar3;
  uint uVar4;
  void *pvVar5;
  longlong lVar6;
  int iVar7;
  void *_Dst;
  
  uVar4 = *(uint *)(param_3 + 0x59);
  uVar1 = *(uint *)(param_1 + 0x118c);
  _Src = (void *)param_3[0x58];
  *(undefined2 *)(param_2 + 2) = 0x1ff;
  if (0 < (int)uVar4) {
    *(uint *)((longlong)param_2 + 0xc) = uVar4 * 2 + 0x20;
    pvVar5 = malloc((ulonglong)(uVar4 * 2 + 0x24));
    _Dst = (void *)((longlong)pvVar5 + 4);
    if (pvVar5 == (void *)0x0) {
      _Dst = (void *)0x0;
    }
    *param_2 = (longlong)_Dst;
    if (_Dst != (void *)0x0) {
      *(uint *)(param_2 + 1) = uVar4;
      *(undefined2 *)((longlong)_Dst + (ulonglong)uVar4 * 2) = 0;
      memcpy(_Dst,_Src,(ulonglong)(uVar4 * 2));
      goto LAB_18001d25e;
    }
  }
  *param_2 = (longlong)&DAT_180089844;
  *(undefined4 *)((longlong)param_2 + 0xc) = 0;
  *(undefined4 *)(param_2 + 1) = 0;
LAB_18001d25e:
  if ((param_5 == 0) && (param_4 != 0)) {
    param_5 = *(uint *)(param_4 + 0xcc);
  }
  bVar3 = false;
  lVar6 = FUN_1800015f8(param_3,0,0x1800881f0,0x180088218,0);
  if ((((lVar6 != 0) && (iVar7 = (int)param_2[1] + -10, -1 < iVar7)) &&
      (iVar7 = _wcsnicmp((wchar_t *)(*param_2 + (longlong)iVar7 * 2),L"chrome.exe",10), iVar7 == 0))
     && (uVar4 = *(uint *)(param_2 + 1) - 4, uVar4 < *(uint *)(param_2 + 1))) {
    *(undefined2 *)(*param_2 + (ulonglong)uVar4 * 2) = 0x2a;
  }
  if (uVar1 < 0x6291000) {
    if ((param_6 != '\0') || ((param_5 >> 8 & 1) != 0)) {
      if ((*(uint *)((longlong)param_2 + 0xc) < 0x1a) &&
         (uVar4 = FUN_180007a20(param_2,0x1a), uVar4 == 0)) {
        *(undefined4 *)(param_2 + 1) = 0;
        *(undefined2 *)*param_2 = 0;
      }
      else {
        puVar2 = (undefined8 *)*param_2;
        *(undefined4 *)(param_2 + 1) = 0xc;
        *(undefined2 *)(puVar2 + 3) = 0;
        *puVar2 = 0x62006d00640069;
        puVar2[1] = 0x6e007400620072;
        puVar2[2] = 0x6c006c0064002e;
      }
    }
    iVar7 = (int)param_2[1] + -0xb;
    if ((iVar7 < 0) ||
       (iVar7 = _wcsnicmp((wchar_t *)(*param_2 + (longlong)iVar7 * 2),L"firefox.exe",0xb),
       iVar7 != 0)) {
      bVar3 = true;
    }
    if (!bVar3) {
      return param_2;
    }
  }
  FUN_1800125d0(param_2,L"|%hu:%hu:%hu:%hu:%u:%u",0x2d,
                (ulonglong)*(ushort *)(DAT_1800898c0 + 0x20ec));
  return param_2;
}

