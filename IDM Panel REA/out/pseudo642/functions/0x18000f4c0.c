// rea decompile_all
// name: FUN_18000f4c0
// address: 0x18000f4c0
// body: available
// range: 0x18000f4c0-0x18000f648 inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


int FUN_18000f4c0(longlong *param_1)

{
  int iVar1;
  int iVar2;
  int iVar3;
  int iVar4;
  int iVar5;
  int iVar6;
  int iVar7;
  int iVar8;
  int iVar9;
  int iVar10;
  int iVar11;
  int iVar12;
  int iVar13;
  int iVar14;
  int iVar15;
  int iVar16;
  int iVar17;
  
  iVar1 = FUN_1800066c0(param_1,"&amp;","&");
  iVar2 = FUN_1800066c0(param_1,"&#124;","|");
  iVar3 = FUN_1800066c0(param_1,"&#58;",":");
  iVar4 = FUN_1800066c0(param_1,"&#039;","\'");
  iVar5 = FUN_1800066c0(param_1,"&#39;","\'");
  iVar6 = FUN_1800066c0(param_1,"&#34;","\"");
  iVar7 = FUN_1800066c0(param_1,"&quot;","\"");
  iVar8 = FUN_1800066c0(param_1,"&nbsp;"," ");
  iVar9 = FUN_1800066c0(param_1,"&#x202e;",(char *)0x0);
  iVar10 = FUN_1800066c0(param_1,"&#x202d;",(char *)0x0);
  iVar11 = FUN_1800066c0(param_1,"&#x202c;",(char *)0x0);
  iVar12 = FUN_1800066c0(param_1,"&#x202b;",(char *)0x0);
  iVar13 = FUN_1800066c0(param_1,"&#x202a;",(char *)0x0);
  iVar14 = FUN_1800066c0(param_1,"&#x200f;",(char *)0x0);
  iVar15 = FUN_1800066c0(param_1,"&#x200e;",(char *)0x0);
  iVar16 = FUN_1800066c0(param_1,"&rlm;",(char *)0x0);
  iVar17 = FUN_1800066c0(param_1,"&lrm;",(char *)0x0);
  return iVar17 + iVar1 + iVar2 + iVar3 + iVar4 + iVar5 + iVar6 + iVar7 + iVar8 + iVar9 + iVar10 +
                  iVar11 + iVar12 + iVar13 + iVar14 + iVar15 + iVar16;
}

