// rea decompile_all
// name: FUN_18001b450
// address: 0x18001b450
// body: available
// range: 0x18001b450-0x18001b8d1 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Restarted to delay deadcode elimination for space: register */

undefined1 FUN_18001b450(longlong param_1,undefined4 *param_2,longlong param_3,ulonglong param_4)

{
  FILETIME *lpFileTime;
  char cVar1;
  uint uVar2;
  undefined4 uVar3;
  undefined4 uVar4;
  undefined4 uVar5;
  bool bVar6;
  size_t sVar7;
  ulonglong *puVar8;
  void *pvVar9;
  undefined2 **ppuVar10;
  undefined1 uVar11;
  int iVar12;
  undefined2 *_Dst;
  ulonglong uVar13;
  longlong lVar14;
  undefined2 *_Memory;
  undefined2 *_Memory_00;
  undefined2 *puVar15;
  undefined4 *puVar16;
  ulonglong local_res8;
  undefined4 *local_res10;
  _SYSTEMTIME local_a8;
  longlong local_98;
  undefined2 *local_90;
  undefined8 local_88;
  undefined2 local_80;
  undefined2 *local_78;
  undefined8 local_70;
  undefined2 local_68;
  undefined2 *local_60;
  undefined8 local_58;
  undefined2 local_50;
  _FILETIME local_48;
  void *local_40;
  
  if (*(longlong *)(param_1 + 0x2ef8) == 0) {
    return 0xfe;
  }
  local_90 = &DAT_1800847c4;
  local_88 = 0;
  local_80 = 0xff;
  uVar13 = 0;
  local_78 = &DAT_1800847c4;
  local_70 = 0;
  local_68 = 0;
  local_60 = &DAT_1800847c4;
  local_58 = 0;
  local_50 = 0;
  local_res8 = 0;
  local_res10 = param_2;
  if (param_4 != 0) {
    do {
      cVar1 = *(char *)(uVar13 + param_3);
      lVar14 = uVar13 + 1;
      if (cVar1 == '\x01') {
        ppuVar10 = &local_78;
LAB_18001b552:
        uVar13 = FUN_180007650((longlong *)ppuVar10,param_3,param_4,lVar14);
      }
      else {
        if (cVar1 == '\x02') {
          ppuVar10 = &local_60;
          goto LAB_18001b552;
        }
        if (cVar1 == '\x05') {
          uVar13 = FUN_180008210((longlong *)&local_90,param_3,param_4,lVar14);
        }
        else if (cVar1 == 'i') {
          uVar13 = FUN_18000ea80((longlong *)&local_40,&local_res8,param_3,param_4,lVar14);
        }
        else {
          uVar13 = FUN_18000ea50(param_3,param_4,lVar14);
        }
      }
      _Memory = local_78;
      _Memory_00 = local_60;
      puVar15 = local_90;
      if ((longlong)uVar13 < 0) goto LAB_18001b602;
    } while (uVar13 < param_4);
  }
  _Memory_00 = local_60;
  _Memory = local_78;
  puVar15 = local_90;
  uVar13 = local_res8;
  lpFileTime = (FILETIME *)(local_res10 + 2);
  uVar2 = local_res10[1];
  local_res8 = CONCAT71(local_res8._1_7_,*(undefined1 *)local_res10);
  local_98 = *(longlong *)(local_res10 + 4);
  FileTimeToLocalFileTime(lpFileTime,&local_48);
  FileTimeToSystemTime(&local_48,&local_a8);
  if (((((char)local_res8 == '\a') && (*(char *)(param_1 + 0x2f00) == '\a')) &&
      (local_98 == *(longlong *)(param_1 + 0x2f10))) &&
     ((uVar2 == *(uint *)(param_1 + 0x2f04) &&
      ((longlong)*lpFileTime < *(longlong *)(param_1 + 0x2f08) + 10000000)))) {
    bVar6 = true;
  }
  else {
    bVar6 = false;
    if (*(char *)(param_1 + 0x2f00) == '\a') {
      fprintf(*(FILE **)(param_1 + 0x2ef8),"\r\n------------------------- {%I64u} %zu bytes\r\n",
              *(undefined8 *)(param_1 + 0x2f10),*(undefined8 *)(param_1 + 0x2f20));
      bVar6 = false;
    }
  }
  if ((char)local_res8 == '\x06') {
    if ((uVar2 & 0x404) == 0) {
      puVar8 = (ulonglong *)FUN_18000eec0((uint *)&local_res8,&local_90,'\x01');
      uVar13 = *puVar8;
      iVar12 = (int)(uVar13 >> 0x20);
      if (iVar12 < 1) {
LAB_18001b83e:
        _Dst = &DAT_1800847c4;
      }
      else {
        pvVar9 = malloc((ulonglong)(iVar12 * 2 + 0x24));
        _Dst = (undefined2 *)((longlong)pvVar9 + 4);
        if (pvVar9 == (void *)0x0) {
          _Dst = (undefined2 *)0x0;
        }
        if (_Dst == (undefined2 *)0x0) goto LAB_18001b83e;
        _Dst[uVar13 >> 0x20] = 0;
        memcpy(_Dst,puVar15 + (uVar13 & 0xffffffff),(ulonglong)(uint)(iVar12 * 2));
      }
      puVar16 = local_res10;
      fprintf(*(FILE **)(param_1 + 0x2ef8),
              "[%04d-%02d-%02d %02d:%02d:%02d.%03d] {%I64u} Connection %s -> %s, process %u (%ls)\r\n"
              ,(ulonglong)local_a8.wYear,(ulonglong)local_a8.wMonth);
      if (_Dst != &DAT_1800847c4) {
        free(_Dst + -2);
      }
    }
    else {
      fprintf(*(FILE **)(param_1 + 0x2ef8),
              "[%04d-%02d-%02d %02d:%02d:%02d.%03d] {%I64u} Disconnect\r\n",
              (ulonglong)local_a8.wYear,(ulonglong)local_a8.wMonth);
      puVar16 = local_res10;
    }
  }
  else {
    if ((char)local_res8 != '\a') {
LAB_18001b602:
      uVar11 = 0xfe;
      goto LAB_18001b727;
    }
    puVar16 = local_res10;
    if (uVar13 != 0) {
      if (!bVar6) {
        fprintf(*(FILE **)(param_1 + 0x2ef8),
                "[%04d-%02d-%02d %02d:%02d:%02d.%03d] {%I64u} %s data\r\n---\r\n",
                (ulonglong)local_a8.wYear,(ulonglong)local_a8.wMonth);
        *(undefined8 *)(param_1 + 0x2f20) = 0;
      }
      sVar7 = fwrite(local_40,1,uVar13,*(FILE **)(param_1 + 0x2ef8));
      if (sVar7 != uVar13) {
        *(undefined1 *)(param_1 + 0x11ad) = 0;
        FUN_18001a1d0(param_1,'\0');
        uVar11 = 0xfe;
        goto LAB_18001b727;
      }
      *(longlong *)(param_1 + 0x2f20) = *(longlong *)(param_1 + 0x2f20) + uVar13;
      puVar16 = local_res10;
    }
  }
  uVar3 = puVar16[1];
  uVar4 = puVar16[2];
  uVar5 = puVar16[3];
  uVar11 = 0xfd;
  *(undefined4 *)(param_1 + 0x2f00) = *puVar16;
  *(undefined4 *)(param_1 + 0x2f04) = uVar3;
  *(undefined4 *)(param_1 + 0x2f08) = uVar4;
  *(undefined4 *)(param_1 + 0x2f0c) = uVar5;
  uVar3 = puVar16[5];
  uVar4 = puVar16[6];
  uVar5 = puVar16[7];
  *(undefined4 *)(param_1 + 0x2f10) = puVar16[4];
  *(undefined4 *)(param_1 + 0x2f14) = uVar3;
  *(undefined4 *)(param_1 + 0x2f18) = uVar4;
  *(undefined4 *)(param_1 + 0x2f1c) = uVar5;
LAB_18001b727:
  if (_Memory_00 != &DAT_1800847c4) {
    free(_Memory_00);
  }
  if (_Memory != &DAT_1800847c4) {
    free(_Memory);
  }
  if (puVar15 != &DAT_1800847c4) {
    free(puVar15 + -2);
  }
  return uVar11;
}

