// ==UserScript==
// @name         simpcity TBThumbnailResize
// @namespace    runisco
// @version      2.6
// @description  Resizes the thumbnails to make them easier to see
// @author       Runisco
// @match        https://simpcity.su/*
// @match        https://simpcity.su/search/*
// @match        https://simpcity.su/search-forums/trending/
// @match        https://simpcity.su/whats-new/*
// @match        https://simpcity.su/tags/*
// @exclude      https://simpcity.su/forums/helping-the-community.35/
// @match        https://simpcity.cr/*
// @match        https://simpcity.cr/search/*
// @match        https://simpcity.cr/search-forums/trending/
// @match        https://simpcity.cr/whats-new/*
// @match        https://simpcity.cr/threads/*
// @exclude      https://simpcity.cr/forums/helping-the-community.35/
// @match        https://simpcity.is/*
// @match        https://simpcity.is/search/*
// @match        https://simpcity.is/search-forums/trending/
// @match        https://simpcity.is/whats-new/*
// @match        https://simpcity.is/threads/*
// @exclude      https://simpcity.is/forums/helping-the-community.35/
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAA+CAYAAABp/UjKAAAJMElEQVRo3u2aeUzb1x3As3+mdVNXbVKlrZWyVdVUpVmXpFRdgs0xmq1psyZtk65VmkYVDYuyhS0sJWSQ0IQGxSEHWclSQkqO5eII4cYXCZdPwMYY24APMKcxNxjMZfzdez/79wvGN4VqnvhKT7K/v987Pu/33vd4v9+aEKZAEFIm0ARyoTEFtWtCyoSGEKYQVqK8xa1d0rUllAGfQN57XA9hS+jgskTh9to9TSfQiqqc9Dsf1UNcfTO8i/pcNpA32CLI0xtgcm4OdlU4NpwgbQEsc/PzcIAnc6qLB9IxOg7o0TtdC0Vl3DwFW249dLoWLVLADGrTYrVCcUcfbPPtybkHOVqvgnbTJFhRg1gqewdcgszOzkJkaaVT/b+JFTA8NQ072c5tf8ZvhCk0OR9xRW5BsOC++1Ebaap2iGCL/AeJqVWCec5CNDY9PQ3s8nJYHxoOm3M5PoMcQ8vDPDMDURXOM5rSpINpVG9vSaVHEFIwEF4ZW9li30Gi+HK0lGwQExMTEHnwL7AhkQFb8sr9eiLfqDuJASTV1DldK0BLZg49kZgKsUcQsVgMM2gySJhCVC+cJfINpKSrj6r4xbnzsCnthstZ8AaS3dZDXH/c3uV0TTViIto/KWjwCHLsTArEZ94iJpRYHZZ5OFKr8g0Er0ksMpkM1h1LArqLzeoLCLdngLg+OTXltNHn5q0EyJlSrkeQ+EtpQCuohOivM4kniGV0Zha2ccTeQebtm/tOcSnQS3huN5g3kMahMWqNR3H4lP5kg5rSF7XovIJgXXhhJbAbFVS9i01a7yBz9kbKVWqPJs8bSOuoieo4Qyih9Py+YUrPqpX4BEL4sgcssNj11d1G7yC6Mdt6HDWbYbsHG+4NZHJ2jhpwo3EQwkp58CanFibshgSLvqvbZxC8xPldBkLf1j/oHeReSxvVUT4yeWFLAAlbsESxGCbMsLO8FqIEcgfTiuu+fqfIJxBczqMlhcVkMsFvs1meQT5l86iOxtDG2lvd4DfIQWET5UgJ74+ewj7UTpJM7aDHv9+6esdnkHiJrU+LxQLrv7zkGQRv8Ds1QqqzKgNaFiz/QC43t1MDJQeewpdArr6X0pOSUFXnM8hxaSuhx75l3QmGd88eUVINGrR+Sbmg0PkFgr0w6VBHx8aJ3/zGJtCNTxK/u7uftJ14N9dnkLRmPaEfGRmBVxiXvYPgjXWKW0111jM5BdvL63wG6TPbfNHN7BxQDQ47PZ28kjKo7hsifnMUzT6DkCZdJpejcInrW9AYXFABVZIGqvP7yFP7CkKa8ITzF4GDTOViYWTnwb0221NRGIxEX95APqmRUfXzOOX+hfEfFpTDkH1pzKLGI3mNXkHefyyhOjyYfh1Oy9ROIJ9evQWXlDbr2DYwBBH5jz2CRKD4qsb+BLEcvnLNz8SquAby5M0LzHEvEWJ4AtmPgk5SNvwjAd5E4ffCzY03ahAjDfZUNRD/jROT8B5H5BEksaEVZiw2XUtLC/wmIdn/DPEPaLbwYLFoh8dQKC3yCHIYpQCkvBT7BaETGp/MZmZmJmzOYcPbyNliGRgegV3F7pcWTgemLE+i8eD3/4Qyy+qlpbqi3n5qNn+fx/EIwrA7La1Wi5xdsc3aIKtHyu6/H7FNEAr8RpCfmkZt7q+SuAThVNWAyR4hECnBxVR4/caDpefsRZ220H4edUBLzfAI8i+VzYdwOByg2YPOP6O9NYOc4ujoKGyMO0Wl0VoUDuEBfpZb4jGxwpHv53Fxi32H/yAae/yl0WggOOO+R5BCO3RpDZ9KAXB40odMOB8lSqF2C4U3cPOILbBkcKrcghgMBtizPwo2on3lLqXwCeRLmYZq9HZ+AdDtA3EHwrNbl6+KmA7tNA2Nwm1uBdAKq6h4jPQluQq1SxDsL1783VZiT32rU5QYsZKIt0h593gSlaO4A1GN2Mx10r0ch7b+rWqD6PRMh1lldtv2HhPtBZcZ4rkLyMdULu0UBZvXQ6ixsi4jiv9tZtOMQvrYE4mwMe2mVz9itmdy8UUch852cMXw2okzDrosezo8ODwM9FKeV8/uF8gFRRvh/Bba/r8ejoGgr+86zKY7ELLeJzeznTpcbDaT7M4SG5FNV24vL8g7KGAcN9k2YX5+PmyNPACvnL3stNFcgcSggwFSPr770OsAyDaI+/PZywtC5BO3c+FXr74GLx6KRY+c77IyPh764fNr4amfPYdyg1RK/9TPnyd0G1KveR0APjLF9+LyUlwSoQu6lgU/WvsCoftJ0OZvB4ItS/DDR7BSh9srUAZW9DT+OwWhsXjr6SzxhkAuwSX8X69ZlUCUl3OU36eVCZPpZcLxRWuzK4Itjl4D8D18H3qNpyGvPdQbt6D7Ge7WNTqMnkuQqI+GlIleRvWmse5+e08W2Sd535E6VcWygYSyBcF0ptCMvf6eapn1Y1R2VUqtRDjOrZ39vF61fTHIA31fZDhTeHzHo3rLOyjfD13w8gi/ldpdIYHzCl3OQpCybuPMYpBkuXZ62UBoTOEOBGLFgxD1j9S3m6bCTsu1h3BHONG62tqR5Qrkg2rps7F1ysgDInliKEs4Rp5NJTdqLx2VNB+KlSi3facgyKvvIwdd2TfItcGJ6LYlIoRb2m6eKxCyfnAp/xekmcdhSbq6M5Qa8CrIKogLEJbQil+FBTTIRzzpc9c1Xcqstl4Tq2eAG7AgrmQV5P8BZDNXuA7Vm8LX8jsMM0Hc+mdwIds526QLDBAat34tCmX63IUy5xS68YAAwXEcemXBQN+cWB2OatFJ5D+lLdbr6s6igAAhhdVt3Pc2t26SrK83mTvOynU5m8qqnw0oEPsGbyfrC/uHE5Y9jF8FCQSQoKKatfRS4Un0YVlislK9MWBBlitoXAVZBVkF+R8CCWaK9roDwV9/3tX1BAbIFqbgDXSKMhtGfOoq76UzBf9BT4mFO/wjOurJaO0oCQgQWiHv6XC2SITSWuviD5zjpa3zXzXrjxDnX0xhK059cVkMgr4w6sH6040atyDoyEhD1l8RECwxAuVPTzWoUy4q2ztTVe2W9Ba9NUPd2XFFpU+JFml+jO9hKLRR19RdUlzSWzp3knV/eaPiB+i19VmsL+wwSpMbNa+66uOoVLObrJ/b1rPfn/H9F0FKfEx52syTAAAAAElFTkSuQmCC
// @require      https://code.jquery.com/jquery-3.3.1.min.js
// @require            https://openuserjs.org/src/libs/sizzle/GM_config.js
// @grant              GM_getValue
// @grant              GM_setValue
// @grant              GM_deleteValue
// @tag          esbuild
// ==/UserScript==

/* globals $, GM_config */

var debug = true

var iconData = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAPZJREFUWEftlrENwjAQRb8bWppzSQcN9AwArAEVHQPQUdAxAAuQNYCGGWABRJWrYIBDQbYUgiESSpzm0sa+e3r37cSg4cc03B8KoAbUgBowzLwHMC65kB4AFiLSM8YsAbQC619riCjJ3jHzGUC/pO7tYwQOaJgv5oukabp2ACcimuSLu4ad0L4cUBvAjIiOfm9lAL/gogKISGKtnRfVO0P1GXANQESD0NyrBgiFMOt7iQUQCqE/TYdiQKNkgJmnALYA7sWkxwIYAdi5+b8dtVgA3sA1lIOqQ/jtIuqKyMZau6r7GJZexX8DxP5J1c+xGlADaqBxA0+67ujJ2qrzbQAAAABJRU5ErkJggg=='
var menuIcon = $('<a href="#" id="tbtConfig" class="p-navgroup-link u-ripple p-navgroup-link--iconic p-navgroup-link--conversations js-badge--conversations badgeContainer rippleButton"><img width="23" height="5" src="' + iconData + '"></img></a>')
menuIcon.insertAfter($('.p-navgroup-link--alerts'))
$('#tbtConfig').click(function(e){
    e.preventDefault();
    GM_config.open();
})

GM_config.init(
    {
        'id': 'TBThumbnailResize',
        'title': 'TBThumbnailResize Config',
        'fields':
        {
            'tbtThumbnailEnable':
            {
                'section': 'Features',
                'label': 'Enable thumbnail resize',
                'type': 'checkbox',
                'title': 'Check to enable thumbnail resize',
                'default': false
            },
            'tbtGenreSelection':
            {
                'type': 'checkbox',
                'label': 'Fix JPG links',
                'title': 'Changes the links from JPG sources, to be the thumbnail image without .th. in the link, giving full size',
                'default': false
            },
            'tbtjpgFix':
            {
                'type': 'checkbox',
                'label': 'Genre shortcuts',
                'title': 'Check to enable the genre shortcuts',
                'default': false
            },
            'tbtWidth':
            {
                'section': 'Image Size',
                'label': 'Width',
                'labelPos': 'Left',
                'type': 'int',
                'default': 300
            },
            'tbtHeight':
            {
                'label': 'Height',
                'type': 'int',
                'default': 200
            },
            'resizeDefault':
            {
                'label': 'Resize default',
                'type': 'checkbox',
                'title': 'Should default thumbnails (no image) be resized to keep titles flush with eachother?',
                'default': true
            },

        },
        'events': // Callback functions object
        {
            'save': function() {reloadOptionsOnSave()},
            'open': function(){
                var config_ui = this.frame;
                config_ui.style.height = '30%';
                config_ui.style.margin = 'auto';
                config_ui.style.width = '20%';
                config_ui.style.left = '40%';
            }
        },
        'css':'#TBThumbnailResize_field_tbtWidth{width: 10%} #TBThumbnailResize_field_tbtHeight{width: 10%}'
    });

function resizeThumbnails(reset=false){
    let newWidth = GM_config.get('tbtWidth');
    let newHeight = GM_config.get('tbtHeight');
    let resizeDefault = GM_config.get('resizeDefault');
    //console.log("newWidth: " + newWidth)
    //console.log("newHeight: " + newHeight)
    //console.log("reset default? :" + GM_config.get('resizeDefault'))
    var regular = true
    var blockbody = false
    var structitemcontainer = false

    if (['/trending/'].some(v => String(window.location.href).includes(v)) && !['/search-forums/'].some(v => String(window.location.href).includes(v))){
        regular = false
        if (debug){console.log("resizeThumbnails func: alternate page type found. regular set to false, jumping.")}
    } else if (["/whats-new/posts/", "/watched/", "/find-threads/", "/search-forums/"].some(v => String(window.location.href).includes(v))){
        regular = false
        structitemcontainer = true
        if (debug){console.log("resizeThumbnails func: structitemcontainer page type found. structitemcontainer set to true, jumping.")}
    }else if (["/search/", "/whats-new/", "/tags/"].some(v => String(window.location.href).includes(v))){
        regular = false
        blockbody = true
        if (debug){console.log("resizeThumbnails func: blockbody page type found. blockbody set to true, jumping.")}
    }
    // if (debug){console.log("Regular: " + regular + "\nSearch: " + search)}

    if (regular){
        $('.js-threadList').find('a.dcThumbnail').each(function(index){
            if (debug){console.log("resizeThumnails func: Attempted to go through each a.dcThumbnail in .js-threadList")}
            let thumbUrl = $(this).find('img').attr('style')
            if(reset){
                $(this).parent().parent().attr('style','width: calc(75px + 19px); height: calc(50px + 5px);')
                $(this).attr('style','width: 75px; height: 50px; border-radius: 4px')
            }else if(!thumbUrl.includes('-Default-Thumbnail.png')){
                $(this).parent().parent().attr('style','width: calc(' + newWidth + 'px + 19px); height: calc(' + newHeight + 'px + 5px);')
                $(this).attr('style','width: ' + newWidth + 'px; height: ' + newHeight + 'px; border-radius: 4px')
            } else {
                if (resizeDefault){
                    $(this).parent().parent().attr('style','width: calc(' + newWidth + 'px + 19px); height: calc(50px + 5px);')
                    $(this).attr('style','width: ' + newWidth + 'px; height: 50; border-radius: 4px')
                } else {
                    $(this).parent().parent().attr('style','width: calc(75px + 19px); height: calc(50px + 5px);')
                    $(this).attr('style','width: 75px; height: 50; border-radius: 4px')
                }
            }
            //
            // Below code is before the migration after crash in july 2024, saved just in case.
            //

            // $('.js-threadList').find('a.DC_ThreadThumbnail_image').each(function(index){
            //     let thumbUrl = $(this).find('img').attr('style')
            //     console.log(thumbUrl)
            //     if(reset){
            //         $(this).attr('style','width: 75px; height: 50px;')
            //     }else if(!thumbUrl.includes('-Default-Thumbnail.png')){
            //         $(this).attr('style','width: ' + newWidth + 'px; height: ' + newHeight + 'px;')
            //     } else {
            //         if (resizeDefault){
            //             $(this).attr('style','width: ' + newWidth + 'px; height: 50;')
            //         } else {
            //             $(this).attr('style','width: 75px; height: 50;')
            //         }
            //     }
            // });
        });
    } else if(structitemcontainer){
        if (debug){console.log("resizeThumnails func: Landed inside alternate method")}
        $('.structItemContainer').find('a.dcThumbnail').each(function(index){
            let thumbUrl = $(this).find('img').attr('style')
            if(reset){
                $(this).parent().parent().attr('style','width: calc(75px + 19px); height: calc(50px + 5px);')
                $(this).attr('style','width: 75px; height: 50px; border-radius: 4px')
            }else if(!thumbUrl.includes('-Default-Thumbnail.png')){
                $(this).parent().parent().attr('style','width: calc(' + newWidth + 'px + 19px); height: calc(' + newHeight + 'px + 5px);')
                $(this).attr('style','width: ' + newWidth + 'px; height: ' + newHeight + 'px; border-radius: 4px')
            } else {
                if (resizeDefault){
                    $(this).parent().parent().attr('style','width: calc(' + newWidth + 'px + 19px); height: calc(50px + 5px);')
                    $(this).attr('style','width: ' + newWidth + 'px; height: 50; border-radius: 4px')
                } else {
                    $(this).parent().parent().attr('style','width: calc(75px + 19px); height: calc(50px + 5px);')
                    $(this).attr('style','width: 75px; height: 50; border-radius: 4px')
                }
            }
        });

    } else if(blockbody){
        if (debug){console.log("resizeThumnails func: Landed inside search method")}
        $('.block-body').find('a.dcThumbnail').each(function(index){
            let thumbUrl = $(this).find('img').attr('style')
            if(reset){
                $(this).parent().parent().attr('style','width: calc(75px + 19px); height: calc(50px + 5px);')
                $(this).attr('style','width: 75px; height: 50px; border-radius: 4px')
            }else if(!thumbUrl.includes('-Default-Thumbnail.png')){
                $(this).parent().parent().attr('style','width: calc(' + newWidth + 'px + 19px); height: calc(' + newHeight + 'px + 5px);')
                $(this).attr('style','width: ' + newWidth + 'px; height: ' + newHeight + 'px; border-radius: 4px')
            } else {
                if (resizeDefault){
                    $(this).parent().parent().attr('style','width: calc(' + newWidth + 'px + 19px); height: calc(50px + 5px);')
                    $(this).attr('style','width: ' + newWidth + 'px; height: 50; border-radius: 4px')
                } else {
                    $(this).parent().parent().attr('style','width: calc(75px + 19px); height: calc(50px + 5px);')
                    $(this).attr('style','width: 75px; height: 50; border-radius: 4px')
                }
            }
        });
    }



    if (['whats-new', 'watched/threads'].some(v => String(window.location.href).includes(v))){
        $('.structItemContainer').find('a.avatar.DC_ThreadThumbnail_image ').each(function(index){
            let thumbUrl = $(this).find('img').attr('style')
            if(reset){
                $(this).attr('style','width: 75px; height: 50px;')
            }else if(!thumbUrl.includes('-Default-Thumbnail.png')){
                $(this).attr('style','width: ' + newWidth + 'px; height: ' + newHeight + 'px;')
            } else {
                if (resizeDefault){
                    $(this).attr('style','width: ' + newWidth + 'px; height: 50;')
                } else {
                    $(this).attr('style','width: 75px; height: 50;')
                }
            };
        });
    };
}


function genreSelection(reset=false){
    var entryPoint = $("[data-widget-definition='members_online']")
    var genreBlock = $(`
<div class="block" id="genreSelection" data-widget-section="genreBlock" data-widget-id="117" data-widget-key="forum_overview_select_genre" data-widget-definition="genre_selection">
<div class="block-container">
<h3 class="block-minorHeader">Select Genre</h3>
<div class="block-body">
<div class="block-row block-row--minor">
<ul class="listInline listInline--comma">


<li><a href="?prefix_id[0]=3" class="labelLink" rel="nofollow"><span class="label label--onlyfans" dir="auto">Onlyfans</span></a></li>
<li><a href="?prefix_id[0]=39" class="labelLink" rel="nofollow"><span class="label label--fansly" dir="auto">Fansly</span></a></li>
<li><a href="?prefix_id[0]=12" class="labelLink" rel="nofollow"><span class="label label--asian" dir="auto">Asian</span></a></li>
<li><a href="?prefix_id[0]=13" class="labelLink" rel="nofollow"><span class="label label--thicc" dir="auto">T.H.I.C.C</span></a></li>
<li><a href="?prefix_id[0]=14" class="labelLink" rel="nofollow"><span class="label label--teen" dir="auto">Teen</span></a></li>
<li><a href="?prefix_id[0]=15" class="labelLink" rel="nofollow"><span class="label label--brazil" dir="auto">Brazil</span></a></li>
<li><a href="?prefix_id[0]=16" class="labelLink" rel="nofollow"><span class="label label--celeb" dir="auto">Celeb</span></a></li>
<li><a href="?prefix_id[0]=18" class="labelLink" rel="nofollow"><span class="label label--cosplay" dir="auto">Cosplay</span></a></li>
<li><a href="?prefix_id[0]=19" class="labelLink" rel="nofollow"><span class="label label--trans" dir="auto">Trans</span></a></li>
<li><a href="?prefix_id[0]=43" class="labelLink" rel="nofollow"><span class="label label--bbw" dir="auto">BBW</span></a></li>
<li><a href="?prefix_id[0]=44" class="labelLink" rel="nofollow"><span class="label label--asmr" dir="auto">ASMR</span></a></li>
<li><a href="?prefix_id[0]=46" class="labelLink" rel="nofollow"><span class="label label--milf" dir="auto">MILF</span></a></li>
<li><a href="?prefix_id[0]=47" class="labelLink" rel="nofollow"><span class="label label--petite" dir="auto">Petite</span></a></li>
<li><a href="?prefix_id[0]=48" class="labelLink" rel="nofollow"><span class="label label--feet" dir="auto">Feet</span></a></li>
<li><a href="?prefix_id[0]=49" class="labelLink" rel="nofollow"><span class="label label--latina" dir="auto">Latina</span></a></li>
<li><a href="?prefix_id[0]=50" class="labelLink" rel="nofollow"><span class="label label--ebony" dir="auto">Ebony</span></a></li>
<li><a href="?prefix_id[0]=86" class="labelLink" rel="nofollow"><span class="label label--indian" dir="auto">Indian</span></a></li>
<li><a href="?prefix_id[0]=87" class="labelLink" rel="nofollow"><span class="label label--ftm" dir="auto">FtM</span></a></li>

</ul>
</div>
</div>
</div>
</div>`)
    if (reset){
        $('#genreSelection').remove()
    } else {
        genreBlock.insertAfter(entryPoint)
    };
}

function fixJpgLinks(){
    // if (debug){console.log("")}
    if (debug){console.log("fixJpgLinks has been called")}
    if (['/threads/'].some(v => String(window.location.href).includes(v))){
        if (debug){console.log("fixJpgLinks is inside a thread")}

        $('.js-replyNewMessageContainer').find('a.link--external').each(function(index){
            console.log($(this).find('img').attr('data-url'))
            let old_url = $(this).find('img').attr('data-url')
            console.log("old: " + old_url)
            let new_url = old_url.replace('.md.','.')
            console.log("new: " + new_url)
            $(this).attr('data-url', new_url)
            console.log($(this).parent)
        })
    }
    // console.log(window.location.href)
}

function reloadOptionsOnSave(){
    if(GM_config.get('tbtThumbnailEnable')){
        resizeThumbnails();
    } else {
        resizeThumbnails(true);
    };
    if(GM_config.get('tbtGenreSelection')){
        genreSelection();
    } else {
        genreSelection(true);
    };
    if(GM_config.get('tbtjpgFix')){
        fixJpgLinks();
    } else {
    };
}

$(document).ready(function(){
    if (debug){console.log("Main document ready")}
    if(GM_config.get('tbtThumbnailEnable')){
        resizeThumbnails()
        if (debug){console.log("main document ready: attempted resize on thumnails")}
    }
    if(GM_config.get('tbtGenreSelection')){
        genreSelection()
        if (debug){console.log("main document ready: added genre selection box")}
    }
    if(GM_config.get('tbtjpgFix')){
        fixJpgLinks()
        if (debug){console.log("Inside thread: running JPG Fix")}
    }
})