// rea decompile_all
// name: FUN_18001ac00
// address: 0x18001ac00
// body: available
// range: 0x18001ac00-0x18001af36 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


uint FUN_18001ac00(longlong param_1)

{
  uint *puVar1;
  wchar_t *pwVar2;
  byte bVar3;
  BOOL BVar4;
  DWORD DVar5;
  DWORD DVar6;
  undefined8 uVar7;
  HANDLE pvVar8;
  byte bVar9;
  ulonglong uVar10;
  DWORD *pDVar11;
  uint uVar12;
  uint uVar13;
  byte bVar14;
  uint *puVar15;
  DWORD local_res8 [2];
  undefined1 local_d8 [4];
  int local_d4;
  int local_d0;
  uint local_cc [5];
  undefined4 local_b8;
  undefined4 local_b4;
  undefined2 local_b0;
  ushort local_ae;
  ushort local_ac;
  undefined4 local_aa;
  undefined2 local_a6;
  undefined4 local_a4;
  wchar_t local_a0 [60];
  
  if ((DAT_18008c470 & 1) == 0) {
    DAT_18008c470 = DAT_18008c470 | 1;
    DAT_18008c474 = '\x01';
  }
  if ((DAT_18008c470 & 2) == 0) {
    DAT_18008c470 = DAT_18008c470 | 2;
    DAT_18008c478 = L"SOFTWARE\\Internet Download Manager\\MaxClientId";
    if (DAT_18008c474 != '\0') {
      DAT_18008c478 = L"SOFTWARE\\WOW6432Node\\Internet Download Manager\\MaxClientId";
    }
  }
  if ((DAT_18008c470 & 4) == 0) {
    DAT_18008c470 = DAT_18008c470 | 4;
    DAT_18008c480 = 0x2e;
    if (DAT_18008c474 != '\0') {
      DAT_18008c480 = 0x3a;
    }
  }
  uVar7 = FUN_1800353d0((longlong *)(param_1 + 0x2168));
  if ((char)uVar7 == '\0') goto LAB_18001af01;
  uVar12 = 1;
  local_ae = DAT_18008c480;
  local_b8 = 0x10c;
  local_ac = (DAT_18008c480 + 0xc) * 2;
  uVar10 = (ulonglong)local_ac;
  puVar15 = (uint *)((longlong)&local_b8 + uVar10);
  local_a4 = 0;
  local_b4 = 1;
  local_b0 = 0x18;
  local_aa = 0x40004;
  local_a6 = 0;
  wcsncpy(local_a0,DAT_18008c478,(ulonglong)DAT_18008c480);
  pwVar2 = local_a0;
  bVar14 = 4;
  for (uVar13 = (uint)DAT_18008c480; uVar13 != 0; uVar13 = uVar13 - 1) {
    *pwVar2 = (*pwVar2 << (bVar14 & 0xf) | (ushort)*pwVar2 >> 0x10 - (bVar14 & 0xf)) + 0xdaadU ^
              0xdaad;
    pwVar2 = pwVar2 + 1;
    bVar14 = bVar14 + 1;
  }
  pvVar8 = *(HANDLE *)(param_1 + 0x2178);
  if (pvVar8 == (HANDLE)0xffffffffffffffff) {
LAB_18001adcd:
    if (pvVar8 == (HANDLE)0xffffffffffffffff) {
      *(DWORD *)(param_1 + 0x2180) = 6;
    }
    else {
      DVar5 = GetLastError();
      DVar6 = 0x1f;
      if (DVar5 != 0) {
        DVar6 = DVar5;
      }
      *(DWORD *)(param_1 + 0x2180) = DVar6;
    }
  }
  else {
    BVar4 = DeviceIoControl(pvVar8,0x12c028,&local_b8,0x90,local_d8,0x14,local_res8,
                            (LPOVERLAPPED)0x0);
    if (BVar4 == 0) {
      pvVar8 = *(HANDLE *)(param_1 + 0x2178);
      goto LAB_18001adcd;
    }
    *(undefined4 *)(param_1 + 0x2180) = 0;
    if (local_d4 == 4) {
      bVar14 = 4;
      puVar1 = local_cc;
      for (; local_d0 != 0; local_d0 = local_d0 + -1) {
        bVar3 = ((byte)*puVar1 ^ 0xad) + 0x53;
        bVar9 = bVar14 & 7;
        bVar14 = bVar14 + 1;
        *(byte *)puVar1 = bVar3 >> bVar9 | bVar3 << 8 - bVar9;
        puVar1 = (uint *)((longlong)puVar1 + 1);
      }
      uVar12 = local_cc[0] + 1;
    }
  }
  pDVar11 = (DWORD *)(param_1 + 0x2180);
  local_cc[0] = uVar12;
  *puVar15 = uVar12;
  pvVar8 = *(HANDLE *)(param_1 + 0x2178);
  local_b8 = CONCAT31(local_b8._1_3_,0xd);
  *(byte *)puVar15 = ((byte)*puVar15 << 4 | (byte)*puVar15 >> 4) + 0xad ^ 0xad;
  bVar14 = *(byte *)((longlong)&local_b8 + uVar10 + 1);
  *(byte *)((longlong)&local_b8 + uVar10 + 1) = (bVar14 << 5 | bVar14 >> 3) + 0xad ^ 0xad;
  bVar14 = *(byte *)((longlong)&local_b8 + uVar10 + 2);
  *(byte *)((longlong)&local_b8 + uVar10 + 2) = (bVar14 << 6 | bVar14 >> 2) + 0xad ^ 0xad;
  bVar14 = *(byte *)((longlong)&local_b8 + uVar10 + 3);
  *(byte *)((longlong)&local_b8 + uVar10 + 3) = (bVar14 << 7 | bVar14 >> 1) + 0xad ^ 0xad;
  if ((pvVar8 != (HANDLE)0xffffffffffffffff) &&
     (BVar4 = DeviceIoControl(pvVar8,0x12c028,&local_b8,0x90,(LPVOID)0x0,0,local_res8,
                              (LPOVERLAPPED)0x0), BVar4 != 0)) {
    *pDVar11 = 0;
    return local_cc[0];
  }
  if (*(longlong *)(param_1 + 0x2178) == -1) {
    *pDVar11 = 6;
  }
  else {
    DVar5 = GetLastError();
    DVar6 = 0x1f;
    if (DVar5 != 0) {
      DVar6 = DVar5;
    }
    *pDVar11 = DVar6;
  }
LAB_18001af01:
  DVar6 = GetTickCount();
  uVar13 = FUN_180009140((ulonglong)DVar6);
  return uVar13 >> 2 | 0x40000000;
}

