// rea decompile_all
// name: FUN_180009a90
// address: 0x180009a90
// body: available
// range: 0x180009a90-0x180009cf1 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180009a90(longlong *param_1)

{
  WCHAR WVar1;
  int iVar2;
  DWORD DVar3;
  ulonglong in_RAX;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  ushort uVar4;
  ulonglong uVar5;
  uint uVar7;
  WCHAR *pWVar8;
  bool bVar9;
  WCHAR local_res8;
  undefined2 uStackX_a;
  undefined2 local_resc;
  WCHAR local_648 [258];
  short local_444;
  WCHAR local_438 [520];
  ulonglong uVar6;
  
  if (3 < *(uint *)(param_1 + 1)) {
    iVar2 = _wcsnicmp((wchar_t *)*param_1,L"\\??\\",4);
    in_RAX = CONCAT44(extraout_var,iVar2);
    if (iVar2 == 0) {
      in_RAX = FUN_180007cc0(param_1,0,4);
    }
  }
  if (1 < *(uint *)(param_1 + 1)) {
    uVar4 = *(ushort *)*param_1;
    if ((((uVar4 & 0xff00) == 0) &&
        (uVar5 = (ulonglong)(byte)uVar4, ((&DAT_18006a4d0)[uVar5 * 4] & 6) != 0)) &&
       (((ushort *)*param_1)[1] == 0x3a)) {
LAB_180009cee:
      return CONCAT71((int7)(uVar5 >> 8),1);
    }
    DVar3 = GetLogicalDriveStringsW(0x207,local_438);
    in_RAX = CONCAT44(extraout_var_00,DVar3);
    if (DVar3 != 0) {
      pWVar8 = local_438;
      uStackX_a = 0x3a;
      local_resc = 0;
      local_res8 = local_438[0];
      while (in_RAX = (ulonglong)(ushort)local_res8, local_res8 != L'\0') {
        DVar3 = QueryDosDeviceW(&local_res8,local_648,0x103);
        if (DVar3 != 0) {
          uVar5 = 0xffffffffffffffff;
          do {
            uVar6 = uVar5;
            uVar5 = uVar6 + 1;
          } while (local_648[uVar5] != L'\0');
          if (((uint)uVar5 < *(uint *)(param_1 + 1)) &&
             (((wchar_t *)*param_1)[uVar5 & 0xffffffff] == L'\\')) {
            bVar9 = local_444 == 8;
            uVar7 = 0x103;
            if (bVar9) {
              uVar7 = 0x101;
            }
            if (uVar7 <= *(uint *)(param_1 + 1)) {
              iVar2 = _wcsnicmp((wchar_t *)*param_1,local_648,(ulonglong)uVar7);
              if (iVar2 == 0) {
                if ((bVar9) && (uVar7 != *(uint *)(param_1 + 1))) {
                  uVar4 = 0xffff;
                  if ((ushort)((local_648[uVar7] | 0x20U) - 0x61U) < 0x1a) {
                    uVar4 = 0xffdf;
                  }
                  if (((local_648[uVar7] ^ *(ushort *)(*param_1 + (ulonglong)uVar7 * 2)) & uVar4) !=
                      0) goto LAB_180009c61;
                }
                if ((int)param_1[1] != 0) {
                  *(WCHAR *)*param_1 = local_res8;
                }
                if (1 < *(uint *)(param_1 + 1)) {
                  *(undefined2 *)(*param_1 + 2) = uStackX_a;
                }
                uVar5 = FUN_180007cc0(param_1,2,(int)uVar6 - 1);
                goto LAB_180009cee;
              }
            }
          }
        }
LAB_180009c61:
        do {
          WVar1 = *pWVar8;
          pWVar8 = pWVar8 + 1;
        } while (WVar1 != L'\0');
        local_res8 = *pWVar8;
      }
    }
  }
  return in_RAX & 0xffffffffffffff00;
}

