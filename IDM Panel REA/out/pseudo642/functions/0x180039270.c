// rea decompile_all
// name: FUN_180039270
// address: 0x180039270
// body: available
// range: 0x180039270-0x180039616 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180039270(longlong param_1)

{
  longlong *plVar1;
  size_t *psVar2;
  void *_Memory;
  bool bVar3;
  bool bVar4;
  byte bVar5;
  ushort uVar6;
  uint uVar7;
  uint *puVar8;
  longlong lVar9;
  byte bVar10;
  uint *puVar11;
  byte bVar12;
  ulonglong uVar13;
  size_t _Size;
  uint uVar14;
  byte *pbVar15;
  ulonglong uVar16;
  uint uVar17;
  ulonglong uVar18;
  ulonglong uVar19;
  uint *_Src;
  undefined1 local_res8;
  undefined7 uStackX_9;
  
  pbVar15 = (byte *)(*(longlong *)(param_1 + 0x60) + *(longlong *)(param_1 + 0x90));
  uVar19 = *(longlong *)(param_1 + 0x68) - *(longlong *)(param_1 + 0x90);
  if (1 < uVar19) {
    uVar18 = CONCAT71(uStackX_9,local_res8);
    _Src = (uint *)CONCAT71(uStackX_9,local_res8);
    do {
      bVar5 = *pbVar15;
      bVar12 = -((char)bVar5 >> 7);
      uVar17 = bVar5 & 0xf;
      if (uVar17 < 8) {
        bVar10 = (*(int *)(param_1 + 0xd8) == 0) != ((bVar5 & 0xf) != 0);
      }
      else {
        bVar10 = bVar12 ^ 1;
      }
      if ((bVar10 != 0) || (-1 < (char)pbVar15[1])) {
        FUN_180038260(param_1,'\x01');
        FUN_180037dc0(param_1);
        return;
      }
      uVar7 = (uint)pbVar15[1];
      uVar14 = 0;
      _Size = (size_t)(uVar7 & 0x7f);
      if (_Size < 0x7e) {
        uVar14 = *(uint *)(pbVar15 + 2);
        _Src = (uint *)(pbVar15 + 6);
        uVar18 = 5;
      }
      else if (uVar7 == 0x7e) {
        uVar6 = ntohs(*(u_short *)(pbVar15 + 2));
        uVar18 = 3;
        _Src = (uint *)(pbVar15 + 4);
        uVar14 = 0;
LAB_180039387:
        _Size = (size_t)uVar6;
      }
      else if (uVar7 == 0x7f) {
        uVar18 = *(ulonglong *)(pbVar15 + 2);
        _Src = (uint *)(pbVar15 + 10);
        _Size = uVar18 >> 0x38 | (uVar18 & 0xff000000000000) >> 0x28 |
                (uVar18 & 0xff0000000000) >> 0x18 | (uVar18 & 0xff00000000) >> 8 |
                (uVar18 & 0xff000000) << 8 | (uVar18 & 0xff0000) << 0x18 | (uVar18 & 0xff00) << 0x28
                | uVar18 << 0x38;
        uVar18 = 9;
      }
      else {
        if (uVar7 == 0xfe) {
          uVar6 = ntohs(*(u_short *)(pbVar15 + 2));
          _Src = (uint *)(pbVar15 + 8);
          uVar18 = 7;
          uVar14 = *(uint *)(pbVar15 + 4);
          goto LAB_180039387;
        }
        if (uVar7 == 0xff) {
          uVar16 = *(ulonglong *)(pbVar15 + 2);
          _Src = (uint *)(pbVar15 + 0xe);
          uVar14 = *(uint *)(pbVar15 + 10);
          uVar18 = 0xd;
          _Size = uVar16 >> 0x38 | (uVar16 & 0xff000000000000) >> 0x28 |
                  (uVar16 & 0xff0000000000) >> 0x18 | (uVar16 & 0xff00000000) >> 8 |
                  (uVar16 & 0xff000000) << 8 | (uVar16 & 0xff0000) << 0x18 |
                  (uVar16 & 0xff00) << 0x28 | uVar16 << 0x38;
        }
      }
      uVar16 = 0;
      uVar18 = uVar18 + 1 + _Size;
      if (uVar19 < uVar18) break;
      uVar19 = uVar19 - uVar18;
      pbVar15 = pbVar15 + uVar18;
      if (((bVar5 & 0xf) == 0) || (bVar12 == 0)) {
        bVar3 = true;
        bVar4 = true;
        if ((bVar5 & 0xf) == 0) {
          uVar17 = *(uint *)(param_1 + 0xd8);
        }
        else {
          *(uint *)(param_1 + 0xd8) = uVar17;
        }
        if (bVar12 != 0) {
          *(undefined4 *)(param_1 + 0xd8) = 0;
        }
      }
      else {
        bVar3 = false;
        bVar4 = false;
      }
      if ((uVar17 == 1) || (uVar17 == 2)) {
LAB_18003940e:
        if (uVar14 != 0) {
          bVar5 = (byte)_Size & 3;
          puVar11 = (uint *)((longlong)_Src + (_Size - bVar5));
          uVar13 = (ulonglong)((longlong)puVar11 + (3 - (longlong)_Src)) >> 2;
          if (puVar11 < _Src) {
            uVar13 = uVar16;
          }
          puVar8 = _Src;
          if ((uVar13 != 0) && (0xf < uVar13)) {
            do {
              uVar16 = uVar16 + 0x10;
              *puVar8 = *puVar8 ^ uVar14;
              puVar8[1] = puVar8[1] ^ uVar14;
              puVar8[2] = puVar8[2] ^ uVar14;
              puVar8[3] = puVar8[3] ^ uVar14;
              puVar8[4] = uVar14 ^ puVar8[4];
              puVar8[5] = uVar14 ^ puVar8[5];
              puVar8[6] = uVar14 ^ puVar8[6];
              puVar8[7] = uVar14 ^ puVar8[7];
              puVar8[8] = uVar14 ^ puVar8[8];
              puVar8[9] = uVar14 ^ puVar8[9];
              puVar8[10] = uVar14 ^ puVar8[10];
              puVar8[0xb] = uVar14 ^ puVar8[0xb];
              puVar8[0xc] = uVar14 ^ puVar8[0xc];
              puVar8[0xd] = uVar14 ^ puVar8[0xd];
              puVar8[0xe] = uVar14 ^ puVar8[0xe];
              puVar8[0xf] = uVar14 ^ puVar8[0xf];
              puVar8 = puVar8 + 0x10;
            } while (uVar16 < (uVar13 & 0xfffffffffffffff0));
          }
          for (; puVar8 < puVar11; puVar8 = puVar8 + 1) {
            *puVar8 = *puVar8 ^ uVar14;
          }
          if (bVar5 != 1) {
            if (bVar5 != 2) {
              if (bVar5 != 3) goto LAB_1800394e0;
              *(byte *)((longlong)puVar11 + 2) =
                   *(byte *)((longlong)puVar11 + 2) ^ (byte)(uVar14 >> 0x10);
            }
            *(byte *)((longlong)puVar11 + 1) =
                 *(byte *)((longlong)puVar11 + 1) ^ (byte)(uVar14 >> 8);
          }
          *(byte *)puVar11 = (byte)*puVar11 ^ (byte)uVar14;
        }
LAB_1800394e0:
        if ((bVar3) && (plVar1 = (longlong *)(param_1 + 0xe0), _Src != (uint *)0x0)) {
          lVar9 = *(longlong *)(param_1 + 0xe8);
          uVar16 = lVar9 + _Size;
          bVar3 = bVar4;
          if ((uVar16 <= *(ulonglong *)(param_1 + 0xf0)) ||
             ((lVar9 = FUN_180003280(plVar1,uVar16), lVar9 != 0 &&
              (lVar9 = *(longlong *)(param_1 + 0xe8), *plVar1 + lVar9 != 0)))) {
            memcpy((void *)(*plVar1 + lVar9),_Src,_Size);
            *(ulonglong *)(param_1 + 0xe8) = uVar16;
          }
        }
        if (bVar12 != 0) {
          psVar2 = (size_t *)(param_1 + 0xe8);
          if (bVar3) {
            if (*(longlong *)(param_1 + 0xe0) != 0) {
              *(undefined1 *)(*(longlong *)(param_1 + 0xe0) + *psVar2) = 0;
            }
            _Src = *(uint **)(param_1 + 0xe0);
            _Size = *psVar2;
          }
          if (uVar17 == 9) {
            FUN_1800416f0(param_1,_Src,(uint)_Size);
          }
          else {
            FUN_180039b00(param_1,(int *)_Src,(uint)_Size,0);
          }
          if (bVar4) {
            _Memory = *(void **)(param_1 + 0xe0);
            if (_Memory != (void *)0x0) {
              free(_Memory);
            }
            *psVar2 = 0;
            *(undefined8 *)(param_1 + 0xe0) = 0;
            *(undefined8 *)(param_1 + 0xf0) = 0;
          }
        }
      }
      else {
        if (uVar17 == 8) {
          FUN_180038260(param_1,'\x01');
          return;
        }
        if (uVar17 == 9) goto LAB_18003940e;
      }
    } while (1 < uVar19);
  }
  *(ulonglong *)(param_1 + 0x90) = *(longlong *)(param_1 + 0x68) - uVar19;
  return;
}

