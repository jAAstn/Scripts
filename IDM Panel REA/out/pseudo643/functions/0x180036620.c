// rea decompile_all
// name: FUN_180036620
// address: 0x180036620
// body: available
// range: 0x180036620-0x180036e2b inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


ulonglong FUN_180036620(longlong *param_1)

{
  undefined8 *puVar1;
  BOOL BVar2;
  DWORD DVar3;
  ulonglong in_RAX;
  ulonglong uVar4;
  longlong lVar5;
  DWORD DVar6;
  undefined **ppuVar7;
  void *_Memory;
  ulonglong uVar8;
  bool bVar9;
  DWORD local_res8 [2];
  void *local_38;
  ulonglong local_30;
  ulonglong local_28;
  
  if ((char)param_1[4] != '\0') {
LAB_180036e21:
    return in_RAX & 0xffffffffffffff00;
  }
  if (*(char *)(*param_1 + 0x11b8) == '\0') {
    bVar9 = (int)param_1[5] == -1;
  }
  else {
    bVar9 = (int)param_1[5] == *(int *)(*param_1 + 0x1188);
  }
  in_RAX = 0;
  if (bVar9) goto LAB_180036e21;
  uVar4 = FUN_180036240(param_1);
  uVar8 = uVar4 & 0xff;
  if ((char)uVar4 != '\0') {
    if (*(char *)(*param_1 + 0x11b8) == '\0') goto LAB_180036e02;
    FUN_18001b850(*param_1);
    local_38 = (void *)0x0;
    local_28 = 0;
    local_30 = 0;
    lVar5 = FUN_180003340(&local_38,0xc);
    _Memory = local_38;
    if ((lVar5 == 0) ||
       (puVar1 = (undefined8 *)(local_30 + (longlong)local_38), puVar1 == (undefined8 *)0x0)) {
LAB_180036ddc:
      uVar8 = 0;
    }
    else {
      uVar8 = local_30 + 0xc;
      *puVar1 = 0;
      *(undefined4 *)(puVar1 + 1) = 0;
      *(undefined4 *)puVar1 = *(undefined4 *)((longlong)param_1 + 0x2c);
      uVar4 = local_30 + 0xd;
      *(undefined4 *)((longlong)puVar1 + 4) = *(undefined4 *)(*param_1 + 0x1188);
      lVar5 = *param_1;
      local_30 = uVar8;
      if (*(char *)(lVar5 + 0x11b9) == '\0') {
        *(uint *)(puVar1 + 1) =
             -(uint)(*(char *)(lVar5 + 0x11bb) != '\0') & 0x80 |
             -(uint)(*(char *)(lVar5 + 0x11c1) != '\0') & 0x10 |
             -(uint)(*(char *)(lVar5 + 0x11ba) != '\0') & 8 |
             -(uint)(*(char *)(lVar5 + 0x11bf) != '\0') & 2 |
             -(uint)(*(char *)(lVar5 + 0x11bd) != '\0') & 4 |
             (uint)(*(char *)(lVar5 + 0x11bc) != '\0');
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 1;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x11c8),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 2;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x11e0),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 3;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x11f8),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 4;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x1210),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 10;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x1228),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 5;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x1240),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 8;
          local_30 = uVar4;
        }
        FUN_1800082d0((undefined8 *)(*param_1 + 0x1360),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 0x10;
          local_30 = uVar4;
        }
        FUN_1800082d0((undefined8 *)(*param_1 + 0x1378),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 9;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x1258),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 0xb;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x1270),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 0x12;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x12b8),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 0x14;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x12d0),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 0x15;
          local_30 = uVar4;
        }
        FUN_180007710((undefined8 *)(*param_1 + 0x12e8),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 6;
          local_30 = uVar4;
        }
        FUN_1800082d0((undefined8 *)(*param_1 + 0x1318),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 0xe;
          local_30 = uVar4;
        }
        FUN_1800082d0((undefined8 *)(*param_1 + 0x1390),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 0xf;
          local_30 = uVar4;
        }
        FUN_1800082d0((undefined8 *)(*param_1 + 0x1330),(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 7;
          local_30 = uVar4;
        }
        ppuVar7 = (undefined **)(*param_1 + 0x1348);
      }
      else {
        if ((uVar4 <= local_28) ||
           ((lVar5 = FUN_180003340(&local_38,uVar4), lVar5 != 0 &&
            (local_30 + (longlong)local_38 != 0)))) {
          *(undefined1 *)(local_30 + (longlong)local_38) = 6;
          local_30 = uVar4;
        }
        ppuVar7 = &PTR_DAT_180088040;
        FUN_1800082d0(&PTR_DAT_180088040,(longlong *)&local_38);
        uVar4 = local_30 + 1;
        if (local_28 < uVar4) {
          lVar5 = FUN_180003340(&local_38,uVar4);
          if ((lVar5 != 0) && (local_30 + (longlong)local_38 != 0)) {
            *(undefined1 *)(local_30 + (longlong)local_38) = 0xe;
            local_30 = uVar4;
          }
        }
        else {
          *(undefined1 *)(local_30 + (longlong)local_38) = 0xe;
          local_30 = uVar4;
        }
      }
      FUN_1800082d0(ppuVar7,(longlong *)&local_38);
      _Memory = local_38;
      if ((HANDLE)param_1[2] == (HANDLE)0xffffffffffffffff) {
LAB_180036db9:
        if (param_1[2] == -1) {
          *(undefined4 *)(param_1 + 3) = 6;
        }
        else {
          DVar3 = GetLastError();
          DVar6 = 0x1f;
          if (DVar3 != 0) {
            DVar6 = DVar3;
          }
          *(DWORD *)(param_1 + 3) = DVar6;
        }
        goto LAB_180036ddc;
      }
      BVar2 = DeviceIoControl((HANDLE)param_1[2],0x12c008,local_38,(DWORD)local_30,(LPVOID)0x0,0,
                              local_res8,(LPOVERLAPPED)0x0);
      if (BVar2 == 0) goto LAB_180036db9;
      uVar8 = 1;
      *(undefined4 *)(param_1 + 3) = 0;
      *(undefined4 *)(param_1 + 5) = *(undefined4 *)(*param_1 + 0x1188);
    }
    if (_Memory != (void *)0x0) {
      free(_Memory);
    }
    if ((char)uVar8 != '\0') goto LAB_180036e02;
  }
  FUN_1800364a0(param_1);
LAB_180036e02:
  FUN_18001ba80(*param_1,'\0');
  return uVar8;
}

