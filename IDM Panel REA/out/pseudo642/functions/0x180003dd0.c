// rea decompile_all
// name: FUN_180003dd0
// address: 0x180003dd0
// body: available
// range: 0x180003dd0-0x180003fe9 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

ulonglong FUN_180003dd0(LPVOID *param_1)

{
  undefined8 *puVar1;
  longlong *plVar2;
  longlong *plVar3;
  HRESULT HVar4;
  int iVar5;
  undefined4 extraout_var;
  undefined8 uVar6;
  ulonglong uVar7;
  longlong *local_res8;
  _union_2707 local_28;
  
  if (*param_1 != (LPVOID)0x0) {
    FUN_180004260((longlong *)param_1);
  }
  HVar4 = CoCreateInstance((IID *)&DAT_180071df0,(LPUNKNOWN)0x0,0x17,(IID *)&DAT_180069e58,param_1);
  if (HVar4 < 0) {
    return CONCAT44(extraout_var,HVar4) & 0xffffffffffffff00;
  }
  puVar1 = *param_1;
  local_res8 = (longlong *)0x0;
  if (puVar1 != (undefined8 *)0x0) {
    iVar5 = (**(code **)*puVar1)(puVar1,&DAT_180069e78,&local_res8);
    if ((-1 < iVar5) && (local_res8 != (longlong *)0x0)) {
      local_28._8_4_ = 0xf;
      local_28.n2.vt = 3;
      (**(code **)(*local_res8 + 0x20))(local_res8,0x4000,0,&local_28);
      VariantClear((VARIANTARG *)&local_28.n2);
      if (local_res8 != (longlong *)0x0) {
        (**(code **)(*local_res8 + 0x10))();
      }
    }
  }
  param_1[3] = &DAT_180082ff0;
  _DAT_180082ff0 = 0;
  uRam0000000180082ff8 = 0;
  _DAT_180083000 = 0;
  uRam0000000180083008 = 0;
  _DAT_180083010 = 0;
  uRam0000000180083018 = 0;
  _DAT_180083020 = 0;
  uRam0000000180083028 = 0;
  plVar2 = *param_1;
  plVar3 = param_1[2];
  if (plVar3 == plVar2) goto LAB_180003f04;
  if (plVar2 == (longlong *)0x0) {
LAB_180003ef2:
    param_1[2] = (LPVOID)0x0;
  }
  else {
    iVar5 = (**(code **)*plVar2)(plVar2,&DAT_180069e68,param_1 + 2);
    if (iVar5 < 0) goto LAB_180003ef2;
  }
  if (plVar3 != (longlong *)0x0) {
    (**(code **)(*plVar3 + 0x10))(plVar3);
  }
LAB_180003f04:
  if (param_1[2] != (LPVOID)0x0) {
    iVar5 = (**(code **)(*(longlong *)*param_1 + 0x18))(*param_1,&PTR_vftable_180082fe0);
    if (-1 < iVar5) {
      iVar5 = (**(code **)(*(longlong *)*param_1 + 0x50))(*param_1,0,param_1 + 1);
      if (-1 < iVar5) {
        iVar5 = (**(code **)(*(longlong *)*param_1 + 0x40))(*param_1,L"console",2);
        if (-1 < iVar5) {
          iVar5 = (**(code **)(*(longlong *)param_1[2] + 0x18))();
          if (-1 < iVar5) {
            iVar5 = (**(code **)(*(longlong *)param_1[2] + 0x28))
                              (param_1[2],
                               L"Object.assign = function(dst, src) { for (var key in src) dst[key] = src[key]; return dst; };String.prototype.startsWith = function(sub) { return this.slice(0, sub.length) == sub; };function FakeDate(dateval) { this.real = new this.realDate(dateval.replace(this.dateMatch, this.dateFormat)); } FakeDate.now = Date.now;FakeDate.parse = Date.parse;FakeDate.UTC = Date.UTC;FakeDate.prototype.dateMatch = /^(\\d+)-(\\d+)-(\\d+)T([\\d:]+)\\.\\d+([+-]\\d+):(\\d+)$/;FakeDate.prototype.dateFormat = \"$1/$2/$3 $4 UTC$5$6\";FakeDate.prototype.realDate = Date;FakeDate.prototype.valueOf = function() { return this.real.valueOf(); };Date = FakeDate;"
                               ,0,0,0,0,0,0xc2,0,0);
            if (-1 < iVar5) {
              uVar6 = (**(code **)(*(longlong *)*param_1 + 0x28))(*param_1,2);
              if (-1 < (int)uVar6) {
                return CONCAT71((int7)((ulonglong)uVar6 >> 8),1);
              }
            }
          }
        }
      }
    }
  }
  uVar7 = FUN_180004260((longlong *)param_1);
  return uVar7 & 0xffffffffffffff00;
}

