
		const REDGIFS_RE=/redgifs\.com\/(?:watch|ifr)\/([a-z0-9-]+)/i;

		export const IMG_SEL='img.bbImage';
		const VIDEO_SEL=[
			'iframe.saint-iframe',
			'iframe[src*="redgifs.com"]',
			'iframe[data-src*="redgifs.com"]',
			'.message-body iframe[src*="redgifs.com/ifr"]',
			'.message-body iframe[data-src*="redgifs.com/ifr"]',
			'.message-body .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]',
			'a[href*="redgifs.com/watch"]',
			'a[href*="redgifs.com/ifr"]',
			'.message-body iframe[src*="youtube.com"],.message-body iframe[data-src*="youtube.com"]',
			'.message-body iframe[src*="youtube-nocookie.com"],.message-body iframe[data-src*="youtube-nocookie.com"]',
			'.message-attachments iframe[src*="youtube.com"],.message-attachments iframe[data-src*="youtube.com"]',
			'.message-body a[href*="youtube.com/"],.message-body a[href*="youtube-nocookie.com/"],.message-body a[href*="youtu.be/"]',
			'.message-attachments a[href*="youtube.com/"],.message-attachments a[href*="youtube-nocookie.com/"],.message-attachments a[href*="youtu.be/"]',
			'.bbWrapper iframe[src*="turbo.cr"],iframe[src*="turbo.co"]',
			'.bbWrapper iframe[data-src*="turbo.cr"],iframe[data-src*="turbo.co"]',
			'.message-body iframe[src*="/embed/"]',
			'.message-body iframe[data-src*="/embed/"]',
			'.bbMediaWrapper iframe',
			'.message-body video',
			'.message-attachments video',
			'article.message--post video',
			'.message-body a[href*=".mp4"]',
			'.message-attachments a[href*=".mp4"]',
			'.message-body a[href*=".webm"]',
			'.message-attachments a[href*=".webm"]',
			'.message-body a[href$=".mp4" i]',
			'.message-body a[href*=".mp4?"]',
			'.message-attachments a[href$=".mp4" i]',
			'.message-body a[href$=".webm" i]',
			'.message-attachments a[href$=".webm" i]',
			'.message-body a[href$=".mov" i]',
			'.message-attachments a[href$=".mov" i]',
			'.message-body a[href$=".m4v" i]',
			'.message-attachments a[href$=".m4v" i]',
			'.message-body a[href*="turbo.cr/d/"],.message-body a[href*="turbo.co/d/"]',
			'.message-body a[href*="turbo.cr/v/"],.message-body a[href*="turbo.co/v/"]',
			'.message-body a[href*="turbo.cr/embed/"],.message-body a[href*="turbo.co/embed/"]',
			'.message-attachments a[href*="turbo.cr/d/"],.message-attachments a[href*="turbo.co/d/"]',
			'.message-attachments a[href*="turbo.cr/v/"],.message-attachments a[href*="turbo.co/v/"]',
			'.message-attachments a[href*="turbo.cr/embed/"],' +
			'iframe[src*="bunkr."],' +
			'iframe[data-src*="bunkr."],' +
			'.message-body a[href*="bunkr."][href*="/f/"],' +
			'.message-body a[href*="bunkr."][href*="/v/"],' +
			'.message-body a[href*="bunkr."][href*="/d/"],' +
			'.message-attachments a[href*="bunkr."][href*="/f/"],' +
			'.message-attachments a[href*="bunkr."][href*="/v/"],' +
			'iframe[src*="turbo.cr/"],' +
			'iframe[data-src*="turbo.cr/"],' +
			'iframe[src*="cyberdrop."],' +
			'iframe[data-src*="cyberdrop."],' +
			'iframe[src*="cyberdrop.cr/e/"],' +
			'iframe[data-src*="cyberdrop.cr/e/"],' +
			'.message-body iframe[src*="cyberdrop."],' +
			'.message-body iframe[data-src*="cyberdrop."],' +
			'.message-body a[href*="cyberdrop."],' +
			'.message-attachments a[href*="cyberdrop."]'
		].join(',');
		export const MEDIA_SEL=IMG_SEL+','+VIDEO_SEL;

		export const getRedgifsId=element=>{
			if(!(element instanceof Element))return'';

			const candidates=[];
			const add=e=>{
				if(!e)return;
				['src','href','data-src','data-url','onclick'].forEach(a=>{
					const v=e.getAttribute?.(a);
					if(v)candidates.push(v);
				});
			};

			add(element);
			add(element.closest?.('[onclick]'));
			add(element.closest?.('a[href]'));
			element.querySelectorAll?.('iframe[src*="redgifs.com"],iframe[data-src*="redgifs.com"]').forEach(add);

			for(const value of candidates){
				const m=REDGIFS_RE.exec(value);
				if(m)return m[1].toLowerCase().replace(/-mobile$/,'');
			}
			return'';
		};