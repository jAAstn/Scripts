// ==UserScript==
// @name         Personal Rules Für Pagetual
// @description  Rules
// @namespace    J
// @version      1
// @author       You
// @match        *://*/*
// @tag         Eigene Scripts
// @grant        none
// @icon         https://i.imgur.com/DFYwqG0.png
// @noframes
// ==/UserScript==

(function() {
    'use strict';
    window.pagetualRules = [
        {
            "name": "Coomer",
            "url": "^https?://coomer\\.st(?:/[^?#]*)?(?:\\?.*)?$",
            "pageElement": "body > div:nth-of-type(1) > div.content-wrapper.shifted > main.main > section.site-section.site-section--user > div.card-list.card-list--legacy > div.card-list__items > article",
            "enable": 1
            //"action": 0
        },
        {
            "name": "Steam Workshop Collections (Browse)",
            "url": "https?://steamcommunity\\.com/workshop/browse/.*section=collections.*",
            "pageElement": "//a[contains(@class, 'workshopItemCollection')]",
            "nextLink": "//div[@class='workshopBrowsePagingControls']//a[@class='pagebtn' and contains(text(),'>')]",
            "useiframe": false
        },
        {
            "name": "Steam Workshop Items (Browse)",
            "url": "https?://steamcommunity\\.com/workshop/browse/.*(?!section=collections).*",
            "pageElement": "//a[contains(@class, 'workshopItem') and not(contains(@class, 'workshopItemCollection'))]",
            "nextLink": "//div[@class='workshopBrowsePagingControls']//a[@class='pagebtn' and contains(text(),'>')]",
            "useiframe": false
        },
        {
            "name": "Steam User Workshop Files",
            "url": "https?://steamcommunity\\.com/(profiles|id)/[^/]+/myworkshopfiles/",
            "pageElement": "//div[@class='workshopBrowseItems']|//div[@class='workshopBrowsePaging']",
            "nextLink": "//div[@class='workshopBrowsePagingControls']//a[@class='pagebtn' and contains(text(),'>')]",
            "useiframe": false
        },
        // {
        //     "name": "The Steam Workshop for Wallpaper Engine",
        //     "url": "https?:\/\/steamcommunity.com\/workshop\/browse/.*appid=431960&.*",
        //     "nextLink": "button:nth-child(3)",
        //     "pageElement": "#CommunityTemplate > div.bKfeCtgC7vw-.noOpinionatedGlobalStyles > div > div > div._4Rj-kHca-R8- > div._6jM5vEPv3WM- > div._6jM5vEPv3WM- > div.jePaGG74naw-.sZHMMS8W6ho-._6jM5vEPv3WM-.yUMMNEb00QQ- > div._5CcRUbFwtyM- > div._3RiaDNMV3ZY-.iRapBRRENfU-._9fpFHkyl3os- > div.rT-SsbwEeY8-.iRapBRRENfU-._9fpFHkyl3os- > div.jsbOFi7I2qw- > div.tmIrUKf-Mh8-"
        // },
        // {
        //     "name": "Steam Workshop (Fallback)",
        //     "url": "https?://steamcommunity\\.com/(workshop|profiles|id)/.*",
        //     "pageElement": "//div[contains(@class, 'workshopItem')]",
        //     "nextLink": "//a[contains(@class, 'pagebtn') and contains(text(),'>')]",
        //     "useiframe": false
        // },
        {
            "name": "Steam Forums",
            "url": "^https?://steamcommunity\.com/id/[^/]+(/(home/?)?)?$",
            "enable": 0
        },
        {
            "name": "Rule34video - poup verrsuche",
            "url": "^https://rule34video\\.com*",
            "pageElement": "div.thumbs.clearfix > div.item.thumb",
            "nextLink": "//div[@class='pagination']//div[contains(@class, 'pager next')]/a",
            "initRun": true,
            // "pageAction": "$('.item.thumb').each(function(){ var $item=$(this); var $click=$item.find('.js-click'); var $open=$item.find('.js-open-popup'); if($click.length && $open.length){ if(!$click.data('fancybox-bound')){ $click.on('click',function(e){ e.preventDefault(); if(typeof y==='function'){ y($(this),this.href||$(this).data('href')); } else if($.fancybox){ $.fancybox.open({src:this.href,type:'ajax'}); } }).data('fancybox-bound',true); } if(!$open.data('popup-bound')){ $open.on('click',function(e){ e.preventDefault(); $click.click(); }).data('popup-bound',true); } } });"
        },
        // {
        //     "name": "Rule34video - Force Direct Navigation",
        //     "url": "^https://rule34video\\.com/(members|categories|models|tags|search|my/subscriptions|my/favourites/videos|video).*",
        //     "pageElement": "div.thumbs.clearfix > div.item.thumb",
        //     "nextLink": "//div[@class='pagination']//div[contains(@class, 'pager next')]/a",
        //     "useiframe": true,
        //     "enable": 1,
        //     "initRun": true,
        //     "userScript": "var fixFancybox=function(){document.querySelectorAll('a.th.js-open-popup, a[data-fancybox=\"ajax\"]').forEach(function(el){if(!el.hasAttribute('data-fancybox-bound')){el.setAttribute('data-fancybox-bound','true');if(window.jQuery&&window.jQuery.fancybox){window.jQuery(el).fancybox({type:'ajax',ajax:{settings:{type:'GET',dataType:'html'}}});}else{el.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();var videoUrl=this.getAttribute('href');if(videoUrl&&window.history){window.history.pushState({},'',videoUrl);location.reload();}});}}});};var observer=new MutationObserver(function(){fixFancybox();});observer.observe(document.body,{childList:true,subtree:true});fixFancybox();var nextBtn=document.querySelector('div.item.pager.next > a[data-action=\"ajax\"]');if(nextBtn){var oldClick=nextBtn.onclick;nextBtn.onclick=function(e){if(oldClick)oldClick(e);setTimeout(fixFancybox,600);};}"
        // },
        // {
        //     "name": "Rule34video - Aus",
        //     "url": "^https?://rule34video\\.com/.*",
        //     "enable": 0
        // },
        {
            "name": "All of Game, Software for Windows",
            "url": "^https?://[a-z]+\\.taiwebs\\.com(?:/[^?#]*)?(?:\\?.*)?$",
            "pageElement": "body > * > div.midleft.l > div.midlright.r > form > ol, body > div.midle.clearfix > div.midleft.l > div.midlright.r > ul.form-list.clearfix"
        },
        {
            "name": "GitHub",
            "url": "^https?://github\\.com/"
        },
        {
            "name": "EPORNER",
            "url": "^https?://(?:[a-z0-9-]+\\.)*eporner\\.com/.*",
            "nextLink": ".nmnext",
            "pageElement": "#vidresults>[id],.photosgrid,main>.mbprofile",
            "replaceElement": ".numlist2",
            "appendMode": "element",
            "pageAction": "if(typeof EPtbnsStandardBind==='function')EPtbnsStandardBind();if(typeof EPtbnsVPRebind==='function')EPtbnsVPRebind();if(typeof EPcheckVideos==='function')EPcheckVideos();",
            "action": 0
        },
        {
            "name": "EPORNER Profile",
            "url": "^https?://(?:[a-z0-9-]+\\.)*eporner\\.com/profile/.*",
            "nextLink": ".nmnext",
            "pageElement": ".streameventsday.showAll",
            "replaceElement": ".numlist2",
            "appendMode": "element",
            "pageAction": "if(typeof EPtbnsStandardBind==='function')EPtbnsStandardBind();if(typeof EPtbnsVPRebind==='function')EPtbnsVPRebind();if(typeof EPcheckVideos==='function')EPcheckVideos();"
            // "iframe": true,
            // "css": ".numlist2{display:none}"
        },
        {
            "name": "R34 Only All",
            "url": "^https://rule34\\.xxx/index\\.php\\?page=post&s=list&tags=(?:all|\\+-animated\\+-video\\+-animation\\+-gif\\+height(?:(?:%3[aA](?:%3[eE]|>))|(?::(?:%3[eE]|>)))1000)(?:&pid=\\d+)?$",
            "pageElement": "//div[@class='image-list']//span[@class='thumb']",
            "nextLink": ".pagination a[alt='next']",
            "autoLoadNum": 1,
            "sleep": 1000,
            // "preloadImages": true,
            "action": 1,
            // "pageAction": "document.querySelectorAll('span.thumb img').forEach(img => { if(!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy'); });",
            "initRun": true
            // "iframe": true
        },
        {
            "name": "R34 Not All",
            "url": "^https://rule34\\.xxx/index\\.php\\?page=post&s=list&tags=(?!(?:all|\\+-animated\\+-video\\+-animation\\+-gif\\+height(?:(?:%3[aA](?:%3[eE]|>))|(?::(?:%3[eE]|>)))1000)(?:$|&))[^&]+(?:&pid=\\d+)?$",
            "pageElement": "//div[@class='image-list']//span[@class='thumb']",
            "nextLink": ".pagination a[alt='next']",
            "autoLoadNum": 1,
            "sleep": 1000,
            // "preloadImages": true,
            "action": 1,
            // "pageAction": "document.querySelectorAll('span.thumb img').forEach(img => { if(!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy'); });",
            "initRun": true
            // "iframe": true
        },
        {
            "name": "R34 Fav eigene profil trunkssj, trunkssj2, trunkssj3",
            "url": "^https://rule34.xxx/index\\.php\\?page=favorites&s=view&id=(5598646)(?:&pid=\\d+)?",
            "pageElement": "body > div.has-mail+div > div.image-list > * , div.image-list > *",
            "nextLink": "//div[starts-with(@id,'paginat')]//b/following-sibling::a",
            "enable": 0,
            "action": 0
        },
        {
            "name": "R34 Fav alle anderen",
            "url": "^https://rule34.xxx/index\\.php\\?page=favorites&s=view&id=(?!5598646)(?:&pid=\\d+)?",
            "pageElement": "body > div.has-mail+div > div.image-list > * , div.image-list > *",
            "nextLink": "//div[starts-with(@id,'paginat')]//b/following-sibling::a",
            // "pageElement": "//div[@class='image-list']//span[@class='thumb']",
            // "nextLink": "//*[@id='paginator']//a[@name='next']",
            "sleep": 1000,
            // "preloadImages": true,
            // "pageAction": "document.querySelectorAll('span.thumb img').forEach(img => { if(!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy'); });",
            "initRun": true
        },
        {
            "name": "R34",
            "url": "^https?://rule34\\.xxx/",
            "enable": 0
        },
        {
            "name": "SimpCity Search",
            "url": "^https?://simpcity.cr/search(?:/[^?#]*)?(?:\\?.*)?$",
            "content": "div.structItem",
            "appendTo": "div.block-body",
            "nextLink": "a.pageNav-jump--next",
            "insertBefore": "div.pageNavWrapper",
            "pageElement": "div.p-body > div.p-body-inner > div.p-body-main > div.p-body-content > div.p-body-pageContent > .block > div.block-container > .block-body",
            "action": 0
        },
        {
            "name": "SimpCity Watched Threads",
            "url": "^https?://simpcity.cr(?:/[^?#]*)?(?:\\?.*)?$",
            "content": "div.structItem",
            "appendTo": "div.block-body",
            "nextLink": "a.pageNav-jump--next",
            "insertBefore": "div.pageNavWrapper",
            "pageElement": "div.p-body > div.p-body-inner > div.p-body-main > div.p-body-content > div.p-body-pageContent > .block > div.block-container > .block-body",
            "enable": 0
        },
        {
            "name": "SimpCity Forums",
            "url": "^https?://simpcity\\.cr/?$",
            "enable": 0
        },
        {
            "name": "Bunkr Albums [OLD URL] - A Simple List of all Bunkr Albums",
            "url": "^https?://bunkr-albums\\.io/",
            "pageElement": "body > div.ttwp > main.cont.py-6.grid.auto-rows-max.gap-6 > div.grid.auto-rows-max>*",
            "action": 1,
            "initRun": true
        },
        // {
        //     "name": "Bunkr Albums - A Simple List of all Bunkr Albums",
        //     "url": "^https?://balbums\\.st/",
        //     "pageElement": "body > main.mx-auto.px-6.pt-10.pb-24.relative.z-10 > section.grid.gap-4.fadeup >*",
        //     "nextLink": "//a[@class='btn-ghost rounded-lg h-9 px-3 text-sm flex items-center gap-1.5']",
        //     // "action": 1,
        //     "initRun": true
        // },
        {
            "name": "forum - forumdisplay.php",
            "url": "^https?://.*?(forums?(display\\.php\\?)?)",
            "pageElement": "(//tbody|//div)[starts-with(@id,'threadbit')]/*[*[contains(@id,'td_threadtitle')] or @class!='thead'][not(contains(td/div,'Sticky:') or .//img[contains(@src,'sticky') or contains(@class,'sticky')])]|//table[.//@class='middletext']/following-sibling::div/table[@class='bordercolor']//tr[td/@class='windowbg']|id('topic_container')/div[@class='windowbg']|//ol[(@id='threads' and @class='threads') or @class='discussionListItems']/li[@id]|//div[@class='threadbit'][not(.//div[contains(.,'Sticky:')])]|id('messageindex')//tr[td[starts-with(@class,'subject')]]|//table[@class='tborder clear' or @class='table']//tr[@class='inline_row' or @class='row forumThread']|//table[starts-with(@id,'forum-topic') or starts-with(@class,'topic-list') or starts-with(@id,'forumTopic')]/tbody/tr[not(.//span[@class='prefix js-prefix'][contains(.,'Sticky:')] or contains(@class,'header'))]|//div[@class='california-thread-item']\r\n|id('threadList-1')/table/tbody[contains(concat(' ', @class, ' '), ' threadsBody ')]/tr|descendant::div[contains(concat(' ', @class, ' '), ' js-threadList ')][last()=1][not(//article[starts-with(@id, 'js-post-')])]",
            "nextLink": "(//link[contains(concat(' ', @rel, ' '), ' next ')][1][@href=//a/@href]\r\n|//a[@rel='next' or .='>' or .='Next ›' or .='Next >' or .='Next']\r\n|(//td[@class='middletext']|//div[starts-with(@class,'pagelinks') or contains(@class,'pagesclass')]|//span[@class='di-ib'])/text()[contains(.,']')]/following-sibling::a[@class='navPages'][1]\r\n|(//span|//a)[contains(@class,'current')][number()>0]/following-sibling::a[not(@class='go_page')][1]\r\n|//span[contains(@class,'selected')][number()>0]/following-sibling::span[1]/a\r\n|//li[starts-with(@class,'pager-next')]/a\r\n|//div[@class='pages']/text()[number(translate(., '[] ', ''))>0]/following-sibling::a[1][number()>0])[string(@href) and not(starts-with(@href, '#') or starts-with(@href, 'javascript'))]",
            "nextLinkByJs": "let url=new URL(document.location.href); let pid=parseInt(url.searchParams.get('pid')||0,10); pid+=50; url.searchParams.set('pid',pid); return url.href;"
        },
        {
            "name": "PornOne.com",
            "url": "^https?://pornone\\.com/.*",
            "pageElement": "a.popbop.vidLinkFX.videocard",
            "nextLink": "//a[@title='Next Page']",
            "useiframe": false,
            "enable": 1,
            "initRun": true,
            "scroll": true,
            "scrollOffset": 0,
            // "css": ".thumbimg { opacity: 1 !important; } .lazy-loading { opacity: 1 !important; }"
            "css": ".thumbimg { opacity: 1 !important; } .lazy-loading { opacity: 1 !important; visibility: visible !important; } .opacity-0 { opacity: 1 !important; }"
        },
        {
            "name": "PornOne.com Search",
            "url": "^https?://pornone\\.com/search\\?q=.*",
            "pageElement": "a.popbop.vidLinkFX.videocard",
            "nextLink": "//span[@title='Next Page']",
            "useiframe": false,
            "enable": 1,
            "initRun": true,
            "scroll": true,
            "scrollOffset": 0,
            // "css": ".thumbimg { opacity: 1 !important; } .lazy-loading { opacity: 1 !important; }"
            "css": ".thumbimg { opacity: 1 !important; } .lazy-loading { opacity: 1 !important; visibility: visible !important; } .opacity-0 { opacity: 1 !important; }"
        },
        {
            "name": "PornOne.com Aus",
            "url": "^https?://pornone\\.com/.*/.*/?$",
            "enable": 0,
        },
        {
            "name": "WhoresHub.com",
            "url": "^https?://www\\.whoreshub\\.com/members/.*",
            "pageElement": "#list_videos_uploaded_videos_items > div.thumb",
            "nextLink": "//ul[@class='pagination']//li[contains(@class, 'next')]/a",
            "useiframe": false,
            "enable": 1,
            "initRun": true,
            "scroll": true,
            "css": ".thumb .thumb-img img { opacity: 1 !important; } .lazyload, .lazyloaded { opacity: 1 !important; }"
        },
        {
            "name": "Filester alle endungen",
            "url": "^https?://filester.*/f/.*",
            // "nextLink": "div.pagination > a.page-link",
            "pageElement": "div.files-list.grid-view > *",
            // "useiframe": true,
            // "action": 1,
            "initRun": true
        },
        {
            "name": "WatchPorn Hauptseite",
            "url": "^https?://watchporn\\.to/?$",
            // "nextLink": "li.next > a",
            "pageElement": "body > div.wrapper > main.wrapper-inner > section.content > div.container > div.grid > div.grid__list > *",
            "appendMode": "element",
            "pageAction": "$('[data-preview]:not([data-preview-initialized])').videopreview().attr('data-preview-initialized','1');"
        },
        {
            "name": "WatchPorn Rest",
            "url": "^https?://watchporn\\.to/.*",
            "nextLink": "li.next > a",
            "pageElement": "div.grid > div.grid__list > *",
            "appendMode": "element",
            "pageAction": "$('[data-preview]:not([data-preview-initialized])').videopreview().attr('data-preview-initialized','1');"
        },
    ]
})();

