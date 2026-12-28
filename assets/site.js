/* Hakimi Online: shared script. Header, footer, cart, service cards and small interactions.
   Names and prices always come from data.json, data.ps.json and data.en.json. */
(function(){
"use strict";
const HK=window.HK={};
const tag=document.currentScript;
HK.base=tag?tag.getAttribute('src').split('assets/')[0]:'';
HK.L=window.HK_LANG||(document.documentElement.lang||'fa').slice(0,2);
if(!{fa:1,ps:1,en:1}[HK.L])HK.L='fa';

/* ---------- text: [Dari, Pashto, English] ---------- */
const T=HK.T={
 welcome:["🌟 به حکیمی آنلاین خوش آمدید! از اینکه از وبسایت ما دیدن کردید سپاسگزاریم. پیام شما به‌زودی جواب داده می‌شود.","🌟 حکیمي آنلاین ته ښه راغلاست! مننه چې زموږ له ویبسایټ مو لیدنه وکړه. ستاسو پیغام ته به ژر ځواب درکړل شي.","🌟 Welcome to Hakimi Online! Thank you for visiting our website. Your message will be answered soon."],
 fromSite:["📩 پیام از طرف وبسایت حکیمی آنلاین (hakimionline.online)","📩 د حکیمي آنلاین له ویبسایټ څخه (hakimionline.online)","📩 Sent from the Hakimi Online website (hakimionline.online)"],
 hello:["سلام حکیمی آنلاین","سلام حکیمي آنلاین","Hello Hakimi Online"],
 tag:["خدمات دیجیتال، ساده و آسان","ډیجیټل خدمتونه، ساده او اسانه","Digital Services Made Easy"],
 skip:["رفتن به محتوای صفحه","د پاڼې منځپانګې ته تګ","Skip to content"],
 home:["خانه","کور","Home"],services:["خدمات","خدمتونه","Services"],pricing:["قیمت‌ها و پلان‌ها","بیې او پلانونه","Pricing & Plans"],
 orderpay:["سفارش و پرداخت","فرمایش او تادیه","Order & Payment"],aboutsup:["درباره ما و پشتیبانی","زموږ په اړه او ملاتړ","About & Support"],
 cart:["سبد خرید","د پېرود ټوکرۍ","Cart"],menu:["منو","مینو","Menu"],language:["زبان","ژبه","Language"],mainnav:["منوی اصلی","اصلي مینو","Main menu"],
 trust:["همکار قابل اعتماد شما برای خدمات آنلاین در همه ولایت‌های افغانستان.","د افغانستان په ټولو ولایتونو کې د آنلاین خدمتونو لپاره ستاسو باوري ملګری.","Your trusted partner for online services in every province of Afghanistan."],
 quick:["پیوندهای سریع","چټک لینکونه","Quick Links"],support:["پشتیبانی","ملاتړ","Support"],
 faq:["سؤال‌های معمول","عامې پوښتنې","FAQ"],terms:["شرایط استفاده","د کارونې شرایط","Terms of Service"],refund:["پالیسی بازپرداخت","د بیرته ورکړې پالیسي","Refund Policy"],
 delivery:["تحویل خدمات","د خدماتو سپارل","Delivery"],privacy:["حریم خصوصی","محرمیت","Privacy"],contact:["تماس و پیگیری سفارش","اړیکه او د فرمایش تعقیب","Contact & Order Tracking"],
 blog:["مقاله‌ها و راهنماها","مقالې او لارښوونې (یوازې په دري)","Articles & guides (in Dari only)"],
 waT:["در واتس‌اپ با ما گپ بزنید","په واټساپ کې راسره خبرې وکړئ","Talk to us on WhatsApp"],
 waP:["صبح تا شب و آخر هفته‌ها هم در خدمت شما هستیم.","له سهار تر ماښامه او د اونۍ په پای کې هم ستاسو په خدمت کې یو.","We are at your service morning to night, weekends too."],
 waB:["پیام در واتس‌اپ","په واټساپ کې پیغام","Message on WhatsApp"],
 rights:["همه حقوق محفوظ است.","ټول حقوق خوندي دي.","All rights reserved."],
 dis:["حکیمی آنلاین یک ارائه‌دهندهٔ مستقل خدمات است و وابسته به شرکت‌هایی که نام یا نشان آن‌ها در این سایت دیده می‌شود، نیست.","حکیمي آنلاین یو خپلواک خدمت وړاندې کوونکی دی او له هغو شرکتونو سره تړاو نه لري چې نوم یا نښان یې په دې سایټ کې ښکاري.","Hakimi Online is an independent service provider and is not affiliated with the companies whose names or logos appear on this website."],
 city:["کابل، افغانستان","کابل، افغانستان","Kabul, Afghanistan"],
 price:["قیمت","بیه","Price"],ask:["قیمت را در واتس‌اپ بپرسید","بیه په واټساپ کې وپوښتئ","Ask the price on WhatsApp"],
 details:["دیدن جزئیات","جزییات وګورئ","View Details"],add:["افزودن به سبد","ټوکرۍ ته اچول","Add to Cart"],now:["سفارش بدهید","فرمایش ورکړئ","Order Now"],
 plan:["پلان","پلان","Plan"],pack:["بستهٔ یوسی","د یوسي بسته","UC package"],choose:["— انتخاب کنید —","— وټاکئ —","— Choose —"],
 perr:["لطفاً پلان را انتخاب کنید.","مهرباني وکړئ پلان وټاکئ.","Please choose a plan."],kerr:["لطفاً بستهٔ یوسی را انتخاب کنید.","مهرباني وکړئ د یوسي بسته وټاکئ.","Please choose a UC package."],
 added:["به سبد اضافه شد","ټوکرۍ ته واچول شو","Added to cart"],view:["دیدن سبد","ټوکرۍ وګورئ","View cart"],
 off:["فعلاً موجود نیست","اوس مهال نشته","Not available now"],best:["پرفروش‌ترین","تر ټولو پلورل شوی","Best seller"],
 info:["سلام حکیمی آنلاین، درباره «%» معلومات می‌خواهم.","سلام حکیمي آنلاین، د «%» په اړه معلومات غواړم.","Hello Hakimi Online, I would like information about “%”."],
 barnav:["دسترسی سریع","چټک لاسرسی","Quick access"],find:["جستجو","لټون","Search"],cartS:["سبد","ټوکرۍ","Cart"],waS:["واتس‌اپ","واټساپ","WhatsApp"],
 usd:["دالر","ډالر","USD"],r_m1:["ماهانه %","میاشتنۍ %","% / month"],r_m6:["شش‌ماهه %","شپږ میاشتې %","% / 6 months"],r_y1:["سالانه %","کلنۍ %","% / year"],
 relT:["خدمات مرتبط","اړوند خدمتونه","Related services"],
 trkE:["شماره را مثل HK-261225-4821 بنویسید.","شمېره د HK-261225-4821 په څېر ولیکئ.","Enter the number like HK-261225-4821."],
 trkM:["سلام حکیمی آنلاین، وضعیت سفارش من چیست؟ شماره پیگیری:","سلام حکیمي آنلاین، زما د فرمایش حالت څه دی؟ د تعقیب شمېره:","Hello Hakimi Online, what is the status of my order? Tracking number:"],
 rcM:["سلام حکیمی آنلاین، پرداخت کردم و عکس رسید را در همین گپ می‌فرستم. شماره پیگیری:","سلام حکیمي آنلاین، پیسې مې ورکړې او د رسید عکس په همدې چټ کې لېږم. د تعقیب شمېره:","Hello Hakimi Online, I have paid and will send a photo of the receipt in this chat. Tracking number:"],
 soon:["به‌زودی","ژر راځي","Coming soon"],soonN:["این خدمت به‌زودی اضافه می‌شود. فعلاً سفارش و پرداخت ندارد.","دا خدمت ژر اضافه کېږي. اوس فرمایش او تادیه نه لري.","This service is coming soon. There is no order or payment for it yet."],soonB:["وقتی آماده شد، خبرم کنید","چې چمتو شو، خبر راکړئ","Tell me when it is ready"],soonM:["سلام حکیمی آنلاین، وقتی «%» آماده شد، لطفاً به من خبر بدهید.","سلام حکیمي آنلاین، چې «%» چمتو شو، مهرباني وکړئ خبر راکړئ.","Hello Hakimi Online, please tell me when “%” is ready."],
 loadErr:["در بارگذاری معلومات مشکلی پیش آمد. لطفاً صفحه را دوباره باز کنید.","د معلوماتو په بارولو کې ستونزه راغله. مهرباني وکړئ پاڼه بیا پرانیزئ.","Could not load the content. Please reload the page."]
};
const LI=()=>({fa:0,ps:1,en:2})[HK.L];
const t=HK.t=k=>(T[k]||[k,k,k])[LI()];
const esc=HK.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- icons ---------- */
const X={
 home:'<path d="m3 11 9-8 9 8"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.500h4V20"/>',
 cart:'<path d="M2.500 3.500H5l2.300 11.500h10.900l2.300-8.500H5.800"/><circle cx="9" cy="19.500" r="1.400"/><circle cx="17" cy="19.500" r="1.400"/>',
 arrow:'<path d="M4.500 12h15M13 5.500l6.500 6.500-6.500 6.500"/>',
 menu:'<path d="M4 6.500h16M4 12h16M4 17.500h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 find:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 gem:'<path d="M6.500 4h11L22 9.500 12 21 2 9.500z"/><path d="M2 9.500h20M8.500 9.500 12 21l3.500-11.500M6.500 4l2 5.500L12 4l3.500 5.500 2-5.500"/>',
 trash:'<path d="M4 6.500h16M9 6.500V4h6v2.500M6.500 6.500 7.500 20h9l1-13.500M10 10.500v6M14 10.500v6"/>',
 grid:'<path d="M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01" stroke-width="4.600"/>',
 star2:'<path d="m12 2.500 2.900 6.200 6.800.8-5 4.600 1.400 6.700-6.100-3.400-6.100 3.400 1.400-6.700-5-4.600 6.800-.8z"/>'
};
const I=HK.I=(n,c)=>`<svg viewBox="0 0 24 24" class="ic${c?' '+c:''}" aria-hidden="true">${X[n]||(window.HK_ICONS||{})[n]||HK_ICONS.check}</svg>`;
const S=HK.S=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${(window.HK_SOCIAL||{})[n]||''}</svg>`;
const ARR=HK.ARR=I('arrow','arr');
/* company icons: official files in img/brands/, or the ones in icons.js */
const BR=[[/^netflix/,'netflix'],[/^capcut/,'capcut'],[/^chatgpt/,'chatgpt'],[/^canva/,'canva'],[/^gemini/,'gemini'],[/^surfshark/,'surfshark'],[/^pubg/,'pubg'],[/tiktok/,'tiktok'],[/^fb-|facebook/,'facebook'],[/^youtube/,'youtube'],[/^tg-/,'telegram']];
HK.brand=(id,icon)=>{const b=(BR.find(x=>x[0].test(id))||[])[1];
 if(/netflix|surfshark|pubg|capcut|chatgpt|canva|gemini/.test(b||''))return `<span class="bi ${b}"><img src="${HK.base}img/brands/${b}.${b==='pubg'?'jpg':'png'}" alt="" width="54" height="54" loading="lazy" decoding="async"></span>`;
 return b?`<span class="bi ${b}">${S(b)}</span>`:`<span class="bi">${I(icon||'star')}</span>`};

/* ---------- addresses ---------- */
const dir=l=>HK.base+(l==='fa'?'':l+'/');
const home=HK.home=()=>HK.L==='fa'?(HK.base||'./'):(HK.base||'./')+'?lang='+HK.L;
const url=HK.url=p=>dir(HK.L)+p;
HK.WA='93730662634';
const wa=HK.wa=m=>`https://wa.me/${HK.WA}?text=${encodeURIComponent(t('welcome')+'\n\n'+(m||t('hello'))+'\n\n'+t('fromSite'))}`;
const PG=[[/^tiktok-/,'tiktok'],[/^fb-/,'facebook'],[/^youtube-/,'youtube'],[/^surfshark/,'vpn'],[/^tg-premium$/,'telegram-premium'],[/^tg-/,'telegram-sms-fee'],[/^(chatgpt|gemini|canva|capcut)$/,x=>x],[/^virtual-number$/,'virtual-number'],[/^muse-ai$/,'muse-ai'],[/^pubg-/,'pubg-uc'],[/^paypal$/,'paypal'],[/^netflix$/,'netflix'],[/^(domain|website)$/,'website-domain']];
HK.page=id=>{const p=PG.find(x=>x[0].test(id));return p?(typeof p[1]==='string'?p[1]:id)+'-afghanistan.html':''};

/* ---------- header and footer (the same text is stored in every page, so it works without script) ---------- */
const LN=[['fa','دری'],['ps','پښتو'],['en','English']];
const langLink=(l,page)=>page&&page!=='index'?dir(l)+page+'.html':(HK.base||'./')+'?lang='+l;
HK.header=(page,active)=>`<a class="skip" href="#main">${t('skip')}</a><header class="top" id="top"><div class="wrap"><a class="brand" href="${home()}"><img src="${HK.base}logo.webp" alt="" width="50" height="50"><span><b>Hakimi <span>Online</span></b><small>${t('tag')}</small></span></a><nav class="nav" id="nav" aria-label="${t('mainnav')}">${[['home',home()],['services',url('services.html')],['pricing',url('prices.html')],['orderpay',url('order.html')],['aboutsup',url('about.html')]].map(([k,h])=>`<a href="${h}"${k===active?' class="on"'+(page==='index'||active!=='home'?' aria-current="page"':''):''}>${k==='home'?I('home'):''}${esc(t(k))}</a>`).join('')}</nav><details class="lang"><summary aria-label="${t('language')}"><span class="gl">${I('globe')}</span><span>${HK.L==='en'?'EN':LN[LI()][1]}</span>${I('down')}</summary><div>${LN.map(([l,n])=>`<a href="${langLink(l,page)}" data-lang="${l}" hreflang="${l}" lang="${l}"${l===HK.L?' aria-current="true"':''}>${n}</a>`).join('')}</div></details><a class="btn or cartb" href="${url('cart.html')}" aria-label="${t('cart')}">${I('cart')}<span class="tx">${t('cart')}</span><span class="cnt" data-count hidden>0</span></a><button class="burger" id="burger" type="button" aria-label="${t('menu')}" aria-expanded="false" aria-controls="nav">${I('menu')}</button></div></header>`;
const SL=[['vpn','وی پی ان افغانستان','وي پي ان په افغانستان کې','VPN in Afghanistan'],['netflix','نتفلیکس افغانستان','نټفلیکس په افغانستان کې','Netflix in Afghanistan'],['pubg-uc','یوسی پابجی افغانستان','پبجي یوسي په افغانستان کې','PUBG UC in Afghanistan'],['tiktok','اکانت تیک‌تاک افغانستان','ټیک‌ټاک اکاونټونه په افغانستان کې','TikTok accounts in Afghanistan'],['facebook','پیج فیسبوک افغانستان','فیسبوک پېجونه په افغانستان کې','Facebook pages in Afghanistan'],['virtual-number','شماره مجازی افغانستان','مجازي شمېرې په افغانستان کې','Virtual numbers in Afghanistan'],['telegram-sms-fee','پرداخت SMS Fee تلگرام','د ټلګرام SMS Fee تادیه','Telegram SMS Fee payment'],['youtube','یوتیوب افغانستان','یوټیوب خدمتونه په افغانستان کې','YouTube services in Afghanistan'],['website-domain','ساخت وبسایت و خرید دامنه در افغانستان','ویبسایټ جوړول او ډومین','Website design & domains'],['paypal','کمک در پرداخت با پی‌پال در افغانستان','د پې‌پال له لارې د تادیې مرسته','PayPal payment assistance'],['muse-ai','اکانت Muse AI افغانستان','د Muse AI اکاونټ','Muse AI accounts'],['chatgpt','چت جی پی تی افغانستان','ChatGPT په افغانستان کې','ChatGPT in Afghanistan'],['gemini','جیمینای (Gemini) افغانستان','Gemini په افغانستان کې','Gemini in Afghanistan'],['canva','Canva Pro افغانستان','Canva Pro په افغانستان کې','Canva Pro in Afghanistan'],['capcut','CapCut Pro افغانستان','CapCut Pro په افغانستان کې','CapCut Pro in Afghanistan'],['telegram-premium','تلگرام پریمیوم افغانستان','ټلګرام پریمیم په افغانستان کې','Telegram Premium in Afghanistan']];
const SC=[['afghanistan-coverage','خدمات در همه ولایت‌های افغانستان','په ټولو ولایتونو کې خدمتونه','Coverage in all provinces']];
HK.footer=page=>`<footer id="contact"><div class="wrap"><div class="fg"><div><a class="brand" href="${home()}"><img src="${HK.base}logo.webp" alt="" width="50" height="50" loading="lazy"><span><b>Hakimi <span>Online</span></b><small>${t('tag')}</small></span></a><p>${t('trust')}</p><div class="soc" data-soc><a href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">${S('whatsapp')}</a><a href="https://www.facebook.com/share/18FWm1RxBs/" target="_blank" rel="noopener" aria-label="Facebook">${S('facebook')}</a></div></div><nav aria-label="${t('quick')}"><h2>${t('quick')}</h2><ul>${[['home',home()],['services',url('services.html')],['pricing',url('prices.html')],['orderpay',url('order.html')],['aboutsup',url('about.html')],['blog',HK.base+'blog/']].map(([k,h])=>`<li><a href="${h}"${k==='blog'?' hreflang="fa-AF"':''}>${esc(t(k))}</a></li>`).join('')}</ul></nav><nav aria-label="${t('support')}"><h2>${t('support')}</h2><ul>${[['faq','faq'],['terms','terms'],['refund','refund'],['delivery','delivery'],['privacy','privacy'],['contact','support']].map(([k,p])=>`<li><a href="${url(p+'.html')}">${esc(t(k))}</a></li>`).join('')}</ul></nav><div><h2>${t('waT')}</h2><p>${t('waP')}</p><a class="btn or" href="${wa()}" target="_blank" rel="noopener">${S('whatsapp')}${t('waB')}</a><p><span class="ltr">+93 730 662 634</span></p></div></div><nav class="svl" aria-label="${t('services')}">${SL.map(x=>`<a href="${url(x[0]+'-afghanistan.html')}">${esc(x[LI()+1])}</a>`).join('')}${SC.map(x=>`<a href="${url(x[0]+'.html')}">${esc(x[LI()+1])}</a>`).join('')}</nav><p class="dis">${t('dis')}</p></div><svg class="wave" viewBox="0 0 1200 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C210 42 420 44 640 30S1010-4 1200 14V20C1010 6 860 28 640 38S210 48 0 12z" fill="#019F97"/></svg><div class="wrap copy"><span>© 2026 Hakimi Online. ${t('rights')} ${t('city')}</span><nav aria-label="${t('language')}">${LN.map(([l,n])=>`<a href="${langLink(l,page)}" data-lang="${l}" hreflang="${l}" lang="${l}"${l===HK.L?' aria-current="true"':''}>${n}</a>`).join('')}</nav></div></footer>`;

/* ---------- phone bottom bar (below 768px) and floating WhatsApp button (from 768px). Added by script to every public page ---------- */
HK.bar=()=>{const seg=location.pathname.split('/').pop().replace(/\.html$/,''),isHome=/^(index)?$/.test(seg)&&!location.pathname.includes('/blog/');
 const sv=SL.find(x=>x[0]+'-afghanistan'===seg),w=wa(sv?t('info').replace('%',()=>sv[LI()+1]):''),q=document.getElementById('q');
 const it=(k,h,ic,tx,on,x)=>`<a href="${h}" data-b="${k}"${on?' class="on"'+(on>1?' aria-current="page"':''):''}${x||''}>${ic}<span>${esc(t(tx))}</span></a>`;
 const e=document.createElement('nav');e.className='bbar';e.setAttribute('aria-label',t('barnav'));
 e.innerHTML=it('home',home(),I('home'),'home',isHome?2:0)+it('services',url('services.html'),I('grid'),'services',seg==='services'?2:sv||SC.some(x=>x[0]===seg)?1:0)+it('find',url('services.html#q'),I('find'),'find',0)
  +it('cart',url('cart.html'),I('cart')+'<b class="cnt" data-count hidden>0</b>','cartS',seg==='cart'?2:0)+it('wa',w,S('whatsapp'),'waS',0,' target="_blank" rel="noopener"');
 const f=document.createElement('a');f.className='wafl';f.href=w;f.target='_blank';f.rel='noopener';f.title=t('waB');f.innerHTML=S('whatsapp')+`<span class="vh">${esc(t('waB')+(sv?': '+sv[LI()+1]:''))}</span>`;
 document.body.append(e,f);
 /* the bar and the safe area of phones with a round screen edge */
 const m=document.querySelector('meta[name=viewport]');if(m&&!/viewport-fit/.test(m.content))m.content+=',viewport-fit=cover';
 /* search: put the cursor in the search box */
 const go=()=>{q.scrollIntoView({block:'center'});q.focus({preventScroll:true})};
 if(q){e.querySelector('[data-b=find]').addEventListener('click',x=>{x.preventDefault();go()});if(location.hash==='#q')go()}
 /* hide the bar while the keyboard is open */
 const v=window.visualViewport,typing=()=>{const a=document.activeElement;return!!a&&a.matches('textarea,input:not([type=radio]):not([type=checkbox])')};
 let W=0,H=0;const kb=()=>{const h=v?v.height*v.scale:innerHeight;if(innerWidth!==W){W=innerWidth;H=0}if(!typing()||h>H)H=Math.max(H,h);document.documentElement.classList.toggle('kb',typing()&&h<H-120)};
 kb();(v||window).addEventListener('resize',kb);document.addEventListener('focusin',kb);document.addEventListener('focusout',()=>setTimeout(kb,60))};

/* ---------- data ---------- */
let dp;
HK.load=()=>dp||(dp=fetch(HK.base+({fa:'data.json',ps:'data.ps.json',en:'data.en.json'})[HK.L]+'?v='+Date.now(),{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(D=>{HK.D=D;if((D.contact||{}).whatsapp)HK.WA=D.contact.whatsapp;return D}));
const num=HK.num=s=>{const m=String(s??'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٬]/g,'').match(/\d+/);return m?+m[0]:0};
const dig=HK.dig=n=>HK.L==='en'?String(n):String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
HK.money=n=>dig(n)+' '+((HK.D.vpn||{}).currency||'AFN');
HK.cash=(n,usd)=>usd?dig(n)+' '+t('usd'):HK.money(n);
HK.list=()=>(HK.D.services||[]).filter(s=>!s.hidden);
HK.svc=id=>HK.list().find(s=>s.id===id);
/* choices a service needs before it can be ordered: [{v,label,price}] */
HK.opts=id=>id==='surfshark'?((HK.D.vpn||{}).plans||[]).map((p,i)=>({v:String(i+1),label:p.name,price:num(p.price)})):((HK.svc(id)||{}).packages||[]).filter(p=>num(p.uc)).map(p=>({v:String(num(p.uc)),label:p.name||dig(num(p.uc))+' UC',price:num(p.price)}));
/* UC packages: name, uc and price are in the data files. With an empty price the customer asks on WhatsApp */
HK.optLabel=(o,all)=>o.label+(o.price?' — '+HK.money(o.price):(all||[]).some(x=>x.price)?' — '+t('ask'):'');
HK.priceOf=(id,p)=>{const o=HK.opts(id).find(x=>x.v===String(p||''));if(o)return o.price;const s=HK.svc(id);return s&&!s.hidePrice?num(s.price):0};
HK.cats={social:['social','courses'],digital:['digital'],extra:['extra']};

/* ---------- cart: only service id, plan and quantity, in this browser ---------- */
const KEY='hk_cart';
const read=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.id==='string').map(x=>({id:x.id,plan:String(x.plan||''),qty:Math.max(1,Math.min(20,parseInt(x.qty)||1))})):[]}catch(e){return[]}};
const save=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}HK.count();document.dispatchEvent(new Event('hk:cart'))};
const MULTI=['surfshark','surfshark-static','pubg-uc','virtual-number','muse-ai','netflix','capcut','accounts','tiktok-pro'];
HK.cart={read,save,multi:id=>MULTI.includes(id),
 add(id,plan){const a=read(),x=a.find(i=>i.id===id&&i.plan===String(plan||''));if(x){if(MULTI.includes(id))x.qty=Math.min(20,x.qty+1)}else a.push({id,plan:String(plan||''),qty:1});save(a)},
 qty(i,n){const a=read();if(a[i]){a[i].qty=Math.max(1,Math.min(20,n));save(a)}},
 remove(i){const a=read();a.splice(i,1);save(a)},clear(){save([])}};
HK.count=()=>{const n=read().reduce((s,x)=>s+x.qty,0);document.querySelectorAll('[data-count]').forEach(e=>{e.textContent=dig(n);e.hidden=!n;const b=e.closest('a');if(b)b.setAttribute('aria-label',t('cart')+(n?' ('+dig(n)+')':''))})};

/* ---------- blocks used on several pages ---------- */
const R=HK.R={};
HK.select=(id,uid)=>{const o=HK.opts(id);if(!o.length)return'';const k=id==='pubg-uc'?'pack':'plan';
 return `<div><label class="vh" for="${uid}">${t(k)}</label><select id="${uid}" data-plan><option value="">${t(k)}: ${t('choose')}</option>${o.map(x=>`<option value="${x.v}">${esc(HK.optLabel(x,o))}</option>`).join('')}</select><p class="err" role="alert"></p></div>`};
/* virtual number: one text for each duration that has a price in "rates" */
HK.rateText=s=>['m1','m6','y1'].map(d=>{const a=[...new Set((s.rates||[]).filter(r=>r.duration===d&&num(r.price)).map(r=>HK.cash(num(r.price),r.currency==='USD')))];return a.length?t('r_'+d).replace('%',()=>a.join(' – ')):''}).filter(Boolean).join(' · ');
HK.priceText=s=>{if(s.rates){const r=HK.rateText(s);if(r)return r}const p=HK.opts(s.id).map(o=>o.price).filter(Boolean);if(p.length){const a=Math.min(...p),b=Math.max(...p);return(a<b?dig(a)+' – ':'')+HK.money(b)}return s.price&&!s.hidePrice?s.price:''};
HK.priceHtml=s=>{const p=HK.priceText(s);return p?`<span class="prc">${esc(p)}</span>`:`<a class="prc ask lk" href="${wa(t('info').replace('%',()=>s.title))}" target="_blank" rel="noopener">${t('ask')}</a>`};
/* length, account type and warranty: only what the owner confirmed. "facts" in the data files */
HK.facts=s=>(s.facts||[]).length?`<ul class="fcts">${s.facts.map(x=>`<li>${I('check')}${esc(x)}</li>`).join('')}</ul>`:'';
/* "soon": true in the data files: no cart and no order, only a WhatsApp message. Set it to false in the 3 data files to start selling */
HK.soonBtn=s=>`<a class="btn or sm full" href="${wa(t('soonM').replace('%',()=>s.title))}" target="_blank" rel="noopener">${S('whatsapp')}${t('soonB')}<span class="vh">: ${esc(s.title)}</span></a>`;
R.soon=e=>{const m=document.getElementById('main'),s=HK.svc(m.dataset.soon),on=!!(s&&s.soon);m.classList.toggle('soon',on);return on?`<b>${t('soon')}:</b> ${t('soonN')}`:''};
HK.card=s=>{const on=s.available!==false&&!s.soon,pg=HK.page(s.id),pic=HK.L==='fa'&&s.image;
 return `<article class="card sv" id="${esc(s.id)}" data-item="${esc(s.id)}"><div class="pic">${pic?`<img class="ps" src="${HK.base}${esc(s.image)}" alt="${esc(s.imageAlt||s.title)}" width="380" height="190" loading="lazy" decoding="async">`:HK.brand(s.id,s.icon)}${on?'':`<span class="off${s.soon?' soont':''}">${t(s.soon?'soon':'off')}</span>`}</div><div class="bd"><h3>${esc(s.title)}</h3><p>${esc(s.short)}</p>${HK.facts(s)}${pg?`<a class="vd" href="${url(pg)}">${t('details')}<span class="vh">: ${esc(s.title)}</span></a>`:s.details?`<details><summary>${t('details')}<span class="vh">: ${esc(s.title)}</span></summary><p>${esc(s.details)}</p></details>`:''}<div class="ft">${s.soon?HK.soonBtn(s):HK.priceHtml(s)}${on?HK.select(s.id,'pl-'+s.id)+`<div class="btns"><button class="btn or sm" type="button" data-add="${esc(s.id)}">${I('cart')}${t('add')}</button><a class="btn out sm" data-order="${esc(s.id)}" href="${url('order.html?s='+s.id)}">${t('now')}<span class="vh">: ${esc(s.title)}</span></a></div>`:''}</div></div></article>`};
R.cards=(e,D,a)=>{const c=HK.cats[a];return HK.list().filter(s=>!c||c.includes(s.category)).map(HK.card).join('')};
R.plans=()=>((HK.D.vpn||{}).plans||[]).map((p,i)=>`<div class="card plan${p.best?' best':''}">${p.best?`<span class="flag">${t('best')}</span>`:''}<h3>${esc(p.name)}</h3>${num(p.price)?`<div class="amt"><b>${esc(p.price)}</b><span>${esc(HK.D.vpn.currency)}</span></div>`:`<p class="pa">${t('ask')}</p>`}<ul class="ck">${(p.features||[]).map(f=>`<li>${I('check')}<span>${esc(f)}</span></li>`).join('')}</ul><div class="btns"><button class="btn or sm" type="button" data-add="surfshark" data-p="${i+1}">${I('cart')}${t('add')}</button><a class="btn out sm" href="${url('order.html?s=surfshark&p='+(i+1))}">${t('now')}</a></div></div>`).join('');
R.pays=()=>((HK.D.payments||{}).items||[]).filter(p=>!p.hidden).map(p=>`<li><span class="pi">${p.image?`<img src="${HK.base}${esc(p.image)}" alt="${esc(p.name)}" width="44" height="44">`:I(p.icon)}</span><span${p.image?' aria-hidden="true"':''}>${esc(p.name)}</span></li>`).join('');
/* order box on a service page: every service that belongs to this page */
R.opts=(e,D,a)=>HK.list().filter(s=>HK.page(s.id)===a+'-afghanistan.html').map(s=>`<div class="opt" data-item="${esc(s.id)}"><h3>${esc(s.title)}${s.soon?` <span class="soont">${t('soon')}</span>`:''}</h3>${s.soon?'':`<p style="margin:4px 0 10px">${HK.priceHtml(s)}</p>`}${HK.facts(s)}${s.soon?`<p class="small">${t('soonN')}</p>${HK.soonBtn(s)}`:s.available===false?`<p class="small">${t('off')}</p>`:HK.select(s.id,'pl-'+s.id)+`<div class="btns"><button class="btn or sm" type="button" data-add="${esc(s.id)}">${I('cart')}${t('add')}</button><a class="btn out sm" data-order="${esc(s.id)}" href="${url('order.html?s='+s.id)}">${t('now')}</a></div>`}</div>`).join('');
/* related services on a service page: three other services that have their own page */
const REL={gemini:['chatgpt','muse-ai','capcut'],chatgpt:['canva','capcut','surfshark'],canva:['chatgpt','capcut','fb-page'],capcut:['canva','tiktok-pro','youtube-channel'],'telegram-premium':['tg-pay','virtual-number','surfshark'],vpn:['netflix','virtual-number','tg-pay'],netflix:['surfshark','pubg-uc','capcut'],'pubg-uc':['netflix','surfshark','tiktok-pro'],tiktok:['fb-page','youtube-channel','virtual-number'],facebook:['tiktok-pro','youtube-channel','website'],youtube:['capcut','tiktok-pro','canva'],'telegram-sms-fee':['tg-premium','virtual-number','surfshark'],'virtual-number':['tg-pay','surfshark','tiktok-pro'],'muse-ai':['chatgpt','canva','surfshark'],paypal:['netflix','domain','tg-pay'],'website-domain':['fb-page','youtube-channel','paypal']};
R.related=(e,D,a)=>{const l=(REL[a]||[]).map(HK.svc).filter(s=>s&&s.available!==false&&HK.page(s.id)&&HK.page(s.id)!==a+'-afghanistan.html');return l.length?`<h2>${t('relT')}</h2><div class="rel">${l.map(s=>`<a class="card" href="${url(HK.page(s.id))}">${HK.brand(s.id,s.icon)}<span><b>${esc(s.title)}</b><small>${esc(s.soon?t('soon'):HK.priceText(s)||t('ask'))}</small></span><span class="go">${ARR}</span></a>`).join('')}</div>`:''};
R.faqs=(e,D,a)=>a.split(',').map(i=>((D.faq||{}).items||[])[i]).filter(Boolean).map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
/* the 3 order steps on the home page and service pages */
R.stepsT=(e,D)=>esc((D.steps||{}).title);
R.steps=(e,D)=>((D.steps||{}).items||[]).map((x,i)=>`<li class="card"><i>${dig(i+1)}</i><b>${esc(x.title)}</b><p>${esc(x.text)}</p></li>`).join('');
/* prices page */
R.fixed=()=>HK.list().filter(s=>num(HK.priceText(s))&&s.id!=='surfshark').map(HK.card).join('');
R.asks=()=>HK.list().filter(s=>!num(HK.priceText(s))&&s.id!=='surfshark').map(s=>`<a href="${url(s.soon?HK.page(s.id):'order.html?s='+s.id)}">${esc(s.title)}${s.soon?' ('+t('soon')+')':''}</a>`).join('');
HK.render=D=>document.querySelectorAll('[data-r]').forEach(e=>{const[n,a]=e.dataset.r.split(':');if(R[n]){const h=R[n](e,D,a);if(typeof h==='string'){const x=document.createElement('template');x.innerHTML=h;if(x.innerHTML!==e.innerHTML)e.innerHTML=h}}});

/* ---------- interactions ---------- */
/* support page: checks the form of the order number and opens WhatsApp with a ready question. The site has no order records */
const latin=HK.latin=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
document.addEventListener('submit',e=>{if(e.target.id!=='track')return;e.preventDefault();const n=document.getElementById('trkN'),m=latin(n.value).toUpperCase().replace(/[\s\u200e\u200f_–—-]/g,'').match(/^(?:HK)?(\d{6})(\d{4})$/),er=document.getElementById('trkE');
 er.textContent=m?'':t('trkE');if(!m){n.setAttribute('aria-invalid','true');n.focus();return}n.removeAttribute('aria-invalid');
 const h=wa(t((e.submitter||{}).value==='rc'?'rcM':'trkM')+' HK-'+m[1]+'-'+m[2]),w=open(h,'_blank');if(w)try{w.opener=null}catch(x){}else location.href=h});
let tt;
HK.toast=()=>{let e=document.getElementById('toast');if(!e){e=document.createElement('div');e.id='toast';e.className='toast';e.setAttribute('role','status');document.body.append(e)}
 e.innerHTML=`<span>${t('added')}</span><a href="${url('cart.html')}">${t('view')}</a>`;requestAnimationFrame(()=>e.classList.add('on'));clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),4500)};
/* returns the chosen plan, or null when one is needed and missing */
HK.pick=el=>{if(el.dataset.p)return el.dataset.p;const b=el.closest('[data-item]'),s=b&&b.querySelector('[data-plan]');if(!s)return'';const er=s.parentNode.querySelector('.err');
 if(!s.value){er.textContent=t(b.dataset.item==='pubg-uc'?'kerr':'perr');s.setAttribute('aria-invalid','true');s.focus();return null}er.textContent='';s.removeAttribute('aria-invalid');return s.value};
document.addEventListener('click',e=>{const c=e.target.closest;if(!c)return;
 const a=e.target.closest('[data-add]');if(a){const p=HK.pick(a);if(p!==null){HK.cart.add(a.dataset.add,p);HK.toast()}return}
 const o=e.target.closest('[data-order]');if(o){const p=HK.pick(o);if(p===null){e.preventDefault();return}o.href=url('order.html?s='+o.dataset.order+(p?'&p='+p:''))}
 const l=e.target.closest('[data-lang]');if(l)try{localStorage.setItem('hk_lang',l.dataset.lang)}catch(x){}
 const top=document.getElementById('top'),bu=e.target.closest('#burger');
 if(bu||(top&&top.classList.contains('open')&&!e.target.closest('#nav')))HK.menu(bu?!top.classList.contains('open'):false);
 document.querySelectorAll('.lang[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-plan]')&&e.target.value){e.target.removeAttribute('aria-invalid');const r=e.target.parentNode.querySelector('.err');if(r)r.textContent=''}});
HK.menu=o=>{const top=document.getElementById('top'),b=document.getElementById('burger');top.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.innerHTML=I(o?'close':'menu')};
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const d=document.querySelector('.lang[open]');if(d){d.open=false;d.querySelector('summary').focus()}const top=document.getElementById('top');if(top&&top.classList.contains('open')){HK.menu(false);document.getElementById('burger').focus()}});
addEventListener('storage',e=>{if(e.key===KEY){HK.count();document.dispatchEvent(new Event('hk:cart'))}});
addEventListener('pageshow',()=>HK.count());

HK.start=()=>{HK.count();
 if(!document.querySelector('[data-r],[data-app]'))return Promise.resolve();
 return HK.ready=HK.load().then(D=>{HK.render(D);(HK.apps||[]).forEach(f=>f(D));HK.count();document.documentElement.classList.remove('wait');
  const h=decodeURIComponent(location.hash.slice(1)),x=h&&document.getElementById(h);if(x){const d=x.matches('.sv')&&x.querySelector('details');if(d)d.open=true;x.scrollIntoView()}
  document.documentElement.dataset.ready='1'},()=>{document.documentElement.classList.remove('wait');const m=document.querySelector('main');if(m){const p=document.createElement('p');p.className='note wrap';p.setAttribute('role','alert');p.textContent=t('loadErr');m.prepend(p)}})};
if(!window.HK_GEN)HK.bar();
/* wait for DOMContentLoaded: shop.js and home.js are deferred and must register their code first */
if(!window.HK_GEN){if(document.readyState==='complete')HK.start();else document.addEventListener('DOMContentLoaded',HK.start)}
})();
