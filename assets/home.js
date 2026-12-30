/* Home page: fills the sections from the data files in the chosen language */
(function(){
"use strict";
const {t,esc,I,S,R,T,ARR}=HK;
Object.assign(T,{
 pt1:["مطمئن و قابل اعتماد","خوندي او باوري","Secure & Reliable"],
 ourA:["خدمات","زموږ","Our"],ourB:["ما","خدمتونه","Services"],ourP:["خدمات دیجیتال گوناگون برای نیازهای شما","ستاسو د اړتیاوو لپاره بېلابېل ډیجیټل خدمتونه","A wide range of digital services for your needs"],
 whyA:["چرا","ولې","Why Choose"],whyB:["حکیمی آنلاین؟","حکیمي آنلاین؟","Hakimi Online?"],whyP:["خدمات دیجیتال با کیفیت، سرعت و معلومات روشن.","ډیجیټل خدمتونه په کیفیت، چټکتیا او روښانه معلوماتو سره.","Digital services with quality, speed and clear information."],learn:["بیشتر بدانید","نور معلومات","Learn More"],
 cpB:["قیمت در واتس‌اپ","بیه په واټساپ کې","Price on WhatsApp"],cpT:["پلان مناسب خود را بگیرید","خپل مناسب پلان واخلئ","Get the plan that suits you"],cpP:["پلان خود را انتخاب کنید و قیمت را در واتس‌اپ بپرسید.","خپل پلان وټاکئ او بیه یې په واټساپ کې وپوښتئ.","Choose your plan and ask the price on WhatsApp."],cpL:["دیدن قیمت‌ها و پلان‌ها","بیې او پلانونه وګورئ","View Pricing & Plans"],
 qAll:["همهٔ معلومات و سفارش","ټول معلومات او فرمایش","All details and order"],
 refT:["درخواست بازپرداخت: تا ۲۴ ساعت بعد از تحویل. اکانت‌های حرفه‌ای: گارانتی ۳۰ روزه.","د بیرته ورکړې غوښتنه: د سپارلو تر ۲۴ ساعتونو پورې. مسلکي اکاونټونه: ۳۰ ورځنۍ ګرنټي.","Refund requests: within 24 hours of delivery. Professional accounts: 30-day warranty."],
 rvA:["نظر","د پیرودونکو","Customer"],rvB:["مشتریان","نظرونه","Reviews"],fA:["سؤال‌های","عامې","Frequently Asked"],fB:["معمول","پوښتنې","Questions"],
 rvName:["نام شما (یا نام نمایشی)","ستاسو نوم (یا ښکاره نوم)","Your name (or display name)"],rvRate:["امتیاز شما","ستاسو نمره","Your rating"],rvText:["نظر شما درباره خدمات ما","زموږ د خدماتو په اړه ستاسو نظر","Your review of our services"],rvBtn:["فرستادن نظر از راه واتس‌اپ","د واټساپ له لارې نظر لېږل","Send review via WhatsApp"],
 rvNote:["نظر شما بعد از بررسی و تأیید مدیر سایت نمایش داده می‌شود.","ستاسو نظر د سایټ د مدیر له کتنې او تایید وروسته ښودل کېږي.","Your review will be shown after it is checked and approved by the site administrator."],rvErr:["لطفاً نام، امتیاز و نظر خود را بنویسید.","مهرباني وکړئ خپل نوم، نمره او نظر ولیکئ.","Please enter your name, rating and review."],rvForm:["نظر خود را بنویسید","خپل نظر ولیکئ","Write a review"],
 lName:["نام","نوم","Name"],lRate:["امتیاز","نمره","Rating"],lRev:["نظر","نظر","Review"],revMsg:["سلام حکیمی آنلاین، نظر من درباره خدمات شما:","سلام حکیمي آنلاین، ستاسو د خدماتو په اړه زما نظر:","Hello Hakimi Online, my review of your services:"],
 hVid:["چگونه از سایت استفاده کنیم؟","له ویبسایټ څخه څنګه کار واخلو؟","How to use the website"]
});
/* tile: id for the icon, address, [name], [short line] */
const TL=[
 ['netflix','netflix',["نتفلیکس","نټفلیکس","Netflix"],["اشتراک ماهانه و سالانه","میاشتنی او کلنی ګډون","Monthly & yearly subscription"]],
 ['capcut','capcut',["CapCut Pro","CapCut Pro","CapCut Pro"],["ویرایش ویدیو","د ویډیو سمون","Video editing"]],
 ['surfshark','vpn',["Surfshark VPN","Surfshark VPN","Surfshark VPN"],["امن و سریع","خوندي او چټک","Secure & fast"]],
 ['pubg-uc','pubg-uc',["یوسی پابجی","پبجي یوسي","PUBG UC"],["بسته‌های UC","د UC بستې","UC packages"]],
 ['tiktok-pro','tiktok',["تیک‌تاک","ټیک‌ټاک","TikTok"],["اکانت حرفه‌ای و لایف","مسلکي اکاونټ او لایف","Pro account & LIVE"]],
 ['fb-page','facebook',["فیسبوک","فیسبوک","Facebook"],["ساخت پیج حرفه‌ای","د مسلکي پېج جوړول","Page creation"]],
 ['youtube-channel','youtube',["یوتیوب","یوټیوب","YouTube"],["ساخت کانال و کمک درآمد","چینل او د عاید مرسته","Channel & earnings help"]],
 ['tg-pay','telegram-sms-fee',["تلگرام","ټلګرام","Telegram"],["پرداخت SMS Fee","د SMS Fee تادیه","SMS Fee payment"]],
 ['virtual-number','virtual-number',["شماره‌های مجازی","مجازي شمېرې","Virtual Numbers"],["برای دریافت کد تأیید","د تایید کوډ لپاره","For verification codes"]],
 ['chatgpt','chatgpt',["چت جی پی تی","ChatGPT","ChatGPT"],["هوش مصنوعی","مصنوعي ځیرکتیا","AI assistant"]],
 ['gemini','gemini',["جیمینای","Gemini","Gemini"],["هوش مصنوعی گوگل","د ګوګل مصنوعي ځیرکتیا","AI by Google"]],
 ['','',["خدمات بیشتر","نور خدمتونه","More Services"],["دیدن همه خدمات","ټول خدمتونه وګورئ","See all services"]]
];
const LI={fa:0,ps:1,en:2}[HK.L];
const two=(a,b)=>`${esc(t(a))} <em>${esc(t(b))}</em>`;
R.t=(e,D,a)=>esc(t(a));
R.two=(e,D,a)=>{const[x,y]=a.split(',');return two(x,y)};
R.hero=(e,D)=>{const H=D.hero||{},c=H.chips||[];return `<h1>${esc(H.title)} <em>${esc(H.highlight)}</em></h1><p class="lead">${esc(H.text)}</p><div class="btns"><a class="btn or" href="${HK.url('services.html')}">${I('cart')}${esc(H.button2)}${ARR}</a><a class="btn out" href="${HK.wa()}" target="_blank" rel="noopener">${S('whatsapp')}${esc(H.button)}</a></div><ul class="pts">${c.map((x,i)=>`<li>${I(['shield','bolt','headset'][i]||'check')}${esc(x)}</li>`).join('')}</ul>`};
R.tiles=()=>TL.map(([id,p,n,d])=>{const s=id&&HK.svc(id);return `<a class="card tile" href="${HK.url(p?p+'-afghanistan.html':'services.html'+(id?'#'+id:''))}">${id?HK.brand(id,(s||{}).icon||'star'):`<span class="bi">${I('grid')}</span>`}<b>${n[LI]}</b><span class="d">${esc(d[LI])}</span><span class="ft">${s&&s.soon?`<span class="soont">${t('soon')}</span>`:s?esc(HK.from(s)):''}<span class="go">${ARR}</span></span></a>`}).join('');
R.why=(e,D)=>{const w=(D.why||{}).items||[];return [['star','gem'],['bolt','bolt'],['lock','shield'],['headset','headset']].map(([k,i])=>{const x=w.find(y=>y.icon===k);return x?`<div>${I(i)}<b>${esc(x.title)}</b></div>`:''}).join('')};
R.link=(e,D,a)=>{const[k,p]=a.split(',');e.href=HK.url(p);return esc(t(k))+ARR};
/* PUBG and VPN packages: one tap opens the service page with that package chosen */
R.quick=()=>[['pubg-uc','pubg-uc'],['surfshark','vpn']].map(([id,p])=>{const s=HK.svc(id),o=s&&s.available!==false&&!s.soon?HK.opts(id):[];return o.length?`<div class="card"><div class="qh">${HK.brand(id,s.icon)}<div><h2>${esc(s.title)}</h2><p>${esc((s.facts||[]).slice(-1)[0]||'')}</p></div></div><div class="tls">${o.map(x=>`<a class="tl" href="${HK.url(p+'-afghanistan.html?s='+id+'&p='+x.v+'#buy')}"><b>${esc(x.label)}</b><small${x.price?' class="on"':''}>${esc(x.price?HK.money(x.price):t('askS'))}</small></a>`).join('')}</div><a class="qm" href="${HK.url(p+'-afghanistan.html')}">${t('qAll')}<span class="vh">: ${esc(s.title)}</span>${ARR}</a></div>`:''}).join('');
R.ptitle=(e,D)=>`<h2>${esc((D.payments||{}).title)}</h2><p>${esc((D.payments||{}).lead)}</p>`;
R.yt=(e,D)=>{const Y=D.youtube||{};return `<div><h2>${esc(Y.bannerTitle)}</h2><p>${esc((Y.paragraphs||[])[1]||Y.bannerText)}</p><div class="btns"><a class="btn or" href="${HK.wa(Y.message)}" target="_blank" rel="noopener">${S('whatsapp')}${esc(Y.bannerButton)}</a><a class="btn out" href="${HK.url('youtube-afghanistan.html')}">${t('learn')}</a></div><p class="small">${esc(Y.note)}</p></div><ul class="ck">${(Y.items||[]).map(x=>`<li>${I('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`};
R.ref=()=>`${I('shield')}<span>${esc(t('refT'))} <a href="${HK.url('refund.html')}">${t('refund')}</a></span>`;
R.faq=(e,D)=>((D.faq||{}).items||[]).map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
const stars=n=>{n=Math.max(0,Math.min(5,HK.num(n)));return n?`<span class="stars" role="img" aria-label="${n}/5">${'★'.repeat(n)}<i>${'★'.repeat(5-n)}</i></span>`:''};
R.revf=()=>`<form class="card rvf" id="rvForm" novalidate><h3>${t('rvForm')}</h3><label for="rvN">${t('rvName')}</label><input id="rvN" maxlength="60" autocomplete="name"><fieldset class="rate"><legend>${t('rvRate')}</legend>${[5,4,3,2,1].map(n=>`<input type="radio" name="rvS" id="rvS${n}" value="${n}"><label for="rvS${n}" title="${n}/5"><span aria-hidden="true">★</span><span class="vh">${n}/5</span></label>`).join('')}</fieldset><label for="rvT">${t('rvText')}</label><textarea id="rvT" maxlength="600" rows="4"></textarea><p class="small">${t('rvNote')}</p><p class="err" id="rvE" role="alert"></p><button class="btn or" type="submit">${S('whatsapp')}${t('rvBtn')}</button></form>`;
/* reviews: only real ones that the owner approved. They are kept in data.json */
const reviews=async D=>{let it=(D.reviews||{}).items||[];if(HK.L!=='fa')try{it=((await(await fetch('data.json?v='+Date.now(),{cache:'no-store'})).json()).reviews||{}).items||[]}catch(e){}
 const l=it.filter(r=>r&&r.text&&r.approved!==false);document.getElementById('revs').innerHTML=l.length?`<div class="revs">${l.map(r=>`<div class="card rv">${stars(r.rating)}<p>«${esc(r.text)}»</p><b>${esc(r.name||'')}</b></div>`).join('')}</div>`:`<p class="empty" style="padding-top:0">${esc((D.reviews||{}).empty||'')}</p>`};
HK.apps=[D=>{reviews(D);
 const top=document.querySelector('.top'),foot=document.querySelector('footer');
 if(HK.L!=='fa'){document.querySelector('.skip').remove();top.outerHTML=HK.header('index','home');foot.outerHTML=HK.footer('index')}
 const so=(D.socials||[]).filter(s=>s.enabled&&s.url),sb=document.querySelector('footer [data-soc]');if(so.length)sb.innerHTML=so.map(s=>`<a href="${esc(/wa\.me\//.test(s.url)?HK.wa():s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.name)}">${S(s.id)}</a>`).join('');
 const $=i=>document.getElementById(i);
 $('rvForm').addEventListener('submit',e=>{e.preventDefault();const n=$('rvN').value.trim(),x=$('rvT').value.trim(),r=(document.querySelector('input[name=rvS]:checked')||{}).value;
  if(!n||!x||!r){$('rvE').textContent=t('rvErr');(n?(r?$('rvT'):$('rvS5')):$('rvN')).focus();return}$('rvE').textContent='';
  open(HK.wa(t('revMsg')+'\n\n'+t('lName')+': '+n+'\n'+t('lRate')+': '+'★'.repeat(+r)+' ('+r+'/5)\n'+t('lRev')+': '+x),'_blank','noopener')});
 /* video: shown only when a real link is set in the admin page */
 const V=D.video||{},u=(V.url||'').trim(),y=u.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
 if(u){$('video').hidden=false;const ti=V.title||t('hVid');$('vidT').textContent=ti;$('vid').innerHTML=(y?`<iframe src="https://www.youtube-nocookie.com/embed/${y[1]}" title="${esc(ti)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`:/\.(mp4|webm)(\?|$)/i.test(u)?`<video controls preload="none" src="${esc(u)}"></video>`:`<a class="btn or" href="${esc(u)}" target="_blank" rel="noopener">${esc(ti)}</a>`)+(V.text?`<p class="empty">${esc(V.text)}</p>`:'')}
}];
})();
