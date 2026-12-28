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
 per:["مدت اشتراک","د ګډون موده","Subscription length"],perE:["لطفاً مدت اشتراک را انتخاب کنید.","مهرباني وکړئ د ګډون موده وټاکئ.","Please choose the subscription length."],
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
 hd:["سلام حکیمی آنلاین، سفارش جدید:","سلام حکیمي آنلاین، نوی فرمایش:","Hello Hakimi Online, new order:"],ref:["شماره پیگیری","د تعقیب شمېره","Tracking number"],note:["توضیحات","تشریح","Details"],nm:["نام","نوم","Name"]
});
HK.apps=HK.apps||[];
const $=i=>document.getElementById(i);
const norm=s=>String(s).toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200d]/g,'').replace(/\s+/g,' ').trim();

/* ---------- services page: category filter and search ---------- */
const GR=[['subs',/^(surfshark|netflix)/],['yt',/^youtube/],['social',/^(tiktok|fb)-/],['game',/^pubg/],['msg',/^(tg-|virtual-number)/],['ai',/^(chatgpt|gemini|muse|canva|capcut)/],['web',/^(domain|website)$/],['courses',/^course-/],['more']];
const ORD=['subs','ai','social','yt','game','msg','web','courses','more'];
/* a service added later in the admin page goes to its own category, or to "more" */
const grp=s=>(GR.find(g=>g[1]&&g[1].test(s.id))||[/^(social|courses)$/.test(s.category)?s.category:'more'])[0];
HK.R.tabs=()=>['all',...ORD.filter(g=>HK.list().some(s=>grp(s)===g))].map(g=>[g,t(g==='all'?g:'g_'+g)]).map(([i,n],k)=>`<button type="button" data-cat="${esc(i)}" aria-pressed="${!k}">${esc(n)}</button>`).join('');
HK.apps.push(D=>{const g=$('svGrid');if(!g)return;let cat='all';const q=$('q');
 const go=()=>{const w=norm(q.value).split(' ').filter(Boolean);let n=0;g.querySelectorAll('.sv').forEach(c=>{const s=HK.svc(c.dataset.item),x=norm([s.title,s.short,s.details,s.id].join(' ')),ok=(cat==='all'||grp(s)===cat)&&w.every(k=>x.includes(k));c.hidden=!ok;n+=ok});$('svNone').hidden=n>0};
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

/* ---------- order page ---------- */
/* extra questions for some services. k: label, e: error (the field is required), o: choices, dig: digits only, n: note */
const FX={'pubg-uc':[{k:'pid',e:'pidE',dig:1,n:'pidN'},{k:'pnm'}],'virtual-number':[{k:'ctry',e:'ctryE',o:['us','uk','au','ca']},{k:'dur',e:'durE',o:['m1','m6','y1']},{k:'app'}],'tiktok-pro':[{k:'reg',e:'regE',o:['us','de','uk','jp']}],netflix:[{k:'per',e:'perE',o:['m1','y1']}],'tg-premium':[{k:'want',e:'perE',o:['m3','m6','y1'],n:'wantN'},{k:'tgu'}],'pubg-rp':[{k:'pass',e:'passE',o:['ep','epp']},{k:'pid',e:'pidE',dig:1,n:'pidN'},{k:'pnm'}]};
['chatgpt','gemini','canva','capcut'].forEach(i=>FX[i]=[{k:'want',e:'perE',o:['m1','m3','m6','y1'],n:'wantN'},{k:'mail',e:'mailE',mail:1,n:'mailN'}]);
const latin=HK.latin;
HK.apps.push(D=>{const A=document.querySelector('[data-app=order]');if(!A)return;
 const Q=new URLSearchParams(location.search),q=HK.svc(Q.get('s')||'');
 if(q&&q.soon){location.replace(HK.url(HK.page(q.id)||'services.html'));return}

 let single=!!q||!rows(HK.cart.read()).length,one={id:q?q.id:'',plan:'',qty:1},ref='',msg='',made=false,sent=false;
 if(q&&HK.opts(q.id).some(o=>o.v===Q.get('p')))one.plan=Q.get('p');
 /* virtual number: the price for the chosen country and duration ("rates" in the data files). Empty: the customer asks on WhatsApp */
 const rate=l=>{const r=(l.s.rates||[]).find(r=>r.country===ans[lk(l)+'|ctry']&&r.duration===ans[lk(l)+'|dur']);return r?{...l,p:HK.num(r.price),usd:r.currency==='USD',byOpt:false}:l};
 const list=()=>rows(single?(one.id?[one]:[]):HK.cart.read()).map(rate);
 const pays=((D.payments||{}).items||[]).filter(p=>!p.hidden);
 A.innerHTML=`<div id="pr"></div><form class="two" id="of" novalidate><div><section class="card stp"><h2><i>${HK.dig(1)}</i>${t('yourOrder')}</h2><div id="o1"></div><p class="err" id="e1" role="alert"></p></section><section class="card stp"><h2><i>${HK.dig(2)}</i>${t('det')}</h2><div id="xf"></div><label for="d" id="dl"></label><textarea id="d" maxlength="600"></textarea><label for="n">${t('name')}</label><input id="n" maxlength="60" autocomplete="name"><p class="note">${t('warn')}</p></section><section class="card stp"><h2 id="ph"><i>${HK.dig(3)}</i>${t('payT')}</h2><p class="small">${t('payN')}</p><div class="pm" role="radiogroup" aria-labelledby="ph">${pays.map((p,i)=>`<label><input type="radio" name="pay" value="${i}"><span class="pi">${p.image?`<img src="${HK.base}${esc(p.image)}" alt="" width="44" height="44">`:I(p.icon)}</span>${esc(p.name)}</label>`).join('')}</div><p class="err" id="e3" role="alert"></p></section></div><aside class="card sum" id="os"><h2 style="font-size:21px">${t('sumT')}</h2><div id="sr"></div><div id="mk"><button class="btn or full" type="submit" style="margin-top:16px">${t('make')}</button></div><div id="res" hidden aria-live="polite"><p>${t('refN')}: <span class="ref" id="rf"></span></p><a class="btn or full" id="go" target="_blank" rel="noopener" href="https://wa.me/${HK.WA}">${S('whatsapp')}${t('send')}</a></div><div id="rc" hidden><p class="small">${t('rcN')} <span class="ref" id="rcf"></span></p><a class="btn out full" id="rcb" target="_blank" rel="noopener" href="https://wa.me/${HK.WA}">${t('rcB')}</a></div><p class="small">${t('sentN')}</p><button class="btn out sm full" type="button" id="clr" style="margin-top:12px" hidden>${t('clear')}</button></aside></form>`;
 const F=$('of');
 /* answers to the extra questions: only in this variable, never in storage, the page address or Analytics */
 const ans={};let xk=null;
 const lk=l=>l.x.id+(single?'':'|'+l.x.plan),fields=()=>list().flatMap((l,i)=>(FX[l.x.id]||[]).map(f=>({i,f,id:'x'+i+f.k,key:lk(l)+'|'+f.k})));
 const val=x=>String(ans[x.key]||'').trim(),shown=x=>x.f.o&&val(x)?t(val(x)):val(x);
 const bad=x=>x.f.mail?!!val(x)&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val(x)):!!x.f.e&&(x.f.dig?!/^\d+$/.test(val(x)):!val(x));
 const drawX=()=>{const l=list(),k=l.map(lk).join();$('dl').textContent=t(l.length&&l.every(x=>FX[x.x.id])?'moreD':'need');if(k===xk)return;xk=k;const a=fields();
  $('xf').innerHTML=l.map((r,i)=>{const g=a.filter(x=>x.i===i);if(!g.length)return'';
   return `<fieldset class="xf"><legend>${esc(r.s.title)}${!single&&r.o?' · '+esc(r.o.label):''}</legend>${g.map(x=>`<label for="${x.id}">${t(x.f.k)}${x.f.e&&!x.f.mail?'':' ('+t('opt')+')'}</label>`+(x.f.o?`<select id="${x.id}" data-x="${esc(x.key)}" autocomplete="off" required aria-describedby="${x.id}e"><option value="">${t('choose')}</option>${x.f.o.map(o=>`<option value="${o}"${val(x)===o?' selected':''}>${t(o)}</option>`).join('')}</select>`:`<input id="${x.id}" data-x="${esc(x.key)}" value="${esc(val(x))}" maxlength="${x.f.dig?20:60}" autocomplete="off"${x.f.dig?' inputmode="numeric" dir="ltr" data-dig required':x.f.mail?' inputmode="email" dir="ltr"':''} aria-describedby="${x.id}e${x.f.n?' '+x.id+'n':''}">`)+`<p class="err" id="${x.id}e" role="alert"></p>`+(x.f.n?`<p class="note" id="${x.id}n">${t(x.f.n)}</p>`:'')).join('')}</fieldset>`}).join('')};
 /* show=true: write the errors; false: only remove the ones that are solved */
 const checkX=show=>{const a=fields(),b=a.filter(bad);a.forEach(x=>{const el=$(x.id);if(!el)return;const no=b.includes(x);if(no&&!show)return;$(x.id+'e').textContent=no?t(x.f.e):'';if(no)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid')});return b};
 const draw1=()=>{const c=rows(HK.cart.read());
  if(!single){if(!c.length){single=true;return draw1()}$('o1').innerHTML=sumRows(c)+`<p style="margin:14px 0 0"><a class="lk" href="${HK.url('cart.html')}">${t('editCart')}</a></p>`;return}
  const s=HK.svc(one.id),os=one.id?HK.opts(one.id):[];
  $('o1').innerHTML=`<label for="s">${t('svc')}</label><select id="s"><option value="">${t('choose')}</option>${(D.categories||[]).map(k=>`<optgroup label="${esc(k.name)}">${HK.list().filter(x=>x.category===k.id&&x.available!==false&&!x.soon).map(x=>`<option value="${esc(x.id)}"${x.id===one.id?' selected':''}>${esc(x.title)}</option>`).join('')}</optgroup>`).join('')}</select>${os.length?`<label for="p">${t(one.id==='pubg-uc'?'pack':'plan')}</label><select id="p"><option value="">${t('choose')}</option>${os.map(o=>`<option value="${o.v}"${o.v===one.plan?' selected':''}>${esc(HK.optLabel(o,os))}</option>`).join('')}</select>`:''}${s&&HK.cart.multi(one.id)?`<div style="margin-top:12px">${t('qty')} ${qtyBox(one.qty,0)}</div>`:''}${c.length?`<p style="margin:14px 0 0"><a class="lk" href="${HK.url('order.html')}">${t('cartInstead')} (${HK.dig(c.length)})</a></p>`:''}`};
 const newRef=()=>{const d=new Date(),p=n=>('0'+n).slice(-2);sent=false;return 'HK-'+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+'-'+(1000+Math.floor(Math.random()*9000))};
 const pay=()=>{const r=F.querySelector('input[name=pay]:checked');return r?pays[+r.value]:null};
 const check=()=>{const l=list(),bad=l.find(x=>HK.opts(x.x.id).length&&!x.o);return{one:!l.length?t('err'):bad?t(bad.x.id==='pubg-uc'?'kerr':'perr'):'',pay:pay()?'':t('payE')}};
 const text=()=>{const l=list(),T=totals(l),L=[t('hd'),t('ref')+': '+ref],k=t('pack'),X=fields().filter(val);
  l.forEach((x,i)=>{L.push((l.length>1?HK.dig(i+1)+'. ':t('svc')+': ')+x.s.title);if(x.o)L.push((x.x.id==='pubg-uc'?k:t('plan'))+': '+x.o.label);if(x.x.qty>1)L.push(t('qty')+': '+HK.dig(x.x.qty));X.filter(y=>y.i===i).forEach(y=>L.push(t(y.f.k)+': '+shown(y)));L.push(x.p?t('price')+': '+linePrice(x):t('later'))});
  if(l.length>1&&T.sum)L.push(t(T.ask?'totalP':'total')+': '+T.sum);
  L.push(t('payT')+': '+pay().name);const d=$('d').value.trim(),n=$('n').value.trim();if(d)L.push(t('note')+': '+d);if(n)L.push(t('nm')+': '+n);return L.join('\n')};
 const upd=()=>{drawX();const l=list();$('sr').innerHTML=l.length?sumRows(l):`<p class="small">${t('err')}</p>`;const e=check(),xb=checkX(made),n=e.one?1:fields().some(bad)?2:e.pay||!made?3:4;
  if($('pr').dataset.n!==String(n)){$('pr').dataset.n=n;$('pr').innerHTML=prog(n)}
  if(!made){if(!e.one)$('e1').textContent='';if(!e.pay)$('e3').textContent='';return}
  $('e1').textContent=e.one;$('e3').textContent=e.pay;const ok=!e.one&&!e.pay&&!xb.length;$('res').hidden=!ok;$('mk').hidden=ok;if(!ok)return;
  if(sent)ref=newRef();$('rf').textContent=ref;msg=HK.wa(text())};
 draw1();upd();
 F.addEventListener('input',e=>{const x=e.target;if(x.dataset.x){if('dig'in x.dataset){const v=latin(x.value).replace(/\s/g,'');if(v!==x.value){const c=x.selectionStart-(x.value.length-v.length);x.value=v;x.setSelectionRange(c,c)}}ans[x.dataset.x]=x.value}if(e.target.id!=='s'&&e.target.id!=='p')upd()});
 F.addEventListener('change',e=>{const i=e.target.id;if(i==='s'){one={id:e.target.value,plan:'',qty:1};draw1();$('s').focus()}else if(i==='p')one.plan=e.target.value;upd()});
 F.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){one.qty=Math.max(1,Math.min(20,one.qty+ +b.dataset.d));draw1();upd();const n=F.querySelector(`[data-d="${b.dataset.d}"]`);if(n)(n.disabled?n.parentNode.lastElementChild:n).focus()}});
 F.addEventListener('submit',e=>{e.preventDefault();const c=check(),xb=checkX(true);$('e1').textContent=c.one;$('e3').textContent=c.pay;
  if(c.one||c.pay||xb.length){const x=c.one?($('p')&&one.id?$('p'):$('s')):xb.length?$(xb[0].id):F.querySelector('input[name=pay]');if(x)x.focus();else $('e1').scrollIntoView({block:'center'});return}
  ref=newRef();made=true;upd();$('go').focus();$('os').scrollIntoView({behavior:'smooth',block:'center'});
  try{window.gtag&&gtag('event','order_form_submit',{service_id:list().map(x=>x.x.id).join(',').slice(0,100)})}catch(x){}});
 /* the link itself holds only the number, so Analytics link tracking never sees the order text */
 const go=(e,m)=>{e.preventDefault();const w=open(m,'_blank');if(w)try{w.opener=null}catch(x){}else location.href=m};
 $('rcb').addEventListener('click',e=>go(e,HK.wa(t('rcM')+' '+$('rcf').textContent)));
 $('go').addEventListener('click',e=>{go(e,msg);sent=true;$('rcf').textContent=ref;$('rc').hidden=false;if(!single)$('clr').hidden=false});
 $('clr').addEventListener('click',()=>{HK.cart.clear();location.href=HK.url('services.html')});
 document.addEventListener('hk:cart',()=>{draw1();upd()});
 addEventListener('pageshow',()=>{const s=$('s'),p=$('p');if(s&&s.value!==one.id){one={id:s.value,plan:'',qty:1};draw1()}else if(p)one.plan=p.value;upd()});
});
})();
