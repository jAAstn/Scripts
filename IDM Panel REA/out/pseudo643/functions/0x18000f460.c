// rea decompile_all
// name: FUN_18000f460
// address: 0x18000f460
// body: available
// range: 0x18000f460-0x18000f654 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_18000f460(ulonglong *param_1,longlong *param_2)

{
  uint uVar1;
  uint uVar2;
  longlong lVar3;
  uint uVar4;
  int iVar5;
  uint uVar6;
  ulonglong in_RAX;
  undefined4 extraout_var;
  undefined4 extraout_var_00;
  undefined4 extraout_var_01;
  char *_Str1;
  uint uVar7;
  char *_Str2;
  ulonglong uVar8;
  uint uVar9;
  ulonglong uVar10;
  size_t _MaxCount;
  char cVar11;
  bool bVar12;
  bool bVar13;
  
  if ((*(char *)((longlong)param_1 + 0x11) == '\0') && (*(char *)((longlong)param_2 + 0x11) == '\0')
     ) {
    cVar11 = '\0';
  }
  else {
    cVar11 = '\x01';
  }
  uVar1 = *(uint *)(param_2 + 1);
  uVar10 = 0;
  uVar2 = (uint)param_1[1];
  if (uVar1 != 0) {
    do {
      uVar9 = (uint)uVar10;
      uVar4 = FUN_180006cd0(param_2,0x7c,uVar9,0xffffffff,cVar11);
      if ((int)uVar4 < 0) {
        uVar4 = uVar1;
      }
      uVar8 = (ulonglong)uVar4;
      uVar7 = uVar4 - uVar9;
      in_RAX = 0;
      if ((uVar7 != 0) && (uVar7 - 1 <= uVar2)) {
        lVar3 = *param_2;
        if (*(char *)((ulonglong)(uVar4 - 1) + lVar3) == '*') {
          _Str2 = (char *)*param_1;
          in_RAX = (ulonglong)(uVar4 - 1);
          if ((_Str2 != (char *)0x0) && (in_RAX = uVar10 >> 0x1f, (char)(uVar10 >> 0x1f) == '\0')) {
            uVar4 = (uVar7 - 1) + uVar9;
            in_RAX = (ulonglong)uVar4;
            bVar12 = uVar4 < *(uint *)(param_2 + 1);
            bVar13 = uVar4 == *(uint *)(param_2 + 1);
LAB_18000f51a:
            if (bVar12 || bVar13) {
LAB_18000f526:
              _MaxCount = (size_t)(uVar7 - 1);
              _Str1 = (char *)((int)uVar9 + lVar3);
              if (cVar11 == '\0') {
LAB_18000f60d:
                iVar5 = strncmp(_Str1,_Str2,_MaxCount);
                in_RAX = CONCAT44(extraout_var_01,iVar5);
              }
              else {
                iVar5 = _strnicmp(_Str1,_Str2,_MaxCount);
                in_RAX = CONCAT44(extraout_var,iVar5);
              }
LAB_18000f613:
              if ((int)in_RAX == 0) {
                return CONCAT71((int7)(in_RAX >> 8),1);
              }
            }
          }
        }
        else if (*(char *)(uVar10 + lVar3) == '*') {
          uVar6 = (uVar2 - uVar7) + 1;
          if ((uint)param_1[1] < uVar6) {
            _Str2 = (char *)&DAT_180089844;
          }
          else {
            _Str2 = (char *)((ulonglong)uVar6 + *param_1);
            in_RAX = (ulonglong)uVar6;
            if (_Str2 == (char *)0x0) goto LAB_18000f617;
          }
          uVar9 = uVar9 + 1;
          in_RAX = 0;
          if (-1 < (int)uVar9) {
            bVar12 = uVar4 < *(uint *)(param_2 + 1);
            bVar13 = uVar4 == *(uint *)(param_2 + 1);
            goto LAB_18000f51a;
          }
        }
        else if (*(char *)(uVar10 + lVar3) == '~') {
          if ((uVar2 < uVar7) ||
             (in_RAX = *param_1, *(char *)((ulonglong)(uVar2 - uVar7) + *param_1) == '.')) {
            uVar4 = (uVar2 - uVar7) + 1;
            if ((uint)param_1[1] < uVar4) {
              _Str2 = (char *)&DAT_180089844;
            }
            else {
              _Str2 = (char *)((ulonglong)uVar4 + *param_1);
              in_RAX = (ulonglong)uVar4;
              if (_Str2 == (char *)0x0) goto LAB_18000f617;
            }
            uVar9 = uVar9 + 1;
            in_RAX = 0;
            if ((-1 < (int)uVar9) &&
               (uVar4 = uVar9 + (uVar7 - 1), in_RAX = (ulonglong)uVar4,
               uVar4 <= *(uint *)(param_2 + 1))) goto LAB_18000f526;
          }
        }
        else {
          in_RAX = uVar10;
          if ((((uVar2 == uVar7) && (_Str2 = (char *)*param_1, _Str2 != (char *)0x0)) &&
              (in_RAX = uVar10 >> 0x1f, (char)in_RAX == '\0')) && (uVar4 <= *(uint *)(param_2 + 1)))
          {
            _Str1 = (char *)((int)uVar9 + lVar3);
            _MaxCount = (size_t)uVar7;
            if (cVar11 == '\0') goto LAB_18000f60d;
            iVar5 = _strnicmp(_Str1,_Str2,_MaxCount);
            in_RAX = CONCAT44(extraout_var_00,iVar5);
            goto LAB_18000f613;
          }
        }
      }
LAB_18000f617:
      do {
        uVar4 = (int)uVar8 + 1;
        uVar8 = (ulonglong)uVar4;
      } while (*(char *)(uVar8 + *param_2) == '|');
      uVar10 = (ulonglong)uVar4;
    } while (uVar4 < uVar1);
  }
  return in_RAX & 0xffffffffffffff00;
}

