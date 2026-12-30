/* Services filter, cart page and order page */
(function(){
"use strict";
const {t,esc,I,S,T,ARR}=HK;
Object.assign(T,{
 g_subs:["اشتراک‌ها","ګډونونه","Subscriptions"],g_social:["شبکه‌های اجتماعی","ټولنیزې شبکې","Social media"],g_yt:["یوتیوب","یوټیوب","YouTube"],g_game:["بازی","لوبې","Gaming"],g_msg:["تلگرام و شماره مجازی","ټلګرام او مجازي شمېرې","Telegram & numbers"],g_ai:["هوش مصنوعی و دیزاین","مصنوعي ځیرکتیا او ډیزاین","AI & design"],g_web:["وبسایت و دامنه","ویبسایټ او ډومین","Websites & domains"],g_courses:["کورس‌ها","کورسونه","Courses"],g_more:["خدمات دیگر","نور خدمتونه","More services"],
 p1:["سبد","ټوکرۍ","Cart"],p2:["معلومات","معلومات","Details"],p3:["روش پرداخت","د تادیې لاره","Payment method"],p4:["فرستادن در واتس‌اپ","په واټساپ کې لېږل","Send on WhatsApp"],prog:["مرحله‌های سفارش","د فرمایش پړاوونه","Order steps"],
 all:["همه","ټول","All"],search:["جستجوی خدمات","د خدمتونو لټون","Search services"],none:["خدمتی با این نام پیدا نشد. کلمهٔ دیگری بنویسید یا در واتس‌اپ بپرسید.","په دې نوم خدمت ونه موندل شو. بله کلمه ولیکئ یا په واټساپ کې وپوښتئ.","No service found. Try another word or ask us on WhatsApp."],
 empty:["سبد شما خالی است.","ستاسو ټوکرۍ تشه ده.","Your cart is empty."],browse:["دیدن خدمات","خدمتونه وګورئ","Browse Services"],goon:["ادامهٔ خرید","نور خدمتونه غوره کړئ","Continue shopping"],
 later:["قیمت در واتس‌اپ تأیید می‌شود","بیه په واټساپ کې تاییدېږي","Price confirmed on WhatsApp"],byOpt:["قیمت بعد از انتخاب کشور و مدت در فورم سفارش","بیه د فرمایش په فورمه کې د هېواد او مودې له ټاکلو وروسته","Price after you choose the country and duration in the order form"],total:["مجموع","ټولټال","Total"],totalP:["مجموع خدمات با قیمت مشخص","د ټاکلې بیې لرونکو خدمتونو ټولټال","Total of services with a price"],
 more:["کم کردن یا زیاد کردن","کمول یا زیاتول","Change quantity"],less:["کم کردن","کمول","Less"],plus:["زیاد کردن","زیاتول","More"],qty:["تعداد","شمېر","Quantity"],rm:["حذف","لرې کول","Remove"],
 toOrder:["ادامهٔ سفارش","فرمایش ته دوام ورکړئ","Continue to order"],sumT:["خلاصهٔ سفارش","د فرمایش لنډیز","Order summary"],
 svc:["خدمت","خدمت","Service"],yourOrder:["سفارش شما","ستاسو فرمایش","Your order"],editCart:["تغییر سبد","ټوکرۍ بدله کړئ","Edit cart"],cartInstead:["سفارش همه موارد سبد","د ټوکرۍ د ټولو توکو فرمایش","Order everything in the cart"],
 det:["معلومات سفارش","د فرمایش معلومات","Order details"],need:["نیاز شما (مثلاً آیدی بازی، کشور شماره، یا توضیح کار)","ستاسو اړتیا (لکه د لوبې آیډي، د شمېرې هېواد، یا د کار تشریح)","What you need (e.g. player ID, number country, or a description of the work)"],
 moreD:["توضیحات بیشتر (اختیاری)","نور تشریح (اختیاري)","More details (optional)"],
 pid:["آیدی بازیکن (Player ID)","د لوبغاړي آیډي (Player ID)","Player ID"],pidE:["آیدی بازیکن را فقط با عدد بنویسید.","د لوبغاړي آیډي یوازې په شمېرو ولیکئ.","Enter the Player ID, digits only."],
 pidN:["آیدی را قبل از فرستادن بررسی کنید. ما هیچ‌وقت به رمز عبور شما نیاز نداریم.","له لېږلو مخکې آیډي وګورئ. موږ هېڅکله ستاسو پټنوم ته اړتیا نه لرو.","Check the ID before sending. We never need your password."],
 pnm:["نام بازیکن","د لوبغاړي نوم","Player name"],opt:["اختیاری","اختیاري","optional"],
 ctry:["کشور شماره","د شمېرې هېواد","Number country"],ctryE:["لطفاً کشور شماره را انتخاب کنید.","مهرباني وکړئ د شمېرې هېواد وټاکئ.","Please choose the number country."],
 dur:["مدت شماره","د شمېرې موده","Number duration"],durE:["لطفاً مدت شماره را انتخاب کنید.","مهرباني وکړئ د شمېرې موده وټاکئ.","Please choose how long you want the number."],m6:["شش‌ماهه","شپږ میاشتې","6 months"],
 app:["برای کدام اپ یا سایت","د کوم اپ یا سایټ لپاره","For which app or website"],
 reg:["ریجن اکانت","د اکاونټ ریجن","Account region"],regE:["لطفاً ریجن اکانت را انتخاب کنید.","مهرباني وکړئ د اکاونټ ریجن وټاکئ.","Please choose the account region."],
 m3:["سه‌ماهه","درې میاشتې","3 months"],want:["مدت دلخواه","ستاسو د خوښې موده","Length you want"],wantN:["موجودی، مدت و قیمت پیش از پرداخت در واتس‌اپ تأیید می‌شود.","شتون، موده او بیه له تادیې مخکې په واټساپ کې تاییدېږي.","Availability, length and price are confirmed on WhatsApp before you pay."],
 mail:["ایمیل اکانت","د اکاونټ برېښنالیک","Account email"],mailE:["لطفاً ایمیل را درست بنویسید، یا خالی بگذارید.","مهرباني وکړئ برېښنالیک سم ولیکئ، یا یې تش پرېږدئ.","Please enter a correct email, or leave it empty."],mailN:["فقط ایمیل. رمز عبور یا کد تأیید را هیچ‌وقت ننویسید.","یوازې برېښنالیک. پټنوم یا د تایید کوډ هېڅکله مه لیکئ.","Email only. Never write a password or verification code."],
 tgu:["یوزرنیم تلگرام","د ټلګرام یوزرنېم","Telegram username"],pass:["نوع رویال پس","د رویال پاس ډول","Royale Pass type"],passE:["لطفاً نوع رویال پس را انتخاب کنید.","مهرباني وکړئ د رویال پاس ډول وټاکئ.","Please choose the Royale Pass type."],ep:["Elite Pass","Elite Pass","Elite Pass"],epp:["Elite Pass Plus","Elite Pass Plus","Elite Pass Plus"],
 rcN:["بعد از پرداخت، عکس رسید را با این شماره بفرستید:","له تادیې وروسته د رسید عکس له دې شمېرې سره ولېږئ:","After paying, send a photo of the receipt with this number:"],rcB:["فرستادن رسید پرداخت","د تادیې رسید لېږل","Send the payment receipt"],
 us:["آمریکا","امریکا","USA"],uk:["بریتانیا","بریتانیا","UK"],au:["استرالیا","استرالیا","Australia"],ca:["کانادا","کاناډا","Canada"],de:["جرمنی","جرمني","Germany"],jp:["جاپان","جاپان","Japan"],
 m1:["یک‌ماهه","یوه میاشت","1 month"],y1:["یک‌ساله","یو کال","1 year"],
 name:["نام شما (اختیاری)","ستاسو نوم (اختیاري)","Your name (optional)"],warn:["رمز عبور یا کد تأیید خود را در این فورم ننویسید.","په دې فورمه کې خپل پټنوم یا د تایید کوډ مه لیکئ.","Do not write any password or verification code in this form."],
 payT:["روش پرداخت","د تادیې لاره","Payment method"],payN:["این فقط انتخاب شما را به ما نشان می‌دهد. در این صفحه هیچ پولی پرداخت نمی‌شود.","دا یوازې موږ ته ستاسو انتخاب ښيي. په دې پاڼه کې هېڅ پیسې نه تادیه کېږي.","This only tells us your choice. No money is paid on this page."],
 make:["ساختن سفارش","فرمایش جوړ کړئ","Create order"],send:["فرستادن سفارش در واتس‌اپ","فرمایش په واټساپ کې ولېږئ","Send order on WhatsApp"],
 refN:["شماره پیگیری شما","ستاسو د تعقیب شمېره","Your tracking number"],
 sentN:["سفارش شما وقتی فرستاده می‌شود که در واتس‌اپ دکمهٔ ارسال را بزنید. معلومات پرداخت بعد از آن داده می‌شود.","ستاسو فرمایش هغه وخت لېږل کېږي چې په واټساپ کې د لېږلو تڼۍ کېکاږئ. د تادیې معلومات وروسته درکول کېږي.","Your order is sent when you press Send in WhatsApp. Payment details come after that."],
 clear:["خالی کردن سبد","ټوکرۍ تشه کړئ","Clear the cart"],
 err:["لطفاً یک خدمت انتخاب کنید.","مهرباني وکړئ یو خدمت وټاکئ.","Please choose a service."],payE:["لطفاً روش پرداخت را انتخاب کنید.","مهرباني وکړئ د تادیې لاره وټاکئ.","Please choose a payment method."],
 hd:["سلام حکیمی آنلاین، سفارش جدید:","سلام حکیمي آنلاین، نوی فرمایش:","Hello Hakimi Online, new order:"],ref:["شماره پیگیری","د تعقیب شمېره","Tracking number"],note:["توضیحات","تشریح","Details"],nm:["نام","نوم","Name"],
 b1:["بسته را انتخاب کنید","بسته وټاکئ","Choose your package"],b1s:["خدمت را انتخاب کنید","خدمت وټاکئ","Choose the service"],b2:["معلومات لازم را بنویسید","اړین معلومات ولیکئ","Enter your details"],b3:["سفارش بدهید","فرمایش ورکړئ","Place your order"],
 pickS:["بسته را انتخاب کنید","بسته وټاکئ","Choose a package"],pickV:["خدمت را انتخاب کنید","خدمت وټاکئ","Choose a service"],
 nopick:["هنوز چیزی انتخاب نشده است.","تر اوسه څه نه دي ټاکل شوي.","Nothing chosen yet."],needS:["چه کمکی لازم دارید؟ کوتاه بنویسید (اختیاری)","څه مرستې ته اړتیا لرئ؟ لنډ یې ولیکئ (اختیاري)","What do you need? Write it briefly (optional)"],
 cartN:["معلوماتی که در مرحلهٔ ۲ می‌نویسید در سبد ذخیره نمی‌شود. فورم سفارش آن را دوباره می‌پرسد.","هغه معلومات چې په ۲ پړاو کې یې لیکئ، په ټوکرۍ کې نه خوندي کېږي. د فرمایش فورمه یې بیا پوښتي.","The details from step 2 are not saved in the cart. The order form asks for them again."],
 chk:["این آیدی را دوباره دیدم و درست است:","دا آیډي مې بیا وکتله او سمه ده:","I checked this ID again and it is correct:"],chkE:["لطفاً آیدی را دوباره ببینید و تأیید کنید.","مهرباني وکړئ آیډي بیا وګورئ او تایید یې کړئ.","Please check the ID again and confirm it."],
 pgn:["نام یا لینک پیج","د پېج نوم یا لینک","Page name or link"],chn:["نام کانال","د چینل نوم","Channel name"],
 date:["تاریخ","نېټه","Date"],save:["ذخیرهٔ عکس","عکس خوندي کړئ","Save as picture"],print:["چاپ","چاپ","Print"],
 slN:["این خلاصهٔ سفارش شما است، رسید پرداخت نیست. قیمت نهایی در واتس‌اپ تأیید می‌شود.","دا ستاسو د فرمایش لنډیز دی، د تادیې رسید نه دی. وروستۍ بیه په واټساپ کې تاییدېږي.","This is your order summary, not a payment receipt. The final price is confirmed on WhatsApp."]
});
HK.apps=HK.apps||[];
const $=i=>document.getElementById(i);
/* search: the same letter in Dari, Pashto and Arabic keyboards counts as one, and Persian digits as 0-9 */
const FOLD={'ي':'ی','ى':'ی','ې':'ی','ۍ':'ی','ئ':'ی','ك':'ک','ګ':'گ','آ':'ا','أ':'ا','ټ':'ت','ډ':'د','ړ':'ر','ڼ':'ن','ږ':'ژ','ښ':'ش','ځ':'ز','څ':'س','ؤ':'و','ة':'ه'};
const norm=s=>HK.latin(s).toLowerCase().replace(/[يىېۍئكګآأټډړڼږښځڅؤة]/g,c=>FOLD[c]).replace(/[\u200c\u200d\u064b-\u0652]/g,'').replace(/[-_]/g,' ').replace(/\s+/g,' ').trim();
/* other spellings people write in the search box */
const SYN=[[/^surfshark/,'vpn وی پی ان ویپیان وی پی انه فیلترشکن فلترشکن سرفشارک سرف شارک surf shark'],[/^netflix/,'نتفلیکس نتفلکس نیتفلیکس نت فلیکس net flix netflex فیلم فلم سریال'],[/^capcut/,'کپکات کپ کات کپ کت کیپ کات cap cut ویدیو ادیت'],[/^pubg/,'پابجی پبجی پوبجی پاپجی پب جی pubg pubji pabji pabg uc یوسی یو سی گیم بازی لوبه game'],[/^pubg-rp/,'رویال پاس رویال پس royal pass rp'],[/tiktok/,'تیک تاک تیکتاک تکتاک تیک توک tik tok tiktok'],[/^tiktok-live/,'لایف لایو live'],[/^fb-|facebook/,'فیسبوک فیس بوک فسبوک facebook fb face book پیج پیژ صفحه page'],[/^youtube|monetize/,'یوتیوب یوتوب یو تیوب youtube you tube yt چینل کانال'],[/^tg-/,'تلگرام تلیگرام تیلگرام telegram telgram sms'],[/^virtual/,'شماره مجازی نمبر نمره شمیره سیم کارت otp کد virtual number sim'],[/^chatgpt/,'چت جی پی تی چت جیبیتی چتجیپیتی chat gpt openai هوش مصنوعی'],[/^gemini/,'جیمینای جمنای جمینی جمینای gemini google ai گوگل هوش مصنوعی'],[/^muse/,'میوز موس muse ai هوش مصنوعی'],[/^canva/,'کانوا کنوا canva دیزاین'],[/^paypal/,'پی پال پیپال پای پال pay pal paypal'],[/^domain/,'دامنه دومین دامین domain'],[/^website/,'وبسایت ویب سایت سایت ویبسایت website web site']];
const syn=id=>SYN.filter(x=>x[0].test(id)).map(x=>x[1]).join(' ');
const hit=(x,q)=>{const w=q.split(' ').filter(Boolean),j=q.replace(/ /g,'');return w.every(k=>k.length<3?(' '+x).includes(' '+k):x.includes(k))||j.length>3&&x.replace(/ /g,'').includes(j)};

/* ---------- services page: category filter and search ---------- */
const GR=[['subs',/^(surfshark|netflix)/],['yt',/^youtube/],['social',/^(tiktok|fb)-/],['game',/^pubg/],['msg',/^(tg-|virtual-number)/],['ai',/^(chatgpt|gemini|muse|canva|capcut)/],['web',/^(domain|website)$/],['courses',/^course-/],['more']];
const ORD=['subs','ai','social','yt','game','msg','web','courses','more'];
/* a service added later in the admin page goes to its own category, or to "more" */
const grp=s=>(GR.find(g=>g[1]&&g[1].test(s.id))||[/^(social|courses)$/.test(s.category)?s.category:'more'])[0];
HK.R.tabs=()=>['all',...ORD.filter(g=>HK.list().some(s=>grp(s)===g))].map(g=>[g,t(g==='all'?g:'g_'+g)]).map(([i,n],k)=>`<button type="button" data-cat="${esc(i)}" aria-pressed="${!k}">${esc(n)}</button>`).join('');
HK.apps.push(D=>{const g=$('svGrid');if(!g)return;let cat='all';const q=$('q');
 const go=()=>{const w=norm(q.value);let n=0;g.querySelectorAll('.sv').forEach(c=>{const s=HK.svc(c.dataset.item),x=norm([s.title,s.en,s.short,s.details,s.id,syn(s.id)].join(' ')),ok=(cat==='all'||grp(s)===cat)&&hit(x,w);c.hidden=!ok;n+=ok});$('svNone').hidden=n>0};
 const set=c=>{cat=c;$('svTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===c));go()};
 $('svTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)set(b.dataset.cat)});q.addEventListener('input',go);
 const c=new URLSearchParams(location.search).get('c');if(ORD.includes(c)&&HK.list().some(s=>grp(s)===c))set(c);else go()});

/* ---------- shared: lines, totals ---------- */
const rows=a=>a.map((x,i)=>{const s=HK.svc(x.id);if(!s||s.soon)return null;const o=HK.opts(x.id).find(o=>o.v===x.plan);return{i,x,s,o,p:HK.priceOf(x.id,x.plan),usd:false,byOpt:!!HK.rateText(s)}}).filter(Boolean);
const totals=r=>{const add=u=>r.reduce((n,l)=>n+(l.usd===u?l.p*l.x.qty:0),0),a=add(false),d=add(true);return{sum:[a&&HK.cash(a),d&&HK.cash(d,true)].filter(Boolean).join(' + '),ask:r.some(l=>!l.p)}};
const linePrice=l=>l.p?HK.cash(l.p*l.x.qty,l.usd):t(l.byOpt?'byOpt':'later');
const sumRows=r=>{const T=totals(r);return r.map(l=>`<div class="row"><span>${esc(l.s.title)}${l.o?' · '+esc(l.o.label):''}${l.x.qty>1?' × '+HK.dig(l.x.qty):''}</span><span>${esc(linePrice(l))}</span></div>`).join('')+(T.sum?`<div class="row t"><span>${t(T.ask?'totalP':'total')}</span><span>${T.sum}</span></div>`:'')};
const qtyBox=(q,i)=>`<div class="qty" role="group" aria-label="${t('qty')}"><button type="button" data-q="${i}" data-d="-1" aria-label="${t('less')}"${q<2?' disabled':''}>−</button><span aria-live="polite">${HK.dig(q)}</span><button type="button" data-q="${i}" data-d="1" aria-label="${t('plus')}">+</button></div>`;

/* progress line above the cart and the order form. n: the step the customer is on */
const prog=n=>`<ol class="prog" aria-label="${t('prog')}">${[1,2,3,4].map(i=>`<li class="${i<n?'ok':i===n?'on':''}"${i===n?' aria-current="step"':''}><i>${i<n?I('check'):HK.dig(i)}</i><span>${t('p'+i)}</span></li>`).join('')}</ol>`;

/* ---------- cart page ---------- */
HK.apps.push(()=>{const A=document.querySelector('[data-app=cart]');if(!A)return;
 const draw=()=>{const r=rows(HK.cart.read());
  if(!r.length){A.innerHTML=`<div class="box empty"><p>${t('empty')}</p><a class="btn or" href="${HK.url('services.html')}">${t('browse')}${ARR}</a></div>`;return}
  A.innerHTML=prog(1)+`<div class="two"><div>${r.map(l=>{const os=HK.opts(l.x.id);return `<div class="card line">${HK.brand(l.s.id,l.s.icon)}<div><b>${esc(l.s.title)}</b>${os.length?`<label class="vh" for="cp${l.i}">${t('plan')}</label><select id="cp${l.i}" data-cp="${l.i}" style="margin-top:8px">${l.o?'':`<option value="">${t('choose')}</option>`}${os.map(o=>`<option value="${o.v}"${o===l.o||o.v===l.x.plan?' selected':''}>${esc(HK.optLabel(o,os))}</option>`).join('')}</select>`:''}${HK.cart.multi(l.x.id)?qtyBox(l.x.qty,l.i):''}</div><div class="end"><small${l.p?' style="font-size:19px;font-weight:800;color:var(--gold)"':''}>${esc(linePrice(l))}</small><button class="rm" type="button" data-rm="${l.i}" aria-label="${t('rm')}: ${esc(l.s.title)}">${I('trash')}</button></div></div>`}).join('')}<a class="btn out sm" href="${HK.url('services.html')}">${t('goon')}</a></div><div class="card sum"><h2 style="font-size:21px">${t('sumT')}</h2>${sumRows(r)}<p class="small">${t('sentN')}</p><a class="btn or full" style="margin-top:16px" href="${HK.url('order.html')}">${t('toOrder')}${ARR}</a></div></div>`};
 draw();document.addEventListener('hk:cart',draw);
 A.addEventListener('click',e=>{const q=e.target.closest('[data-q]'),m=e.target.closest('[data-rm]');
  if(q){const i=+q.dataset.q,d=q.dataset.d;HK.cart.qty(i,HK.cart.read()[i].qty+ +d);const b=A.querySelector(`[data-q="${i}"][data-d="${d}"]`);if(b)(b.disabled?b.parentNode.lastElementChild:b).focus()}
  if(m){HK.cart.remove(+m.dataset.rm);const h=document.querySelector('h1');h.tabIndex=-1;h.focus()}});
 A.addEventListener('change',e=>{const s=e.target.closest('[data-cp]');if(s){const a=HK.cart.read(),x=a[+s.dataset.cp];x.plan=s.value;const same=a.find(y=>y!==x&&y.id===x.id&&y.plan===x.plan);if(same){same.qty=Math.min(20,same.qty+x.qty);a.splice(a.indexOf(x),1)}HK.cart.save(a);const n=$(s.id);if(n)n.focus()}})});

/* ---------- questions for each service: used by the order page and by the buy box on service pages ----------
   k: label, e: error (the field is required), o: choices, dig: digits only, again: the customer confirms it once more,
   n: note, s1: shown in step 1 of the buy box */
const PID={k:'pid',e:'pidE',dig:1,again:1,n:'pidN'};
const FX={'pubg-uc':[PID,{k:'pnm'}],'virtual-number':[{k:'ctry',e:'ctryE',o:['us','uk','au','ca'],s1:1},{k:'dur',e:'durE',o:['m1','m6','y1'],s1:1},{k:'app'}],'tiktok-pro':[{k:'reg',e:'regE',o:['us','de','uk','jp']}],'fb-page':[{k:'pgn'}],'fb-location':[{k:'pgn'}],'fb-sponsor':[{k:'pgn'}],'youtube-channel':[{k:'chn'}],'tg-premium':[{k:'want',e:'perE',o:['m3','m6','y1'],n:'wantN'},{k:'tgu'}],'pubg-rp':[{k:'pass',e:'passE',o:['ep','epp']},PID,{k:'pnm'}]};
const MAIL={k:'mail',e:'mailE',mail:1,n:'mailN'};
['chatgpt','gemini','canva'].forEach(i=>FX[i]=[{k:'want',e:'perE',o:['m1','m3','m6','y1'],n:'wantN'},MAIL]);
FX.capcut=[MAIL];
const latin=HK.latin;
/* one order: answers, checks, WhatsApp message, order number and order summary. list(): the chosen lines, single(): one service or the cart */
const Order=(D,list0,single)=>{
 /* answers: only in this variable, never in storage, the page address or Analytics */
 const ans={},keys=new Map(),C={ans,pays:((D.payments||{}).items||[]).filter(p=>!p.hidden)};
 let ref='',msg='',sentB=null,snap=null;
 const lk=l=>l.x.id+(single()?'':'|'+l.x.plan);
 /* virtual number: the price for the chosen country and duration ("rates" in the data files). Empty: the customer asks on WhatsApp */
 const rateOf=(l,dur)=>(l.s.rates||[]).find(r=>r.country===ans[lk(l)+'|ctry']&&r.duration===dur);
 const list=C.list=()=>list0().map(l=>{const r=rateOf(l,ans[lk(l)+'|dur']);return r?{...l,p:HK.num(r.price),usd:r.currency==='USD',byOpt:false}:l});
 const fields=C.fields=()=>list().flatMap((l,i)=>(FX[l.x.id]||[]).map(f=>({i,l,f,id:'x'+i+f.k,key:lk(l)+'|'+f.k})));
 const val=x=>String(ans[x.key]||'').trim(),shown=x=>x.f.o&&val(x)?t(val(x)):val(x),digits=x=>/^\d+$/.test(val(x));
 const errOf=x=>x.f.mail?(val(x)&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val(x))?x.f.e:''):!x.f.e?'':x.f.dig&&!digits(x)||!val(x)?x.f.e:x.f.again&&ans[x.key+'|ok']!==val(x)?'chkE':'';
 C.bad=()=>fields().filter(errOf);
 const one=(x,chips)=>{const f=x.f,lb=t(f.k)+(f.e&&!f.mail?'':' ('+t('opt')+')'),err=`<p class="err" id="${x.id}e" role="alert"></p>`+(f.n?`<p class="note" id="${x.id}n">${t(f.n)}</p>`:'');
  if(f.o&&chips)return `<div class="fg-r"><span class="lbl" id="${x.id}l">${lb}</span><div class="tls${f.k==='dur'?' t3':''}" role="radiogroup" id="${x.id}" aria-labelledby="${x.id}l" aria-describedby="${x.id}e">${f.o.map(o=>`<label class="tl"><input type="radio" name="${x.id}" value="${o}" data-x="${esc(x.key)}"${val(x)===o?' checked':''}><b>${t(o)}</b>${f.k==='dur'?`<small data-rt="${o}">${t('askS')}</small>`:''}</label>`).join('')}</div>${err}</div>`;
  return `<label for="${x.id}">${lb}</label>`+(f.o?`<select id="${x.id}" data-x="${esc(x.key)}" autocomplete="off" required aria-describedby="${x.id}e"><option value="">${t('choose')}</option>${f.o.map(o=>`<option value="${o}"${val(x)===o?' selected':''}>${t(o)}</option>`).join('')}</select>`:`<input id="${x.id}" data-x="${esc(x.key)}" value="${esc(val(x))}" maxlength="${f.dig?20:60}" autocomplete="off"${f.dig?' inputmode="numeric" dir="ltr" data-dig required':f.mail?' inputmode="email" dir="ltr"':''} aria-describedby="${x.id}e${f.n?' '+x.id+'n':''}">`)+(f.again?`<label class="ckl" id="${x.id}c" hidden><input type="checkbox" data-ok="${esc(x.key)}"><span>${t('chk')} <b class="ref"></b></span></label>`:'')+err};
 /* write the questions into el. Only when the services change, so the typed text and the cursor stay */
 C.draw=(el,want,chips)=>{const l=list(),k=l.map(lk).join();if(keys.get(el)===k)return;keys.set(el,k);const a=fields().filter(x=>want(x.f));
  el.innerHTML=l.map((r,i)=>{const h=a.filter(x=>x.i===i).map(x=>one(x,chips)).join('');return!h?'':chips?h:`<fieldset class="xf"><legend>${esc(r.s.title)}${!single()&&r.o?' · '+esc(r.o.label):''}</legend>${h}</fieldset>`}).join('')};
 C.has=()=>{const l=list();return!!l.length&&l.every(x=>FX[x.x.id]||HK.opts(x.x.id).length)};
 /* show=true: write the errors; false: only remove the ones that are solved. Returns the fields with an error */
 C.check=show=>{const a=fields();a.forEach(x=>{const el=$(x.id);if(!el)return;const e=errOf(x),c=$(x.id+'c');
   if(c){const ok=digits(x);c.hidden=!ok;c.querySelector('.ref').textContent=val(x);c.querySelector('input').checked=ok&&ans[x.key+'|ok']===val(x)}
   if(x.f.k==='dur')document.querySelectorAll('#'+x.id+' [data-rt]').forEach(s=>{const r=rateOf(x.l,s.dataset.rt),p=r&&HK.num(r.price);s.textContent=p?HK.cash(p,r.currency==='USD'):t('askS')});
   if(e&&!show)return;$(x.id+'e').textContent=e?t(e):'';if(e)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid')});return a.filter(errOf)};
 C.focus=x=>{const el=$(x.id),c=$(x.id+'c'),i=errOf(x)==='chkE'&&c?c.querySelector('input'):el.matches('input,select')?el:el.querySelector('input');i.focus()};
 C.input=e=>{const x=e.target;if(x.dataset.ok){ans[x.dataset.ok+'|ok']=x.checked?String(ans[x.dataset.ok]||'').trim():'';return}if(!x.dataset.x)return;
  if('dig'in x.dataset){const v=latin(x.value).replace(/\s/g,'');if(v!==x.value){const c=x.selectionStart-(x.value.length-v.length);x.value=v;x.setSelectionRange(c,c)}}ans[x.dataset.x]=x.value};
 C.payHtml=()=>`<div class="pm" role="radiogroup" aria-labelledby="ph">${C.pays.map((p,i)=>`<label><input type="radio" name="pay" value="${i}"><span class="pi">${p.image?`<img src="${HK.base}${esc(p.image)}" alt="" width="44" height="44">`:I(p.icon)}</span>${esc(p.name)}</label>`).join('')}</div><p class="err" id="e3" role="alert"></p>`;
 const pay=C.pay=()=>{const r=document.querySelector('input[name=pay]:checked');return r?C.pays[+r.value]:null};
 const newRef=()=>{const d=new Date(),p=n=>('0'+n).slice(-2);return 'HK-'+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+'-'+(1000+Math.floor(Math.random()*9000))};
 const body=()=>{const l=list(),T=totals(l),L=[],X=fields().filter(val);
  l.forEach((x,i)=>{L.push((l.length>1?HK.dig(i+1)+'. ':t('svc')+': ')+x.s.title);if(x.o)L.push(t(HK.pk(x.x.id))+': '+x.o.label);if(x.x.qty>1)L.push(t('qty')+': '+HK.dig(x.x.qty));X.filter(y=>y.i===i).forEach(y=>L.push(t(y.f.k)+': '+shown(y)));L.push(x.p?t('price')+': '+linePrice(x):t('later'))});
  if(l.length>1&&T.sum)L.push(t(T.ask?'totalP':'total')+': '+T.sum);
  L.push(t('payT')+': '+pay().name);const d=$('d').value.trim(),n=$('n').value.trim();if(d)L.push(t('note')+': '+d);if(n)L.push(t('nm')+': '+n);return L.join('\n')};
 /* the number, the WhatsApp button and, after it is pressed, the receipt button and the order summary */
 C.resHtml=()=>`<div id="res" hidden aria-live="polite"><p>${t('refN')}: <span class="ref" id="rf"></span></p><a class="btn or full" id="go" target="_blank" rel="noopener" href="https://wa.me/${HK.WA}">${S('whatsapp')}${t('send')}</a></div><div id="rc" hidden><div class="slip" id="slip"></div><div class="btns slb"><button class="btn out sm" type="button" id="slS">${t('save')}</button><button class="btn out sm" type="button" id="slP">${t('print')}</button></div><p class="small">${t('rcN')} <span class="ref" id="rcf"></span></p><a class="btn out full" id="rcb" target="_blank" rel="noopener" href="https://wa.me/${HK.WA}">${t('rcB')}</a></div>`;
 C.make=()=>{ref=newRef();sentB=null;try{window.gtag&&gtag('event','order_form_submit',{service_id:list().map(x=>x.x.id).join(',').slice(0,100)})}catch(x){}};
 C.result=ok=>{$('res').hidden=!ok;$('mk').hidden=ok;if(!ok)return;const b=body();/* an order changed after sending gets a new number */if(sentB!==null&&sentB!==b){ref=newRef();sentB=null}$('rf').textContent=ref;msg=HK.wa(t('hd')+'\n'+t('ref')+': '+ref+'\n'+b)};
 /* the link itself holds only the number, so Analytics link tracking never sees the order text */
 const go=(e,m)=>{e.preventDefault();const w=open(m,'_blank');if(w)try{w.opener=null}catch(x){}else location.href=m};
 C.bind=after=>{$('go').addEventListener('click',e=>{go(e,msg);sentB=body();snap=slipOf(ref,list());$('slip').innerHTML=slipHtml(snap);$('rcf').textContent=ref;$('rc').hidden=false;if(after)after()});
  $('rcb').addEventListener('click',e=>go(e,HK.wa(t('rcM')+' '+$('rcf').textContent)));
  $('slS').addEventListener('click',()=>slipSave(snap));$('slP').addEventListener('click',()=>slipPrint(snap))};
 return C};

/* ---------- order summary: number, date, services and prices. No Player ID or other answers, and never "invoice" or "paid" ---------- */
const slipOf=(ref,l)=>{const T=totals(l);return{ref,date:new Date().toLocaleDateString({fa:'fa-AF-u-ca-persian',ps:'ps-AF-u-ca-persian',en:'en-GB'}[HK.L],{year:'numeric',month:'long',day:'numeric'}),rows:l.map(x=>[x.s.title+(x.o?' · '+x.o.label:'')+(x.x.qty>1?' × '+HK.dig(x.x.qty):''),linePrice(x)]),sum:T.sum?[t(T.ask?'totalP':'total'),T.sum]:null}};
const slipHtml=o=>`<h3>${t('sumT')}</h3><p class="slh"><span>${t('ref')}: <b class="ref">${o.ref}</b></span><span>${t('date')}: ${esc(o.date)}</span></p>${o.rows.concat(o.sum?[o.sum]:[]).map((r,i)=>`<div class="row${i===o.rows.length?' t':''}"><span>${esc(r[0])}</span><span>${esc(r[1])}</span></div>`).join('')}<p class="small">${t('slN')}</p>`;
const slipPrint=o=>{const e=document.createElement('div');e.className='slip prt';e.innerHTML=`<p class="slb-n" dir="ltr">Hakimi Online · hakimionline.online</p>`+slipHtml(o);document.body.append(e);document.body.classList.add('prt-on');const end=()=>{e.remove();document.body.classList.remove('prt-on');removeEventListener('afterprint',end)};addEventListener('afterprint',end);print()};
const slipSave=async o=>{const W=900,M=56,c=document.createElement('canvas'),x=c.getContext('2d'),rtl=HK.L!=='en',ff=rtl?'Vazirmatn,Tahoma,sans-serif':'Figtree,Vazirmatn,sans-serif',f=(s,w)=>`${w||400} ${s}px ${ff}`;
 try{await Promise.all([400,700,800].map(w=>document.fonts.load(f(28,w),'حکیمی Hakimi')))}catch(e){}
 const wrap=(s,w,font)=>{x.font=font;const L=[];let a='';String(s).split(' ').forEach(p=>{const n=a?a+' '+p:p;if(a&&x.measureText(n).width>w){L.push(a);a=p}else a=n});L.push(a);return L};
 const rs=o.rows.concat(o.sum?[o.sum]:[]).map((r,i)=>{const b=i===o.rows.length;return{b,l:wrap(r[0],470,f(27,b?800:600)),r:wrap(r[1],270,f(27,b?800:600))}}),nt=wrap(t('slN'),W-2*M,f(22)),h=r=>Math.max(r.l.length,r.r.length)*42+28,H=300+rs.reduce((n,r)=>n+h(r),0)+nt.length*36+60;
 c.width=W;c.height=H;const st=rtl?W-M:M,en=rtl?M:W-M;x.direction=rtl?'rtl':'ltr';x.textBaseline='middle';x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#0B1B3A';x.fillRect(0,0,W,120);
 const im=new Image();im.src=HK.base+'logo.webp';try{await im.decode();x.save();x.beginPath();x.arc(M+38,60,38,0,7);x.clip();x.drawImage(im,M,22,76,76);x.restore()}catch(e){}
 const put=(s,X,y,al,font,col,d)=>{x.font=font;x.fillStyle=col;x.textAlign=al;x.direction=d||(rtl?'rtl':'ltr');x.fillText(s,X,y)},S1=rtl?'right':'left',E1=rtl?'left':'right';
 put('Hakimi',M+94,48,'left',f(34,800),'#fff','ltr');const w=x.measureText('Hakimi ').width;put('Online',M+94+w,48,'left',f(34,800),'#FF9A3C','ltr');put('hakimionline.online',M+94,84,'left',f(20),'#C3CFE6','ltr');
 put(t('sumT'),st,172,S1,f(36,800),'#0B1B3A');put(t('ref')+': \u2066'+o.ref+'\u2069',st,226,S1,f(26,700),'#0B1B3A');put(t('date')+': '+o.date,en,226,E1,f(24),'#475672');
 let y=264;rs.forEach(r=>{x.fillStyle=r.b?'#FF8A1A':'#D3DDED';x.fillRect(M,y,W-2*M,r.b?3:2);const F=f(27,r.b?800:600);r.l.forEach((s,i)=>put(s,st,y+36+i*42,S1,F,'#0B1B3A'));r.r.forEach((s,i)=>put(s,en,y+36+i*42,E1,F,'#0B1B3A'));y+=h(r)});
 x.fillStyle='#D3DDED';x.fillRect(M,y,W-2*M,2);nt.forEach((s,i)=>put(s,st,y+40+i*36,S1,f(22),'#475672'));
 c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=o.ref+'.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000)},'image/png')};

/* ---------- order page ---------- */
HK.apps.push(D=>{const A=document.querySelector('[data-app=order]');if(!A)return;
 const Q=new URLSearchParams(location.search),q=HK.svc(Q.get('s')||'');
 if(q&&q.soon){location.replace(HK.url(HK.page(q.id)||'services.html'));return}
 let single=!!q||!rows(HK.cart.read()).length,one={id:q?q.id:'',plan:'',qty:1},made=false;
 if(q&&HK.opts(q.id).some(o=>o.v===Q.get('p')))one.plan=Q.get('p');
 const C=Order(D,()=>rows(single?(one.id?[one]:[]):HK.cart.read()),()=>single),list=C.list;
 A.innerHTML=`<div id="pr"></div><form class="two" id="of" novalidate><div><section class="card stp"><h2><i>${HK.dig(1)}</i>${t('yourOrder')}</h2><div id="o1"></div><p class="err" id="e1" role="alert"></p></section><section class="card stp"><h2><i>${HK.dig(2)}</i>${t('det')}</h2><div id="xf"></div><label for="d" id="dl"></label><textarea id="d" maxlength="600"></textarea><label for="n">${t('name')}</label><input id="n" maxlength="60" autocomplete="name"><p class="note">${t('warn')}</p></section><section class="card stp"><h2 id="ph"><i>${HK.dig(3)}</i>${t('payT')}</h2><p class="small">${t('payN')}</p>${C.payHtml()}</section></div><aside class="card sum" id="os"><h2>${t('sumT')}</h2><div id="sr"></div><div id="mk"><button class="btn or full" type="submit">${t('make')}</button></div>${C.resHtml()}<p class="small">${t('sentN')}</p><button class="btn out sm full" type="button" id="clr" hidden>${t('clear')}</button></aside></form>`;
 const F=$('of');
 const draw1=()=>{const c=rows(HK.cart.read());
  if(!single){if(!c.length){single=true;return draw1()}$('o1').innerHTML=sumRows(c)+`<p style="margin:16px 0 0"><a class="lk" href="${HK.url('cart.html')}">${t('editCart')}</a></p>`;return}
  const s=HK.svc(one.id),os=one.id?HK.opts(one.id):[];
  $('o1').innerHTML=`<label for="s">${t('svc')}</label><select id="s"><option value="">${t('choose')}</option>${(D.categories||[]).map(k=>`<optgroup label="${esc(k.name)}">${HK.list().filter(x=>x.category===k.id&&x.available!==false&&!x.soon).map(x=>`<option value="${esc(x.id)}"${x.id===one.id?' selected':''}>${esc(x.title)}</option>`).join('')}</optgroup>`).join('')}</select>${os.length?`<label for="p">${t(HK.pk(one.id))}</label><select id="p"><option value="">${t('choose')}</option>${os.map(o=>`<option value="${o.v}"${o.v===one.plan?' selected':''}>${esc(HK.optLabel(o,os))}</option>`).join('')}</select>`:''}${s&&HK.cart.multi(one.id)?`<div style="margin-top:12px">${t('qty')} ${qtyBox(one.qty,0)}</div>`:''}${c.length?`<p style="margin:16px 0 0"><a class="lk" href="${HK.url('order.html')}">${t('cartInstead')} (${HK.dig(c.length)})</a></p>`:''}`};
 const check=()=>{const l=list(),bad=l.find(x=>HK.opts(x.x.id).length&&!x.o);return{one:!l.length?t('err'):bad?t(HK.pkErr(bad.x.id)):'',pay:C.pay()?'':t('payE')}};
 const upd=()=>{C.draw($('xf'),()=>true,false);$('dl').textContent=t(C.has()?'moreD':'need');const l=list();$('sr').innerHTML=l.length?sumRows(l):`<p class="small">${t('err')}</p>`;const e=check(),xb=C.check(made),n=e.one?1:xb.length?2:e.pay||!made?3:4;
  if($('pr').dataset.n!==String(n)){$('pr').dataset.n=n;$('pr').innerHTML=prog(n)}
  if(!made){if(!e.one)$('e1').textContent='';if(!e.pay)$('e3').textContent='';return}
  $('e1').textContent=e.one;$('e3').textContent=e.pay;C.result(!e.one&&!e.pay&&!xb.length)};
 draw1();upd();
 F.addEventListener('input',e=>{C.input(e);if(e.target.id!=='s'&&e.target.id!=='p')upd()});
 F.addEventListener('change',e=>{const i=e.target.id;if(i==='s'){one={id:e.target.value,plan:'',qty:1};draw1();$('s').focus()}else if(i==='p')one.plan=e.target.value;upd()});
 F.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){one.qty=Math.max(1,Math.min(20,one.qty+ +b.dataset.d));draw1();upd();const n=F.querySelector(`[data-d="${b.dataset.d}"]`);if(n)(n.disabled?n.parentNode.lastElementChild:n).focus()}});
 F.addEventListener('submit',e=>{e.preventDefault();const c=check(),xb=C.check(true);$('e1').textContent=c.one;$('e3').textContent=c.pay;
  if(c.one||c.pay||xb.length){if(c.one){const x=$('p')&&one.id?$('p'):$('s');if(x)x.focus();else $('e1').scrollIntoView({block:'center'})}else if(xb.length)C.focus(xb[0]);else F.querySelector('input[name=pay]').focus();return}
  C.make();made=true;upd();$('go').focus();$('os').scrollIntoView({behavior:'smooth',block:'center'})});
 C.bind(()=>{if(!single)$('clr').hidden=false});
 $('clr').addEventListener('click',()=>{HK.cart.clear();location.href=HK.url('services.html')});
 document.addEventListener('hk:cart',()=>{draw1();upd()});
 addEventListener('pageshow',()=>{const s=$('s'),p=$('p');if(s&&s.value!==one.id){one={id:s.value,plan:'',qty:1};draw1()}else if(p)one.plan=p.value;upd()});
});

/* ---------- buy box on service pages: 1 package, 2 details, 3 order. Everything stays on this page until WhatsApp opens ---------- */
const boxOf=a=>{const l=HK.list().filter(s=>HK.page(s.id)===a+'-afghanistan.html'),sell=l.filter(s=>s.available!==false&&!s.soon);
 return{l,sell,soon:l.filter(s=>s.soon||s.available===false),tiles:sell.flatMap(s=>{const o=HK.opts(s.id);return o.length?o.map(o=>({s,o})):[{s}]})}};
const tileHtml=(x,sel)=>{const p=x.o?x.o.price:0,pr=x.o?(p?HK.money(p):''):HK.priceText(x.s);return `<label class="tl${x.o?'':' w'}"><input type="radio" name="pk" value="${esc(x.s.id+'|'+(x.o?x.o.v:''))}"${sel?' checked':''}><b>${esc(x.o?x.o.label:x.s.title)}</b><small${pr?' class="on"':''}>${esc(pr||t('askS'))}</small></label>`};
HK.R.buy=(e,D,a)=>{const B=boxOf(a),off=B.soon.map(s=>`<div class="opt" data-item="${esc(s.id)}"><h3>${esc(s.title)} <span class="soont">${t(s.soon?'soon':'off')}</span></h3>${s.soon?`<p class="small">${t('soonN')}</p>${HK.soonBtn(s)}`:''}</div>`).join('');
 if(!B.sell.length)return `<div class="bst">${off}</div>`;
 const T=B.tiles,num=T.length===1&&(FX[T[0].s.id]||[]).some(f=>f.s1),h=(n,k,id)=>`<h2${id?` id="${id}"`:''}><i>${HK.dig(n)}</i>${t(k)}</h2>`,pl=T.some(x=>x.o),mix=pl&&T.some(x=>!x.o);
 return `<form class="buy" id="of" novalidate><div class="bsl"><section class="bst">${h(1,pl||num?'b1':'b1s','b1h')}${num?'':`<div class="tls${pl?'':' ws'}" id="pk" role="radiogroup" aria-labelledby="b1h" aria-describedby="e1">${T.map(x=>tileHtml(x,T.length===1)).join('')}</div>`}<p class="err" id="e1" role="alert"></p><div id="xf1"></div>${off}</section><section class="bst">${h(2,'b2')}<div id="xf"></div><div id="bq"></div><label for="d" id="dl">${t('moreD')}</label><textarea id="d" rows="2" maxlength="600"></textarea><p class="note">${t('warn')}</p></section></div><section class="bst bfn" id="os">${h(3,'b3')}<div id="sr"><p class="small">${t('nopick')}</p></div><div id="bf"></div><div class="btns" id="bb"><button class="btn or" type="submit">${t('now')}${ARR}</button><button class="btn out" type="button" id="ad">${I('cart')}${t('add')}</button></div><p class="small" id="cn" hidden>${t('cartN')}</p><div id="fin" hidden><h3 id="ph" tabindex="-1">${t('payT')}</h3><p class="small">${t('payN')}</p><div id="py"></div><label for="n">${t('name')}</label><input id="n" maxlength="60" autocomplete="name"><div id="mk"><button class="btn or full" type="submit">${t('make')}</button></div><div id="rs"></div><p class="small">${t('sentN')}</p></div></section></form>`};
HK.apps.push(D=>{const e=document.querySelector('[data-r^="buy:"]'),F=$('of');if(!e||!F)return;
 const T=boxOf(e.dataset.r.split(':')[1]).tiles,Q=new URLSearchParams(location.search);let one={id:'',plan:'',qty:1},made=false,fin=false;
 const take=x=>{one={id:x.s.id,plan:x.o?x.o.v:'',qty:one.id===x.s.id?one.qty:1}};
 const w=T.find(x=>x.s.id===Q.get('s')&&(!x.o||x.o.v===Q.get('p')));if(w||T.length===1)take(w||T[0]);
 /* the first service has packages: ask its questions already, before a package is chosen */
 else if(T[0].o)one.id=T[0].s.id;
 const picked=()=>T.some(x=>x.s.id===one.id&&(x.o?x.o.v:'')===one.plan);
 const C=Order(D,()=>rows(one.id?[one]:[]),()=>true);$('py').innerHTML=C.payHtml();$('rs').innerHTML=C.resHtml();
 /* phones: the chosen package, its price and the button, above the menu bar */
 const bar=document.createElement('div');bar.className='buyb';bar.innerHTML=`<div aria-live="polite"><b></b><span></span></div><button class="btn or sm" type="button">${t('now')}</button>`;document.body.append(bar);document.documentElement.classList.add('hasbuy');
 const upd=()=>{const l=C.list(),ok=picked(),L=ok?l[0]:null;F.querySelectorAll('input[name=pk]').forEach(i=>i.checked=i.value===one.id+'|'+one.plan);
  C.draw($('xf1'),f=>f.s1,true);C.draw($('xf'),f=>!f.s1,true);$('dl').textContent=t(!one.id||C.has()?'moreD':'needS');
  const qk=L&&HK.cart.multi(one.id)?one.id+one.qty:'';if($('bq').dataset.k!==qk){$('bq').dataset.k=qk;$('bq').innerHTML=qk?`<div class="qr"><span class="lbl">${t('qty')}</span>${qtyBox(one.qty,0)}</div>`:''}
  $('sr').innerHTML=L?sumRows(l):`<p class="small">${t('nopick')}</p>`;$('bf').innerHTML=L?HK.facts(L.s):'';$('cn').hidden=fin||!(L&&(FX[one.id]||[]).length);
  if(L)$('e1').textContent='';bar.querySelector('b').textContent=L?L.o?L.o.label:L.s.title:t(T.some(x=>x.o)?"pickS":"pickV");bar.querySelector('span').textContent=L?L.p?linePrice(L):t('askS'):'';
  const xb=C.check(made);if(C.pay())$('e3').textContent='';if(made)C.result(!!L&&!xb.length&&!!C.pay());bar.hidden=fin};
 const need1=()=>{if(picked())return false;$('e1').textContent=t(T.some(x=>x.o)?HK.pkErr(T[0].s.id):'err');F.querySelector('input[name=pk]').focus();$('b1h').scrollIntoView({block:'start'});return true};
 const step3=()=>{if(need1())return;const xb=C.check(true);if(xb.length){C.focus(xb[0]);return}
  if(!fin){fin=true;$('fin').hidden=false;$('bb').hidden=true;upd();$('ph').focus({preventScroll:true});$('ph').scrollIntoView({block:'start'});return}
  if(!C.pay()){$('e3').textContent=t('payE');F.querySelector('input[name=pay]').focus();return}
  C.make();made=true;upd();$('go').focus()};
 F.addEventListener('input',e=>{const x=e.target;if(x.name==='pk'){const v=x.value.split('|');take(T.find(y=>y.s.id===v[0]&&(y.o?y.o.v:'')===v[1]))}C.input(e);upd()});
 F.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){one.qty=Math.max(1,Math.min(20,one.qty+ +b.dataset.d));upd();const n=F.querySelector(`[data-d="${b.dataset.d}"]`);if(n)(n.disabled?n.parentNode.lastElementChild:n).focus()}});
 F.addEventListener('submit',e=>{e.preventDefault();step3()});bar.querySelector('button').addEventListener('click',step3);
 $('ad').addEventListener('click',()=>{if(need1())return;HK.cart.add(one.id,one.plan,one.qty);HK.toast()});
 C.bind();upd();addEventListener('pageshow',upd)});
})();
