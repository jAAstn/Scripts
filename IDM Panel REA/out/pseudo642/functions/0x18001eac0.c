// rea decompile_all
// name: FUN_18001eac0
// address: 0x18001eac0
// body: available
// range: 0x18001eac0-0x18001ec5d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18001eac0(longlong param_1,longlong param_2)

{
  ulonglong uVar1;
  void *_Dst;
  int iVar2;
  undefined8 uVar3;
  char *_Str;
  size_t sVar4;
  uint uVar5;
  longlong lVar6;
  uint uVar7;
  int local_res10 [2];
  longlong local_38 [2];
  char local_28 [16];
  
  if ((*(int *)(param_2 + 0x68) == 0) &&
     (local_res10[0] = *(int *)(param_2 + 0x20), local_res10[0] != 0)) {
    FUN_18001d0a0(local_38);
    uVar3 = FUN_18001d150(*(char **)(param_2 + 0x18),local_38,local_res10);
    if ((int)uVar3 != 0) {
      uVar5 = 2;
      uVar7 = local_res10[0] - 0xf;
      if (2 < uVar7) {
        do {
          iVar2 = _memicmp((void *)((ulonglong)uVar5 + local_38[0]),&DAT_1800739a8,7);
          if (iVar2 == 0) {
            uVar1 = *(ulonglong *)((longlong)((ulonglong)uVar5 + local_38[0]) + 8);
            _Str = _itoa((int)(double)(uVar1 >> 0x38 | (uVar1 & 0xff000000000000) >> 0x28 |
                                       (uVar1 & 0xff0000000000) >> 0x18 |
                                       (uVar1 & 0xff00000000) >> 8 | (uVar1 & 0xff000000) << 8 |
                                       (uVar1 & 0xff0000) << 0x18 | (uVar1 & 0xff00) << 0x28 |
                                      uVar1 << 0x38),local_28,10);
            if (_Str == (char *)0x0) {
              *(undefined1 *)(param_2 + 0x70) = 0;
            }
            else {
              sVar4 = strlen(_Str);
              *(undefined1 *)(param_2 + 0x70) = 0;
              iVar2 = (int)sVar4;
              if ((0 < iVar2) &&
                 ((iVar2 + 1U <= *(uint *)(param_2 + 0x6c) ||
                  (uVar5 = FUN_180005e30((undefined8 *)(param_2 + 0x60),iVar2 + 1U), uVar5 != 0))))
              {
                _Dst = *(void **)(param_2 + 0x60);
                *(int *)(param_2 + 0x68) = iVar2;
                *(undefined1 *)((sVar4 & 0xffffffff) + (longlong)_Dst) = 0;
                memcpy(_Dst,_Str,sVar4 & 0xffffffff);
                break;
              }
            }
            *(undefined4 *)(param_2 + 0x68) = 0;
            **(undefined1 **)(param_2 + 0x60) = 0;
            break;
          }
          uVar5 = uVar5 + 1;
        } while (uVar5 < uVar7);
      }
    }
    FUN_18001d0b0(local_38);
  }
  if (*(int *)(param_2 + 0x68) == 0) {
    *(undefined4 *)(param_2 + 0x90) = 1;
  }
  else {
    lVar6 = *(longlong *)(param_1 + 0x50);
    if (lVar6 != param_2) {
      do {
        iVar2 = _stricmp(*(char **)(lVar6 + 0x60),*(char **)(param_2 + 0x60));
        if (iVar2 == 0) {
          *(undefined4 *)(lVar6 + 0x90) = 1;
          *(undefined4 *)(param_2 + 0x90) = 1;
        }
        lVar6 = *(longlong *)(lVar6 + 0x98);
      } while (lVar6 != param_2);
      return;
    }
  }
  return;
}

