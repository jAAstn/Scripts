// rea decompile_all
// name: FUN_180049850
// address: 0x180049850
// body: available
// range: 0x180049850-0x180049a95 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_180049850(longlong param_1)

{
  longlong lVar1;
  int iVar2;
  size_t sVar3;
  undefined8 *puVar4;
  ulonglong uVar5;
  ulonglong *puVar6;
  char *_Str1;
  undefined8 *puVar7;
  undefined8 *unaff_RBX;
  longlong lVar8;
  ulonglong _Size;
  ulonglong uVar9;
  uint local_res10 [2];
  undefined8 *local_48;
  undefined8 local_40;
  ushort local_38;
  
  lVar1 = DAT_1800898c0;
  sVar3 = strlen("MP4");
  uVar9 = 0;
  local_38 = 0x100;
  iVar2 = (int)sVar3;
  if (iVar2 < 1) {
LAB_1800498c6:
    puVar4 = &DAT_180089844;
    local_40 = 0;
    local_48 = &DAT_180089844;
  }
  else {
    local_40._4_4_ = iVar2 + 0x10;
    puVar4 = malloc((ulonglong)local_40._4_4_);
    if (puVar4 == (undefined8 *)0x0) goto LAB_1800498c6;
    local_40 = CONCAT44(local_40._4_4_,iVar2);
    *(undefined1 *)((sVar3 & 0xffffffff) + (longlong)puVar4) = 0;
    local_48 = puVar4;
    memcpy(puVar4,&DAT_18007687c,sVar3 & 0xffffffff);
  }
  uVar5 = FUN_18000f460((ulonglong *)&local_48,(longlong *)(lVar1 + 0x11f8));
  if (puVar4 != &DAT_180089844) {
    free(puVar4);
  }
  if ((char)uVar5 == '\0') {
    return unaff_RBX;
  }
  lVar8 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  puVar6 = (ulonglong *)FUN_18000c760(local_res10,(longlong *)(param_1 + 0x70 + lVar8));
  lVar1 = *(longlong *)(lVar8 + 0x70 + param_1);
  uVar5 = *puVar6;
  local_38 = (ushort)*(byte *)(lVar8 + 0x80 + param_1);
  iVar2 = (int)(uVar5 >> 0x20);
  if (0 < iVar2) {
    local_40._4_4_ = iVar2 + 0x10U;
    puVar4 = malloc((ulonglong)(iVar2 + 0x10U));
    if (puVar4 != (undefined8 *)0x0) {
      local_40 = CONCAT44(local_40._4_4_,iVar2);
      *(undefined1 *)((uVar5 >> 0x20) + (longlong)puVar4) = 0;
      local_48 = puVar4;
      memcpy(puVar4,(void *)((uVar5 & 0xffffffff) + lVar1),uVar5 >> 0x20);
      goto LAB_180049987;
    }
  }
  puVar4 = &DAT_180089844;
  local_40 = 0;
  local_48 = &DAT_180089844;
LAB_180049987:
  puVar6 = (ulonglong *)FUN_180006f60(&local_48,(int *)local_res10,0,'/');
  uVar5 = *puVar6;
  _Size = uVar5 >> 0x20;
  iVar2 = (int)(uVar5 >> 0x20);
  if ((iVar2 < 1) || (_Str1 = malloc((ulonglong)(iVar2 + 0x10)), _Str1 == (char *)0x0)) {
    _Str1 = (char *)&DAT_180089844;
  }
  else {
    _Str1[_Size] = '\0';
    memcpy(_Str1,(void *)((uVar5 & 0xffffffff) + (longlong)puVar4),_Size);
    uVar9 = _Size;
  }
  if (puVar4 != &DAT_180089844) {
    free(puVar4);
  }
  if (((((int)uVar9 == 5) && (iVar2 = strncmp(_Str1,"video",5), iVar2 == 0)) &&
      (puVar4 = malloc(0x2e8), puVar4 != (undefined8 *)0x0)) &&
     (puVar4 = FUN_1800103a0(puVar4,param_1,1,1), puVar4 != (undefined8 *)0x0)) {
    puVar7 = malloc(0x18);
    if (puVar7 == (undefined8 *)0x0) {
      puVar4[0xc] = 0;
    }
    else {
      *(undefined1 *)(puVar7 + 1) = 0;
      *puVar7 = VimeoParser::vftable;
      *(undefined2 *)((longlong)puVar7 + 10) = 3;
      puVar7[2] = puVar4;
      puVar4[0xc] = puVar7;
    }
  }
  if (_Str1 != (char *)&DAT_180089844) {
    free(_Str1);
  }
  return unaff_RBX;
}

