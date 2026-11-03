// rea decompile_all
// name: FUN_18001f660
// address: 0x18001f660
// body: available
// range: 0x18001f660-0x18001f802 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 *
FUN_18001f660(undefined8 *param_1,byte *param_2,byte *param_3,longlong param_4,undefined1 param_5,
             int param_6,int param_7)

{
  int iVar1;
  bool bVar2;
  bool bVar3;
  undefined2 **ppuVar4;
  undefined2 *_Dst;
  undefined2 *puVar5;
  undefined4 uVar6;
  undefined2 *local_78;
  undefined8 local_70;
  undefined1 local_68;
  undefined1 local_67;
  uint local_60;
  uint uStack_5c;
  char local_58;
  undefined2 *local_48 [4];
  
  uVar6 = 0;
  FUN_180009f80((int *)&local_60,param_2,param_3,param_4,param_6,param_7,'\x02');
  if (local_58 == '\x02') {
    ppuVar4 = (undefined2 **)
              FUN_18000a9c0((longlong *)local_48,param_3 + local_60,uStack_5c,param_5);
    bVar3 = true;
    bVar2 = false;
    _Dst = local_78;
    goto LAB_18001f771;
  }
  local_68 = param_5;
  local_67 = 0;
  if ((int)uStack_5c < 1) {
LAB_18001f752:
    _Dst = &DAT_1800847c4;
    local_78 = &DAT_1800847c4;
    local_70 = 0;
  }
  else {
    local_70._4_4_ = uStack_5c + 0x10;
    _Dst = malloc((ulonglong)(uStack_5c + 0x10));
    if (_Dst == (undefined2 *)0x0) goto LAB_18001f752;
    local_70 = CONCAT44(local_70._4_4_,uStack_5c);
    *(undefined1 *)((ulonglong)uStack_5c + (longlong)_Dst) = 0;
    local_78 = _Dst;
    memcpy(_Dst,param_3 + local_60,(ulonglong)uStack_5c);
  }
  ppuVar4 = &local_78;
  bVar3 = false;
  bVar2 = true;
LAB_18001f771:
  *(undefined1 *)(param_1 + 2) = *(undefined1 *)(ppuVar4 + 2);
  iVar1 = *(int *)((longlong)ppuVar4 + 0xc);
  *(undefined1 *)((longlong)param_1 + 0x11) = 0;
  *(int *)((longlong)param_1 + 0xc) = iVar1;
  if (iVar1 == 0) {
    *(undefined4 *)((longlong)param_1 + 0xc) = 0;
    puVar5 = &DAT_1800847c4;
  }
  else {
    puVar5 = *ppuVar4;
    uVar6 = *(undefined4 *)(ppuVar4 + 1);
    *ppuVar4 = &DAT_1800847c4;
    ppuVar4[1] = (undefined2 *)0x0;
    _Dst = local_78;
  }
  *param_1 = puVar5;
  *(undefined4 *)(param_1 + 1) = uVar6;
  if ((bVar2) && (_Dst != &DAT_1800847c4)) {
    free(_Dst);
  }
  if ((bVar3) && (local_48[0] != &DAT_1800847c4)) {
    free(local_48[0]);
  }
  return param_1;
}

