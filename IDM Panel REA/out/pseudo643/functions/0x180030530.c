// rea decompile_all
// name: FUN_180030530
// address: 0x180030530
// body: available
// range: 0x180030530-0x1800306fd inclusive
// non_contiguous: false
// provider: Ghidra 12.1.4 (ghidra)
// analysis_profile: 64922283ade10fadf28df5d1689f74f28ec027c5180b774a9d26635c0e69c554
// limitations: The session serves operations only after Ghidra reports default auto-analysis complete; incomplete analysis does not expose partial results.; The imported Program and temporary project are ephemeral and deleted on close. Annotation operations edit session database metadata; original executable bytes are never written.; Cancelling an active Ghidra request terminates its ephemeral database and discards session annotations. The selected target remains open; the next provider query imports the original artifact again.; Default-space addresses use lowercase 0x-prefixed hexadecimal; other address spaces use <percent-encoded-space>:0x<hex>.; Windows Ghidra P0 accepts native x86, x86-64, ARMNT (Thumb-2) and ARM64 PE applications and DLLs, and explicitly selected raw 6502 images; managed, hostile, sensitive, and mutable-path targets are unsupported.; The Windows bridge uses authenticated IPv4 loopback because Node path-based IPC does not expose Java AF_UNIX sockets; the endpoint file contains no bearer token.; Windows sessions require the matching packaged Windows x64 native addon, local NTFS targets and runtimes, and Windows 10 or later. Native handles enforce path admission, private DACLs, and Job Object ownership automatically.; The Ghidra Program references PDB IDMNetMon64.pdb (GUID 73f9a76f-16e2-4e2b-807f-cb4e151dfd46, age (hex) 1, signature unknown, version RSDS); Ghidra reports load state unknown. Original names and types may be missing; an empty name search does not prove a procedure is absent. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.; Pseudocode is Ghidra decompiler output, not original source and not text-equivalent to Hopper output.; External functions and functions without an analyzable body return null; other decompiler failures remain explicit.
// pseudocode: provider-specific; not original source


void FUN_180030530(longlong param_1,ushort *param_2)

{
  *(undefined1 *)(param_1 + 0x58) = 0;
  *(undefined8 *)(param_1 + 0x60) = 4;
  FUN_1800443f0(param_1,0x65,"~instagram.com|*.cdninstagram.com",0x21);
  FUN_1800443f0(param_1,0x66,"(?:www\\.)?instagram\\.com/",0x19);
  FUN_1800443f0(param_1,0x6f,
                "^/(?:api/v1/(?:media/\\d+/info|users/web_profile_info|feed)/|api/graphql\\b|graphql/query\\b|ajax/route-definition\\b|(?:p|tv)/\\w+/?\\?__a=1)"
                ,0x88);
  FUN_1800443f0(param_1,0x70,
                "\"require\":\\s*\\[\\[\"(?:PolarisQueryPreloaderCache|RelayPrefetchedStreamCache)\","
                ,0x4d);
  FUN_1800443f0(param_1,0x71,"\"video_versions\":\\s*\\[|\"__typename\":\\s*\"GraphVideo\"",0x33);
  FUN_1800443f0(param_1,0x72,"div[id^=\"mount_0_\"]",0x13);
  if (0x5c < *param_2) {
    FUN_1800443f0(param_1,0x76,
                  "$& div.xxzkxad $& :scope >div[class] $& section main[role=\"main\"] $& :scope >div $& div.xw7yly9 >div >div[style]:only-child $& div >article <"
                  ,0x8d);
    FUN_1800443f0(param_1,0x77,
                  "$& div.xxzkxad $& :scope >div[class] $& section main[role=\"main\"] $& :scope >div $& div:first-child >div[role=\"button\"][aria-hidden], article[role=\"presentation\"] $& div:first-child >div[style]:first-child:empty < $& div[role=\"presentation\"] >div >ul"
                  ,0xfa);
    FUN_1800443f0(param_1,0x7c,
                  "$& :scope >div:not([class]) >div[class] $& div.xg6iff7, div.xippug5 $& section.x5qyhuo >div:first-child $&41 :scope >div:not([role]):only-child"
                  ,0x8f);
    FUN_1800443f0(param_1,0x73,
                  "$+ article:scope, div.x1xfsgkm:scope $* main[role=\"main\"] article, main[role=\"main\"] >div >div.x1xfsgkm"
                  ,0x67);
    FUN_1800443f0(param_1,0x74,"$& div.xzkaem6 div[aria-modal][role=\"dialog\"] div >article <",0x3c
                 );
    FUN_1800443f0(param_1,0x75,"$* video",8);
    FUN_1800443f0(param_1,0x78,
                  "$= poster $< <<<<<< $> div:scope >img:first-child, div[data-instancekey] div >img:first-child $= src"
                  ,100);
    FUN_1800443f0(param_1,0x79,"$< <<<<< $= *.children.props.children.props.post.code",0x35);
    FUN_1800443f0(param_1,0x7a,"*.return.return.memoizedProps.coreVideoPlayerMetaData.videoFBID",
                  0x3f);
    FUN_1800443f0(param_1,0x7b,
                  "/(?:p|reel|reels|stories/[\\w.-]+)/([\\w-]{11}|\\d{19})(?=[/?#]|$)(?!.*[?&]img_index=)"
                  ,0x53);
  }
  return;
}

