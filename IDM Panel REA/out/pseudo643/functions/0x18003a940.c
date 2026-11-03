// rea decompile_all
// name: FUN_18003a940
// address: 0x18003a940
// body: available
// range: 0x18003a940-0x18003ae13 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18003a940(longlong param_1,longlong *param_2)

{
  longlong *plVar1;
  int iVar2;
  void *pvVar3;
  size_t _Size;
  undefined8 *_Src;
  u_short uVar4;
  DWORD DVar5;
  longlong lVar6;
  longlong lVar7;
  undefined2 *puVar8;
  undefined4 *puVar9;
  uint uVar10;
  ulonglong _Size_00;
  ulonglong uVar11;
  undefined8 uVar12;
  undefined4 *_Dst;
  ulonglong *_Dst_00;
  undefined8 *local_38;
  ulonglong local_30;
  undefined2 local_28;
  
  uVar11 = 0;
  if (((char)param_2[6] == '\0') || (*(int *)((longlong)param_2 + 0x34) == 0)) {
    iVar2 = *(int *)(param_1 + 0x424);
    *(int *)(param_1 + 0x424) = iVar2 + 1;
    if ((char)param_2[6] == '\0') {
      if (iVar2 != 0) {
        *(int *)((longlong)param_2 + 0x34) = iVar2;
      }
      uVar10 = (int)param_2[10] * 0x15 + 0x31;
      if (*(uint *)((longlong)param_2 + 0xc) < uVar10) {
        FUN_180006060(param_2,uVar10);
      }
      FUN_180004c30(param_2,"MSG#%u#%u#%u#%u",0,(ulonglong)*(uint *)((longlong)param_2 + 0x34));
      if ((int)param_2[10] != 0) {
        do {
          uVar10 = (int)param_2[1] + 2;
          if ((uVar10 <= *(uint *)((longlong)param_2 + 0xc)) ||
             (uVar10 = FUN_180006060(param_2,uVar10), uVar10 != 0)) {
            *(undefined1 *)((ulonglong)*(uint *)(param_2 + 1) + *param_2) = 0x3a;
            *(int *)(param_2 + 1) = (int)param_2[1] + 1;
            *(undefined1 *)((ulonglong)*(uint *)(param_2 + 1) + *param_2) = 0;
          }
          FUN_18002a660(param_2,&DAT_180070718 +
                                (ulonglong)*(byte *)(param_2 + uVar11 * 2 + 0xb) * 5,0x14,
                        param_2[(uVar11 + 6) * 2]);
          uVar10 = (int)uVar11 + 1;
          uVar11 = (ulonglong)uVar10;
        } while (uVar10 < *(uint *)(param_2 + 10));
      }
      lVar6 = param_2[4];
      uVar11 = lVar6 + 1;
      if ((uVar11 <= (ulonglong)param_2[5]) ||
         ((lVar6 = FUN_180003340(param_2 + 3,uVar11), lVar6 != 0 &&
          (lVar6 = param_2[4], param_2[3] + lVar6 != 0)))) {
        *(undefined1 *)(lVar6 + param_2[3]) = 0x3b;
        param_2[4] = uVar11;
      }
      *(undefined1 *)(param_2 + 6) = 1;
    }
  }
  uVar11 = (ulonglong)*(uint *)(param_2 + 1) + param_2[4];
  if (*(char *)(param_1 + 0x410) == '\x04') {
    local_30 = 0;
    local_38 = &DAT_180089844;
    local_28 = 0;
    FUN_180006060(&local_38,0xd2);
    uVar12 = 200;
    if ((*(byte *)(param_2 + 8) & 4) != 0) {
      uVar12 = 300;
    }
    FUN_180004c30((longlong *)&local_38,"HTTP/1.0 %u IDM\r\n",0,uVar12);
    if ((int)param_2[7] == 1) {
      FUN_18002a660((longlong *)&local_38,"X-IDM-Status: %llu\r\n",0,param_2[0xe]);
    }
    FUN_18002a660((longlong *)&local_38,
                  "Content-Type: text/plain\r\nContent-Length: %u\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: no-cache\r\nPragma: no-cache\r\nConnection: close\r\n\r\n"
                  ,0x98,uVar11);
    plVar1 = (longlong *)(param_1 + 0x448);
    FUN_180003340(plVar1,(local_30 & 0xffffffff) + *(longlong *)(param_1 + 0x450) + uVar11);
    _Src = local_38;
    lVar6 = *(longlong *)(param_1 + 0x450);
    _Size_00 = local_30 & 0xffffffff;
    uVar11 = lVar6 + _Size_00;
    if ((uVar11 <= *(ulonglong *)(param_1 + 0x458)) ||
       ((lVar6 = FUN_180003340(plVar1,uVar11), lVar6 != 0 &&
        (lVar6 = *(longlong *)(param_1 + 0x450), *plVar1 + lVar6 != 0)))) {
      memcpy((void *)(*plVar1 + lVar6),_Src,_Size_00);
      *(ulonglong *)(param_1 + 0x450) = uVar11;
    }
    uVar10 = *(uint *)(param_2 + 1);
    lVar6 = *(longlong *)(param_1 + 0x450);
    pvVar3 = (void *)*param_2;
    uVar11 = lVar6 + (ulonglong)uVar10;
    if ((uVar11 <= *(ulonglong *)(param_1 + 0x458)) ||
       ((lVar6 = FUN_180003340(plVar1,uVar11), lVar6 != 0 &&
        (lVar6 = *(longlong *)(param_1 + 0x450), *plVar1 + lVar6 != 0)))) {
      memcpy((void *)(*plVar1 + lVar6),pvVar3,(ulonglong)uVar10);
      *(ulonglong *)(param_1 + 0x450) = uVar11;
    }
    _Size = param_2[4];
    plVar1 = (longlong *)(param_1 + 0x448);
    if (_Size != 0) {
      lVar6 = *(longlong *)(param_1 + 0x450);
      pvVar3 = (void *)param_2[3];
      uVar11 = _Size + lVar6;
      if ((uVar11 <= *(ulonglong *)(param_1 + 0x458)) ||
         ((lVar6 = FUN_180003340(plVar1,uVar11), lVar6 != 0 &&
          (lVar6 = *(longlong *)(param_1 + 0x450), *plVar1 + lVar6 != 0)))) {
        memcpy((void *)(*plVar1 + lVar6),pvVar3,_Size);
        *(ulonglong *)(param_1 + 0x450) = uVar11;
      }
    }
    FUN_1800394e0(param_1);
    *(undefined1 *)(param_1 + 0x410) = 5;
    if (local_38 != &DAT_180089844) {
      free(local_38);
    }
  }
  else {
    if (*(longlong *)(param_1 + 0x4f8) != -1) {
      if (*(char *)(param_1 + 0x420) != '\0') {
        uVar11 = uVar11 + 2;
      }
      lVar6 = FUN_180003340((undefined8 *)(param_1 + 0x448),
                            *(longlong *)(param_1 + 0x450) + 4 + uVar11);
      if (lVar6 != 0) {
        puVar9 = (undefined4 *)(*(longlong *)(param_1 + 0x448) + *(longlong *)(param_1 + 0x450));
        if (puVar9 != (undefined4 *)0x0) {
          _Dst = puVar9 + 1;
          *(ulonglong *)(param_1 + 0x450) = *(longlong *)(param_1 + 0x450) + 4 + uVar11;
          *puVar9 = (int)uVar11;
          if (*(char *)(param_1 + 0x420) != '\0') {
            *(undefined1 *)((longlong)puVar9 + uVar11 + 3) = 0x22;
            *(undefined1 *)_Dst = 0x22;
            _Dst = (undefined4 *)((longlong)puVar9 + 5);
          }
          memcpy(_Dst,(void *)*param_2,(ulonglong)*(uint *)(param_2 + 1));
          memcpy((undefined1 *)((ulonglong)*(uint *)(param_2 + 1) + (longlong)_Dst),
                 (void *)param_2[3],param_2[4]);
          FUN_180039000(param_1);
          goto LAB_18003ac45;
        }
      }
LAB_18003adfd:
      FUN_1800395e0(param_1,'\x01');
      FUN_180039110(param_1);
      return;
    }
    if (*(longlong *)(param_1 + 0x470) != -1) {
      if (uVar11 < 0x7e) {
        lVar6 = 2;
      }
      else {
        lVar6 = 10;
        if (uVar11 < 0x10000) {
          lVar6 = 4;
        }
      }
      lVar7 = FUN_180003340((longlong *)(param_1 + 0x448),
                            *(longlong *)(param_1 + 0x450) + lVar6 + uVar11);
      if ((lVar7 == 0) ||
         (puVar8 = (undefined2 *)(*(longlong *)(param_1 + 0x448) + *(longlong *)(param_1 + 0x450)),
         puVar8 == (undefined2 *)0x0)) goto LAB_18003adfd;
      *(longlong *)(param_1 + 0x450) = *(longlong *)(param_1 + 0x450) + lVar6 + uVar11;
      _Dst_00 = (ulonglong *)(puVar8 + 1);
      *puVar8 = 0x82;
      if (uVar11 < 0x7e) {
        *(byte *)((longlong)puVar8 + 1) = (byte)uVar11 & 0x7f;
      }
      else if (uVar11 < 0x10000) {
        *(undefined1 *)((longlong)puVar8 + 1) = 0x7e;
        uVar4 = htons((u_short)uVar11);
        *(u_short *)_Dst_00 = uVar4;
        _Dst_00 = (ulonglong *)(puVar8 + 2);
      }
      else {
        *(undefined1 *)((longlong)puVar8 + 1) = 0x7f;
        *_Dst_00 = uVar11 >> 0x38 | (uVar11 & 0xff000000000000) >> 0x28 |
                   (uVar11 & 0xff0000000000) >> 0x18 | (uVar11 & 0xff00000000) >> 8 |
                   (uVar11 & 0xff000000) << 8 | (uVar11 & 0xff0000) << 0x18 |
                   (uVar11 & 0xff00) << 0x28 | uVar11 << 0x38;
        _Dst_00 = (ulonglong *)(puVar8 + 5);
      }
      memcpy(_Dst_00,(void *)*param_2,(ulonglong)*(uint *)(param_2 + 1));
      memcpy((void *)((ulonglong)*(uint *)(param_2 + 1) + (longlong)_Dst_00),(void *)param_2[3],
             param_2[4]);
      FUN_1800394e0(param_1);
    }
  }
LAB_18003ac45:
  iVar2 = *(int *)(param_1 + 0x354);
  if (iVar2 != 0) {
    DVar5 = GetTickCount();
    *(DWORD *)(param_1 + 0x358) = DVar5 + iVar2;
  }
  return;
}

