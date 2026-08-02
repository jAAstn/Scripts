// ==UserScript==
// @name         Personal Rules Für Pagetual
// @description  Rules
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.3
// @match        *://*/*
// @grant        none
// @icon         https://i.imgur.com/DFYwqG0.png
// @tag          Eigene Scripts
// ==/UserScript==

(function() {
    'use strict';
    window.pagetualRules = [
        {
            "name": "Steam Workshop Collections (Browse)",
            "url": "https?://steamcommunity\\.com/workshop/browse/.*section=collections.*",
            "pageElement": "//a[contains(@class, 'workshopItemCollection')]|//div[@class='workshopBrowsePaging']",
            "nextLink": "//div[@class='workshopBrowsePagingControls']//a[@class='pagebtn' and contains(text(),'>')]",
            "useiframe": false,
            "pageAction": "let navs=document.querySelectorAll('.workshopBrowsePaging');if(navs.length>2){for(let i=1;i<navs.length-1;i++){navs[i].remove();}}"
        },
        {
            "name": "Steam Workshop Items (Browse)",
            "url": "https?://steamcommunity\\.com/workshop/browse/.*(?!section=collections).*",
            "pageElement": "//a[contains(@class, 'workshopItem') and not(contains(@class, 'workshopItemCollection'))]|//div[@class='workshopBrowsePaging']",
            "nextLink": "//div[@class='workshopBrowsePagingControls']//a[@class='pagebtn' and contains(text(),'>')]",
            "useiframe": false,
            "pageAction": "let navs=document.querySelectorAll('.workshopBrowsePaging');if(navs.length>2){for(let i=1;i<navs.length-1;i++){navs[i].remove();}}"
        },
        {
            "name": "Steam User Workshop Files",
            "url": "https?://steamcommunity\\.com/(profiles|id)/[^/]+/myworkshopfiles/",
            "pageElement": "//div[@class='workshopBrowseItems']|//div[@class='workshopBrowsePaging']",
            "nextLink": "//div[@class='workshopBrowsePagingControls']//a[@class='pagebtn' and contains(text(),'>')]",
            "useiframe": false,
            "pageAction": "let navs=document.querySelectorAll('.workshopBrowsePaging');if(navs.length>2){for(let i=1;i<navs.length-1;i++){navs[i].remove();}}"
        },
        {
            "name": "Steam Forums",
            "url": "^https?://steamcommunity\\.com/id/[^/]+(/(home/?)?)?$",
            "enable": 0
        },
        {
            "name": "GitHub",
            "url": "^https?://github\\.com/"
        },
        {
            "name": "EPORNER Playlist",
            "url": "^https?://(?:[a-z0-9-]+\\.)*eporner\\.com/profile/.*/playlist/.*/.*/",
            "nextLink": ".nmnext",
            "pageElement": ".streameventsday.showAll, .numlist2",
            "pageAction": "if(typeof EPtbnsStandardBind==='function')EPtbnsStandardBind();if(typeof EPtbnsVPRebind==='function')EPtbnsVPRebind();if(typeof EPcheckVideos==='function')EPcheckVideos();let navs=document.querySelectorAll('.numlist2');for(let i=0;i<navs.length-1;i++){navs[i].remove();}",
            "isScript": true
        },
        {
            "name": "EPORNER Profile",
            "url": "^https?://(?:[a-z0-9-]+\\.)*eporner\\.com/profile/.*",
            "nextLink": ".nmnext",
            "pageElement": ".streameventsday.showAll,.numlist2",
            "pageAction": "if(typeof EPtbnsStandardBind==='function')EPtbnsStandardBind();if(typeof EPtbnsVPRebind==='function')EPtbnsVPRebind();if(typeof EPcheckVideos==='function')EPcheckVideos();let navs=document.querySelectorAll('.numlist2');for(let i=0;i<navs.length-1;i++){navs[i].remove();}"
            // "iframe": true,
            // "css": ".numlist2{display:none}"
        },
        {
            "name": "EPORNER",
            "url": "^https?://(?:[a-z0-9-]+\\.)*eporner\\.com/.*",
            "nextLink": ".nmnext",
            "pageElement": "#vidresults>[id],.photosgrid,main>.mbprofile,.numlist2",
            "pageAction": "if(typeof EPtbnsStandardBind==='function')EPtbnsStandardBind();if(typeof EPtbnsVPRebind==='function')EPtbnsVPRebind();if(typeof EPcheckVideos==='function')EPcheckVideos();let navs=document.querySelectorAll('.numlist2');for(let i=0;i<navs.length-1;i++){navs[i].remove();}",
            "isScript": true
        },
        {
            "name": "R34 Fav alle anderen",
            // "url": "^https://rule34.xxx/index\\.php\\?page=favorites&s=view&id=(?!5598646)(?:&pid=\\d+)?",
            "url": "^https://rule34.xxx/index\\.php\\?page=favorites&s=view&id=(.*)(?:&pid=\\d+)?",
            "pageElement": "body > div.has-mail+div > div.image-list > * , div.image-list > *",
            "nextLink": "//div[starts-with(@id,'paginat')]//b/following-sibling::a",
            // "pageElement": "//div[@class='image-list']//span[@class='thumb']",
            // "nextLink": "//*[@id='paginator']//a[@name='next']",
            "sleep": 1000,
            "action": 1,
            // "preloadImages": true,
            // "pageAction": "document.querySelectorAll('span.thumb img').forEach(img => { if(!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy'); });",
            "initRun": true
        },
        {
            "name": "R34 Only All",
            "url": "^https://rule34\\.xxx/index\\.php\\?page=post&s=list&tags=(?:all|\\+-animated\\+-video\\+-animation\\+-gif\\+height(?:(?:%3[aA](?:%3[eE]|>))|(?::(?:%3[eE]|>)))1000)(?:&pid=\\d+)?$",
            "pageElement": "//div[@class='image-list']//span[@class='thumb']",
            "nextLink": ".pagination a[alt='next']",
            "autoLoadNum": 1,
            "sleep": 1000,
            // "preloadImages": true,
            "action": 0,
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
            "action": 0,
            // "pageAction": "document.querySelectorAll('span.thumb img').forEach(img => { if(!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy'); });",
            "initRun": true
            // "iframe": true
        },
        {
            "name": "SimpCity Search",
            "url": "^https?://simpcity.cr/search(?:/[^?#]*)?(?:\\?.*)?$",
            "pageElement": "div.structItem",
            "nextLink": "a.pageNav-jump--next",
            "insert": "div.pageNavWrapper",
            "insertPos": 1,
            "action": 0
        },
        {
            "name": "SimpCity Watched Threads",
            "url": "^https?://simpcity.cr(?:/[^?#]*)?(?:\\?.*)?$",
            "pageElement": "div.structItem",
            "nextLink": "a.pageNav-jump--next",
            "insert": "div.pageNavWrapper",
            "insertPos": 1,
            "enable": 0
        },
        {
            "name": "SimpCity Forums",
            "url": "^https?://simpcity\\.cr/?$",
            "enable": 0
        },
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
            // "css": ".thumbimg { opacity: 1 !important; } .lazy-loading { opacity: 1 !important; }"
            "css": ".thumbimg { opacity: 1 !important; } .lazy-loading { opacity: 1 !important; visibility: visible !important; } .opacity-0 { opacity: 1 !important; }"
        },
        {
            "name": "PornOne.com Aus",
            "url": "^https?://pornone\\.com/.*/.*/?$",
            "enable": 0
        },
        {
            "name": "WhoresHub.com",
            "url": "^https?://www\\.whoreshub\\.com/members/.*",
            "pageElement": "#list_videos_uploaded_videos_items > div.thumb",
            "nextLink": "//ul[@class='pagination']//li[contains(@class, 'next')]/a",
            "useiframe": false,
            "enable": 1,
            "initRun": true,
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
        {
            "name": "nhentai-new",
            "url": "^https://nhentai\\.net",
            "pageElement": "//div[@class='container index-container']|//section[@id='image-container']",
            "nextLink": "(//section[contains(@class, 'pagination')]|//div[@class='reader-pagination'])/a[contains(@class, 'next')]"
        }
    ]
})();