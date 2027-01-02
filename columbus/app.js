{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Names, prices and facts come from columbusoutdoorpower.com, 1 Jan 2027. No price there means no price here.
const M=[
['yard','liberty-z','Liberty Z','Scag',5999,'Professionally built, at a homeowner price.'],
['yard','freedom-z','Freedom Z','Scag',7249,'Commercial quality for a big lot at home.'],
['yard','sls','SLS Zero Turn','Scag',0,'Low upkeep, with the same deck as the Liberty Z.'],
['yard','fastrak','FasTrak','Hustler',0,'For large yards, farms and ranches.'],
['work','v-ride-ii','V-Ride II','Scag',9999,'Suspension platform that is easier on you all day.'],
['work','tiger-cat-ii','Tiger Cat II','Scag',12819,'Compact. Gets into and out of tight spaces.'],
['work','x-one','X-ONE','Hustler',0,'For full time crews. Side or rear discharge.'],
['work','surfer-pro','Surfer Pro','Hustler',0,'Stand-on, 58.9 inches long, for gated yards.'],
['work','cheetah-ii','Cheetah II','Scag',13999,'Quick and precise, with a smooth ride.'],
['work','v-ride-ii-xl','V-Ride II XL','Scag',15399,'Bigger platform, upgraded pumps and motors.'],
['work','turf-tiger-ii','Turf Tiger II','Scag',16999,'Built for durability and long days.'],
['work','patriot-z','Patriot Z','Scag',0,'Low maintenance, made for lawn care pros.'],
['work','fastrak-sdx','FasTrak SDX','Hustler',0,'A step up from the FasTrak, for starting a business.'],
['work','super-z','Super Z','Hustler',0,'VX4 deck and heavy duty hydraulics.'],
['work','hyperdrive','HyperDrive','Hustler',0,'3,000 hour drive system warranty.'],
['work','diesel-z','Diesel Z','Hustler',0,'Diesel power and fuel economy.'],
['work','super-104','Super 104','Hustler',0,'104 inch cut for acres of work.'],
['work','super-s','Super S','Hustler',0,'Stand-on with a compact stance.'],
['work','super-sf','Super SF','Hustler',0,'Stand-on that reaches up to 15 mph.'],
['work','trimstar','TrimStar','Hustler',0,'Walk-behind for hard to reach spots.'],
['work','turfstorm','Turfstorm','Scag',18499,'Spreader and sprayer in one machine.'],
['work','aerstorm','AerStorm','Scag',0,'Stand-on aerator.'],
['work','jackal','Jackal Mini Skid','Scag',39199,'Stand-on mini skid steer.'],
['carts','glyde','Glyde','Edge EV',0,'The entry level classic cart. 4 or 6 seats.'],
['carts','vortex','Vortex','Edge EV',0,'The high end classic cart. 4 or 6 seats.'],
['carts','phantom','Phantom','Edge EV',0,'High end, everyone faces forward. 4 or 6 seats.']
];
const card=([,id,n,b,p,t])=>`<article class="m"><a class="shot" href="#m-${id}"><img src="img/p-${id}.webp" alt="${b} ${n}" loading="lazy"></a><h3><a href="#m-${id}"><span class="by">${b}</span> ${n}</a></h3><p>${t}</p>${p?`<div class="price">$${p.toLocaleString('en-US')}</div>`:'<div class="ask0">Call or ask for price</div>'}<button class="btn line" data-buy="${b} ${n}" aria-label="Ask about the ${b} ${n}">${p?'Ask about it':'Get a price'}</button></article>`;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// Work picks have a price and do four different jobs
const SHOW={yard:['liberty-z','freedom-z','sls','fastrak'],work:['tiger-cat-ii','cheetah-ii','v-ride-ii','x-one']},show=k=>{$('#grid').innerHTML=SHOW[k].map(i=>card(M.find(m=>m[1]===i))).join('');$$('[data-show]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.show===k))};
show('yard');$$('[data-show]').forEach(b=>b.onclick=()=>show(b.dataset.show));
$('#which').insertAdjacentHTML('beforeend',M.map(m=>`<option>${m[3]} ${m[2]}</option>`).join(''));

let ask0='fix';const form=$('#form'),done=$('#done'),err=$('#err');
function need(v){form.need.value=v;$$('[data-for]').forEach(d=>d.hidden=d.dataset.for!==v)}
const what=()=>{const v=form.need.value,tr=$$('[name=trouble]:checked').map(x=>x.value).join(', ');return v==='fix'?'Repair'+([form.mine.value.trim(),tr].filter(Boolean).length?': '+[form.mine.value.trim(),tr].filter(Boolean).join(', '):''):v==='buy'?'Buying: '+(form.which.value||'help me choose'):'Part: '+(form.part.value.trim()||'not sure yet')};
function pg(n){$$('[data-pg]').forEach(d=>d.hidden=+d.dataset.pg!==n);$('#stepn').textContent=`Step ${n} of 2`;form.classList.toggle('two',n===2);$('#about').textContent=what();err.hidden=true}
function reopen(){form.hidden=false;done.hidden=true;pg(1)}
$('#next').onclick=()=>{pg(2);$('#name').focus({preventScroll:true});const y=$('.formwrap').getBoundingClientRect().top;if(y<60)$('.formwrap').scrollIntoView({behavior:'instant'})};
$('#prev').onclick=()=>{pg(1);$('[name=need]:checked').focus({preventScroll:true})};
form.onchange=e=>{if(e.target.name==='need')need(e.target.value)};
const menu=$('#menu'),mb=$('#menubtn');
const gs=$$('.g',menu),wide=()=>matchMedia('(min-width:941px)').matches;
function only(g){gs.forEach(x=>{const on=x===g;x.classList.toggle('open',on);$('.gb',x).setAttribute('aria-expanded',on)})}
function closeMenu(){menu.classList.remove('on');mb.setAttribute('aria-expanded',false);document.documentElement.classList.remove('lock');only()}
mb.onclick=()=>{menu.classList.add('on');mb.setAttribute('aria-expanded',true);document.documentElement.classList.add('lock');only();$('#menux').focus({preventScroll:true})};
$('#menux').onclick=()=>{closeMenu();mb.focus()};
gs.forEach(g=>{$('.gb',g).onclick=e=>{only(g.classList.contains('open')&&!(wide()&&e.detail)?null:g);if(!wide()&&g.classList.contains('open'))menu.scrollTop+=g.getBoundingClientRect().top-$('.dh').getBoundingClientRect().bottom};
 g.onpointerenter=e=>{if(wide()&&e.pointerType==='mouse')only(g)};g.onpointerleave=e=>{if(wide()&&e.pointerType==='mouse')only()}});
menu.addEventListener('focusout',e=>{if(wide()&&e.relatedTarget&&!menu.contains(e.relatedTarget))only()});
addEventListener('keydown',e=>{if(e.key==='Escape'){const o=gs.find(g=>g.classList.contains('open')),dr=menu.classList.contains('on');closeMenu();if(dr)mb.focus();else if(o)$('.gb',o).focus()}});
document.addEventListener('click',e=>{
  const a=e.target.closest('a,[data-buy]');if(!a){if(!e.target.closest('header')||e.target===menu)closeMenu();return}
  if(a.dataset.need){ask0=a.dataset.need;reopen();need(ask0)}
  if(a.dataset.buy){reopen();need('buy');$('#which').value=a.dataset.buy;pg(2);if(page.hidden||!page.contains(req)){location.hash='request';return closeMenu()}$('.formwrap').scrollIntoView({behavior:calm()?'auto':'smooth'})}
  closeMenu();
});
$('#phone').oninput=e=>{if(e.inputType&&e.inputType.startsWith('delete'))return;const d=e.target.value.replace(/\D/g,'').replace(/^1/,'').slice(0,10);e.target.value=d.length>6?`(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`:d.length>3?`(${d.slice(0,3)}) ${d.slice(3)}`:d};
form.onsubmit=e=>{
  e.preventDefault();
  if($('[data-pg="2"]').hidden){$('#next').click();return}
  const n=form.elements.name,p=form.phone,badN=!n.value.trim(),badP=p.value.replace(/\D/g,'').length<10;
  [[n,badN],[p,badP]].forEach(([el,b])=>{el.parentNode.classList.toggle('bad',b);el.setAttribute('aria-invalid',b)});
  err.hidden=!(badN||badP);
  if(badN||badP){err.textContent=badN&&badP?'Add your name and a phone number so the shop can call you back.':badN?'Add your name.':'Add a 10 digit phone number.';(badN?n:p).focus();return}
  $('#sum').textContent=`Thanks, ${n.value.trim()}. We got your request and will call ${p.value}. ${what()}.`;
  form.hidden=true;done.hidden=false;done.focus({preventScroll:true});$('.formwrap').scrollIntoView({behavior:calm()?'auto':'smooth'});
};
$('#again').onclick=()=>{form.reset();need('fix');reopen()};
$('#sign').onsubmit=e=>{e.preventDefault();const i=$('#email'),ok=/^\S+@\S+\.\S+$/.test(i.value.trim());$('#signmsg').textContent=ok?'Preview only, nothing was saved. This would add you to the list.':'Check the email address.';if(ok)i.value=''};

const slider=(el,pv,nx,gap)=>{const st=n=>el.scrollBy({left:n*(el.firstElementChild.offsetWidth+gap),behavior:calm()?'auto':'smooth'}),ends=()=>{const m=el.scrollWidth-el.clientWidth;pv.disabled=el.scrollLeft<5;nx.disabled=el.scrollLeft>m-5;};
 pv.onclick=()=>st(-1);nx.onclick=()=>st(1);el.addEventListener('scroll',ends,{passive:true});addEventListener('resize',ends);ends();return ends};
slider($('#slides'),$('#rprev'),$('#rnext'),20);

// Real hours, in the shop's own time zone
const now=new Intl.DateTimeFormat('en-US',{timeZone:'America/Indiana/Indianapolis',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).reduce((o,p)=>(o[p.type]=p.value,o),{});
const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(now.weekday),t=+now.hour+now.minute/60,shut=x=>x===0?0:x===6?12:17;
const o=$('[data-open]');
if(shut(d)&&t>=8&&t<shut(d)){o.textContent=`Open today until ${d===6?'noon':'5 pm'}`}
else{const today=shut(d)&&t<8,nx=today?d:(d===6?1:d+1)%7;o.textContent=`Opens ${today?'today':nx===(d+1)%7?'tomorrow':'Monday'} at 8 am`}
if(d===0)o.textContent='Opens tomorrow at 8 am';
$$('#hours tr').forEach(r=>r.classList.toggle('now',r.dataset.d.split(' ').includes(''+d)));

// ---------- pages ----------
// Facts on machine pages are from the product text on columbusoutdoorpower.com.
const F={
'liberty-z':['Made by Scag for home lawns','Professional construction'],
'freedom-z':['For landscapers, or large lots at home','Commercial quality throughout'],
sls:['Ground speed up to 7 mph','Same deck as the Liberty Z, Freedom Z and Patriot'],
fastrak:['Dual fuel tanks','Rubber floor mat','Frame tie-downs and cast deck hangers'],
'fastrak-sdx':['Kawasaki FX engine','Hydro-Gear ZT-3400 transmissions','Upgraded suspension seat','4 year, 1,000 hour warranty'],
'x-one':['Carbureted or fuel injected engine','Side or rear discharge deck'],
'surfer-pro':['58.9 inches long','Fabricated deck','Kawasaki engine'],
'v-ride-ii':['Stand-on','Suspended operator platform'],'v-ride-ii-xl':['Larger platform with adjustable suspension','Upgraded pumps and wheel motors'],
'tiger-cat-ii':['Compact footprint','Easy to adjust'],hyperdrive:['HyperDrive transmission','3,000 hour drive system warranty'],
'super-104':['104 inch width of cut','Up to 11 mph'],'super-sf':['26 inch tires','Dual fuel tanks','21cc pumps, Parker wheel motors','Up to 15 mph'],
'super-z':['VX4 deck','Heavy duty hydraulics'],turfstorm:['120 lb spreader, 30 gallon sprayer','35.5 inches wide with the boom folded','XL model: 220 lb spreader, 60 gallon sprayer'],
glyde:['4 or 6 seats','Entry level'],vortex:['4 or 6 seats','High end, classic layout'],phantom:['4 or 6 seats','High end, all seats face forward']
};
// [who it suits, description]. Our own words, facts from his product pages.
const D={
'liberty-z':['A home lawn you want to look sharp','The Liberty Z is the way into Scag for a homeowner. It is put together like the bigger machines but priced for one yard, so you get clean stripes without paying for a work mower.'],
'freedom-z':['Large lots, or a landscaper starting out','The Freedom Z is a commercial machine that fits at home. Pick it if you mow a lot of ground every week, or if you want one mower that can also earn money.'],
sls:['A home lawn with little upkeep','The SLS is the easy one to look after. It shares its deck with the Liberty Z, Freedom Z and Patriot, runs up to 7 mph, and leaves you less to maintain.'],
fastrak:['Large yards, farms and ranches','The FasTrak covers big home lots and light work. The new version has two fuel tanks, a rubber floor mat, tie-downs on the frame and cast deck hangers.'],
'fastrak-sdx':['Starting or growing a mowing business','The SDX is the step up from the FasTrak. You get a Kawasaki FX engine, stronger transmissions, a better seat and a longer warranty.'],
'v-ride-ii':['Crews who stand all day','The V-Ride II is a stand-on with a suspended platform, so the bumps hit the machine and not your knees. Easy to hop off and pick up a branch.'],
'v-ride-ii-xl':['Big jobs on a stand-on','The XL has more room to stand, an adjustable suspension, and stronger pumps and wheel motors than the V-Ride II.'],
'tiger-cat-ii':['Tight spaces on paid jobs','The Tiger Cat II is the compact one. It gets into and out of tight spots quickly and is simple to adjust between yards.'],
'cheetah-ii':['Crews who need to move fast','The Cheetah II is quick and precise with a smooth ride. Choose it when you have a lot of stops in a day and want a clean cut at speed.'],
'turf-tiger-ii':['Hard use, every day','The Turf Tiger II is the tough one in the line. It is built for durability, long days and comfort in rough conditions.'],
'patriot-z':['Lawn care pros who want less upkeep','The Patriot Z is a work mower that keeps maintenance low. Less time in the shop, more time on paid lawns.'],
'x-one':['Full time crews','The X-ONE is made to run all day, every day. You choose a carbureted or fuel injected engine, and a side or rear discharge deck.'],
'surfer-pro':['Gated yards and tight spots','At 58.9 inches long, this stand-on is shorter than many walk-behinds. It fits through places a zero turn can not, and still has a heavy fabricated deck and a Kawasaki engine.'],
'super-z':['Cutting well in any conditions','The Super Z uses the VX4 deck, made to cut and spread grass evenly, with heavy duty hydraulics behind it.'],
hyperdrive:['People who wear out drive systems','The HyperDrive is named for its transmission, which carries a 3,000 hour drive system warranty. Buy it if you plan to put years of hours on one machine.'],
'diesel-z':['Long days with fewer fill ups','The Diesel Z is a Hustler zero turn with a diesel engine, for the power and the better fuel economy.'],
'super-104':['Acres at a time','A 104 inch cut and up to 11 mph. This one is for fields, parks and big properties, not back yards.'],
'super-s':['A comfortable stand-on for tight jobs','The Super S keeps a compact stance, with controls that are easy to reach and a good standing position.'],
'super-sf':['Large properties on a stand-on','The biggest Hustler stand-on. Two fuel tanks, 26 inch tires, 21cc pumps and Parker wheel motors take it up to 15 mph.'],
trimstar:['Spots a rider can not reach','The TrimStar is a walk-behind that stays steady and is easy to control. A good second machine for a crew.'],
turfstorm:['Adding spraying and spreading to your work','Spreads and sprays from one machine. It carries 120 lb and 30 gallons, and at 35.5 inches wide it fits a standard gate. The XL carries 220 lb and 60 gallons.'],
aerstorm:['Adding aeration to your work','A stand-on aerator. You ride instead of walking behind, so you can finish more lawns in a day.'],
jackal:['Digging and hauling without a full skid steer','The Jackal is a stand-on mini skid steer, for landscapers who want to take on bigger jobs than mowing.'],
glyde:['A first cart','Clean lines, a solid build and the lowest step into the Edge EV line. Comes with 4 or 6 seats.'],
vortex:['Riders who want more comfort','The top classic cart from Edge EV, with more features than the Glyde. Comes with 4 or 6 seats.'],
phantom:['Families and big properties','Every seat faces forward, with more room and a tougher look. Comes with 4 or 6 seats.']
};
// SAMPLES. His real items, prices and counts come from QuickBooks.
const P=[['blade-52','Mower blade set, 52 inch','Blades','Scag',64,12],['blade-60','Mower blade set, 60 inch','Blades','Hustler',69,8],['blade-21','Push mower blade, 21 inch','Blades','Husqvarna',22,15],['oil-1','Engine oil, 1 quart','Oil','Any engine',9,48],['oil-2','2-cycle oil mix, 6 pack','Oil','Echo',16,40],['oil-3','Bar and chain oil, 1 gallon','Oil','Any chainsaw',18,24],['filter-1','Oil filter','Filters','Kawasaki engines',14,30],['filter-2','Air filter','Filters','Kawasaki engines',26,11],['filter-3','Fuel filter','Filters','Most mowers',8,33],['chain-16','Chainsaw chain, 16 inch','Chains','Echo',24,18],['chain-20','Chainsaw chain, 20 inch','Chains','Husqvarna',32,9],['belt-1','Deck belt','Belts','Hustler',58,4],['line-1','Trimmer line, 1 lb','Trimmer','Echo',19,0],['plug-1','Spark plug','Ignition','Most small engines',6,60]].map(([id,n,c,f,p,q])=>({id,n,c,f,p,q}));
const main=$('#main'),page=$('#page'),req=$('#request'),park=$('#park'),visit=$('#visit'),HOME=['','top','main','machines','visit','reviews'],title0=document.title;
const bag=new Map();let cat='All',gq='',way='pickup',kind='all',mower='',log=[],tt;
const fits=p=>{if(!mower)return true;const b=mower.split(' ')[0];return p.f===b||['Any engine','Kawasaki engines','Most mowers','Most small engines'].includes(p.f)};
const PAIR={'blade-52':[['oil-1','Change it while you are at it'],['filter-2','Clean air, easier starts']],'blade-60':[['belt-1','Swap it while the deck is open'],['oil-1','Change it while you are at it']],'blade-21':[['plug-1','A fresh plug for the season'],['oil-1','Change it while you are at it']],
'oil-1':[['filter-1','New oil needs a new filter'],['filter-2','Clean air, easier starts']],'oil-2':[['chain-16','For a 16 inch Echo saw'],['plug-1','Helps it start']],'oil-3':[['chain-16','For a 16 inch Echo saw'],['chain-20','For a 20 inch Husqvarna saw'],['plug-1','Helps the saw start']],
'filter-1':[['oil-1','A new filter needs new oil'],['filter-2','Finish the tune up']],'filter-2':[['plug-1','Finish the tune up'],['oil-1','Finish the tune up']],'filter-3':[['filter-2','Change both together'],['plug-1','Helps it start']],
'chain-16':[['oil-3','Keeps the new chain from wearing out'],['oil-2','Fuel mix for your Echo']],'chain-20':[['oil-3','Keeps the new chain from wearing out'],['plug-1','Helps the saw start']],'belt-1':[['blade-60','Swap them while the deck is open'],['oil-1','Change it while you are at it']],'line-1':[['oil-2','Fuel mix for your Echo']],'plug-1':[['filter-2','Change both together'],['oil-1','Finish the tune up']]};
// A part made for one brand is only suggested when that brand is already in the bag or picked as the customer's mower
const ANY=['Any engine','Any chainsaw','Kawasaki engines','Most mowers','Most small engines'];
const pairs=ids=>{const o=new Map(),own=new Set([...ids,...bag.keys()].map(i=>P.find(x=>x.id===i).f));if(mower)own.add(mower.split(' ')[0]);
 ids.forEach(i=>(PAIR[i]||[]).forEach(([k,w])=>{const p=P.find(x=>x.id===k);if(p.q&&(ANY.includes(p.f)||own.has(p.f))&&!ids.includes(k)&&!bag.has(k)&&!o.has(k))o.set(k,{...p,w})}));return[...o.values()].slice(0,2)};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const usd=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2});
const toast=(t,ms=2200)=>{const e=$('#toast');e.innerHTML=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),ms)};
function count(){const n=[...bag.values()].reduce((a,b)=>a+b,0);$('#bagn').textContent=n;$('#bagn').hidden=!n;$('#bagbtn').setAttribute('aria-label',`Bag, ${n} item${n===1?'':'s'}`)}

const KN={Blades:'Blades',Oil:'Oil',Filters:'Filters',Belts:'Belts',Chains:'Chainsaw chains',Trimmer:'Trimmer line',Ignition:'Spark plugs'},KP={Blades:'blade-52',Oil:'oil-1',Filters:'filter-1',Belts:'belt-1',Chains:'chain-16',Trimmer:'line-1',Ignition:'plug-1'};
const kinds=on=>`<a href="#shop-parts" ${on===undefined?'aria-current="page"':''}><img src="img/allparts.webp" width="640" height="640" alt="" loading="lazy"><b>All parts</b></a>`+Object.keys(KN).map(c=>`<a href="#parts-${c.toLowerCase()}" ${on===c?'aria-current="page"':''}><img src="img/s-${KP[c]}.webp" width="640" height="640" alt="" loading="lazy"><b>${KN[c]}</b></a>`).join('');
const crumb=(...l)=>`<div class="crumb" role="navigation" aria-label="Where you are"><a href="#top">Home</a>${l.map(([t,h])=>h?`<a href="#${h}">${t}</a>`:`<span>${t}</span>`).join('')}</div>`;
// One tap adds it. After that the same spot counts up and down.
const ctl=p=>{const n=bag.get(p.id)||0;return`<div class="ctl" data-ctl="${p.id}">${!p.q?`<a class="btn line" href="#request" data-part="${p.n}">Ask us to get it</a>`:n?`<div class="qty"><button data-step="-1" data-id="${p.id}" aria-label="One less ${p.n}">&minus;</button><span>${n} in bag</span><button data-step="1" data-id="${p.id}" aria-label="One more ${p.n}" ${n>=p.q?'disabled':''}>+</button></div>`:`<button class="btn" data-add="${p.id}" aria-label="Add ${p.n} to bag">Add to bag</button>`}</div>`};
const stock=p=>`<p class="st ${p.q?'':'no'}">${p.q?p.q+' in the shop':'Out right now'}</p>`;
const pc=p=>`<article class="pc"><a class="ph" href="#p-${p.id}"><img src="img/s-${p.id}.webp" width="640" height="640" alt="${p.n}" loading="lazy"></a><h3><a href="#p-${p.id}">${p.n}</a></h3><p>Fits: ${p.f}</p>${stock(p)}<div class="price">${usd(p.p)}</div>${ctl(p)}</article>`;
const BR={
scag:['Scag','Mowers, mini skid','Commercial mowers built in the same family, from the Liberty Z for a home lawn to the Turf Tiger II for a crew. Also spreaders, an aerator and a mini skid steer.'],
hustler:['Hustler','Mowers','Yellow zero turns, stand-ons and walk-behinds. The FasTrak suits large yards and farms. The Super Z and HyperDrive are for people who mow all day.'],
husqvarna:['Husqvarna','Mowers, saws','Mowers and chainsaws for home and work. What is on the floor changes, so call or send a request and we will tell you what is in.','r-parts'],
echo:['Echo','Trimmers, saws','Trimmers, chainsaws and other handheld tools. The shop is an Echo servicing dealer, so repairs are done here.','r-saws'],
'billy-goat':['Billy Goat','Debris loaders','Debris loaders for leaves, grass and heavy yard waste. Made for landscapers and big properties. Ask us which size fits your truck or trailer.'],
'edge-ev':['Edge EV','Golf carts','Electric golf carts with 4 or 6 seats. Three models: the Glyde to start, the Vortex with more comfort, and the Phantom with every seat facing forward.'],
'big-green-egg':['Big Green Egg','Grills','Big Green Egg grills and accessories, on display in the shop. Call or send a request and we will tell you what is in.']};
const logo=k=>`<img class="l-${k}" src="img/b-${k}.${k==='big-green-egg'?'svg':'webp'}" alt="${BR[k][0]}" loading="lazy">`;
const logos=on=>`<div class="logos" role="navigation" aria-label="Brands">${Object.entries(BR).sort((a,b)=>(b[0]===on)-(a[0]===on)).map(([k,b])=>`<a href="#brand-${k}" ${k===on?'aria-current="page"':''}><span class="lg">${logo(k)}</span><small>${b[1]}</small></a>`).join('')}</div>`;
// Every logo loads at once, and the arrow shows there is more to the side
$('#homebrands').innerHTML=logos().replaceAll(' loading="lazy"','')+'<button class="bsnav pv" aria-label="Earlier brands">&#8592;</button><button class="bsnav nx" aria-label="More brands">&#8594;</button>';
{const l=$('#homebrands .logos'),[pv,nx]=$$('.bsnav'),e=()=>{if(!l.clientWidth)return;const m=l.scrollWidth-l.clientWidth;pv.hidden=l.scrollLeft<5;nx.hidden=l.scrollLeft>m-5},go=n=>l.scrollBy({left:n*l.clientWidth*.7,behavior:calm()?'auto':'smooth'});
pv.onclick=()=>go(-1);nx.onclick=()=>go(1);l.addEventListener('scroll',e,{passive:true});new ResizeObserver(e).observe(l);e()}
function brand(k){const b=BR[k];if(!b)return;const n=b[0],ms=M.filter(m=>m[3]===n),ps=P.filter(p=>p.f===n),yd=ms.filter(m=>m[0]==='yard'),wk=ms.filter(m=>m[0]==='work');
 const block=(t,l)=>l.length?`<h2 class="s">${t}</h2><div class="grid">${l.map(card).join('')}</div>`:'';
 return[`${n} ${b[1].toLowerCase()} in Columbus, Indiana`,`<section><div class="in">${crumb(['Brands','brands'],[n])}${logos(k)}<div class="bhead${b[3]?' pic2':''}"><div><h1 class="h">${n}</h1><p class="lead2">${b[2]}</p><p class="acts">${ms.length?'':`<a class="btn" href="#request" data-need="buy">Ask what is in</a>`}${ps.length?`<a class="btn ${ms.length?'line':'line'}" href="#brandparts">See ${n} parts</a>`:''}<a class="btn line" href="tel:+18123767200">Call the shop</a>${k==='big-green-egg'?'<a class="btn line" href="#eggfest">EGGfest cook-off</a>':''}</p></div>${b[3]?`<img src="img/${b[3]}.webp" width="720" height="480" alt="${n} at the shop">`:''}</div>${block('For your yard',yd)}${block('For work',wk)}${block('Golf carts',ms.filter(m=>m[0]==='carts'))}</div></section>${ps.length?`<section id="brandparts"><div class="in"><h2>Parts for ${n}</h2><div class="pgrid">${ps.map(pc).join('')}</div></div></section>`:''}`,'buy',ms.length?'':undefined,{d:b[2]}]}
function brandsPage(){return['Brands we carry in Columbus, Indiana',`<section><div class="in">${crumb(['Brands'])}<h1 class="h">Brands in the shop</h1><p class="lead2">Pick a brand to see its machines and parts.</p><div class="bcards">${Object.entries(BR).map(([k,b])=>{const m=M.filter(x=>x[3]===b[0]).length,p=P.filter(x=>x.f===b[0]).length;return`<a href="#brand-${k}"><span class="lg">${logo(k)}</span><span><b>${b[0]}</b>${b[1]}<em>${m?m+(k==='edge-ev'?' carts':' machines')+' to look at':'Ask what is in'}</em></span></a>`}).join('')}</div></div></section>`]}
function part(id){const p=P.find(x=>x.id===id);if(!p)return;const o=pairs([id]);
 return[p.n,`<section><div class="in">${crumb(['Parts','shop-parts'],[KN[p.c],'parts-'+p.c.toLowerCase()],[p.n])}<div class="split mach pone"><div class="bigshot"><img src="img/s-${id}.webp" width="640" height="640" alt="${p.n}"></div><div><h1 class="h">${p.n}</h1><div class="price xl">${usd(p.p)}</div>${stock(p)}${ctl(p)}<ul class="facts"><li>Fits: ${p.f}</li><li>Part number: ${id.toUpperCase()}</li></ul><p class="ways2"><button data-pop="parts">Pick up or ship</button></p><p>Not sure it fits? <a href="#request" data-part="${p.n}">Ask the shop</a> or call <a href="tel:+18123767200">812-376-7200</a>.</p>${backTo('back')}</div></div></div></section>${o.length?`<section><div class="in"><h2>Goes with this</h2><div class="pgrid">${o.map(pc).join('')}</div></div></section>`:''}`,'part',p.n]}
const near=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=0;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[a.length][b.length]};
const STAND={'v-ride-ii':1,'v-ride-ii-xl':1},TM=m=>`${STAND[m[1]]?'stand-on ':''}${m[3]} ${m[2]} ${m[5]} ${m[0]==='carts'?'golf cart':'mower'}`.toLowerCase(),TP=p=>`${p.n} ${p.id} ${p.f} ${p.c} ${KN[p.c]} part`.toLowerCase();
// Pages people look for by name. Words they might type are matched from the start of each word.
const GO=[['repair','Mower repair','How it works, and how to send a request','repair fix service broken smoke leak small engine'],['winter','Tune ups and blade sharpening','The service list','tune up tuneup sharpen sharpening blade service oil change yearly'],['wont-start','Mower won\'t start?','Five things to check first','wont won start starting dead battery'],
['pay','Paying and financing','Reserve, pay the rest, monthly payments','pay payment payments finance financing monthly credit card check deposit reserve hold cost'],['delivery','Pickup and delivery','For parts and machines','deliver delivery delivered pickup pick up haul trailer ship shipping'],
['shop','Hours, map and phone','3605 N National Rd','hours hour open close closed address map directions location where visit phone call number contact email'],['golf-carts','Golf carts','Edge EV, 4 and 6 seats','golf cart carts electric ev'],['eggfest','Hoosier EGGfest','The yearly cook-off','egg eggfest fest cook cookoff event tickets'],
['brand-echo','Echo','Trimmers, chainsaws, handheld tools','echo trimmer weed eater wacker chainsaw saw handheld'],['brand-husqvarna','Husqvarna','Mowers and chainsaws','husqvarna chainsaw saw'],['brand-billy-goat','Billy Goat','Debris loaders','billy goat debris leaf leaves loader vacuum'],['brand-big-green-egg','Big Green Egg','Grills','big green egg grill smoker kamado bbq'],['brand-edge-ev','Edge EV','Golf carts','edge ev'],['brand-scag','Scag','Mowers, mini skid','scag'],['brand-hustler','Hustler','Mowers','hustler'],
['request','Send us a request','We call you back','request quote price estimate appointment'],['about','About the shop','Locally owned','about owner company'],['reviews','Reviews','What customers say','reviews review stars']];
const SKIP=['for','the','a','an','my','your','and','do','you','can','i','to','is','of','it','in','on','are'];
const qw=t=>t.toLowerCase().replace(/\bwon'?t\b/g,'wont').replace(/\b(riding|ride on|zero turns?|lawn)[ -]*(lawn ?)?(mowers?|tractors?)?\b|\blawnmowers?\b/g,' mower ').replace(/[^a-z0-9]+/g,' ').split(' ').filter(x=>x&&!SKIP.includes(x));
function pages(t){const w=qw(t).filter(x=>x!=='mower'&&x!=='mowers'&&x.length>1);if(!w.length)return[];
 return GO.map(g=>{const k=g[3].split(' ');return[w.filter(x=>k.some(y=>y.startsWith(x)||(x.length>4&&x.startsWith(y)&&y.length>3))).length,g]}).filter(x=>x[0]===w.length).map(x=>x[1]).slice(0,3)}
// Finds the words, forgives small spelling mistakes, then falls back to anything close
function search(){let w=qw(gq).filter(x=>x!=='mower'&&x!=='mowers').map(x=>x.length>3?x.replace(/s$/,''):x),note='';
 const pg=pages(gq),allM=qw(gq).length>0&&!w.length,has=(t,x)=>(x.length<4?new RegExp('\\b'+x.replace(/[^a-z0-9]/g,'')+'\\b').test(t):t.replace(/-/g,' ').includes(x)),find=f=>[M.filter(m=>f(TM(m))),P.filter(p=>f(TP(p)))],every=()=>w.length?find(t=>w.every(x=>has(t,x))):[allM?M.filter(m=>m[0]!=='carts'):[],[]];
 let[ms,ps]=every();
 if(w.length&&!ms.length&&!ps.length&&!pg.length){const V=[...new Set([...M.map(TM),...P.map(TP)].join(' ').split(/[^a-z0-9]+/).filter(x=>x.length>3))],o=w.join(' ');
  w=w.map(x=>x.length<4||V.some(v=>v.includes(x))?x:(V.map(v=>[near(x,v.replace(/s$/,'')),v.replace(/s$/,'')]).filter(([n])=>n<=(x.length>5?2:1)).sort((a,b)=>a[0]-b[0])[0]||[0,x])[1]);
  [ms,ps]=every();if(ms.length||ps.length)note=`Showing results for <b>${esc(w.join(' '))}</b>.`;else if(w.length>1){[ms,ps]=find(t=>w.some(x=>x.length>3&&has(t,x)));if(ms.length||ps.length)note='No exact match. These are the closest.'}}
 const none=!ms.length&&!ps.length&&!pg.length;
 return['Search',`<section><div class="in">${crumb(['Search'])}<h1 class="h">${gq?`Results for "${esc(gq)}"`:'Search the store'}</h1>${note?`<p class="lead2">${note} Not it? <a href="#request" data-part="${esc(gq)}">Ask the shop</a>.</p>`:''}${none?`<p class="lead2 none">${gq?'Nothing found for that. The shop may still have it or be able to order it. Leave your number and they will call you.':'Type a mower, a brand or a part in the box at the top.'}</p><p class="acts"><a class="btn line" href="#shop-parts">See all parts</a><a class="btn line" href="#mowers">See all mowers</a></p>`:''}${pg.length?`<div class="goto">${pg.map(([h,n,x])=>`<a href="#${h}"${h==='request'?' data-need="fix"':''}><span>${n}<small>${x}</small></span><span aria-hidden="true">&#8594;</span></a>`).join('')}</div>`:''}${ps.length?`<h2 class="s">${ps.length} ${ps.length===1?'part':'parts'}</h2><div class="pgrid">${ps.map(pc).join('')}</div>`:''}${ms.length?`<h2 class="s">${ms.length} ${ms.length===1?'machine':'machines'}</h2><div class="grid">${ms.map(card).join('')}</div>`:''}</div></section>`,...(gq&&!(pg.length&&!ps.length&&!ms.length)?['part',gq]:[])]}
function partsPage(c){cat=c||'All';const t=c?KN[c]:'Parts, blades and oil';return[`${c?t:'Mower parts, blades and oil'} in Columbus, Indiana`,`<section><div class="in">${c?crumb(['Parts','shop-parts'],[t]):crumb(['Parts'])}<h1 class="h">${t}</h1><div id="pick">${picker()}</div>${c?`<div class="cats2" role="navigation" aria-label="Kinds of parts"><a href="#shop-parts">All parts</a>${Object.keys(KN).sort((a,b)=>(b===c)-(a===c)).map(x=>`<a href="#parts-${x.toLowerCase()}" ${x===c?'aria-current="page"':''}>${KN[x]}</a>`).join('')}</div>`:`<div class="kinds">${kinds()}</div>`}<div id="rows">${rows()}</div></div></section>`,'part']}
function mowers(k){kind=k;const l=M.filter(m=>m[0]!=='carts'&&(k==='all'||m[0]===k)),t={all:'Mowers and work machines',yard:'Mowers for your yard',work:'Mowers and machines for work'}[k];
 return[`${t} in Columbus, Indiana`,`<section><div class="in">${k==='all'?crumb(['Mowers']):crumb(['Mowers','mowers'],[k==='yard'?'For my yard':'For work'])}<h1 class="h">${t}</h1><p class="lead2">${l.length} machines. Not sure which? Tell us about your yard and we will help you choose.</p><div class="brandl">${[['mowers','All','all'],['mowers-yard','For my yard','yard'],['mowers-work','For work','work'],['brand-scag','Scag'],['brand-hustler','Hustler'],['brand-husqvarna','Husqvarna']].map(([h,n,x])=>`<a href="#${h}" ${x===k?'aria-current="page"':''}>${n}</a>`).join('')}</div><div class="grid">${l.map(card).join('')}</div></div></section>`,'buy']}
const WAY={pickup:'We email you when it is ready. Pick it up Monday to Friday 8 to 5, or Saturday 8 to noon.',ship:'You add your address and see the cost at checkout, before you pay. We email you the tracking number.'};
const qas=l=>l.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const V={
 // Facts: The Republic, 3 June 2026 and 11 June 2025, and the Columbus visitor center listing. No 2027 date is announced yet.
 eggfest:()=>['Hoosier EGGfest, Big Green Egg cook-off',`<section class="egg"><img src="img/egg-hero.webp" width="1200" height="700" alt="A cook grilling on a Big Green Egg in front of a crowd"><div class="in"><h1>Hoosier EGGfest</h1><p class="lead">A Big Green Egg cook-off in our parking lot. Teams cook, you taste, and the money goes to the Columbus Firemen's Cheer Fund.</p><p class="when"><b>2027 date coming soon</b>3605 N National Rd, Columbus, Indiana</p><form id="eggform" novalidate><label for="eggmail">Tell me when tickets open</label><div><input id="eggmail" type="email" autocomplete="email" placeholder="Your email"><button class="btn orange" type="submit">Keep me posted</button></div><p id="eggmsg" role="status"></p></form></div></section>
 <section><div class="in"><h2>Come hungry</h2><div class="eggs">${[['cook','Teams cook','Everyone cooks on a Big Green Egg and hands out samples.','Steaks and vegetables on a Big Green Egg'],['taste','You taste and tip','Liked it? Tip that team. Your tip is your vote.','People watching food cook on a Big Green Egg'],['win','Most tips wins','The winning team takes home a large Big Green Egg.','A Big Green Egg in a table at a backyard party']].map(([i,t,x,al])=>`<div><img src="img/egg-${i}.webp" width="900" height="600" alt="${al}" loading="lazy"><h3>${t}</h3><p>${x}</p></div>`).join('')}</div></div></section>
 <section class="tix"><div class="in"><div><h2>Tickets in 2026</h2><p>June 13, at the shop, with 18 teams cooking. Prices for 2027 come with the date.</p></div><dl><div><dt>Adults</dt><dd>$20</dd></div><div><dt>Kids</dt><dd>$10</dd></div><div><dt>VIP, in early</dt><dd>$40</dd></div></dl></div></section>
 <section><div class="in cook"><div><h2>Want to cook or sponsor?</h2><p class="lead2">Call the shop and we will tell you how to get a spot.</p></div><p class="acts"><a class="btn" href="tel:+18123767200">Call 812-376-7200</a><a class="btn line" href="#brand-big-green-egg">See Big Green Egg</a></p></div></section>`,,,{d:'Hoosier EGGfest is a Big Green Egg cook-off at Columbus Outdoor Power, 3605 N National Rd, Columbus, Indiana. Taste, tip your favorite team, and help the Firemen\'s Cheer Fund.'}],
 brands:brandsPage,
 request:()=>['Tell us what you need','<h1 class="sr">Tell us what you need</h1>',ask0,,,1],
 pay:()=>['Paying and financing for mowers',`<section><div class="in">${crumb(['The shop','shop'],['Paying and financing'])}<h1 class="h">Paying and financing</h1><p class="lead2">Parts are paid for online, like any store. For a mower you reserve it for $250, come see it, and pay the rest at pickup.</p>${stepl()}</div></section><section><div class="in"><h2>Ways to pay the rest</h2><div class="opts"><div><h3>Check</h3><p>Bring it when you come to pick it up.</p></div><div><h3>From your bank account</h3><p>We email you a bill, and you pay it online from your checking account.</p></div><div><h3>Monthly payments</h3><p>Scag and Hustler both run financing offers. They change through the year, so ask us which are on now.</p></div></div><p class="acts"><a class="btn" href="#mowers">Shop mowers</a><a class="btn line" href="tel:+18123767200">Ask about financing</a></p></div></section>`],
 delivery:()=>['Pickup and delivery in Columbus, Indiana',`<section><div class="in">${crumb(['The shop','shop'],['Pickup and delivery'])}<h1 class="h">Pickup and delivery</h1><div class="opts two"><div><h3>Parts: pick up</h3><p>Order online, and we email you when it is ready. Free, at 3605 N National Rd.</p><a class="back" href="#shop-parts">Shop parts</a></div><div><h3>Parts: ship to you</h3><p>Add your address at checkout and see the cost before you pay.</p><a class="back" href="#shop-parts">Shop parts</a></div><div><h3>Machines: pick up</h3><p>We agree on a day so it is ready when you get here. Bring a trailer or truck. <button class="inl" data-pop="delivery">See each step</button></p><a class="back" href="#mowers">Shop mowers</a></div><div><h3>Machines: delivered</h3><p>Customers have had mowers delivered, some the same day. Call with your address and we will tell you the cost.</p><a class="back" href="tel:+18123767200">Call 812-376-7200</a></div></div></div></section>`],
 about:()=>['About Columbus Outdoor Power',`<section><div class="in">${crumb(['The shop','shop'],['About'])}<div class="split topal"><div><h1 class="h">About the shop</h1><p class="lead2">Columbus Outdoor Power is locally owned, on North National Road in Columbus, Indiana. We sell mowers, golf carts and outdoor tools, stock the parts that keep them going, and repair them in the same building.</p><p class="lead2">Homeowners and crews both shop here. Tell us what you are cutting and we will point you to the right machine, even if it is not the biggest one.</p><p class="acts"><a class="btn" href="#shop">Hours and map</a><a class="btn line" href="#brands">See the brands</a></p></div><div class="pic"><img src="img/r-wall.webp" width="1200" height="900" alt="Inside Columbus Outdoor Power"></div></div></div></section>`],
 search,mowers:()=>mowers('all'),'mowers-yard':()=>mowers('yard'),'mowers-work':()=>mowers('work'),'shop-parts':()=>partsPage(),'find-parts':()=>partsPage(),winter:()=>V.repair(),
 shop:()=>['Hours, map and contact',`<section><div class="in">${crumb(['The shop'])}<h1 class="h">Visit the shop</h1><p class="lead2">Mowers, parts and repair under one roof on North National Road.</p></div></section>`,'shop'],
 'golf-carts'(){return['Golf carts in Columbus, Indiana',`<section><div class="in">${crumb(['Golf carts'])}<h1 class="h">Golf carts</h1><p class="lead2">Edge EV carts with 4 or 6 seats. Ask for a price.</p><div class="grid three">${M.filter(m=>m[0]==='carts').map(card).join('')}</div></div></section>`,'buy']},
 repair(){return['Mower repair in Columbus, Indiana',`<section><div class="in split"><div>${crumb(['Repair'])}<h1 class="h">Mower repair in Columbus</h1><p class="lead2">Small engine repair, maintenance and blade sharpening. Many makes and models, wherever you bought yours. Can't haul it? Ask us about picking it up.</p><p class="acts"><a class="btn" href="#request" data-need="fix">Start a request</a><a class="btn line" href="tel:+18123767200">Call the shop</a></p><ol class="steps"><li><b>Tell us what it is doing</b>Call, or send the form below.</li><li><b>We plan the next step</b>We call you back and talk it through.</li><li><b>Bring it to the shop</b>3605 N National Rd, open Monday to Saturday.</li></ol><p><a class="back" href="#wont-start">Won't start? Check these five things first</a></p></div><div class="pic tall"><img src="img/shop.webp" width="1100" height="1467" alt="Inside the shop at Columbus Outdoor Power"></div></div></section><section id="winter"><div class="in"><h2>Winter service</h2>${[['Tune up','A yearly service before the season starts'],['Blade sharpening','For a cleaner cut'],['Small engine repair','Mowers, trimmers, chainsaws']].map(([a,b])=>`<div class="row svc"><div><b>${a}</b><span>${b}</span></div><strong>Shop's price</strong><a class="btn" href="#request" data-need="fix" data-trouble="${a==='Tune up'?'Needs a tune up':a==='Blade sharpening'?'Blades need sharpening':''}" aria-label="Request ${a}">Request</a></div>`).join('')}</div></section>`,'fix']},
 ask(){return['Ask about a mower, part or repair',`<section><div class="in chat">${crumb(['The shop','shop'],['Ask a question'])}<h1 class="h">Ask a question</h1><div id="log" role="log">${log.map(l=>`<div class="q">${esc(l)}</div><div class="a">${reply(l)}</div>`).join('')||'<div class="a">What do you need? You can ask about a mower, a part or a repair.</div>'}</div><div class="cats">${['Which mower for 2 acres?','My mower won\'t start','Blades for a Liberty Z','Are you open Saturday?'].map(x=>`<button data-say="${x}">${x}</button>`).join('')}</div><form id="askform"><label class="sr" for="say">Your question</label><input id="say" type="text" autocomplete="off" placeholder="Type your question"><button class="btn">Ask</button></form></div></section>`]},
 'wont-start'(){return['Mower won\'t start? Check these first',`<section><div class="in read">${crumb(['Repair','repair'],["Won't start?"])}<h1 class="h">Mower won't start? Check these first</h1><p class="lead2">Five quick checks before you load it up. Take the key out, and pull the spark plug wire before you put your hands near the blades.</p><ol class="steps"><li><b>Is the fuel old?</b>Gas left in the tank over winter goes stale. Drain it and try fresh gas.</li><li><b>Are you set up right to start it?</b>Many riders need you in the seat, the brake on and the blades off.</li><li><b>Is the battery charged?</b>Clicking or silence often means a flat battery or a loose, dirty cable.</li><li><b>Is the air filter clean?</b>A filter packed with grass and dust can choke the engine.</li><li><b>Is the spark plug worn?</b>If it is black, wet or cracked, a new one is a cheap thing to try.</li></ol><h2 class="s">Still nothing?</h2><p class="lead2">Bring it to us at 3605 N National Rd in Columbus. We work on many makes and models, wherever you bought yours.</p><p class="acts"><a class="btn" href="#request" data-need="fix">Start a repair request</a><a class="btn line" href="#shop-parts">Shop filters and plugs</a></p></div></section>`,'fix']},
 bag(){const it=[...bag].map(([id,n])=>{const p=P.find(x=>x.id===id);return{...p,name:p.n,n}}),sum=it.reduce((a,i)=>a+i.p*i.n,0);
  if(!it.length)return['Your bag','<section><div class="in"><h1 class="h">Your bag is empty</h1><p><a class="btn" href="#shop-parts">Shop parts</a></p></div></section>'];
  return['Your bag',`<section><div class="in bagpage"><div><h1 class="h">Your bag</h1>${it.map(i=>`<div class="row pic3"><img src="img/s-${i.id}.webp" alt=""><div><b>${i.name}</b><span>${usd(i.p)} each</span></div><div class="qty"><button data-q="-1" data-id="${i.id}" aria-label="One less">&minus;</button><span>${i.n}</span><button data-q="1" data-id="${i.id}" aria-label="One more" ${i.n>=i.q?'disabled':''}>+</button></div><strong>${usd(i.p*i.n)}</strong></div>`).join('')}${goes(it)}</div>
  <div class="sum"><fieldset class="ways"><legend>How do you want it?</legend><label><input type="radio" id="w-p" name="way" value="pickup" ${way==='pickup'?'checked':''}><span><b>Pick up at the shop</b>Free, 3605 N National Rd</span></label><label><input type="radio" id="w-s" name="way" value="ship" ${way==='ship'?'checked':''}><span><b>Ship it to me</b>Cost shows at checkout</span></label></fieldset><p class="wayx" id="wayx" role="status">${WAY[way]}</p><p class="tot"><span>Subtotal</span><b>${usd(sum)}</b></p><button class="btn" id="order">Try a pretend order</button><p class="fineprint">Shopify checkout takes over here on the real site. Nothing is charged.</p><p class="backs"><a class="back" href="#shop-parts">Keep shopping</a>${backTo('back')}</p></div></div></section>`]},
};
function goes(it){const x=pairs(it.map(i=>i.id));
 return x.length?`<div class="goes"><h2 class="s">While you are at it</h2>${x.map(p=>`<div class="row pic3"><img src="img/s-${p.id}.webp" alt=""><div><b>${p.n}</b><span>${p.w}. Fits: ${p.f}</span></div><strong>${usd(p.p)}</strong><button class="btn line" data-more="${p.id}" aria-label="Add ${p.n} to bag">Add</button></div>`).join('')}</div>`:''}
const ex=new Set(),exl=b=>[[b==='Hustler'?'blade-60':'blade-52','Spare blades, so you never wait mid season'],['oil-1','For the first oil change']].map(([k,w])=>({...P.find(p=>p.id===k),w})),exs=b=>exl(b).filter(p=>ex.has(p.id));
function reserve(id){const m=M.find(x=>x[1]===id);if(!m||!m[4])return;const[,,n,b,p]=m,dep=250,add=exs(b),tot=p+add.reduce((a,x)=>a+x.p,0);
 return[`Reserve a ${b} ${n}`,`<section><div class="in">${crumb(['Mowers','mowers'],[n,'m-'+id],['Reserve'])}<div class="split mach resv"><div class="bigshot"><img src="img/p-${id}.webp" alt="${b} ${n}"></div><div><h1 class="h">Reserve this ${n}</h1><div class="lines"><p><span>${b} ${n}</span><b>${usd(p)}</b></p>${add.map(x=>`<p><span>${x.n}</span><b>${usd(x.p)}</b></p>`).join('')}<p><span>Pay today, by card</span><b>${usd(dep)}</b></p><p><span>Pay at pickup</span><b>${usd(tot-dep)}</b></p></div><ul class="sure"><li>Your $250 comes off the price</li><li>Get it back if you change your mind before pickup</li><li>See the mower before you pay the rest</li></ul><fieldset class="adds"><legend>Add to your pickup</legend>${exl(b).map(x=>`<label><input type="checkbox" id="ex-${x.id}" name="ex" value="${x.id}" ${ex.has(x.id)?'checked':''}><img src="img/s-${x.id}.webp" alt=""><span><b>${x.n}</b>${x.w}</span><strong>${usd(x.p)}</strong></label>`).join('')}</fieldset><p class="acts"><a class="btn" href="#invoice-${id}" data-held="1">Try reserving it</a><a class="btn line" href="tel:+18123767200">Call the shop</a></p><p class="ways2"><button data-pop="pay">Ways to pay the rest</button></p></div></div></div></section><section class="tight"><div class="in"><h2>What happens next</h2>${stepl(1)}</div></section>`]}
function invoice(id){const m=M.find(x=>x[1]===id);if(!m||!m[4])return;const[,,n,b,p]=m,add=exs(b),left=p+add.reduce((a,x)=>a+x.p,0)-250;
 return[`Your ${b} ${n} is ready`,`<section><div class="in narrow"><p class="okline"><b>Reserved.</b> This is a preview, nothing was charged. Next, this is what the customer gets by email when the machine is ready.</p><div class="mail"><p class="mh"><b>Columbus Outdoor Power</b>Your ${n} is ready</p><div class="mb"><img src="img/p-${id}.webp" alt="${b} ${n}"><div class="lines"><p><span>${b} ${n}</span><b>${usd(p)}</b></p>${add.map(x=>`<p><span>${x.n}</span><b>${usd(x.p)}</b></p>`).join('')}<p><span>Already paid</span><b>-${usd(250)}</b></p><p><span>Left to pay</span><b>${usd(left)}</b></p></div><fieldset class="ways"><legend>How do you want to pay the rest?</legend>${[['shop','When I pick it up','See it first, then pay by check','Pick a day'],['bank','Online, from my bank account','Like paying a bill from your checking account','Pay '+usd(left)],['fin','Monthly payments','Apply with the lender, they pay the shop','Start the application']].map(([v,t,x,l],i)=>`<label><input type="radio" id="pb-${v}" name="paybal" value="${l}" ${i?'':'checked'}><span><b>${t}</b>${x}</span></label>`).join('')}</fieldset><button class="btn" id="paybal">Pick a day</button><p class="heldbox" id="held" role="status"></p><h2 class="s">Picking it up</h2><p>Bring this email and a trailer or truck to 3605 N National Rd. Look it over and ask us to show you the controls.</p><p><b>No trailer?</b> Call 812-376-7200 and ask about delivery.</p></div></div><p><a class="back" href="#m-${id}">Back to the ${n}</a></p></div></section>`]}
const LINK=(h,t)=>`<a class="btn line" href="${h}">${t}</a>`;
function reply(t){const s=' '+t.toLowerCase().replace(/[^a-z0-9$ ]/g,' ').replace(/\s+/g,' ')+' ',has=r=>r.test(s),cards=l=>`<div class="grid mini">${l.map(card).join('')}</div>`;
 const named=M.filter(m=>s.includes(' '+m[2].toLowerCase().replace(/[^a-z0-9]/g,' ').replace(/ +/g,' ')+' ')).sort((a,b)=>b[2].length-a[2].length)[0];
 if(has(/smoke|won t|wont|not start|broke|fix|repair|sharpen|tune|service|leak|runs? rough/))return'The shop repairs many makes and models, wherever you bought yours. Tell them what it is doing and they will call you back.<p class="acts">'+LINK('#wont-start','Things to check first')+'<a class="btn" href="#request" data-need="fix">Start a repair request</a></p>';
 if(has(/ hour| open | close|saturday|sunday|where|address|direction|located/))return'3605 N National Rd in Columbus. Monday to Friday 8 to 5, Saturday 8 to noon, closed Sunday.<p class="acts">'+LINK('#shop','See the map')+'</p>';
 if(has(/part|blade|filter| oil|belt|chain| plug|trimmer line/)){const k=P.filter(p=>s.split(' ').some(w=>w.length>2&&!['mower','need','for','the','inch','engine','any','part','parts'].includes(w)&&(p.n+' '+p.c).toLowerCase().includes(w.replace(/s$/,'')))).slice(0,3);return(k.length?'These are in the sample parts list: '+k.map(p=>p.n).join(', ')+'. Pick your mower to see what fits.':'Pick your mower to see the parts that fit, or ask the shop to check.')+`<p class="acts"><a class="btn" href="#shop-parts"${named?` data-mower="${named[3]} ${named[2]}"`:''}>Shop parts</a></p>`}
 if(named)return`Here it is. ${named[4]?'The price on the shop\'s site is $'+named[4].toLocaleString('en-US')+'.':'The shop gives the price on this one by phone.'}`+cards([named]);
 if(has(/deliver|pick ?up|haul|drop off/))return'Customers mention delivery in their reviews. Call 812-376-7200 to ask about your address.';
 if(has(/financ|payment plan|monthly/))return'Best to ask the shop, offers change. Call 812-376-7200.';
 if(has(/golf|cart/))return'Edge EV carts, with 4 or 6 seats:'+cards(M.filter(m=>m[0]==='carts'));
 if(has(/business|crew|commercial|landscap|for work/))return'For work, these are good ones to compare first:'+cards(M.filter(m=>m[0]==='work').slice(0,3));
 if(has(/yard|acre|home|lawn|mower|hill|grass|zero/))return'For a yard at home, start with these. Tell the shop your yard size and any hills, and they can help you choose.'+cards(M.filter(m=>m[0]==='yard').slice(0,3));
 return'I am not sure about that one, and I would rather not guess. Call the shop at 812-376-7200, or send a request.<p class="acts">'+LINK('#request','Send a request')+'</p>'}
let seen='';const mine=()=>M.find(m=>mower===m[3]+' '+m[2]),backTo=c=>{const m=mine();return m?`<a class="${c}" href="#m-${m[1]}">${seen===m[1]?'Back to':'See'} the ${m[2]}</a>`:''};
function picker(){const[b]=mower.split(' '),has=M.filter(m=>m[0]!=='carts'&&m[3]===b),model=has.find(m=>mower===m[3]+' '+m[2]);
 if(model)return`<div class="pk one"><img src="img/p-${model[1]}.webp" alt=""><p>Parts for your<b>${mower}</b></p><span class="pka">${backTo('btn line')}<button data-pick="">Change mower</button></span></div>`;
 return`<div class="pk"><h2 class="s">${has.length?`Which ${b}?`:'Find parts that fit. What brand is it?'}</h2>${has.length?`<div class="pks">${has.map(m=>`<button data-pick="${m[3]} ${m[2]}"><img src="img/p-${m[1]}.webp" alt="" loading="lazy">${m[2]}</button>`).join('')}</div><p class="pkf"><button data-pick="">Back to brands</button><a href="#request" data-part="Parts for a ${b}, model not sure">Not sure which one</a></p>`:`<div class="pkb">${['scag','hustler','husqvarna','echo'].map(k=>`<button data-pick="${BR[k][0]}" aria-pressed="${b===BR[k][0]}">${logo(k)}</button>`).join('')}<button data-pick="Other" aria-pressed="${b==='Other'}">Other</button></div>${b?`<p class="pkf"><button data-pick="">Show every brand</button><a href="#request" data-part="Parts for ${b==='Other'?'another brand':'a '+b}">Ask for a part</a></p>`:''}`}</div>`}
function picked(){if(!$('#pick'))return;$('#pick').innerHTML=picker();$('#rows').innerHTML=rows();const f=$('#pick button');f&&f.focus({preventScroll:true});if($('#pick').getBoundingClientRect().top<70)$('#pick').scrollIntoView({behavior:'instant'})}
function rows(){const l=P.filter(p=>fits(p)&&(cat==='All'||p.c===cat));
 return (mower&&l.length?`<p class="fitn">${l.length} ${l.length===1?'part':'parts'} that fit${l.length===1?'s':''}</p>`:'')+(l.length?`<div class="pgrid">${l.map(pc).join('')}</div>${mine()?`<p class="acts endb">${backTo('btn')}</p>`:''}`:`<p class="none"><b>Nothing matched for that mower here.</b> The shop may still have it or be able to order it.</p><p><a class="btn" href="#request" data-part="${cat==='All'?'':KN[cat]}${mower&&mower!=='Other'?' for '+mower:''}">Ask the shop</a></p>`)}
function machine(id){const m=M.find(x=>x[1]===id);if(!m)return;seen=id;const[c,,n,b,p,t]=m,ct=c==='carts',d=D[id],more=M.filter(x=>x[0]===c&&x!==m).slice(0,4),ps=ct?[]:[...P.filter(x=>x.f===b&&x.q),P.find(x=>x.id==='oil-1'),P.find(x=>x.id==='filter-1'),P.find(x=>x.id==='filter-2')].slice(0,4);
 return[`${b} ${n} ${ct?'golf cart':c==='yard'?'mower':''} in Columbus, Indiana`.replace(/  /,' '),`<section><div class="in">${ct?crumb(['Golf carts','golf-carts'],[n]):crumb(['Mowers','mowers'],[b,'brand-'+b.toLowerCase()],[n])}<div class="split mach"><div class="bigshot"><img src="img/p-${id}.webp" alt="${b} ${n}"></div><div><h1 class="h"><span>${b}</span> ${n}</h1><p class="lead2">Best for: <b>${d[0].toLowerCase()}</b></p>${p?`<div class="price xl">$${p.toLocaleString('en-US')}</div>`:'<p class="ask0">Call or ask for price</p>'}<p class="acts">${p?`<a class="btn" href="#reserve-${id}">Reserve it for $250</a>`:''}<button class="btn${p?' line':''}" data-buy="${b} ${n}">${p?'Ask about it':'Get a price'}</button></p>${p?'<p class="small2">You get the $250 back if you change your mind. Pay the rest when you pick it up.</p>':''}<p class="ways2"><a href="tel:+18123767200">Call 812-376-7200</a><button data-pop="pay">Ways to pay</button><button data-pop="delivery">Pickup and delivery</button>${ct?'':`<a href="#shop-parts" data-mower="${b} ${n}">Parts for it</a>`}</p></div></div></div></section>
 <section class="tight"><div class="in split topal"><div><h2 class="s">About the ${n}</h2><p class="lead2">${d[1]}</p>${F[id]?`<ul class="facts">${F[id].map(f=>`<li>${f}</li>`).join('')}</ul>`:''}</div><div class="faq"><h2 class="s">Good to know</h2>${[['How do I pay for it?',p?'Reserve it for $250 by card. Come see it, then pay the rest at pickup. <button class="inl" data-pop="pay">See how it works</button>':'Ask us for the price first. Then you can reserve it for $250 and pay the rest when you pick it up. <button class="inl" data-pop="pay">See how it works</button>'],['Can you deliver it?','Customers have had theirs delivered, some the same day. Ask us about your address. <button class="inl" data-pop="delivery">More on delivery</button>'],['Who fixes it if something breaks?','We do, here on National Road.'],['Can I see it first?','Yes. Call before you drive over so we can tell you if this one is on the floor.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
 ${ps.length?`<section><div class="in"><h2>Keep it running</h2><div class="pgrid">${ps.map(pc).join('')}</div></div></section>`:''}<section><div class="in"><h2>Compare with</h2><div class="grid">${more.slice(0,ct?2:4).map(card).join('')}</div></div></section>`,'buy',`${b} ${n}`,{d:`${b} ${n} at Columbus Outdoor Power, 3605 N National Rd. Best for ${d[0].toLowerCase()}.${p?' $'+p.toLocaleString('en-US')+'.':''}`,ld:{'@context':'https://schema.org','@type':'Product',name:`${b} ${n}`,brand:{'@type':'Brand',name:b},description:d[1],...(p?{offers:{'@type':'Offer',price:p,priceCurrency:'USD',seller:{'@type':'Store',name:'Columbus Outdoor Power'}}}:{})}}]}
// What happens from deposit to driving home. Korbin still has to confirm these steps.
const STEPS=[['Reserve it for $250','By card, online. It comes off the price. Change your mind before pickup and you get it back.'],['We call you','To confirm it is here and pick a day that works for you.'],['Come and see it','At 3605 N National Rd. Look it over and ask us to show you the controls.'],['Pay the rest and take it home','By check, from your bank account, or with monthly payments. Bring a trailer or truck.']],stepl=(n=0)=>`<ol class="steps flow">${STEPS.slice(n).map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('')}</ol><p class="alt"><b>No trailer?</b> Call with your address and we will tell you the day and the cost to bring it to you.</p>`;
// Small windows, so nobody has to leave a mower to read how paying works
const CALL='<a class="btn line" href="tel:+18123767200">Call 812-376-7200</a>';
const POP={pay:`<h2 id="poph">Ways to pay</h2>${stepl()}<h3>Ways to pay the rest</h3><dl><dt>Check</dt><dd>Bring it when you pick up.</dd><dt>From your bank account</dt><dd>We email you a bill. You pay it online from your checking account.</dd><dt>Monthly payments</dt><dd>Scag and Hustler run financing offers. Ask which are on now.</dd></dl>${CALL}`,
delivery:`<h2 id="poph">Pickup and delivery</h2>${stepl()}<dl><dt>Later repairs</dt><dd>Can't haul it? Ask us about picking it up.</dd></dl>${CALL}`,
parts:`<h2 id="poph">Pick up or ship</h2><dl><dt>Pick up at the shop</dt><dd>Free, at 3605 N National Rd. We email you when it is ready.</dd><dt>Ship it to me</dt><dd>Add your address at checkout and see the cost before you pay.</dd></dl><p>You choose in your bag.</p>`};
const pop=$('#pop');
function openPop(k){$('#popb').innerHTML=POP[k];try{history.pushState({k:cur,pop:1},'')}catch(e){}pop.showModal();document.documentElement.classList.add('lock')}
pop.addEventListener('close',()=>{document.documentElement.classList.remove('lock');try{if(history.state&&history.state.pop)history.back()}catch(e){}});
addEventListener('popstate',()=>{if(pop.open)pop.close()});
pop.onclick=e=>{if(e.target===pop||e.target.closest('#popx'))pop.close()};
// Going back puts you where you were
let cur=0,kn=Date.now();const pos={};try{history.scrollRestoration='manual'}catch(e){}
addEventListener('scroll',()=>{pos[cur]=scrollY},{passive:true});
function route(first,fresh){
 let st=null;try{st=history.state}catch(e){}
 const old=!fresh&&!first&&st&&st.k;if(old){cur=st.k;if(st.g!==undefined)gq=st.g}else{cur=++kn;try{history.replaceState({k:cur,...(location.hash==='#search'?{g:gq}:{})},'')}catch(e){}}
 const spot=old?pos[cur]:undefined;draw2(first);$$('[data-find] input').forEach(i=>i.value=location.hash==='#search'?gq:'');
 if(spot!==undefined)scrollTo({top:spot,behavior:'instant'})
}
function draw2(first){
 $('#toast').classList.remove('on');
 const h=decodeURIComponent(location.hash.slice(1));
 if(h==='request'&&!page.hidden&&page.contains(req)){$('.formwrap').scrollIntoView();return}
 const v=HOME.includes(h)?null:view(h);
 if(!v){back();meta();page.hidden=true;page.innerHTML='';main.hidden=false;document.title=title0;if(!first||h){const el=h==='request'?$('.formwrap'):h&&document.getElementById(h);el&&h!=='top'?el.scrollIntoView({behavior:'instant'}):scrollTo({top:0,behavior:'instant'})}return}
 main.hidden=true;page.hidden=false;paint(v);scrollTo({top:0,behavior:'instant'});if(!first)page.focus({preventScroll:true});
 if(h==='winter')$('#winter',page).scrollIntoView({behavior:'instant'});
}
function view(h){for(const[k,f]of[['m-',machine],['p-',part],['brand-',brand],['reserve-',reserve],['invoice-',invoice]])if(h.startsWith(k))return f(h.slice(k.length));
 if(h.startsWith('parts-')){const c=Object.keys(KN).find(c=>c.toLowerCase()===h.slice(6));return c&&partsPage(c)}return V[h]&&V[h]()}
const md=$('meta[name=description]'),md0=md&&md.content;function meta(x){if(md)md.content=x&&x.d||md0;const o=$('#ldp');if(o)o.remove();if(x&&x.ld){const e=document.createElement('script');e.type='application/ld+json';e.id='ldp';e.textContent=JSON.stringify(x.ld);document.head.append(e)}}
function back(){main.append(visit);park.append(req)}
function paint(v){back();meta(v[4]);page.innerHTML=v[1];document.title=v[0]+' | Columbus Outdoor Power';if(v[2]==='shop')page.append(visit);else if(v[2]){page.append(req);if(v[5])return;reopen();need(v[2]);if(v[3]){$(v[2]==='part'?'#part':'#which').value=v[3];pg(2)}}}
const again=()=>paint(view(location.hash.slice(1)));
addEventListener('hashchange',()=>route());
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if(d.pop)return openPop(d.pop);
 if(d.pick!==undefined){mower=d.pick;picked()}
 if(d.part!==undefined)setTimeout(()=>{reopen();need('part');$('#part').value=d.part;pg(d.part?2:1)});
 if(t.matches('a[href^="#"]')&&t.getAttribute('href')===location.hash)route(false,true);
 if(d.mower!==undefined)mower=d.mower;
 if(d.trouble!==undefined)$$('[name=trouble]').forEach(x=>x.checked=x.value===d.trouble);
 if(d.say)say(d.say);
 if(d.more){bag.set(d.more,1);count();again();toast('Added to your bag')}
 if(t.id==='paybal'){$('#held').textContent='Preview only, nothing was paid. On the real site the shop sees this right away and the sale goes into QuickBooks.'}
 if(d.hold){$('#held').textContent=`Preview only, nothing was charged. On the real site your ${d.hold} is now on hold, you get an email, and the shop calls you to pick a day.`;$('#held').scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});}
 const put=(id,n,f)=>{const p=P.find(x=>x.id===id);n=Math.min(n,p.q);n>0?bag.set(id,n):bag.delete(id);count();$$(`[data-ctl="${id}"]`).forEach(e=>{e.outerHTML=ctl(p)});const c=$$(`[data-ctl="${id}"]`)[f];if(c)($('[data-step="1"]:not(:disabled)',c)||$('button',c)).focus({preventScroll:true});return p};
 if(d.add||d.step){const id=d.add||d.id,i=$$(`[data-ctl="${id}"]`).indexOf(t.closest('.ctl')),p=put(id,(bag.get(id)||0)+ +(d.step||1),i);if(d.add)toast(`<span>${p.n} is in your bag</span><a href="#bag">See bag</a>${location.hash.startsWith('#m-')?'':backTo('')}`,6000)}
 if(d.q){const n=bag.get(d.id)+ +d.q;n>0?bag.set(d.id,n):bag.delete(d.id);count();again()}
 if(t.id==='order'){const l=[...bag].map(([id,n])=>{const p=P.find(x=>x.id===id),was=p.q;p.q-=n;return`<div class="row"><div><b>${p.n}</b><span>${n} bought</span></div><strong>${was} to ${p.q}</strong></div>`}).join('');const w=way;bag.clear();count();
  paint(['Order placed',`<section><div class="in bagpage"><div><h1 class="h">Order placed</h1><p class="lead2">This is a preview, nothing was charged. The customer would get an email now${w==='pickup'?', and another when it is ready to pick up':' with their shipping details'}.</p><h2 class="s">What happens to your stock</h2>${l}<p class="lead2">The website count drops right away, then QuickBooks gets the sale. A sale at your counter lowers the website count too. How fast depends on the sync we set up.</p><p><a class="btn" href="#shop-parts">Back to parts</a></p></div></div></section>`]);scrollTo({top:0,behavior:'instant'})}
});
$$('[data-find]').forEach(f=>f.onsubmit=e=>{e.preventDefault();gq=$('input',f).value.trim();$$('[data-find] input').forEach(i=>i.value=gq);$('input',f).blur();location.hash==='#search'?route(false,true):location.hash='search'});
// Suggestions while typing: pages first, then machines and parts
$$('[data-find]').forEach(f=>{const i=$('input',f),h=document.createElement('div');h.className='hint';h.hidden=true;f.append(h);const off=()=>{h.hidden=true};
 i.addEventListener('input',()=>{const t=i.value.trim(),w=qw(t),hit=s=>w.every(x=>s.replace(/-/g,' ').split(/[^a-z0-9]+/).some(y=>y.startsWith(x)));
  const l=t.length<2||!w.length?[]:[...pages(t).slice(0,2).map(([a,n,x])=>[a,n,x]),...M.filter(m=>hit(TM(m)+' mower')).slice(0,3).map(m=>['m-'+m[1],m[3]+' '+m[2],m[4]?'$'+m[4].toLocaleString('en-US'):'Ask for price','p-'+m[1]]),...P.filter(p=>hit(TP(p))).slice(0,3).map(p=>['p-'+p.id,p.n,'Fits: '+p.f,'s-'+p.id])].slice(0,5);
  h.innerHTML=l.map(([a,n,x,im])=>`<a href="#${a}"${a==='request'?' data-need="fix"':''}>${im?`<img src="img/${im}.webp" alt="">`:'<i aria-hidden="true">&#8594;</i>'}<span>${n}<small>${x}</small></span></a>`).join('');h.hidden=!l.length});
 f.addEventListener('submit',off);h.addEventListener('click',()=>{off();i.value=''});addEventListener('hashchange',off);document.addEventListener('click',e=>{if(!f.contains(e.target))off()});f.addEventListener('keydown',e=>{if(e.key==='Escape')off()});f.addEventListener('focusout',e=>{if(e.relatedTarget&&!f.contains(e.relatedTarget))off()})});
// Pictures in the menu
const MI={'mowers':'p-liberty-z','mowers-yard':'p-freedom-z','mowers-work':'p-turf-tiger-ii','golf-carts':'p-vortex',...Object.fromEntries(Object.keys(BR).map(k=>['brand-'+k,'b-'+k])),'shop-parts':'parts',...Object.fromEntries(Object.entries(KP).map(([c,i])=>['parts-'+c.toLowerCase(),'s-'+i]))};
$$('.gp a[href^="#"]:not(.gf)').forEach(a=>{const i=MI[a.hash.slice(1)];if(i)a.insertAdjacentHTML('afterbegin',`<img class="${i[0]==='b'?'bl':i[0]==='p'&&i[1]==='-'?'':'w'}" src="img/${i}.${i==='b-big-green-egg'?'svg':'webp'}" alt="" loading="lazy">`)});
const say=t=>{log=[...log.slice(-5),t];again();$('#say').focus({preventScroll:true});const a=$$('#log .q').pop();a&&a.scrollIntoView({block:'start',behavior:'instant'})};
page.addEventListener('submit',e=>{if(e.target.id==='eggform'){e.preventDefault();$('#eggmsg').textContent=/^\S+@\S+\.\S+$/.test($('#eggmail').value.trim())?'You are on the list. This is a preview, so nothing was saved.':'Check your email address and try again.'}if(e.target.id==='askform'){e.preventDefault();const t=$('#say').value.trim();if(t)say(t)}});
page.addEventListener('change',e=>{if(e.target.name==='ex'){const v=e.target.value;ex.has(v)?ex.delete(v):ex.add(v);again();$('#ex-'+v).focus({preventScroll:true})}if(e.target.name==='way'){way=e.target.value;$('#wayx').textContent=WAY[way]}if(e.target.name==='paybal'){$('#paybal').textContent=e.target.value;$('#held').textContent=''}});
route(true);
}
