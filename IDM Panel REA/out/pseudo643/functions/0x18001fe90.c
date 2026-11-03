// rea decompile_all
// name: FUN_18001fe90
// address: 0x18001fe90
// body: available
// range: 0x18001fe90-0x1800200ed inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


undefined8 * FUN_18001fe90(longlong param_1)

{
  uint uVar1;
  ulonglong uVar2;
  int iVar3;
  uint *puVar4;
  byte *pbVar5;
  byte *pbVar6;
  undefined8 *puVar7;
  undefined8 *puVar8;
  longlong lVar9;
  longlong lVar10;
  uint local_res8 [2];
  
  puVar4 = FUN_18000c760(local_res8,
                         (longlong *)
                         ((longlong)*(int *)(*(longlong *)(param_1 + 8) + 8) + param_1 + 0x70));
  uVar1 = *puVar4;
  lVar10 = (longlong)(int)uVar1;
  lVar9 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
  if (((-1 < (int)uVar1) && (uVar1 + 0xc <= *(uint *)(lVar9 + 0x78 + param_1))) &&
     (iVar3 = strncmp((char *)(lVar10 + *(longlong *)(lVar9 + 0x70 + param_1)),"/api/graphql",0xc),
     iVar3 == 0)) {
    lVar9 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 0xc);
    uVar2 = *(ulonglong *)(lVar9 + 0x170 + param_1);
    pbVar6 = *(byte **)(lVar9 + 0x168 + param_1);
    pbVar5 = FUN_180003500(pbVar6,uVar2,(byte *)"%22videoID%22%3A",0x10);
    if (((((pbVar5 == (byte *)0x0) &&
          (pbVar5 = FUN_180003500(pbVar6,uVar2,(byte *)"%22feedLocation%22%3A",0x15),
          pbVar5 == (byte *)0x0)) &&
         ((pbVar5 = FUN_180003500(pbVar6,uVar2,(byte *)"=CometChannelTabVideoPreviewRootQuery",0x25)
          , pbVar5 == (byte *)0x0 &&
          ((pbVar5 = FUN_180003500(pbVar6,uVar2,
                                   (byte *)"=GroupsCometFeedRegularStoriesPaginationQuery",0x2d),
           pbVar5 == (byte *)0x0 &&
           (pbVar5 = FUN_180003500(pbVar6,uVar2,(byte *)"=FBUnifiedVideoContainerQuery",0x1d),
           pbVar5 == (byte *)0x0)))))) &&
        (pbVar5 = FUN_180003500(pbVar6,uVar2,(byte *)"=FBUnifiedVideoRootWithEntrypointQuery",0x26),
        pbVar5 == (byte *)0x0)) &&
       (pbVar6 = FUN_180003500(pbVar6,uVar2,(byte *)"=CometNewsFeedPaginationQuery",0x1d),
       pbVar6 == (byte *)0x0)) {
      return (undefined8 *)0x0;
    }
  }
  puVar7 = malloc(0x2e8);
  if (puVar7 == (undefined8 *)0x0) {
    puVar7 = (undefined8 *)0x0;
  }
  else {
    puVar7 = FUN_1800103a0(puVar7,param_1,1,1);
    if (puVar7 != (undefined8 *)0x0) {
      lVar9 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8);
      if (((((int)uVar1 < 0) || (*(uint *)(lVar9 + 0x78 + param_1) < uVar1 + 5)) ||
          (iVar3 = strncmp((char *)(lVar10 + *(longlong *)(lVar9 + 0x70 + param_1)),"/api/",5),
          iVar3 != 0)) &&
         (((lVar9 = (longlong)*(int *)(*(longlong *)(param_1 + 8) + 8), (int)uVar1 < 0 ||
           (*(uint *)(lVar9 + 0x78 + param_1) < uVar1 + 7)) ||
          (iVar3 = strncmp((char *)(*(longlong *)(lVar9 + 0x70 + param_1) + lVar10),"/video/",7),
          iVar3 != 0)))) {
        FUN_180028050((longlong)puVar7,'\0');
      }
      puVar8 = malloc(0x20);
      if (puVar8 == (undefined8 *)0x0) {
        puVar7[0xc] = 0;
      }
      else {
        *(undefined1 *)(puVar8 + 1) = 0;
        *puVar8 = FacebookParser::vftable;
        puVar8[2] = puVar7;
        *(undefined2 *)((longlong)puVar8 + 10) = 2;
        puVar7[0xc] = puVar8;
      }
    }
  }
  return puVar7;
}

