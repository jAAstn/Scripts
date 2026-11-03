// rea decompile_all
// name: FUN_18002f7a0
// address: 0x18002f7a0
// body: available
// range: 0x18002f7a0-0x18002f96d inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 011ebeec-cae6-4bc3-aeb6-0d2dcac9bbc1, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_18002f7a0(longlong param_1,ushort *param_2)

{
  *(undefined1 *)(param_1 + 0x58) = 0;
  *(undefined8 *)(param_1 + 0x60) = 4;
  FUN_180042850(param_1,0x65,"~instagram.com|*.cdninstagram.com",0x21);
  FUN_180042850(param_1,0x66,"(?:www\\.)?instagram\\.com/",0x19);
  FUN_180042850(param_1,0x6f,
                "^/(?:api/v1/(?:media/\\d+/info|users/web_profile_info|feed)/|api/graphql\\b|graphql/query\\b|(?:p|tv)/\\w+/?\\?__a=1)"
                ,0x70);
  FUN_180042850(param_1,0x70,
                "\"require\":\\s*\\[\\[\"(?:PolarisQueryPreloaderCache|RelayPrefetchedStreamCache)\","
                ,0x4d);
  FUN_180042850(param_1,0x71,"\"video_versions\":\\s*\\[|\"__typename\":\\s*\"GraphVideo\"",0x33);
  FUN_180042850(param_1,0x72,"div[id^=\"mount_0_\"]",0x13);
  if (0x5c < *param_2) {
    FUN_180042850(param_1,0x76,
                  "$& div.xxzkxad $& :scope >div[class] $& section main[role=\"main\"] $& :scope >div $& div.xw7yly9 >div >div[style]:only-child $& div >article <"
                  ,0x8d);
    FUN_180042850(param_1,0x77,
                  "$& div.xxzkxad $& :scope >div[class] $& section main[role=\"main\"] $& div:first-child >div[role=\"button\"][aria-hidden], article[role=\"presentation\"] $& div:first-child >div[style]:first-child:empty < $& div[role=\"presentation\"] >div >ul"
                  ,0xeb);
    FUN_180042850(param_1,0x7c,
                  "$& div.xxzkxad $& section.x5qyhuo $& :scope >div >div:only-child $& section >div"
                  ,0x50);
    FUN_180042850(param_1,0x73,
                  "$+ article:scope, div.x1xfsgkm:scope $* main[role=\"main\"] article, main[role=\"main\"] >div >div.x1xfsgkm"
                  ,0x67);
    FUN_180042850(param_1,0x74,"$& div[role=\"dialog\"] div[role=\"dialog\"] >div",0x2d);
    FUN_180042850(param_1,0x75,"$* video",8);
    FUN_180042850(param_1,0x78,
                  "$= poster $< <<<<<< $> div:scope >img:first-child, div[data-instancekey] div >img:first-child $= src"
                  ,100);
    FUN_180042850(param_1,0x79,"$< <<<<< $= *.children.props.children.props.post.code",0x35);
    FUN_180042850(param_1,0x7a,"*.return.return.memoizedProps.videoFBID",0x27);
    FUN_180042850(param_1,0x7b,
                  "/(?:p|reel|reels|stories/[\\w.-]+)/([\\w-]{11}|\\d{19})(?=[/?#]|$)(?!.*[?&]img_index=)"
                  ,0x53);
  }
  return;
}

