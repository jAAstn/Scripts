// rea decompile_all
// name: FUN_180035e20
// address: 0x180035e20
// body: available
// range: 0x180035e20-0x1800361a3 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180035e20(undefined8 *param_1,char param_2)

{
  uint uVar1;
  ulonglong uVar2;
  byte *_Memory;
  byte *_Memory_00;
  uint uVar3;
  int iVar4;
  ulonglong *puVar5;
  byte *_Dst;
  longlong lVar6;
  ulonglong _Size;
  undefined1 uVar7;
  byte bVar8;
  char *pcVar9;
  int local_res20 [2];
  byte *local_b8;
  uint local_b0;
  uint uStack_ac;
  undefined1 local_a8;
  undefined1 uStack_a7;
  LPCWSTR local_a0;
  uint local_98;
  byte local_90;
  undefined8 *local_88 [3];
  undefined8 *local_70 [3];
  undefined8 *local_58 [4];
  
  if (param_2 == '\0') {
    lVar6 = param_1[2];
    uVar7 = *(undefined1 *)(lVar6 + 0x33);
    uVar1 = *(uint *)(DAT_1800898c0 + 0x118c);
    bVar8 = 0xbe;
    if (*(char *)(lVar6 + 0x2e) != '\0') {
      bVar8 = 0x8c;
    }
    pcVar9 = &DAT_180089830;
    if (*(char **)(lVar6 + 0x38) != (char *)0x0) {
      pcVar9 = *(char **)(lVar6 + 0x38);
    }
    puVar5 = (ulonglong *)FUN_18000b7b0(local_res20,"data-options",pcVar9,*(uint *)(lVar6 + 0x40));
    uStack_a7 = 0;
    uVar2 = *puVar5;
    _Size = uVar2 >> 0x20;
    local_b0 = (uint)(uVar2 >> 0x20);
    if (0 < (int)local_b0) {
      uStack_ac = local_b0 + 0x10;
      local_a8 = uVar7;
      _Dst = malloc((ulonglong)uStack_ac);
      if (_Dst != (byte *)0x0) {
        _Dst[_Size] = 0;
        local_b8 = _Dst;
        memcpy(_Dst,pcVar9 + (uVar2 & 0xffffffff),_Size);
        iVar4 = FUN_180006cd0((longlong *)&local_b8,0x26,0,0xffffffff,'\0');
        if (-1 < iVar4) {
          FUN_18000f1d0((longlong *)&local_b8);
          _Size = (ulonglong)local_b0;
          _Dst = local_b8;
          uVar7 = local_a8;
        }
        if ((int)_Size != 0) {
          FUN_18001fa40(&local_b8,(byte *)"metadata",_Dst,_Size,uVar7,2,2);
          uVar7 = local_a8;
          uVar3 = local_b0;
          _Memory = local_b8;
          if (local_b0 != 0) {
            FUN_18001fa40(local_58,(byte *)"movieId",local_b8,(ulonglong)local_b0,local_a8,0,
                          0x7fffffff);
            FUN_18001fa40(&local_a0,(byte *)"title",_Memory,(ulonglong)uVar3,uVar7,0,0x7fffffff);
            FUN_18001fa40(local_70,(byte *)"hlsManifestUrl",_Memory,(ulonglong)uVar3,uVar7,0,
                          0x7fffffff);
            FUN_18001fa40(local_88,(byte *)"metadataUrl",_Memory,(ulonglong)uVar3,uVar7,0,0x7fffffff
                         );
            FUN_18001fa40(&local_b8,(byte *)"metadataEmbedded",_Memory,(ulonglong)uVar3,uVar7,0,
                          0x7fffffff);
            if (((local_98 != 0) &&
                (lVar6 = (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8) + param_1[2],
                local_98 != 0)) &&
               ((*(byte *)(lVar6 + 0xe0) <= bVar8 || (*(int *)(lVar6 + 0xd0) == 0)))) {
              *(byte *)(lVar6 + 0xe0) = bVar8;
              FUN_180007aa0((longlong *)(lVar6 + 200),local_a0,local_98,local_90,0);
            }
            _Memory_00 = local_b8;
            if ((0x6260204 < uVar1) && (local_b0 != 0)) {
              FUN_180046d00(param_1,(undefined8 *)
                                    (param_1[2] + 0x80 +
                                    (longlong)*(int *)(*(longlong *)(param_1[2] + 0x18) + 8)),
                            (char *)local_b8,&local_a0,bVar8,0,0,'\0','\x01');
            }
            if (_Memory_00 != (byte *)&DAT_180089844) {
              free(_Memory_00);
            }
            if (local_88[0] != &DAT_180089844) {
              free(local_88[0]);
            }
            if (local_70[0] != &DAT_180089844) {
              free(local_70[0]);
            }
            if (local_a0 != (LPCWSTR)&DAT_180089844) {
              free(local_a0);
            }
            if (local_58[0] != &DAT_180089844) {
              free(local_58[0]);
            }
          }
          if (_Memory != (byte *)&DAT_180089844) {
            free(_Memory);
          }
        }
        if (_Dst != (byte *)&DAT_180089844) {
          free(_Dst);
        }
      }
    }
  }
  return;
}

