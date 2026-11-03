// rea decompile_all
// name: FUN_180019fa0
// address: 0x180019fa0
// body: available
// range: 0x180019fa0-0x18001a527 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Function: __chkstk replaced with injection: alloca_probe */
/* WARNING: Removing unreachable block (ram,0x00018001a340) */
/* WARNING: Removing unreachable block (ram,0x00018001a35b) */
/* WARNING: Removing unreachable block (ram,0x00018001a363) */
/* WARNING: Removing unreachable block (ram,0x00018001a372) */
/* WARNING: Removing unreachable block (ram,0x00018001a3a2) */
/* WARNING: Removing unreachable block (ram,0x00018001a3c5) */
/* WARNING: Removing unreachable block (ram,0x00018001a3ca) */
/* WARNING: Removing unreachable block (ram,0x00018001a3d1) */
/* WARNING: Removing unreachable block (ram,0x00018001a3d9) */
/* WARNING: Removing unreachable block (ram,0x00018001a3f3) */
/* WARNING: Removing unreachable block (ram,0x00018001a400) */
/* WARNING: Removing unreachable block (ram,0x00018001a405) */
/* WARNING: Removing unreachable block (ram,0x00018001a415) */
/* WARNING: Removing unreachable block (ram,0x00018001a41d) */
/* WARNING: Removing unreachable block (ram,0x00018001a426) */
/* WARNING: Removing unreachable block (ram,0x00018001a430) */
/* WARNING: Removing unreachable block (ram,0x00018001a43c) */
/* WARNING: Removing unreachable block (ram,0x00018001a45b) */
/* WARNING: Removing unreachable block (ram,0x00018001a461) */
/* WARNING: Removing unreachable block (ram,0x00018001a471) */
/* WARNING: Removing unreachable block (ram,0x00018001a47d) */
/* WARNING: Removing unreachable block (ram,0x00018001a4a1) */
/* WARNING: Removing unreachable block (ram,0x00018001a40d) */
/* WARNING: Removing unreachable block (ram,0x00018001a3a7) */
/* WARNING: Removing unreachable block (ram,0x00018001a3b0) */
/* WARNING: Removing unreachable block (ram,0x00018001a3bd) */
/* WARNING: Removing unreachable block (ram,0x00018001a377) */
/* WARNING: Removing unreachable block (ram,0x00018001a381) */
/* WARNING: Removing unreachable block (ram,0x00018001a38a) */
/* WARNING: Removing unreachable block (ram,0x00018001a394) */
/* WARNING: Removing unreachable block (ram,0x00018001a4a7) */
/* WARNING: Removing unreachable block (ram,0x00018001a4bb) */
/* WARNING: Removing unreachable block (ram,0x00018001a4c0) */

undefined8 FUN_180019fa0(longlong param_1)

{
  byte *pbVar1;
  byte bVar2;
  void *_Src;
  uint uVar3;
  int iVar4;
  uint extraout_EAX;
  FILE *_File;
  undefined **ppuVar6;
  undefined **extraout_RAX;
  longlong lVar7;
  ulonglong _Size;
  byte *_Src_00;
  wchar_t *pwVar8;
  ulonglong uVar9;
  bool bVar10;
  wchar_t *local_20a0;
  undefined8 local_2098;
  undefined2 local_2090;
  undefined1 local_2088 [24];
  longlong local_2070;
  longlong local_2060;
  undefined **local_2048;
  byte *local_2040;
  ulonglong local_2038;
  byte local_2030 [8168];
  undefined8 uStack_48;
  size_t sVar5;
  
  uStack_48 = 0x180019fc3;
  local_2040 = local_2030;
  local_2038 = 0x1fe0;
  local_20a0 = (wchar_t *)&DAT_180089844;
  uVar9 = 0;
  local_2048 = AutoBuffer<8160>::vftable;
  local_2098 = 0;
  local_2090 = 0x1ff;
  uVar3 = FUN_180007a20(&local_20a0,*(int *)(param_1 + 0x13b0) * 2 + 0x16);
  pwVar8 = local_20a0;
  if (uVar3 != 0) {
    uVar3 = *(uint *)(param_1 + 0x13b0);
    _Src = *(void **)(param_1 + 0x13a8);
    local_20a0[uVar3] = L'\0';
    memcpy(local_20a0,_Src,(ulonglong)(uVar3 * 2));
    pwVar8[(ulonglong)uVar3 + 10] = L'\0';
    builtin_wcsncpy(pwVar8 + uVar3,L"\\idmfc.dat",10);
  }
  bVar10 = *(longlong *)(param_1 + 0x1400) != 0;
  _File = _wfopen(pwVar8,L"rb");
  if (_File != (FILE *)0x0) {
    iVar4 = _fileno(_File);
    iVar4 = _fstat64(iVar4,local_2088);
    if (((-1 < iVar4) && (bVar10 = *(longlong *)(param_1 + 0x1400) != local_2060, bVar10)) &&
       (local_2070 < 0x2801)) {
      _Size = local_2070 + 1;
      if (local_2038 < _Size) {
        if ((code *)local_2048[1] == FUN_18001b780) {
          FUN_18001b780((longlong)&local_2048,'\0');
        }
        else {
          (*(code *)local_2048[1])();
        }
        local_2040 = malloc(_Size);
        local_2038 = uVar9;
        if (local_2040 != (byte *)0x0) {
          local_2038 = _Size;
        }
      }
      if (local_2040 != (byte *)0x0) {
        sVar5 = fread(local_2040,1,local_2038 - 1,_File);
        extraout_EAX = (uint)sVar5;
        if (9 < (int)extraout_EAX) {
          local_2040[(int)extraout_EAX] = 0;
          *(undefined2 *)(param_1 + 0x1408) = 1;
          do {
            pbVar1 = local_2040;
            iVar4 = strncmp((char *)local_2040,&DAT_180076160,3);
            uVar3 = extraout_EAX;
            if (iVar4 == 0) {
              uVar3 = extraout_EAX - 3;
            }
            _Src_00 = pbVar1 + 3;
            if (iVar4 != 0) {
              _Src_00 = pbVar1;
            }
            lVar7 = 0;
            pwVar8 = local_20a0;
            if (0 < (int)uVar3) {
              do {
                if ((*(byte *)(&DAT_18006e420 + _Src_00[lVar7]) & 2) == 0) break;
                lVar7 = lVar7 + 1;
              } while (lVar7 < (int)uVar3);
              if ((2 < lVar7) && (_Src_00[lVar7] == 0x3d)) {
                pbVar1 = _Src_00;
                goto joined_r0x00018001a221;
              }
            }
            if ((char)uVar9 != '\0') break;
            lVar7 = param_1 + 0x84;
            FUN_180005d80(lVar7);
            *(undefined1 *)(lVar7 + 0x10a4) = 0;
            FUN_180005cd0(lVar7,(longlong)local_2040,extraout_EAX,local_2040);
            uVar9 = 1;
          } while( true );
        }
      }
    }
  }
LAB_18001a256:
  if (bVar10) {
    FUN_180007180((undefined8 *)(param_1 + 0x12b8));
    *(undefined8 *)(param_1 + 0x1400) = 0;
  }
  if (_File != (FILE *)0x0) {
    fclose(_File);
  }
  if (pwVar8 != (wchar_t *)&DAT_180089844) {
    free(pwVar8 + -2);
  }
  ppuVar6 = MemBuffer::vftable;
  local_2048 = MemBuffer::vftable;
  if (local_2040 == local_2030) {
    local_2040 = (byte *)0x0;
  }
  if (local_2040 != (byte *)0x0) {
    free(local_2040);
    ppuVar6 = extraout_RAX;
  }
  return CONCAT71((int7)((ulonglong)ppuVar6 >> 8),1);
  while (bVar2 = *pbVar1, pbVar1 = pbVar1 + 1, bVar2 != 10) {
joined_r0x00018001a221:
    if (_Src_00 + uVar3 <= pbVar1) goto LAB_18001a256;
  }
  do {
    iVar4 = sscanf((char *)_Src_00," FORMAT=%hu%n");
    if ((iVar4 == 1) || (iVar4 = sscanf((char *)_Src_00," LINES=%u%n"), iVar4 == 1)) {
      _Src_00 = _Src_00 + ((ulonglong)(param_1 + 0x1408) & 0xffffffff);
    }
    else {
      for (; _Src_00 < pbVar1; _Src_00 = _Src_00 + 1) {
        if (*_Src_00 == 0x3b) goto LAB_18001a2f1;
      }
      _Src_00 = (byte *)0x0;
    }
LAB_18001a2f1:
    pwVar8 = local_20a0;
    if (_Src_00 == (byte *)0x0) goto LAB_18001a256;
    if (*_Src_00 != 0x3b) break;
    _Src_00 = _Src_00 + 1;
  } while( true );
  do {
    bVar2 = *_Src_00;
    _Src_00 = _Src_00 + 1;
  } while ((*(byte *)(&DAT_18006e420 + bVar2) & 1) != 0);
  goto LAB_18001a256;
}

