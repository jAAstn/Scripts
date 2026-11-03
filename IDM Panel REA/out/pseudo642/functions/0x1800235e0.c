// rea decompile_all
// name: FUN_1800235e0
// address: 0x1800235e0
// body: available
// range: 0x1800235e0-0x180023767 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 FUN_1800235e0(undefined8 *param_1,void *param_2,uint param_3)

{
  ulonglong uVar1;
  void *_Src;
  ulonglong uVar2;
  UINT UVar3;
  UINT UVar4;
  BSTR _Dst;
  int *piVar5;
  uint ui;
  uint uVar6;
  
  if ((param_2 == (void *)0x0) || (((BSTR)*param_1 != (BSTR)0x0 && (param_3 == 0)))) {
    return 0;
  }
  if ((int)param_3 < 0) {
    return 0x80070057;
  }
  UVar3 = SysStringLen((BSTR)*param_1);
  if (param_3 <= ~UVar3) {
    ui = UVar3 + param_3;
    uVar1 = (ulonglong)ui * 2;
    if (uVar1 < 0x100000000) {
      uVar2 = (ulonglong)UVar3 * 2;
      if (uVar2 < 0x100000000) {
        _Dst = SysAllocStringLen((OLECHAR *)0x0,ui);
        if (_Dst == (BSTR)0x0) {
          return 0x8007000e;
        }
        UVar4 = SysStringLen((BSTR)*param_1);
        if (UVar4 != 0) {
          _Src = (void *)*param_1;
          uVar6 = (uint)uVar2;
          if (uVar6 != 0) {
            if ((_Src == (void *)0x0) || ((uint)uVar1 < uVar6)) {
              memset(_Dst,0,uVar1 & 0xffffffff);
              if (_Src == (void *)0x0) {
                piVar5 = _errno();
                *piVar5 = 0x16;
              }
              else {
                if (uVar6 <= (uint)uVar1) goto LAB_18002370d;
                piVar5 = _errno();
                *piVar5 = 0x22;
              }
              FUN_1800010a4();
            }
            else {
              memcpy(_Dst,_Src,uVar2 & 0xffffffff);
            }
          }
        }
LAB_18002370d:
        if ((longlong)(int)param_3 * 2 != 0) {
          if (_Dst + UVar3 == (BSTR)0x0) {
            piVar5 = _errno();
            *piVar5 = 0x16;
            FUN_1800010a4();
          }
          else {
            memcpy(_Dst + UVar3,param_2,(longlong)(int)param_3 * 2);
          }
        }
        _Dst[ui] = L'\0';
        SysFreeString((BSTR)*param_1);
        *param_1 = _Dst;
        return 0;
      }
    }
  }
  return 0x80070216;
}

