// rea decompile_all
// name: FUN_180059390
// address: 0x180059390
// body: available
// range: 0x180059390-0x1800596a0 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180059390(longlong param_1,longlong param_2,longlong *param_3,char param_4)

{
  void *_Dst;
  char *_Src;
  int iVar1;
  uint uVar2;
  longlong *plVar3;
  longlong *plVar4;
  undefined4 extraout_var;
  longlong *extraout_RAX;
  longlong *extraout_RAX_00;
  ushort uVar5;
  longlong *plVar6;
  uint uVar7;
  _SYSTEMTIME local_58;
  char *local_48;
  undefined8 local_40;
  undefined2 local_38;
  
  plVar3 = (longlong *)FUN_1800015f8(*(longlong **)(param_2 + 0xe8),0,0x180088128,0x180088290,0);
  plVar4 = plVar3;
  if (plVar3 != (longlong *)0x0) {
    if ((char)plVar3[7] < '\x01') {
      if (((int)param_3[1] == 0) || (param_4 == '\0')) goto LAB_1800593f6;
    }
    else if ((int)param_3[1] == 0) {
      if ((*(int *)(param_1 + 0x188) != 0) && ((*(byte *)(param_2 + 0x40) & 0x40) != 0)) {
        plVar4 = (longlong *)(DAT_1800898c0 + 0x2098);
        plVar6 = (longlong *)*plVar4;
        if ((plVar6 != plVar4) && (plVar6 != (longlong *)0x0)) {
          while (*(short *)((longlong)plVar6 + 0x66) != (short)*(int *)(param_1 + 0x188)) {
            plVar4 = (longlong *)*plVar6;
            if ((plVar4 == (longlong *)plVar6[2]) || (plVar6 = plVar4, plVar4 == (longlong *)0x0))
            goto LAB_1800593f6;
          }
          if (*(int *)((longlong)plVar6 + 0x3c) != 0) {
            local_40 = 0;
            local_38 = 0;
            local_48 = (char *)&DAT_180089844;
            plVar4 = (longlong *)FUN_18000cf30(&local_48,(longlong *)(param_2 + 0x58),"n");
            if ((uint)local_40 != 0) {
              if (*(uint *)(param_1 + 0x38) == (uint)local_40) {
                iVar1 = strncmp(*(char **)(param_1 + 0x30),local_48,
                                (ulonglong)*(uint *)(param_1 + 0x38));
                plVar4 = (longlong *)CONCAT44(extraout_var,iVar1);
                if (iVar1 != 0) {
                  goto LAB_1800594ea;
                }
              }
              else {
LAB_1800594ea:
                uVar7 = (uint)local_40;
                if (*(undefined8 **)(param_1 + 0x30) != &DAT_180089844) {
                  free(*(undefined8 **)(param_1 + 0x30));
                  uVar7 = (uint)local_40;
                }
                _Src = local_48;
                plVar4 = (longlong *)(param_1 + 0x48);
                *(undefined1 *)(param_1 + 0x40) = (undefined1)local_38;
                *(int *)(param_1 + 0x3c) = local_40._4_4_;
                if (local_40._4_4_ == 0) {
                  *(undefined8 *)(param_1 + 0x38) = 0;
                  *(undefined8 **)(param_1 + 0x30) = &DAT_180089844;
                  *(undefined1 *)(param_1 + 0x58) = (undefined1)local_38;
LAB_18005957a:
                  *(undefined4 *)(param_1 + 0x50) = 0;
                  *(undefined1 *)*plVar4 = 0;
                }
                else {
                  *(char **)(param_1 + 0x30) = local_48;
                  *(uint *)(param_1 + 0x38) = uVar7;
                  local_40 = 0;
                  *(undefined1 *)(param_1 + 0x58) = (undefined1)local_38;
                  local_48 = (char *)&DAT_180089844;
                  if (((int)uVar7 < 1) ||
                     ((*(uint *)(param_1 + 0x54) < uVar7 + 1 &&
                      (uVar2 = FUN_180006060(plVar4,uVar7 + 1), uVar2 == 0)))) goto LAB_18005957a;
                  _Dst = (void *)*plVar4;
                  *(uint *)(param_1 + 0x50) = uVar7;
                  *(undefined1 *)((ulonglong)uVar7 + (longlong)_Dst) = 0;
                  memcpy(_Dst,_Src,(ulonglong)uVar7);
                }
                FUN_1800042b0((longlong *)
                              (*(longlong *)
                                (*(longlong *)(*(longlong *)(param_1 + 0x10) + 0x20) + 0x18) +
                              0x20c8),*(LPCWSTR *)((longlong)plVar6 + 0x34),plVar4,
                              &PTR_DAT_180088028);
                GetSystemTime(&local_58);
                uVar5 = (local_58.wYear - 0x7d1) * 0xc + local_58.wMonth;
                plVar4 = (longlong *)(ulonglong)uVar5;
                uVar5 = uVar5 * 0x1f + -0x20 + local_58.wDay;
                if (*(ushort *)((longlong)plVar6 + 0x6a) < uVar5) {
                  *(ushort *)((longlong)plVar6 + 0x6a) = uVar5;
                  plVar4 = (longlong *)FUN_18005c0f0((longlong)plVar6,(byte *)0x0,0,'\0');
                }
              }
              if (*(int *)(param_1 + 0x50) == 0) {
                if (local_48 != (char *)&DAT_180089844) {
                  free(local_48);
                  plVar4 = extraout_RAX;
                }
                goto LAB_1800593f6;
              }
              plVar4 = (longlong *)
                       FUN_18000d110((longlong *)(param_2 + 0x58),L"n",(longlong *)(param_1 + 0x48))
              ;
            }
            if ((*(int *)(param_1 + 0x228) != 0) && (*(int *)(param_1 + 0x210) == 0)) {
              plVar4 = (longlong *)
                       FUN_18000d110((longlong *)(param_2 + 0x58),(LPCWSTR)&DAT_18008ad60,
                                     (longlong *)(param_1 + 0x220));
            }
            if (local_48 != (char *)&DAT_180089844) {
              free(local_48);
              plVar4 = extraout_RAX_00;
            }
            goto LAB_180059674;
          }
        }
      }
      goto LAB_1800593f6;
    }
    plVar4 = (longlong *)FUN_18000d110((longlong *)(param_2 + 0x58),L"n",param_3);
LAB_180059674:
    if ('\0' < (char)plVar3[7]) {
      *(undefined1 *)(plVar3 + 7) = 0xff;
    }
    if ((*(short *)(param_2 + 0x40) != 0) &&
       (*(uint *)(param_2 + 0x40) = *(uint *)(param_2 + 0x40) & 0xffffffbf,
       *(short *)(param_2 + 0x40) == 0)) {
      return CONCAT71((int7)((ulonglong)plVar4 >> 8),1);
    }
  }
LAB_1800593f6:
  return (ulonglong)plVar4 & 0xffffffffffffff00;
}

