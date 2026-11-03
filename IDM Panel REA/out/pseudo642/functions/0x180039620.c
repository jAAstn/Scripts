// rea decompile_all
// name: FUN_180039620
// address: 0x180039620
// body: available
// range: 0x180039620-0x180039af6 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180039620(longlong param_1,longlong *param_2)

{
  int iVar1;
  void *pvVar2;
  size_t _Size;
  u_short uVar3;
  DWORD DVar4;
  longlong lVar5;
  longlong lVar6;
  undefined2 *puVar7;
  undefined4 *puVar8;
  uint uVar9;
  ulonglong _Size_00;
  ulonglong uVar10;
  undefined8 uVar11;
  undefined4 *_Dst;
  ulonglong *_Dst_00;
  undefined2 *local_38;
  ulonglong local_30;
  undefined2 local_28;
  
  uVar10 = 0;
  if (((char)param_2[6] == '\0') || (*(int *)((longlong)param_2 + 0x34) == 0)) {
    iVar1 = *(int *)(param_1 + 0x4c);
    *(int *)(param_1 + 0x4c) = iVar1 + 1;
    if ((char)param_2[6] == '\0') {
      if (iVar1 != 0) {
        *(int *)((longlong)param_2 + 0x34) = iVar1;
      }
      uVar9 = (int)param_2[10] * 0x15 + 0x31;
      if (*(uint *)((longlong)param_2 + 0xc) < uVar9) {
        FUN_180005e30(param_2,uVar9);
      }
      FUN_1800049e0(param_2,"MSG#%u#%u#%u#%u",0,(ulonglong)*(uint *)((longlong)param_2 + 0x34));
      if ((int)param_2[10] != 0) {
        do {
          uVar9 = (int)param_2[1] + 2;
          if ((uVar9 <= *(uint *)((longlong)param_2 + 0xc)) ||
             (uVar9 = FUN_180005e30(param_2,uVar9), uVar9 != 0)) {
            *(undefined1 *)((ulonglong)*(uint *)(param_2 + 1) + *param_2) = 0x3a;
            *(int *)(param_2 + 1) = (int)param_2[1] + 1;
            *(undefined1 *)((ulonglong)*(uint *)(param_2 + 1) + *param_2) = 0;
          }
          FUN_180029ca0(param_2,&DAT_18006c748 +
                                (ulonglong)*(byte *)(param_2 + uVar10 * 2 + 0xb) * 5,0x14,
                        param_2[(uVar10 + 6) * 2]);
          uVar9 = (int)uVar10 + 1;
          uVar10 = (ulonglong)uVar9;
        } while (uVar9 < *(uint *)(param_2 + 10));
      }
      lVar5 = param_2[4];
      uVar10 = lVar5 + 1;
      if ((uVar10 <= (ulonglong)param_2[5]) ||
         ((lVar5 = FUN_180003280(param_2 + 3,uVar10), lVar5 != 0 &&
          (lVar5 = param_2[4], param_2[3] + lVar5 != 0)))) {
        *(undefined1 *)(lVar5 + param_2[3]) = 0x3b;
        param_2[4] = uVar10;
      }
      *(undefined1 *)(param_2 + 6) = 1;
    }
  }
  uVar10 = (ulonglong)*(uint *)(param_2 + 1) + param_2[4];
  if (*(char *)(param_1 + 0x38) == '\x04') {
    local_30 = 0;
    local_38 = &DAT_1800847c4;
    local_28 = 0;
    FUN_180005e30(&local_38,0xd2);
    uVar11 = 200;
    if ((*(byte *)(param_2 + 8) & 4) != 0) {
      uVar11 = 300;
    }
    FUN_1800049e0((longlong *)&local_38,"HTTP/1.0 %u IDM\r\n",0,uVar11);
    if ((int)param_2[7] == 1) {
      FUN_180029ca0((longlong *)&local_38,"X-IDM-Status: %llu\r\n",0,param_2[0xe]);
    }
    FUN_180029ca0((longlong *)&local_38,
                  "Content-Type: text/plain\r\nContent-Length: %u\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: no-cache\r\nPragma: no-cache\r\nConnection: close\r\n\r\n"
                  ,0x98,uVar10);
    FUN_180003280((undefined8 *)(param_1 + 0x78),
                  (local_30 & 0xffffffff) + *(longlong *)(param_1 + 0x80) + uVar10);
    puVar7 = local_38;
    lVar5 = *(longlong *)(param_1 + 0x80);
    _Size_00 = local_30 & 0xffffffff;
    uVar10 = lVar5 + _Size_00;
    if ((uVar10 <= *(ulonglong *)(param_1 + 0x88)) ||
       ((lVar5 = FUN_180003280((undefined8 *)(param_1 + 0x78),uVar10), lVar5 != 0 &&
        (lVar5 = *(longlong *)(param_1 + 0x80), *(longlong *)(param_1 + 0x78) + lVar5 != 0)))) {
      memcpy((void *)(*(longlong *)(param_1 + 0x78) + lVar5),puVar7,_Size_00);
      *(ulonglong *)(param_1 + 0x80) = uVar10;
    }
    uVar9 = *(uint *)(param_2 + 1);
    lVar5 = *(longlong *)(param_1 + 0x80);
    pvVar2 = (void *)*param_2;
    uVar10 = lVar5 + (ulonglong)uVar9;
    if ((uVar10 <= *(ulonglong *)(param_1 + 0x88)) ||
       ((lVar5 = FUN_180003280((undefined8 *)(param_1 + 0x78),uVar10), lVar5 != 0 &&
        (lVar5 = *(longlong *)(param_1 + 0x80), *(longlong *)(param_1 + 0x78) + lVar5 != 0)))) {
      memcpy((void *)(*(longlong *)(param_1 + 0x78) + lVar5),pvVar2,(ulonglong)uVar9);
      *(ulonglong *)(param_1 + 0x80) = uVar10;
    }
    _Size = param_2[4];
    if (_Size != 0) {
      lVar5 = *(longlong *)(param_1 + 0x80);
      pvVar2 = (void *)param_2[3];
      uVar10 = _Size + lVar5;
      if ((uVar10 <= *(ulonglong *)(param_1 + 0x88)) ||
         ((lVar5 = FUN_180003280((undefined8 *)(param_1 + 0x78),uVar10), lVar5 != 0 &&
          (lVar5 = *(longlong *)(param_1 + 0x80), *(longlong *)(param_1 + 0x78) + lVar5 != 0)))) {
        memcpy((void *)(*(longlong *)(param_1 + 0x78) + lVar5),pvVar2,_Size);
        *(ulonglong *)(param_1 + 0x80) = uVar10;
      }
    }
    FUN_180038170(param_1);
    *(undefined1 *)(param_1 + 0x38) = 5;
    if (local_38 != &DAT_1800847c4) {
      free(local_38);
    }
  }
  else {
    if (*(longlong *)(param_1 + 0x128) != -1) {
      if (*(char *)(param_1 + 0x48) != '\0') {
        uVar10 = uVar10 + 2;
      }
      lVar5 = FUN_180003280((undefined8 *)(param_1 + 0x78),
                            *(longlong *)(param_1 + 0x80) + 4 + uVar10);
      if (lVar5 != 0) {
        puVar8 = (undefined4 *)(*(longlong *)(param_1 + 0x78) + *(longlong *)(param_1 + 0x80));
        if (puVar8 != (undefined4 *)0x0) {
          _Dst = puVar8 + 1;
          *(ulonglong *)(param_1 + 0x80) = *(longlong *)(param_1 + 0x80) + 4 + uVar10;
          *puVar8 = (int)uVar10;
          if (*(char *)(param_1 + 0x48) != '\0') {
            *(undefined1 *)((longlong)puVar8 + uVar10 + 3) = 0x22;
            *(undefined1 *)_Dst = 0x22;
            _Dst = (undefined4 *)((longlong)puVar8 + 5);
          }
          memcpy(_Dst,(void *)*param_2,(ulonglong)*(uint *)(param_2 + 1));
          memcpy((undefined1 *)((ulonglong)*(uint *)(param_2 + 1) + (longlong)_Dst),
                 (void *)param_2[3],param_2[4]);
          FUN_180037cc0(param_1);
          goto LAB_180039936;
        }
      }
LAB_180039ae0:
      FUN_180038260(param_1,'\x01');
      FUN_180037dc0(param_1);
      return;
    }
    if (*(longlong *)(param_1 + 0xa0) != -1) {
      if (uVar10 < 0x7e) {
        lVar5 = 2;
      }
      else {
        lVar5 = 10;
        if (uVar10 < 0x10000) {
          lVar5 = 4;
        }
      }
      lVar6 = FUN_180003280((undefined8 *)(param_1 + 0x78),
                            *(longlong *)(param_1 + 0x80) + lVar5 + uVar10);
      if ((lVar6 == 0) ||
         (puVar7 = (undefined2 *)(*(longlong *)(param_1 + 0x78) + *(longlong *)(param_1 + 0x80)),
         puVar7 == (undefined2 *)0x0)) goto LAB_180039ae0;
      *(longlong *)(param_1 + 0x80) = *(longlong *)(param_1 + 0x80) + lVar5 + uVar10;
      _Dst_00 = (ulonglong *)(puVar7 + 1);
      *puVar7 = 0x82;
      if (uVar10 < 0x7e) {
        *(byte *)((longlong)puVar7 + 1) = (byte)uVar10 & 0x7f;
      }
      else if (uVar10 < 0x10000) {
        *(undefined1 *)((longlong)puVar7 + 1) = 0x7e;
        uVar3 = htons((u_short)uVar10);
        *(u_short *)_Dst_00 = uVar3;
        _Dst_00 = (ulonglong *)(puVar7 + 2);
      }
      else {
        *(undefined1 *)((longlong)puVar7 + 1) = 0x7f;
        *_Dst_00 = uVar10 >> 0x38 | (uVar10 & 0xff000000000000) >> 0x28 |
                   (uVar10 & 0xff0000000000) >> 0x18 | (uVar10 & 0xff00000000) >> 8 |
                   (uVar10 & 0xff000000) << 8 | (uVar10 & 0xff0000) << 0x18 |
                   (uVar10 & 0xff00) << 0x28 | uVar10 << 0x38;
        _Dst_00 = (ulonglong *)(puVar7 + 5);
      }
      memcpy(_Dst_00,(void *)*param_2,(ulonglong)*(uint *)(param_2 + 1));
      memcpy((void *)((ulonglong)*(uint *)(param_2 + 1) + (longlong)_Dst_00),(void *)param_2[3],
             param_2[4]);
      FUN_180038170(param_1);
    }
  }
LAB_180039936:
  iVar1 = *(int *)(param_1 + 0x54);
  if (iVar1 != 0) {
    DVar4 = GetTickCount();
    *(DWORD *)(param_1 + 0x58) = DVar4 + iVar1;
  }
  return;
}

