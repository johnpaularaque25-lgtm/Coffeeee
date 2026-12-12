
const $=s=>document.querySelector(s),fmt=n=>'Rp'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CATS=['Cappuccino','Macchiato','Latte','Americano'],SZ={S:-3000,M:0,L:4000};
const D={Cappuccino:'A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85 ml of fresh milk. The foam is thick and velvety, and it is best served right after pouring.',
Macchiato:'A macchiato is a short espresso “marked” with a spoon of steamed milk foam. Strong, small and bold, with a touch of sweetness to soften the finish.',
Latte:'A latte is a smooth, milk-forward coffee: a shot of espresso topped with plenty of steamed milk and a thin layer of foam. Mellow and easy to sip.',
Americano:'An americano is espresso diluted with hot water for a clean, long coffee with the depth of a shot and the length of a filter cup.'};
const mk=(cat,list)=>list.map((a,i)=>({cat,name:cat==='Macchiato'?'Macchiato':cat,sub:a[0],price:a[1],r:a[2],art:a[3],cup:a[4],bg:a[5]}));
const P=[].concat(
mk('Cappuccino',[['with Chocolate',30000,4.8,'dust','#3e5666','#4a2f22'],['with Oat Milk',27000,4.9,'heart','#f1e6d8','#a86a2c'],['with Caramel',32000,4.5,'dust','#e9e1d6','#3a2a22'],['with Vanilla',31000,4.0,'heart','#3e5666','#7a5a3c']]),
mk('Macchiato',[['with Caramel',33000,4.7,'heart','#f1e6d8','#5b3a28'],['with Hazelnut',34000,4.6,'dust','#3e5666','#6a4a30'],['Classic Espresso',25000,4.4,'none','#e9e1d6','#2e2420'],['with Vanilla',32000,4.5,'heart','#d9a566','#4a3a30']]),
mk('Latte',[['with Oat Milk',28000,4.8,'heart','#e9e1d6','#8a6a48'],['Vanilla',29000,4.6,'heart','#3e5666','#5a4636'],['Mocha',31000,4.7,'dust','#f1e6d8','#3a2a22'],['Hazelnut',30000,4.5,'heart','#d9a566','#6a5240']]),
mk('Americano',[['Iced',22000,4.5,'none','#e9e1d6','#3d4a52'],['Hot',20000,4.3,'none','#3e5666','#5a4636'],['with Lemon',24000,4.2,'none','#f1e6d8','#6a6a40'],['Long Black',23000,4.6,'none','#2e2e2e','#7a6652']])).map((p,i)=>(p.id=i+1,p));

const cup=p=>{
const u='c'+p.id,iced=p.sub==='Iced',lemon=p.sub==='with Lemon',amer=p.cat==='Americano';
const surf=amer?['#6a3b1c','#3f2010','#1f0e06']:p.art==='none'?['#cf9455','#8f5628','#3d1e0c']:p.art==='heart'?['#c99a64','#a8703f','#6e4122']:['#f6e9d2','#dcc096','#a77a4a'];
const st=a=>a.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"${s[2]!=null?` stop-opacity="${s[2]}"`:''}/>`).join('');
const rg=(id,cx,cy,r,s)=>`<radialGradient id="${u}${id}" cx="${cx}" cy="${cy}" r="${r}">${st(s)}</radialGradient>`;
const lg=(id,s)=>`<linearGradient id="${u}${id}" x1="0" y1="0" x2="1" y2="1">${st(s)}</linearGradient>`;
const bl=(id,d)=>`<filter id="${u}${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${d}"/></filter>`;
let seed=p.id*97+13;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const defs='<defs>'+[
rg('v',.45,.38,.85,[[0,'#fff',.2],[1,'#000',.55]]),
`<filter id="${u}t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .55" numOctaves="3" seed="${p.id+3}"/><feColorMatrix type="matrix" values="0 0 0 0 .08 0 0 0 0 .04 0 0 0 0 .02 1.7 0 0 0 -.68"/></filter>`,
rg('sa',.38,.3,.85,[[0,'#ffffff'],[.65,'#eef1f2'],[1,'#aab2b7']]),
lg('sw',[[0,'#bcc4c9'],[.5,'#eef1f2'],[1,'#ffffff']]),
rg('c',.35,.3,.85,[[0,'#fff',.55],[.5,'#fff',0],[1,'#000',.45]]),
lg('wl',[[0,'#6a7378'],[.45,'#c6cdd0'],[1,'#fafbfb']]),
rg('l',.45,.4,.7,[[0,surf[0]],[.6,surf[1]],[1,surf[2]]]),
rg('lo',.55,.6,.62,[[.55,'#000',0],[1,'#1a0c04',.6]]),
lg('lt',[[0,'#1a0c04',.55],[.5,'#1a0c04',0]]),
lg('mt',[[0,'#ffffff'],[.5,'#b7bec3'],[1,'#6a737a']]),
lg('hg',[[0,'#fff',.6],[.55,'#fff',0],[1,'#000',.42]]),
rg('fo',.4,.35,.75,[[0,'#fffbf2'],[1,'#efdcbc']]),
rg('i',.5,.5,.5,[[0,'#4a2612'],[.75,'#2a1409'],[1,'#7a4a28']]),
rg('co',.4,.3,.9,[[0,'#7a6552'],[1,'#2b221a']]),
rg('m',.4,.35,.7,[[0,'#f7dd62'],[1,'#e2a912']]),
lg('ic',[[0,'#fff',.8],[.5,'#dff0f5',.35],[1,'#a9cfdc',.3]]),
bl('s',2.2),bl('f',.35),bl('g',1.1)
].join('')+'</defs>';
const table=`<rect width="100" height="100" fill="${p.bg}"/><rect width="100" height="100" fill="#000" filter="url(#${u}t)" opacity=".5"/><rect width="100" height="100" fill="url(#${u}v)"/>`;
const open=`<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}${table}`;
if(iced){
const cubes=[[42,46,-15],[57,44,20],[48,59,8],[61,58,-25]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-5.2" y="-4.6" width="12" height="12" rx="3" fill="#000" opacity=".32" filter="url(#${u}g)"/><rect x="-6" y="-6" width="12" height="12" rx="3" fill="url(#${u}ic)" stroke="#fff" stroke-opacity=".85" stroke-width=".6"/><rect x="-4" y="-4" width="8" height="8" rx="2" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".5"/><path d="M-4.2 -3.4l3.2-2" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".85"/><path d="M1.5 4l3-1.8" stroke="#bfe3ee" stroke-width=".7" stroke-linecap="round" opacity=".7"/></g>`).join('');
const drops=Array.from({length:16},(_,i)=>{const a=i*22.5*Math.PI/180+rnd()*.3,r=24.3+rnd()*1.2;return `<circle cx="${(50+r*Math.cos(a)).toFixed(1)}" cy="${(52+r*Math.sin(a)).toFixed(1)}" r="${(.35+rnd()*.5).toFixed(2)}" fill="#fff" opacity="${(.35+rnd()*.4).toFixed(2)}"/>`}).join('');
return open+`<circle cx="52" cy="56" r="37" fill="#000" opacity=".4" filter="url(#${u}s)"/><circle cx="50" cy="52" r="36" fill="url(#${u}co)"/><circle cx="50" cy="52" r="35.4" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".6"/><circle cx="53.5" cy="57.5" r="26" fill="#000" opacity=".45" filter="url(#${u}s)"/><circle cx="50" cy="52" r="26" fill="#dbe9ee" fill-opacity=".3" stroke="#fff" stroke-opacity=".85" stroke-width=".8"/><circle cx="50" cy="52" r="24.4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".6"/><circle cx="50" cy="52" r="22.8" fill="url(#${u}i)"/>${cubes}${drops}<path d="M33 43A20 20 0 0 1 45 32" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".55"/><path d="M62 70A21 21 0 0 0 69 60" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".3"/><path d="M59 44L73 23" stroke="#000" stroke-width="3.6" stroke-linecap="round" opacity=".3" transform="translate(1.2 2)" filter="url(#${u}f)"/><path d="M59 44L73 23" stroke="#e5484d" stroke-width="3.2" stroke-linecap="round"/><path d="M62 39.5L65 35M67 32.5L70 28" stroke="#fff" stroke-width="3.2"/><path d="M58.4 43.2L72.4 22.2" stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".55"/><circle cx="59" cy="44" r="2.2" fill="#2a1408" stroke="#e5484d" stroke-width=".9"/></svg>`}
let art='';
if(p.art==='dust'){for(let i=0;i<150;i++){const a=rnd()*6.283,r=Math.pow(rnd(),.75)*15;art+=`<circle cx="${(46+r*Math.cos(a)).toFixed(1)}" cy="${(50+r*Math.sin(a)).toFixed(1)}" r="${(.2+rnd()*.55).toFixed(2)}" fill="#4a2410" opacity="${(.35+rnd()*.55).toFixed(2)}"/>`}
art=`<path d="M38 52c4-9 14-10 19-3M40 56c6 6 15 4 17-3" fill="none" stroke="#b5875a" stroke-width="1.1" opacity=".35" filter="url(#${u}g)"/>`+art}
const hs=(s,f)=>`<path d="M46 63C31 54 33 41 40.5 40.5c3.2 0 5.5 1.9 5.5 4.2 0-2.3 2.3-4.2 5.5-4.2C59 41 61 54 46 63z" transform="translate(46 52) scale(${s}) translate(-46 -52)" fill="${f}"/>`;
if(p.art==='heart')art=`<g filter="url(#${u}f)">${hs(1.02,`url(#${u}fo)`)}${hs(.8,'#a8703f')}${hs(.63,`url(#${u}fo)`)}${hs(.45,'#a8703f')}${hs(.29,`url(#${u}fo)`)}<path d="M46 43V61" stroke="#9a6234" stroke-width=".7" opacity=".85" stroke-linecap="round"/></g>`;
if(p.art==='none'&&!amer){for(let i=0;i<16;i++){const a=i*.393+rnd()*.2,r=14.6+rnd()*1.2;art+=`<circle cx="${(46+r*Math.cos(a)).toFixed(1)}" cy="${(50+r*Math.sin(a)).toFixed(1)}" r="${(.35+rnd()*.5).toFixed(2)}" fill="#ebc592" opacity=".7"/>`}
art+=`<ellipse cx="42" cy="47" rx="7" ry="3.4" fill="#e8bd80" opacity=".4" transform="rotate(-25 42 47)" filter="url(#${u}g)"/><path d="M36 53c3 5 11 7 17 2" fill="none" stroke="#4a2410" stroke-width=".9" opacity=".35" filter="url(#${u}f)"/>`}
if(amer)art=`<ellipse cx="43" cy="46" rx="6" ry="2.6" fill="#a8672f" opacity=".3" transform="rotate(-25 43 46)" filter="url(#${u}g)"/>`;
let lem='';
if(lemon){const seg=Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `M72 70L${(72+5.4*Math.cos(a)).toFixed(1)} ${(70+5.4*Math.sin(a)).toFixed(1)}`}).join('');
lem=`<circle cx="73.4" cy="72.2" r="7.4" fill="#000" opacity=".32" filter="url(#${u}f)"/><circle cx="72" cy="70" r="7.4" fill="#e3b21f"/><circle cx="72" cy="70" r="6.5" fill="#fff4c9"/><circle cx="72" cy="70" r="5.7" fill="url(#${u}m)"/><path d="${seg}" stroke="#fff3c4" stroke-width=".7"/><circle cx="72" cy="70" r="1" fill="#fff3c4"/><path d="M67.6 67A5.8 5.8 0 0 1 71 64.4" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".7" fill="none"/>`}
const spoon=`<path d="M40 80.6C50 80.2 58 80.8 66 81.8" stroke="#000" stroke-width="2.2" stroke-linecap="round" opacity=".28" fill="none" filter="url(#${u}f)" transform="translate(.8 1.6)"/><ellipse cx="37" cy="79.4" rx="4.7" ry="3.1" fill="#000" opacity=".25" filter="url(#${u}f)" transform="translate(.8 1.6)"/><path d="M40 79.6C50 79.2 58 79.8 66 80.8" stroke="#aeb5ba" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M40 79.1C50 78.7 58 79.3 66 80.3" stroke="#fff" stroke-width=".6" stroke-linecap="round" fill="none" opacity=".8"/><ellipse cx="37" cy="79.4" rx="4.7" ry="3.1" fill="url(#${u}mt)"/><ellipse cx="36.2" cy="78.7" rx="2.5" ry="1.3" fill="#fff" opacity=".55"/>`;
const hp='M66 44q12-2 12 6t-12 7';
return open+`<circle cx="53" cy="57" r="40" fill="#000" opacity=".45" filter="url(#${u}s)"/><circle cx="50.9" cy="53.3" r="40" fill="#a3abb0"/><circle cx="50" cy="52" r="40" fill="url(#${u}sa)"/><circle cx="50" cy="52" r="39.3" fill="none" stroke="#fff" stroke-width=".7" opacity=".85"/><circle cx="50" cy="52" r="36" fill="none" stroke="#c4cbcf" stroke-width=".5" opacity=".8"/><circle cx="50" cy="52" r="31" fill="url(#${u}sw)" stroke="#b5bdc2" stroke-width=".6"/><circle cx="50" cy="52" r="29.9" fill="none" stroke="#fff" stroke-width=".5" opacity=".7"/>${lem}${spoon}<path d="${hp}" transform="translate(2.2 3.2)" fill="none" stroke="#000" stroke-width="4.8" opacity=".3" filter="url(#${u}f)"/><path d="${hp}" fill="none" stroke="#000" stroke-width="5.3" stroke-linecap="round" opacity=".28"/><path d="${hp}" fill="none" stroke="${p.cup}" stroke-width="4.5" stroke-linecap="round"/><path d="${hp}" fill="none" stroke="url(#${u}hg)" stroke-width="4.5" stroke-linecap="round"/><path d="${hp}" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".45" transform="translate(-.4 -.9)"/><circle cx="49.5" cy="54.5" r="23.5" fill="#000" opacity=".34" filter="url(#${u}s)"/><circle cx="46" cy="50" r="23" fill="${p.cup}"/><circle cx="46" cy="50" r="23" fill="url(#${u}c)"/><circle cx="46" cy="50" r="22.6" fill="none" stroke="#fff" stroke-width=".5" opacity=".4"/><path d="M24.9 42.3A22.4 22.4 0 0 1 38.3 29" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".75" filter="url(#${u}f)"/><circle cx="46" cy="50" r="19.5" fill="url(#${u}wl)"/><circle cx="46" cy="50" r="19.5" fill="none" stroke="#000" stroke-width=".6" opacity=".22"/><circle cx="46" cy="50" r="16.5" fill="url(#${u}l)"/>${art}<circle cx="46" cy="50" r="16.5" fill="url(#${u}lo)"/><circle cx="46" cy="50" r="16.5" fill="url(#${u}lt)"/><circle cx="46" cy="50" r="16.4" fill="none" stroke="#1a0c04" stroke-width=".8" opacity=".35"/><path d="M34.6 45A12.8 12.8 0 0 1 42.5 37.2" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".42" filter="url(#${u}f)"/><circle cx="53" cy="60" r="1.1" fill="#fff" opacity=".22"/></svg>`};

const I={home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',heart:'<path d="M12 21C5 16 3 12 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 3-2 7-9 12z"/>',bag:'<path d="M5 8h14l1 13H4zM8 8V6a4 4 0 0 1 8 0v2"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',sl:'<path d="M4 8h10M18 8h2M4 16h2M10 16h10"/><circle cx="16" cy="8" r="2"/><circle cx="8" cy="16" r="2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',phone:'<path d="M5 4h4l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="8" cy="8" r="1.5"/>',bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h4l4 8M10 9H8"/>'};
const ic=(k,w=22,f='none')=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="${f}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

const S={scr:'splash',tab:'home',cat:'Cappuccino',q:'',sort:false,cart:[],fav:new Set(),cur:null,size:'M',more:false,mode:'deliver',addr:'Jl. Raya Industri No.14, Pasirgombong, Kec. Cikarang Utara, Kab. Bekasi, Jawa Barat 17550',editA:false,editN:false,note:'',dtl:false,min:5,code:'CUP-'+(1000+Math.floor(Math.random()*9000)),revealHome:false};
let T;
const cnt=()=>S.cart.reduce((a,c)=>a+c.qty,0),prod=id=>P.find(p=>p.id===id),unit=c=>prod(c.id).price+SZ[c.size];
const KEY='cup-v1',OPEN=7,CLOSE=21,SOLD=new Set([3,12]);
const hrs=h=>String(h).padStart(2,'0')+':00';
const isOpen=()=>{const h=new Date().getHours();return h>=OPEN&&h<CLOSE};
const outOf=id=>SOLD.has(id);
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s){S.cart=(s.cart||[]).filter(c=>prod(c.id)&&!outOf(c.id));S.fav=new Set(s.fav||[]);['mode','addr','note'].forEach(k=>{if(s[k]!=null)S[k]=s[k]})}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({cart:S.cart,fav:[...S.fav],mode:S.mode,addr:S.addr,note:S.note}))}catch(e){}};
const sub=()=>S.cart.reduce((a,c)=>a+unit(c)*c.qty,0),fee=()=>S.mode==='deliver'?5000:0;

function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),1700)}
const nav=a=>`<nav class="nav" aria-label="Main">${[['home','home','Home'],['heart','fav','Favorites'],['bag','bag','Order'],['bell','notif','Notifications']].map(([i,t,l])=>`<button data-a="tab" data-v="${t}" class="${a===t?'on':''}" aria-label="${l}">${ic(i,24,a===t?'currentColor':'none')}${t==='bag'&&cnt()?`<span class="bg">${cnt()}</span>`:''}</button>`).join('')}</nav>`;
function card(p){const x=outOf(p.id);return `<div class="card${x?' out':''}" role="button" tabindex="0" data-a="open" data-v="${p.id}"><div class="im">${cup(p)}<span class="rb">★ ${p.r.toFixed(1)}</span>${x?'<span class="so">Sold out</span>':''}</div><h4>${p.name}</h4><p class="sub">${p.sub}</p><div class="pr"><span>${fmt(p.price)}</span><button class="add" data-a="add" data-v="${p.id}" ${x?'disabled':''} aria-label="Add ${p.name} ${p.sub} to order">+</button></div></div>`}
function grid(){let l=S.q?P.filter(p=>(p.name+' '+p.sub).toLowerCase().includes(S.q.toLowerCase())):P.filter(p=>p.cat===S.cat);
if(S.sort)l=[...l].sort((a,b)=>b.r-a.r);
return l.length?l.map(card).join(''):`<div class="empty">No coffee matches “${esc(S.q)}”.<br>Try another name.</div>`}
const splash=()=>`<section class="scr splash"><svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
<linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#2a1a12"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#b86a34" stop-opacity=".38"/><stop offset="1" stop-color="#b86a34" stop-opacity="0"/></radialGradient>
<linearGradient id="cupBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9afa5"/><stop offset=".14" stop-color="#e9e3dc"/><stop offset=".34" stop-color="#fff"/><stop offset=".58" stop-color="#f1ece6"/><stop offset=".82" stop-color="#cfc6bd"/><stop offset="1" stop-color="#9d9389"/></linearGradient>
<linearGradient id="cupShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1b0d05" stop-opacity=".34"/></linearGradient>
<linearGradient id="rimG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc7be"/><stop offset=".3" stop-color="#fff"/><stop offset=".7" stop-color="#eee8e1"/><stop offset="1" stop-color="#b8aea4"/></linearGradient>
<linearGradient id="innerG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d625a"/><stop offset=".5" stop-color="#b9afa5"/><stop offset="1" stop-color="#e8e1da"/></linearGradient>
<radialGradient id="coffeeG" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#d79a5a"/><stop offset=".45" stop-color="#a8652b"/><stop offset=".85" stop-color="#6a3513"/><stop offset="1" stop-color="#3f1d09"/></radialGradient>
<linearGradient id="saucerG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9c0b7"/><stop offset=".3" stop-color="#fff"/><stop offset=".65" stop-color="#ece6df"/><stop offset="1" stop-color="#b3a99f"/></linearGradient>
<radialGradient id="wellG" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#d9d1c8"/><stop offset="1" stop-color="#f3eee8"/></radialGradient>
<linearGradient id="handleG" gradientUnits="userSpaceOnUse" x1="300" y1="350" x2="330" y2="430"><stop offset="0" stop-color="#fffdfb"/><stop offset=".5" stop-color="#e2dad2"/><stop offset="1" stop-color="#a99f95"/></linearGradient>
<linearGradient id="spoonG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".5" stop-color="#bfc2c6"/><stop offset="1" stop-color="#7d8186"/></linearGradient>
<filter id="blur3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="blur6" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="blur1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter>
<clipPath id="bodyClip"><path d="M105 340h190c0 70-30 120-95 120s-95-50-95-120z"/></clipPath>
<clipPath id="cofClip"><ellipse cx="200" cy="343" rx="84" ry="13.5"/></clipPath>
<filter id="smk" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="560" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="4" result="n"><animate attributeName="baseFrequency" dur="14s" values="0.012 0.03;0.02 0.045;0.012 0.03" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="3.4"/></filter>
<linearGradient id="fadeG" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="290"><stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#888"/><stop offset="1" stop-color="#fff"/></linearGradient>
<mask id="smokeFade" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="560"><rect width="400" height="560" fill="url(#fadeG)"/></mask></defs>
<rect width="400" height="560" fill="url(#g)"/>
<ellipse cx="200" cy="360" rx="190" ry="170" fill="url(#glow)"/>
<g fill="#6b3a1f">${[[60,120,-30],[330,90,20],[90,260,50],[320,230,-20],[350,340,35],[40,40,10],[250,60,-40]].map(([x,y,r],i)=>`<g class="bean" style="--d:${(.5+i*.35).toFixed(2)}s"><ellipse cx="${x}" cy="${y}" rx="14" ry="20" transform="rotate(${r} ${x} ${y})"/><path d="M${x} ${y-18}q-6 18 0 36" stroke="#2a1508" stroke-width="2" fill="none" transform="rotate(${r} ${x} ${y})"/></g>`).join('')}</g>
<ellipse cx="200" cy="520" rx="190" ry="60" fill="#3d2213"/><g fill="#5a3015">${Array.from({length:18},(_,i)=>`<ellipse cx="${30+i*21}" cy="${505+(i%3)*14}" rx="13" ry="9" transform="rotate(${i*23} ${30+i*21} ${505+(i%3)*14})"/>`).join('')}</g>
<g transform="translate(0 -7)">
<ellipse cx="205" cy="486" rx="158" ry="26" fill="#000" opacity=".6" filter="url(#blur6)"/>
<ellipse cx="200" cy="474" rx="150" ry="27" fill="#a79d93"/>
<ellipse cx="200" cy="467" rx="150" ry="27" fill="url(#saucerG)"/>
<ellipse cx="200" cy="466" rx="146" ry="24" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>
<ellipse cx="200" cy="467" rx="108" ry="17" fill="url(#wellG)" stroke="#b9afa5" stroke-width="1.2"/>
<ellipse cx="200" cy="468" rx="104" ry="14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>
<g transform="rotate(-6 300 482)"><ellipse cx="262" cy="484" rx="13" ry="6.2" fill="url(#spoonG)"/><ellipse cx="260" cy="483" rx="8" ry="3.2" fill="#fff" opacity=".35"/><path d="M274 483C300 481 318 479 336 476" stroke="url(#spoonG)" stroke-width="4.5" stroke-linecap="round" fill="none"/></g>
<ellipse cx="204" cy="466" rx="62" ry="7" fill="#1c0c04" opacity=".7" filter="url(#blur3)"/>
</g>
<path d="M291 356C344 342 352 424 284 425" stroke="#6f655b" stroke-width="17" stroke-linecap="round" fill="none" opacity=".45" transform="translate(2 4)" filter="url(#blur1)"/>
<path d="M291 356C344 342 352 424 284 425" stroke="url(#handleG)" stroke-width="15" stroke-linecap="round" fill="none"/>
<path d="M292 352C338 340 345 410 290 419" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>
<path d="M105 340h190c0 70-30 120-95 120s-95-50-95-120z" fill="url(#cupBody)"/>
<path d="M105 340h190c0 70-30 120-95 120s-95-50-95-120z" fill="url(#cupShade)"/>
<g clip-path="url(#bodyClip)">
<path d="M126 358C126 402 142 432 168 447" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".75" filter="url(#blur3)"/>
<path d="M270 360C270 395 258 425 240 441" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".25" filter="url(#blur3)"/>
<ellipse cx="200" cy="350" rx="98" ry="14" fill="#000" opacity=".16" filter="url(#blur3)"/>
</g>
<ellipse cx="200" cy="340" rx="95" ry="18" fill="url(#rimG)"/>
<ellipse cx="200" cy="340.5" rx="89" ry="15.6" fill="url(#innerG)"/>
<ellipse cx="200" cy="343" rx="84" ry="13.5" fill="url(#coffeeG)"/>
<g clip-path="url(#cofClip)">
<ellipse cx="188" cy="341" rx="42" ry="6" fill="#e6b27a" opacity=".35" filter="url(#blur3)"/>
<path d="M130 345C160 336 215 338 262 346" stroke="#f0c999" stroke-width="1.4" fill="none" opacity=".35"/>
<path d="M150 350C180 343 225 344 252 350" stroke="#3b1b09" stroke-width="1.4" fill="none" opacity=".4"/>
<ellipse cx="200" cy="343" rx="84" ry="13.5" fill="none" stroke="#2f1507" stroke-width="3" opacity=".55" filter="url(#blur1)"/>
<circle cx="121" cy="344" r="2.1" fill="#e9bd8a" opacity=".8"/><circle cx="126" cy="347" r="1.4" fill="#e9bd8a" opacity=".7"/><circle cx="274" cy="341" r="1.8" fill="#e9bd8a" opacity=".7"/><circle cx="268" cy="345.5" r="1.2" fill="#e9bd8a" opacity=".6"/><circle cx="226" cy="336" r="1.3" fill="#e9bd8a" opacity=".5"/>
</g>
<path d="M112 346C130 361 170 358 200 358.4C232 358.4 270 361 288 346" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>
<g transform="translate(0 38)"><g class="smoke" filter="url(#smk)" mask="url(#smokeFade)" fill="none" stroke="#e8e2dc" stroke-linecap="round"><path class="w1" d="M170 300c-40-50 40-70 0-120s30-60 10-110" stroke-width="16"/><path class="w2" d="M215 300c40-60-30-70 10-120s-20-60 0-100" stroke-width="12"/><path class="w3" d="M192 300c-25-40 25-60 0-100s20-50 5-90" stroke-width="9"/></g></g></svg>
<h1>Coffee so good, your taste buds will love it.</h1><p>The best grain, the finest roast, the powerful flavor.</p><button class="cta" data-a="start">Get Started</button></section>`;
const home=()=>`<section class="scr"><div class="body" id="hb">${isOpen()?'':`<div class="closed">We're closed now · open ${hrs(OPEN)}–${hrs(CLOSE)}</div>`}<div class="hd"><div class="brandrow"><div class="brandmark">${ic('bag',23)}</div><div class="brandname">Cup <span>Coffee</span><small>FRESHLY BREWED FOR YOU</small></div><div class="av">${ic('user',24)}</div></div><div class="locationline"><small>Location</small><b>${esc('Cikarang Utara, Bekasi')} ⌄</b></div>
<div class="sr">${ic('search',20)}<input id="q" type="search" placeholder="Search coffee" value="${esc(S.q)}" autocomplete="off" aria-label="Search coffee"><button class="fl ${S.sort?'on':''}" data-a="sort" aria-label="Sort by rating" aria-pressed="${S.sort}">${ic('sl',20)}</button></div></div>
<div class="promo">${cup(P[1])}<span class="tag">Promo</span><h3>Buy one get one FREE</h3></div>
<div class="tabs" role="tablist">${CATS.map(c=>`<button role="tab" data-a="cat" data-v="${c}" class="${!S.q&&S.cat===c?'on':''}">${c}</button>`).join('')}</div><div class="grid ${S.revealHome?'reveal':''}" id="grid">${grid()}</div></div>${nav('home')}</section>`;
const favs=()=>{const l=P.filter(p=>S.fav.has(p.id));return `<section class="scr"><div class="bar"><span></span><span>Favorites</span><span></span></div><div class="body"><div class="grid">${l.length?l.map(card).join(''):'<div class="empty">No favorites yet.<br>Tap the heart on a coffee to save it here.</div>'}</div></div>${nav('fav')}</section>`};
const notif=()=>`<section class="scr"><div class="bar"><span></span><span>Notifications</span><span></span></div><div class="body pad">${[['Buy one get one free','Cappuccino with Oat Milk is on promo today.'],['Delivery fee discount','Your delivery fee drops to Rp5.000 on this order.'],['Welcome to Cup','Pick a coffee, choose a size and order in under a minute.']].map(n=>`<div class="nt"><b>${n[0]}</b><span class="mut">${n[1]}</span></div>`).join('')}</div>${nav('notif')}</section>`;
function detail(){const p=prod(S.cur),f=S.fav.has(p.id),d=D[p.cat],short=d.slice(0,100)+'.. ';
return `<section class="scr"><div class="bar"><button class="ib" data-a="back" aria-label="Back">‹</button><span>Detail</span><button class="ib ${f?'f':''}" data-a="fav" aria-label="Favorite" aria-pressed="${f}">${ic('heart',22,f?'currentColor':'none')}</button></div>
<div class="body pad"><div class="hero">${cup(p)}</div><h2>${p.name}</h2><div class="meta"><div><span>${p.sub}</span><div style="margin-top:14px"><span style="color:#fbbc04">★</span> ${p.r.toFixed(1)} <span>(230)</span></div></div><div class="ico"><i>☕</i><i>🥛</i></div></div>
<h5>Description</h5><p class="desc">${S.more?d:short}<button data-a="more">${S.more?' Show less':'Read More'}</button></p>
<h5>Size</h5><div class="sz">${['S','M','L'].map(s=>`<button data-a="size" data-v="${s}" class="${S.size===s?'on':''}">${s}</button>`).join('')}</div><div style="height:20px"></div></div>
<div class="foot"><div><small>Price</small><b>${fmt(p.price+SZ[S.size])}</b></div><button class="cta" data-a="buy" ${outOf(p.id)?'disabled':''}>${outOf(p.id)?'Sold out':'Buy Now'}</button></div></section>`}
function order(){const e=!S.cart.length,dl=S.mode==='deliver';
return `<section class="scr"><div class="bar"><button class="ib" data-a="back" aria-label="Back">‹</button><span>Order</span><span style="width:36px"></span></div><div class="body pad">
<div class="seg"><button data-a="mode" data-v="deliver" class="${dl?'on':''}">Deliver</button><button data-a="mode" data-v="pick" class="${dl?'':'on'}">Pick Up</button></div>
<h5 style="margin-top:22px">${dl?'Delivery Address':'Pick Up Location'}</h5>
${dl?`<div class="ad" id="ad">${esc(S.addr.split(', ').slice(0,2).join(', '))}</div><div class="mut" id="ad2">${esc(S.addr.split(', ').slice(2).join(', '))}</div>${S.editA?`<textarea class="fld" id="ai" rows="3" aria-label="Delivery address">${esc(S.addr)}</textarea>`:''}`:`<div class="ad">Cup Coffee, Cikarang Utara</div><div class="mut">Ready in about 5 minutes. Show your order code at the counter.</div>`}
<div>${dl?`<button class="pill" data-a="eda">✎ ${S.editA?'Save Address':'Edit Address'}</button>`:''}<button class="pill" data-a="edn">▤ ${S.editN?'Save Note':'Add Note'}</button></div>
${S.editN?`<textarea class="fld" id="ni" rows="2" placeholder="Less sugar, extra hot…" aria-label="Order note">${esc(S.note)}</textarea>`:S.note?`<p class="mut" style="margin:10px 0 0">Note: ${esc(S.note)}</p>`:''}<hr>
${e?`<div class="empty" style="padding:30px 0">Your order is empty.<br><br><button class="cta" style="width:auto;display:inline-block;padding:14px 28px" data-a="browse">Browse coffee</button></div>`:S.cart.map(c=>{const p=prod(c.id);return `<div class="it"><div class="im">${cup(p)}</div><div class="t"><b>${p.name}</b><div class="mut">${p.sub} · ${c.size}</div></div><div class="st"><button data-a="q" data-v="${c.id}-${c.size}" data-d="-1" aria-label="Less">−</button><b>${c.qty}</b><button data-a="q" data-v="${c.id}-${c.size}" data-d="1" aria-label="More">+</button></div></div>`}).join('')}
${e?'':`<button class="dis" data-a="dtl"><span style="color:var(--acc)">${ic('tag',22)}</span><span>${dl?'1 Discount is applied':'No delivery fee for pick up'}</span><span>${S.dtl?'⌄':'›'}</span></button>${S.dtl?`<p class="mut" style="margin:4px 4px 0">${dl?'Delivery fee discount: −Rp15.000':'Pick up orders skip the delivery fee.'}</p>`:''}
<h5>Payment Summary</h5><div class="sum"><div><span>Price</span><span>${fmt(sub())}</span></div><div><span>Delivery Fee</span><span>${dl?`<s>Rp20.000</s>${fmt(5000)}`:'Free'}</span></div><div class="tot"><span>Total Payment</span><span>${fmt(sub()+fee())}</span></div></div>
<div class="pay"><em>Cash</em><span>${fmt(sub()+fee())}</span></div>`}</div>
${e?'':`<div class="foot" style="padding-top:8px"><button class="cta" data-a="place" ${isOpen()?'':'disabled'}>${isOpen()?'Order':'Closed · opens '+hrs(OPEN)}</button></div>`}</section>`}
const bars=()=>{const f=S.min<=0?4:S.min>=4?1:S.min>=2?2:3;return [0,1,2,3].map(i=>`<i class="${i<f?'on':''}"></i>`).join('')};
const ST={deliver:[['Order confirmed','We have your order and the barista is on it.'],['Preparing your coffee','Freshly ground, brewed just for you.'],['Delivering your order','Your courier is on the way.'],['Delivered your order','Enjoy your coffee!']],pick:[['Order confirmed','We have your order.'],['Preparing your coffee','Freshly ground, brewed just for you.'],['Almost ready','Heading to the counter.'],['Ready for pick up','Show code '+S.code+' at the counter.']]};
const stg=()=>S.min<=0?3:S.min>=4?0:S.min>=2?1:2;
function track(){const dl=S.mode==='deliver',s=ST[S.mode][stg()];
return `<section class="scr"><div class="map"><button class="ib" data-a="exit" aria-label="Back to menu">‹</button><svg viewBox="0 0 430 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="430" height="480" fill="#ece6dd"/><path d="M-20 300L450 120" stroke="#bcd3dc" stroke-width="40" fill="none"/><g stroke="#fff" stroke-width="9" fill="none"><path d="M0 90h430M0 220h430M0 360h430M90 0v480M230 0v480M350 0v480"/></g><g stroke="#d8cfc2" stroke-width="2" fill="none"><path d="M0 150h430M0 290h430M160 0v480M290 0v480"/></g>
<path id="rt" d="M90 360H230V220H350V90" stroke="#c67c4e" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M350 62a14 14 0 0 1 14 14c0 12-14 28-14 28s-14-16-14-28a14 14 0 0 1 14-14z" fill="#ed5151"/><circle cx="350" cy="76" r="5" fill="#fff"/>
<g><circle r="17" fill="#fff" stroke="#c67c4e" stroke-width="3"/><circle r="6" fill="#c67c4e"/><animateMotion dur="15s" fill="freeze" calcMode="linear"><mpath href="#rt"/></animateMotion></g></svg></div>
<div class="sheet"><h3 id="tm">${S.min>0?S.min+' minute'+(S.min>1?'s':'')+' left':(dl?'Arrived':'Ready')}</h3><div class="mut" style="margin-top:6px">${dl?'Delivery to <b>'+esc(S.addr.split(', ')[0])+'</b>':'Pick up at <b>Cup Coffee, Cikarang Utara</b>'}</div><div class="pg" id="pg">${bars()}</div>
<div class="box"><span class="ic">${ic(dl?'bike':'bag',26)}</span><div><b id="s1">${s[0]}</b><div class="mut" id="s2" style="margin-top:4px">${s[1]}</div></div></div>
${dl?`<div class="cr"><div class="av">${ic('user',24)}</div><div><b>Rizky Pratama</b><div class="mut">Personal Courier</div></div><button class="ib" data-a="call" aria-label="Call courier">${ic('phone',22)}</button></div>`:''}
<button class="cta ${S.min>0?'hid':''}" id="dn" style="margin-top:16px" data-a="exit">Back to menu</button></div></section>`}
function upd(){const dl=S.mode==='deliver',s=ST[S.mode][stg()];$('#tm').textContent=S.min>0?S.min+' minute'+(S.min>1?'s':'')+' left':(dl?'Arrived':'Ready');$('#pg').innerHTML=bars();$('#s1').textContent=s[0];$('#s2').textContent=s[1];$('#dn').classList.toggle('hid',S.min>0)}
let lastK='',popK=null;
function render(){const m={splash,home,fav:favs,notif,detail,order,track},k=S.scr+S.tab,same=k===lastK,b0=$('#app .body'),st=same&&b0?b0.scrollTop:0,t0=$('#app .tabs'),tx=same&&t0?t0.scrollLeft:0;
$('#app').innerHTML=(S.scr==='tab'?{home,fav:favs,bag:order,notif}[S.tab]():m[S.scr]())+'<div id="toast" role="status"></div>';
const s=$('#app .scr');if(!same&&s)s.classList.add('enter');
const b=$('#app .body'),t=$('#app .tabs');if(b)b.scrollTop=st;if(t)t.scrollLeft=tx;
if(popK){const el=[...document.querySelectorAll('#app [data-a]')].find(e=>e.dataset.a===popK[0]&&e.dataset.v===popK[1]&&e.dataset.d===popK[2]);if(el)el.classList.add('pop');popK=null}
lastK=k;save()}
function go(scr,tab){S.scr=scr;if(tab)S.tab=tab;render()}
const A={
start(){S.scr='tab';S.tab='home';S.revealHome=true;render();setTimeout(()=>{S.revealHome=false;const g=$('#grid');if(g)g.classList.remove('reveal')},1500)},
tab(v){S.scr='tab';S.tab=v;if(v==='bag')S.from='home';render()},
cat(v){S.cat=v;S.q='';render()},
sort(){S.sort=!S.sort;render();toast(S.sort?'Sorted by rating':'Default order')},
open(v){S.cur=+v;S.size='M';S.more=false;S.from=S.tab;go('detail')},
back(){go('tab',S.scr==='detail'?(S.from||'home'):(S.from||'home'))},
add(v){if(outOf(+v))return toast('Sold out');const k=S.cart.find(c=>c.id===+v&&c.size==='M');k?k.qty++:S.cart.push({id:+v,size:'M',qty:1});const p=prod(+v);render();const g=$('.bg');if(g)g.classList.add('pop');toast(p.name+' '+p.sub+' added')},
fav(){const i=S.cur;S.fav.has(i)?S.fav.delete(i):S.fav.add(i);render()},
more(){S.more=!S.more;render()},size(v){S.size=v;render()},
buy(){if(outOf(S.cur))return toast('Sold out');const k=S.cart.find(c=>c.id===S.cur&&c.size===S.size);k?k.qty++:S.cart.push({id:S.cur,size:S.size,qty:1});S.from='home';S.scr='tab';S.tab='bag';render()},
mode(v){S.mode=v;render()},eda(){syncF();S.editA=!S.editA;render()},edn(){syncF();S.editN=!S.editN;render()},dtl(){S.dtl=!S.dtl;render()},
q(v,el){const[id,sz]=v.split('-'),c=S.cart.find(c=>c.id===+id&&c.size===sz);c.qty+=+el.dataset.d;if(c.qty<1)S.cart=S.cart.filter(x=>x!==c);render()},
browse(){S.scr='tab';S.tab='home';render()},
place(){if(!isOpen())return toast('We are closed right now');syncF();S.min=5;S.code='CUP-'+(1000+Math.floor(Math.random()*9000));S.cart=[];S.scr='track';render();clearInterval(T);T=setInterval(()=>{S.min--;upd();if(S.min<=0)clearInterval(T)},3000)},
call(){toast('Calling your courier…')},
exit(){clearInterval(T);S.scr='tab';S.tab='home';render()}};
function syncF(){const a=$('#ai'),n=$('#ni');if(a&&a.value.trim())S.addr=a.value.trim();if(n)S.note=n.value.trim()}
const app=$('#app');
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;e.stopPropagation();const f=A[b.dataset.a];if(f){popK=[b.dataset.a,b.dataset.v,b.dataset.d];f(b.dataset.v,b)}});
app.addEventListener('pointermove',e=>{
 if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const c=e.target.closest('.card');if(!c)return;
 const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 c.style.setProperty('--ry',((x-.5)*9).toFixed(2)+'deg');
 c.style.setProperty('--rx',((.5-y)*8).toFixed(2)+'deg');
});
app.addEventListener('pointerleave',e=>{const c=e.target.closest?.('.card');if(c){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}},true);
app.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.card')){e.preventDefault();A.open(e.target.dataset.v)}});
app.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;$('#grid').innerHTML=grid();document.querySelectorAll('.tabs button').forEach(t=>t.classList.toggle('on',!S.q&&t.dataset.v===S.cat))}});
render();
