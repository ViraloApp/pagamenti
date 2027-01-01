{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),root=document.documentElement;
const VER='3.2',KEY='pagamenti.v1',COL=['#ff8a4c','#4f8dff','#2ed3b7','#ff5fa2','#ffc93c','#a67cff','#6fd35b','#ff6b6b','#35c5f0','#e07be0'],NO='#9a95ab';
// Icone 24x24, solo tratti.
const IC={
 tag:'M4 4h8l8 8-8 8-8-8zM8.5 8.5h0',cart:'M3 4h2.5l2.3 11h9.7L20 7.5H6.3M9 19.5h0M16.500 19.5h0',food:'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 1-4 5-4 9h4',cup:'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 9h2a2.500 2.500 0 0 1 0 5h-2M8 3v2M12 3v2',car:'M4 16v-4l2-6h12l2 6v4zM4 12h16M7 16v3M17 16v3',bus:'M5 4h14v13H5zM5 11h14M8 17v3M16 17v3M8.500 14h0M15.500 14h0',plane:'M21 3L3 10l7 4 4 7zM10 14l5-5',home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',bolt:'M13 2L5 14h6l-1 8 9-13h-6z',play:'M4 5h16v14H4zM10 9v6l5-3z',music:'M9 18V5l11-2v13M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM20 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z',game:'M7 8h10a4 4 0 0 1 4 4v2a4 4 0 0 1-7 2h-4a4 4 0 0 1-7-2v-2a4 4 0 0 1 4-4zM8 10.500v4M6 12.500h4M16 12.500h0',laptop:'M5 5h14v11H5zM2 19.500h20',phone:'M7 2h10v20H7zM11 18.500h2',bag:'M5 8h14l1 13H4zM8.500 8a3.500 3.500 0 0 1 7 0',shirt:'M8 3l-5 4 3 4 1-1v11h10V10l1 1 3-4-5-4a4 4 0 0 1-8 0z',gift:'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-6 0-5-5-2-4 1 .5 2 4 2 4zM12 7c6 0 5-5 2-4-1 .5-2 4-2 4z',heart:'M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z',pill:'M8 21a5 5 0 0 1-4-8l8-8a5 5 0 0 1 7 7l-8 8a5 5 0 0 1-3 1zM8 9l7 7',gym:'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',book:'M4 4h6a2 2 0 0 1 2 2v14a3 3 0 0 0-3-2H4zM20 4h-6a2 2 0 0 0-2 2v14a3 3 0 0 1 3-2h5z',doc:'M6 2h9l4 4v16H6zM9 11h7M9 15h7',work:'M3 8h18v12H3zM8 8V4h8v4M3 13h18',coin:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM15 8.500a4 4 0 1 0 0 7M8 11h5M8 13.500h5',star:'M12 3l2.700 6 6.300.600-4.800 4.300 1.500 6.300L12 17l-5.700 3.200 1.500-6.300L3 9.600 9.300 9z'};
const UI={left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',off:'M3 3l18 18M6 6.500C3.500 8.500 2 12 2 12s4 7 10 7c2 0 3.700-.700 5.200-1.600M10 5.200c.600-.100 1.300-.200 2-.200 6 0 10 7 10 7s-.900 1.600-2.500 3.300',down:'M12 4v16M5 13l7 7 7-7',scale:'M12 3v18M7 21h10M4 7h16M4 7l-2 7h5zM20 7l-3 7h5z',rep:'M4 11V9a3 3 0 0 1 3-3h13M17 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H4M7 21l-3-3 3-3',card:'M3 6h18v12H3zM3 10h18M7 15h4',cash:'M3 6h18v12H3zM14.500 12a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM6 9h0M18 15h0',jar:'M8 3h8v3H8zM7 6h10c1.500 2 2 3 2 5v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-7c0-2 .500-3 2-5zM5 13h14',up:'M12 20V4M5 11l7-7 7 7',ok:'M5 12l5 5 9-10',list:'M4 6h16M4 12h16M4 18h10',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',gear:'M4 7h10M18 7h2M4 17h2M10 17h10M18 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM10 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6L6 18',bin:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',find:'M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM16 16l4 4',q:'M9 9a3 3 0 1 1 4 3c-1 .500-1 1-1 2M12 18h0',back:'M9 6h12v12H9l-6-6zM13 10l4 4M17 10l-4 4',save:'M12 3v12M7 10l5 5 5-5M4 20h16',mic:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',load:'M12 15V3M7 8l5-5 5 5M4 20h16',wand:'M4 20L15 9M15 3v3M21 9h-3M19 5l-1.500 1.500M12 5l1 1M19 12l-1-1',goal:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${UI[n]||IC[n]||IC.tag}"/></svg>`;
const THEMES={viola:'Viola',oceano:'Oceano',tramonto:'Tramonto',menta:'Menta',rosa:'Rosa',grafite:'Grafite'},CUR=['EUR','USD','GBP','CHF'];
const IDEAS=[['Abbonamenti','netflix, spotify, palestra, disney','play'],['Spesa','supermercato, coop, esselunga, conad, lidl','cart'],['Cibo fuori','ristorante, pizzeria, pizza, bar, caffè, kebab, sushi, glovo, deliveroo','food'],['Casa','affitto, bolletta, luce, gas','home'],['Trasporti','benzina, treno, autostrada, autobus','bus'],['Auto','assicurazione, tagliando, gomme, parcheggio, revisione','car'],['Telefono e internet','ricarica, fibra, iliad, vodafone, telefono','phone'],['Shopping','amazon, zara, vestiti, scarpe','bag'],['Svago','cinema, concerto, discoteca, videogiochi, v-bucks','game'],['Salute','farmacia, medico, dentista','pill'],['Lavoro','software, licenza, commercialista','work'],['Tasse','f24, inps, bollo','doc'],['Regali','regalo, compleanno','gift']],BASE=8;
// Metodi: k = carta, c = contanti in tasca, t = contanti presi dal Tesoretto.
const ME={k:['Carta','card','#8fa3c8'],c:['Contanti','cash','#6fd35b'],t:['Tesoretto','jar','#ffc93c']},EV={1:'ogni mese',2:'ogni 2 mesi',3:'ogni 3 mesi',6:'ogni 6 mesi',12:'ogni anno'};
const KI=[['Revolut',1],['Postepay',4],['Banca',2],['PayPal',8],['Hype',3],['Buddybank',5]];
const S0={th:'viola',md:'dark',mo:true,hide:false,bud:0,cur:'EUR',siri:false,m:'k',w:'',gn:'',ga:0,cnt:{}};
const p2=n=>String(n).padStart(2,'0'),day=(d=new Date())=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),addM=(s,n)=>{const [y,m]=s.split('-').map(Number);return day(new Date(y,m-1+n,1)).slice(0,7)},mdate=s=>{const [y,m]=s.split('-').map(Number);return new Date(y,m-1,1)},cap=s=>s[0].toUpperCase()+s.slice(1);
const norm=s=>' '+String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ',uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const red=matchMedia('(prefers-reduced-motion:reduce)'),day0=matchMedia('(prefers-color-scheme:light)');
let P=[],C=[],F=[],T=[],K=[],edK=null,kc=0,met={m:'',w:''},tx=null,mf='',fx=null,S={...S0},v=0,ym=day().slice(0,7),f='',lim=60,ed=null,edC=null,pick='',color=0,icon='tag',dt=false,am='',undo,tt,sel='',busy=false,ready=false,chain=Promise.resolve();
const calm=()=>!S.mo||red.matches,money=c=>(c/100).toLocaleString('it-IT',{style:'currency',currency:S.cur,useGrouping:'always'}),eur=c=>S.hide?'••••':money(c);

// Dati: nel browser del telefono, oppure nel file del programma per PC.
const pk=location.hostname==='127.0.0.1'&&/^#[0-9a-f]{32}$/.test(location.hash)&&location.hash.slice(1),api=(p,o)=>fetch('/api/'+p,{...o,headers:{'X-Key':pk}});
const store=pk?{async get(){const r=await api('data');if(!r.ok)throw r;return r.text()},async set(s){const r=await api('data',{method:'PUT',body:s});if(!r.ok)throw r}}:{async get(){return localStorage.getItem(KEY)},async set(s){localStorage.setItem(KEY,s);navigator.storage?.persist?.()}};
const list=o=>Object.entries(o&&typeof o==='object'?o:{}).filter(([,b])=>b&&typeof b==='object').map(([id,b])=>({...b,id})),byN=a=>a.sort((x,y)=>x.n.localeCompare(y.n,'it'));
function parse(s){const d=JSON.parse(s);if(!d||!d.pagamenti||typeof d.pagamenti!=='object'||!d.categorie||typeof d.categorie!=='object')throw Error();const x=d.impostazioni?.app||{};
 return{P:list(d.pagamenti).filter(p=>typeof p.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(p.t)&&Number.isFinite(p.a)&&p.a>0),
  C:byN(list(d.categorie).filter(c=>typeof c.n==='string'&&c.n).map((c,i)=>({...c,k:Array.isArray(c.k)?c.k.filter(k=>typeof k==='string'):[],h:Number.isInteger(c.h)&&c.h>=0?c.h%COL.length:i%COL.length,i:Object.hasOwn(IC,c.i||'')?c.i:IDEAS.find(q=>norm(q[0])===norm(c.n))?.[2]||'tag'}))),
  F:list(d.fisse).filter(x=>typeof x.d==='string'&&Number.isFinite(x.a)&&x.a>0&&x.g>=1&&x.g<=31&&/^\d{4}-\d\d$/.test(x.u)).map(x=>({...x,e:EV[x.e]?x.e:1})),
  T:list(d.tesoro).filter(x=>Number.isFinite(x.a)&&x.a&&/^\d{4}-\d\d-\d\d$/.test(x.t)).map(x=>({...x,d:typeof x.d==='string'?x.d:''})),
  K:list(d.carte).filter(x=>typeof x.n==='string'&&x.n).map((x,i)=>({...x,h:Number.isInteger(x.h)&&x.h>=0?x.h%COL.length:i%COL.length,b:Number.isFinite(x.b)?x.b:null,o:Number.isFinite(x.o)?x.o:i})).sort((a,b)=>a.o-b.o),
  S:{th:THEMES[x.th]?x.th:S0.th,md:['dark','light','auto'].includes(x.md)?x.md:S0.md,mo:x.mo!==false,hide:x.hide===true,bud:Number.isFinite(x.bud)&&x.bud>0?x.bud:0,cur:CUR.includes(x.cur)?x.cur:'EUR',siri:x.siri===true,m:x.m==='c'?'c':'k',w:typeof x.w==='string'?x.w:'',gn:typeof x.gn==='string'?x.gn.slice(0,40):'',ga:Number.isFinite(x.ga)&&x.ga>0?x.ga:0,cnt:x.cnt&&typeof x.cnt==='object'?Object.fromEntries(Object.entries(x.cnt).filter(([,n])=>Number.isInteger(n)&&n>0)):{}}}}
const dump=n=>{const o=a=>Object.fromEntries(a.map(({id,...b})=>[id,b]));return JSON.stringify({pagamenti:o(n.P),categorie:o(n.C),fisse:o(n.F),tesoro:o(n.T),carte:o(n.K),impostazioni:{app:n.S}})};
async function load(){let s;try{s=await store.get()}catch{return toast(pk?'Il programma si è chiuso: riaprilo dal desktop.':'Questo browser non permette di salvare i dati.')}
 if(s)try{({P,C,F,T,K,S}=parse(s))}catch{if(pk)return toast('Dati non leggibili: non modifico nulla.');try{localStorage.setItem(KEY+'.rotto',s)}catch{return}toast('Dati non leggibili: ne ho messa da parte una copia.')}ready=true}
// Una modifica alla volta: prima salva, poi mostra. Se il salvataggio fallisce non cambia nulla.
const commit=fn=>chain=chain.then(async()=>{if(!ready){toast('Dati non disponibili, non posso salvare.');return false}const n={P:[...P],C:[...C],F:[...F],T:[...T],K:[...K],S:{...S}};fn(n);byN(n.C);try{await store.set(dump(n))}catch{toast('Non sono riuscito a salvare. Riprova.');return false}({P,C,F,T,K,S}=n);look();draw();return true});

// Spese fisse: g = giorno, u = ultimo mese già registrato. Ogni mese si registra una volta sola.
const onDay=(m,g)=>m+'-'+p2(Math.min(g,new Date(+m.slice(0,4),+m.slice(5),0).getDate()));
function due(n){const now=day();let k=0;n.F=n.F.map(x=>{
  // Un pagamento fisso con data futura non è ancora uscito: diventa la prossima scadenza.
  const fut=n.P.filter(p=>p.r===x.id&&p.t>now&&p.a===x.a&&p.d===x.d).sort((a,b)=>a.t.localeCompare(b.t));if(fut.length){n.P=n.P.filter(p=>!fut.includes(p));x={...x,g:+fut[0].t.slice(8),u:addM(fut[0].t.slice(0,7),-x.e)};n.ch=1}
  let u=x.u;for(let m=addM(u,x.e);m<=now.slice(0,7);m=addM(m,x.e)){const t=onDay(m,x.g);if(t>now)break;u=m;if(n.P.some(p=>p.r===x.id&&p.t.startsWith(m)))continue;n.P.push({id:x.id+'_'+m,a:x.a,d:x.d,t,c:x.c||'',s:x.s,n:Date.now()+k++,r:x.id,...(x.m?{m:x.m,w:x.w}:{})})}
  if(u!==x.u)n.ch=1;return u===x.u?x:{...x,u}});return k}
async function tick(){if(!ready)return;const z={P:[...P],F};due(z);if(!z.ch)return;let k=0;if(await commit(n=>{k=due(n)})&&k)toast(k===1?'Registrata 1 spesa fissa':`Registrate ${k} spese fisse`)}
const nextDay=x=>onDay(addM(x.u,x.e),x.g);
const when=x=>x?'prossima il '+new Date(nextDay(x)+'T12:00').toLocaleDateString('it-IT',{day:'numeric',month:'long',year:nextDay(x).slice(0,4)===day().slice(0,4)?undefined:'numeric'}):'';
// Chiave del metodo: 'k:<carta>', 'k:' carta generica, 'c' contanti, 't' Tesoretto, '' non indicato.
const card=i=>K.find(x=>x.id===i),mk=p=>p.m==='k'?'k:'+(card(p.w)?p.w:''):ME[p.m]?p.m:'',mn=x=>card(x.slice(2))?.n||ME[x[0]]?.[0]||'',mc=x=>card(x.slice(2))?COL[card(x.slice(2)).h]:ME[x[0]]?.[2]||NO,mi=x=>ME[x[0]]?.[1]||'q';
// Saldo di una carta: quello scritto a mano, più e meno i pagamenti aggiunti dopo.
const cbal=x=>x.b==null?null:P.reduce((s,p)=>s+(p.m==='k'&&p.w===x.id&&(p.n||0)>(x.bn||0)&&p.t<=day()?p.s==='e'?p.a:-p.a:0),x.b);
// Tesoretto: soldi messi e presi a mano, più i pagamenti fatti con quei contanti.
const bal=skip=>T.reduce((s,x)=>s+(x.id===skip?0:x.a),0)+P.reduce((s,p)=>s+(p.m!=='t'||p.id===skip?0:p.s==='e'?p.a:-p.a),0);
function look(){root.dataset.t=S.th;const l=S.md==='light'||S.md==='auto'&&day0.matches;root.classList.toggle('light',l);root.classList.toggle('calm',calm());document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).backgroundColor}
function auto(d){const n=norm(d);let b='',l=0;for(const c of C)for(const k of c.k){const w=norm(k);if(w.length>2&&w.length>l&&n.includes(w)){b=c.id;l=w.length}}return b}
const cat=i=>C.find(c=>c.id===i),catOf=p=>p.c&&cat(p.c)?p.c:auto(p.d),name=i=>cat(i)?.n||'Da classificare',hue=i=>cat(i)?COL[cat(i).h]:NO,ic=(n,c)=>`<span class="ic" style="--c:${c}">${svg(n)}</span>`,badge=i=>ic(cat(i)?.i||'q',hue(i));
const month=(m=ym)=>P.filter(p=>p.t.startsWith(m)).map(p=>({...p,k:catOf(p)})),sum=a=>a.reduce((s,p)=>s+p.a,0),spent=m=>sum(month(m).filter(p=>p.s!=='e')),newest=a=>a.sort((a,b)=>b.t.localeCompare(a.t)||(b.n||0)-(a.n||0));

function odo(t,s){t.setAttribute('aria-label',S.hide?'Importo nascosto':s);const sh=s.replace(/\d/g,'0');
 if(sh!==t.sh){t.sh=sh;t.innerHTML=[...s].map((c,k)=>/\d/.test(c)?`<span class="d" style="--k:${k};--n:0"><i>${[0,1,2,3,4,5,6,7,8,9].join('\n')}</i></span>`:`<span>${esc(c)}</span>`).join('');t.style.fontSize=s.length>11?'clamp(30px,10vw,46px)':'';t.offsetWidth}
 [...s].forEach((c,k)=>/\d/.test(c)&&t.children[k].style.setProperty('--n',c))}
function draw(){
 document.querySelectorAll('nav [data-v]').forEach(b=>{const on=+b.dataset.v===(v>3?3:v);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});for(let i=0;i<6;i++)$('v'+i).hidden=i!==v;
 const nv=document.querySelector('nav');nv.style.setProperty('--s',[0,1,3,4,4,4][v]);nv.style.setProperty('--s1',Math.min(v,3));
 [home,moves,tesoro,sets,cats,cards][v]();
}
function home(){
 const now=day(),dim=new Date(+ym.slice(0,4),+ym.slice(5),0).getDate(),M=month(),out=M.filter(p=>p.s!=='e'),tot=sum(out),inc=sum(M)-tot,pv=addM(ym,-1),cur=now.startsWith(ym);
 $('mname').textContent=cap(mdate(ym).toLocaleDateString('it-IT',{month:'long',year:'numeric'}));
 odo($('tot'),eur(tot));$('inc').textContent=eur(inc);$('sal').textContent=eur(inc-tot);$('eye').innerHTML=svg(S.hide?'off':'eye');
 const dl=cur?now.slice(8):'31',pt=sum(month(pv).filter(p=>p.s!=='e'&&p.t.slice(8)<=dl)),df=tot-pt,pm=mdate(pv).toLocaleDateString('it-IT',{month:'long'});
 $('cmp').textContent=pt&&tot?`${eur(Math.abs(df))} in ${df>0?'più':'meno'} rispetto a ${pm}${cur?', stesso periodo':''}`:'';
 $('bud').hidden=!S.bud;if(S.bud){$('bud').querySelector('u').style.transform=`scaleX(${Math.min(1,tot/S.bud)})`;$('bud').lastChild.textContent=tot>S.bud?`Hai superato il budget di ${eur(tot-S.bud)}`:`Ti restano ${eur(S.bud-tot)} su ${eur(S.bud)}${cur?`, ${eur(Math.floor((S.bud-tot)/(dim-+now.slice(8)+1)))} al giorno`:''}`}
 $('voice').hidden=pk||!S.siri;curve(out);
 const B=[-5,-4,-3,-2,-1,0].map(n=>addM(now.slice(0,7)<ym?ym:addM(ym,Math.min(5,(+now.slice(0,4)-ym.slice(0,4))*12+(+now.slice(5,7)-ym.slice(5)))),n)),V=B.map(spent),mx=Math.max(...V,1),nz=V.filter(Boolean);
 $('avg').textContent=nz.length?'Media '+eur(Math.round(sum(nz.map(a=>({a})))/nz.length)):'';
 $('bars').innerHTML=B.map((m,i)=>`<button data-m="${m}" aria-pressed="${m===ym}" aria-label="${mdate(m).toLocaleDateString('it-IT',{month:'long'})}: ${eur(V[i])}" style="--i:${i};--h:${V[i]/mx*100}"><i></i><span>${mdate(m).toLocaleDateString('it-IT',{month:'short'})}</span></button>`).join('');
 const g={};for(const p of out)g[p.k]=(g[p.k]||0)+p.a;const G=Object.entries(g).sort((a,b)=>b[1]-a[1]);donut(G,tot);
 $('cats').innerHTML=G.map(([k,a],i)=>`<button data-f="${esc(k||'-')}" style="--i:${i};--c:${hue(k)}">${badge(k)}<strong>${esc(name(k))}</strong><b>${eur(a)}</b><i><u style="width:${a/G[0][1]*100}%"></u></i></button>`).join('');
 fixed();tcard();kcard();freq();methods(out,tot);brief(out,tot,dim,cur);
 $('recent').innerHTML=newest(M).slice(0,4).map((p,i)=>row(p,i,1)).join('')||`<div class="empty"><h2>Iniziamo</h2><p>Aggiungi il primo pagamento di questo mese.</p><button class="go" data-new>Aggiungi pagamento</button>${C.length?'':'<button class="big" data-base>Crea le categorie base</button>'}</div>`;$('all').hidden=!M.length;
}
function tcard(){const b=bal(),g=S.ga;$('tb').textContent=eur(b);$('tg').textContent=g?`${Math.max(0,Math.min(100,Math.floor(b/g*100)))}% di ${S.gn||'obiettivo'}`:b?'Contanti messi via':'Metti via i tuoi contanti';$('tcard').querySelector('u').style.transform=`scaleX(${g?Math.max(0,Math.min(1,b/g)):0})`;$('tcard').querySelector('.pg').hidden=!g}
let FR=[];
function freq(){const lo=addM(day().slice(0,7),-3),g={};for(const p of P)if(!p.r&&p.t>=lo){const k=norm(p.d)+p.a+p.s+mk(p);(g[k]||={p,n:0}).n++;if(p.t>=g[k].p.t)g[k].p=p}
 FR=Object.values(g).filter(x=>x.n>1).sort((a,b)=>b.n-a.n).slice(0,6).map(x=>x.p);$('fre').hidden=!FR.length;$('frl').innerHTML=FR.map((p,i)=>`<button data-i="${i}" aria-label="Aggiungi ${esc(p.d)} ${eur(p.a)}">${badge(catOf(p))}<span>${esc(p.d)}<b>${p.s==='e'?'+':''}${eur(p.a)}</b></span></button>`).join('')}
const face2=x=>{const b=cbal(x),m=-P.reduce((s,p)=>s+(mk(p)==='k:'+x.id&&p.t.startsWith(ym)?p.s==='e'?p.a:-p.a:0),0);return `<span class="cn">${esc(x.n)}</span><i></i><span class="cb"><small>${b==null?m<0?'Entrati nel mese':'Spesi nel mese':'Saldo'}</small><b class="${b<0?'neg':''}">${eur(b==null?Math.abs(m):b)}</b></span>`};
function kcard(){$('kcard').hidden=!K.length;$('kl').innerHTML=K.map((x,i)=>`<button class="cc" data-m="k:${esc(x.id)}" style="--c:${COL[x.h]};--i:${i}">${face2(x)}</button>`).join('')}
function cards(){
 $('cal').innerHTML=K.map((x,i)=>`<button class="cc" data-k="${esc(x.id)}" style="--c:${COL[x.h]};--i:${i}" aria-label="Modifica ${esc(x.n)}">${face2(x)}</button>`).join('')+`<button class="cc nw" data-k="" style="--i:${K.length}">${svg('plus')}Nuova carta</button>`;
 const I=KI.filter(([n])=>!K.some(x=>norm(x.n)===norm(n)));$('kid').innerHTML=I.length?`<p class="soft">Tocca per aggiungerle</p><div class="chips" style="flex-wrap:wrap">${I.map(([n])=>`<button data-n="${n}">${n}</button>`).join('')}</div>`:'';
}
function methods(out,tot){const g={};for(const p of out){const x=mk(p);g[x]=(g[x]||0)+p.a}const no=g['']||0;delete g[''];const L=Object.entries(g).sort((a,b)=>b[1]-a[1]);$('mcard').hidden=!L.length;
 $('mbar').innerHTML=[...L,...(no?[['',no]]:[])].map(([x,a])=>`<i style="flex:${a};background:${x?mc(x):'var(--line)'}"></i>`).join('');
 $('ml').innerHTML=L.map(([x,a])=>`<button data-m="${esc(x)}">${ic(mi(x),mc(x))}<span>${esc(mn(x))}<b>${eur(a)}</b></span></button>`).join('')+(no?`<p class="soft">Senza metodo: ${eur(no)}</p>`:'')}
function brief(out,tot,dim,cur){const now=day(),n=cur?+now.slice(8):dim,big=[...out].sort((a,b)=>b.a-a.a)[0],free=n-new Set(out.filter(p=>+p.t.slice(8)<=n).map(p=>p.t)).size;$('bcard').hidden=!out.length||now.slice(0,7)<ym;if(!out.length)return;
 const v=out.filter(p=>!p.r),fut=sum(F.filter(x=>x.s!=='e'&&nextDay(x).startsWith(ym))),est=Math.round(sum(v)/n*dim+tot-sum(v)+fut),X=[['Media al giorno',eur(Math.round(tot/n))],cur&&n>4?['Stima a fine mese',eur(est)]:0,['Spesa più alta',eur(big.a),big.d],['Giorni senza spese',free]];
 $('bl').innerHTML=X.filter(Boolean).map(([a,b,c])=>`<div><small>${a}</small><b>${b}</b>${c?`<small>${esc(c)}</small>`:''}</div>`).join('')}
function tesoro(){
 const b=bal(),g=S.ga,m=day().slice(0,7),L=newest([...T.map(x=>({...x,own:1})),...P.filter(p=>p.m==='t').map(p=>({...p,a:p.s==='e'?p.a:-p.a}))]),lv=b<=0?0:Math.max(.08,Math.min(1,g?b/g:.92*(1-Math.exp(-b/60000))));
 odo($('tt'),eur(b));$('tt').classList.toggle('neg',b<0);$('lv').style.transform=`translateY(${190-lv*142}px)`;
 $('tgo').innerHTML=g?`<span><b>${esc(S.gn||'Obiettivo')}</b>${b>=g?'Ce l’hai fatta':`Mancano ${eur(g-b)} su ${eur(g)}`}</span><b>${Math.max(0,Math.min(100,Math.floor(b/g*100)))}%</b>`:'<span><b>Scegli un obiettivo</b>Per esempio vacanza o telefono nuovo</span>'+svg('right');
 const inn=sum(L.filter(x=>x.a>0&&x.t.startsWith(m))),ou=-sum(L.filter(x=>x.a<0&&x.t.startsWith(m)))||0;$('tm').innerHTML=`<div><small>Messi questo mese</small><b>${eur(inn)}</b></div><div><small>Presi questo mese</small><b>${eur(ou)}</b></div>`;
 $('tl').innerHTML=L.slice(0,lim).map((x,i)=>`<button class="r" style="--i:${i}" data-${x.own?'t':'p'}="${esc(x.id)}">${x.own?ic(x.a>0?'down':'up',x.a>0?'#ffc93c':NO):badge(catOf(x))}<span><strong>${esc(x.d||(x.a>0?'Messi via':'Presi'))}</strong><small>${x.own?'':'Pagamento · '}${x.t===day()?'Oggi':new Date(x.t+'T12:00').toLocaleDateString('it-IT',{day:'numeric',month:'short',year:x.t.slice(0,4)===m.slice(0,4)?undefined:'numeric'})}</small></span><b class="${x.a>0?'in':''}">${x.a>0?'+':'−'}${eur(Math.abs(x.a))}</b></button>`).join('')+(L.length>lim?'<button class="big" id="tmore">Mostra altri</button>':'')||'<div class="empty"><p>Quando metti via dei contanti tocca <b>Metti</b>: qui vedrai tutti i movimenti.</p></div>';
}
function fixed(){
 const now=day(),m=now.slice(0,7),U=F.filter(x=>x.s!=='e'),left=U.filter(x=>nextDay(x).startsWith(m)),done=U.filter(x=>x.u===m),L=[...F].sort((a,b)=>nextDay(a).localeCompare(nextDay(b)));
 $('fxs').textContent=U.length?`${eur(Math.round(U.reduce((s,x)=>s+x.a/x.e,0)))} al mese`:'';
 $('fx').innerHTML=L.length?(U.length?`<div class="fp"><div><u style="transform:scaleX(${left.length+done.length?done.length/(left.length+done.length):1})"></u></div><p>${left.length?`Ancora da uscire questo mese: <b>${eur(sum(left))}</b>`:done.length?'Questo mese sono uscite tutte':'Questo mese non esce altro'}</p></div>`:'')+L.map((x,i)=>{const t=nextDay(x),g=Math.round((new Date(t+'T12:00')-new Date(now+'T12:00'))/864e5),k=x.c&&cat(x.c)?x.c:auto(x.d);
  return `<button class="r" data-fx="${esc(x.id)}">${badge(k)}<span><strong>${esc(x.d)}</strong><small>${cap(EV[x.e])}, ${new Date(t+'T12:00').toLocaleDateString('it-IT',{day:'numeric',month:'short'})} · ${g<=0?'oggi':g===1?'domani':`tra ${g} giorni`}</small></span><b class="${x.s==='e'?'in':''}">${x.s==='e'?'+':'−'}${eur(x.a)}</b></button>`}).join('')+'<button class="big" data-nfx>Aggiungi spesa fissa</button>':'<p class="soft">Affitto, abbonamenti, rate: scrivile una volta e si registrano da sole.</p><button class="big" data-nfx>Aggiungi spesa fissa</button>';
}
let pts=[],lab=()=>'';
function curve(out){
 const el=$('curve'),W=el.clientWidth,H=170;$('tip').textContent='';pts=[];if(!W)return;
 const y=mdate(ym).getFullYear(),mo=mdate(ym).getMonth(),N=new Date(y,mo+1,0).getDate(),now=day(),L=now.startsWith(ym)?Math.max(+now.slice(8),...out.map(p=>+p.t.slice(8)),1):N,cum=(a,n)=>{const d=Array(n+1).fill(0);for(const p of a){const i=+p.t.slice(8);if(i<=n)d[i]+=p.a}for(let i=1;i<=n;i++)d[i]+=d[i-1];return d};
 const A=cum(out,L),B=cum(month(addM(ym,-1)).filter(p=>p.s!=='e'),N),mx=Math.max(A[L],B[N],S.bud&&A[L]>S.bud*.4?S.bud:0,1)*1.1,X=i=>6+i/N*(W-12),Y=a=>H-26-a/mx*(H-40);
 if(!A[L]&&!B[N]){el.innerHTML='<div class="empty"><p>Qui vedrai crescere la spesa giorno per giorno.</p></div>';return}
 const path=D=>D.reduce((s,a,i)=>i?s+`C${X(i-.5)} ${Y(D[i-1])} ${X(i-.5)} ${Y(a)} ${X(i)} ${Y(a)}`:`M${X(0)} ${Y(a)}`,''),d=path(A);
 pts=A.map((a,i)=>[X(i),Y(a),a]);lab=i=>`${Math.max(1,i)} ${mdate(ym).toLocaleDateString('it-IT',{month:'short'})} · ${eur(pts[i][2])}`;
 el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Spesa cumulata del mese"><defs><linearGradient id="lg"><stop stop-color="var(--a)"/><stop offset="1" stop-color="var(--b)"/></linearGradient><linearGradient id="ag" x2="0" y2="1"><stop stop-color="var(--b)" stop-opacity=".38"/><stop offset="1" stop-color="var(--a)" stop-opacity="0"/></linearGradient></defs>
 ${B[N]?`<path class="pv" d="${path(B)}"/>`:''}${S.bud&&S.bud<mx?`<line class="bl" x1="6" x2="${W-6}" y1="${Y(S.bud)}" y2="${Y(S.bud)}"/><text x="6" y="${Y(S.bud)-6}">Budget</text>`:''}
 <path class="ar" d="${d}L${X(L)} ${H-26}L${X(0)} ${H-26}Z"/><path class="l" pathLength="1" d="${d}"/><circle class="pu" cx="${X(L)}" cy="${Y(A[L])}" r="6"/><circle class="dt" cx="${X(L)}" cy="${Y(A[L])}" r="6"/>
 <text x="6" y="${H-4}">1</text><text x="${X(N/2)}" y="${H-4}" text-anchor="middle">${Math.round(N/2)}</text><text x="${W-6}" y="${H-4}" text-anchor="end">${N}</text></svg>`;
 $('tip').textContent=B[N]?'Tratteggio: mese scorso':'';
}
function donut(G,tot){
 const el=$('donut');sel='';if(!G.length){el.innerHTML='<div class="empty" style="position:static;max-width:none"><p>Le categorie compaiono con la prima spesa.</p></div>';return}
 const R=42,L=2*Math.PI*R,gap=G.length>1?1.8:0;let o=0;const A=G.map(([k,a])=>{const l=a/tot*L,s=[Math.max(.6,l-gap),-o,k,a];o+=l;return s});
 el.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">${A.map((s,i)=>`<circle data-s="${i}" cx="50" cy="50" r="${R}" stroke="${hue(s[2])}" stroke-dasharray="0 ${L}" stroke-dashoffset="0"/>`).join('')}</svg><div></div>`;
 const c=[...el.querySelectorAll('circle')],mid=i=>el.lastChild.innerHTML=`<b>${Math.round(A[i][3]/tot*100)}%</b>${esc(name(A[i][2]))}`;mid(0);el.getBoundingClientRect();c.forEach((x,i)=>{x.style.strokeDasharray=A[i][0]+' '+L;x.style.strokeDashoffset=A[i][1]});
 el.onclick=e=>{const i=e.target.dataset?.s;sel=i==null||sel===i?'':i;c.forEach((x,j)=>{x.classList.toggle('on',sel!==''&&j===+sel);x.classList.toggle('off',sel!==''&&j!==+sel)});mid(+sel||0)};
}
const row=(p,i,d)=>`<div class="rw" style="--i:${i}"><span>${svg('bin')}</span><button class="r" data-p="${esc(p.id)}">${badge(p.k)}<span><strong>${esc(p.d)}</strong><small>${p.r?'Fissa · ':''}${esc(name(p.k))}${mk(p)?' · '+esc(mn(mk(p))):''}${d?' · '+new Date(p.t+'T12:00').toLocaleDateString('it-IT',{day:'numeric',month:'short'}):''}</small></span><b class="${p.s==='e'?'in':''}">${p.s==='e'?'+':'−'}${eur(p.a)}</b></button></div>`;
function moves(){
 if(f&&f!=='-'&&!cat(f))f='';if(!P.some(p=>p.m))mf='';$('mfl').hidden=!P.some(p=>p.m);{const U=[...K.map(x=>'k:'+x.id),...(P.some(p=>mk(p)==='k:')?['k:']:[]),'c','t'];if(mf&&!U.includes(mf))mf='';const x=$('mfl').scrollLeft;$('mfl').innerHTML=['',...U].map(k=>`<button data-mf="${esc(k)}" aria-pressed="${mf===k}">${k?svg(mi(k))+esc(mn(k)):'Ogni metodo'}</button>`).join('');$('mfl').scrollLeft=x}const q=norm($('q').value).trim();
 $('flt').innerHTML=[['','Tutte'],...C.map(c=>[c.id,c.n]),['-','Da classificare']].map(([i,n])=>`<button data-f="${esc(i)}" aria-pressed="${f===i}">${esc(n)}</button>`).join('');
 const L=newest((q?P.map(p=>({...p,k:catOf(p)})):month()).filter(p=>(!f||(p.k||'-')===f)&&(!mf||mk(p)===mf)&&(!q||norm(p.d).includes(q)))),T={};for(const p of L)if(p.s!=='e')T[p.t]=(T[p.t]||0)+p.a;
 let d='',h=`<h3><span>${q?'In tutti i mesi':cap(mdate(ym).toLocaleDateString('it-IT',{month:'long',year:'numeric'}))}</span><b>${L.length?`${L.length} ${L.length===1?'movimento':'movimenti'}, ${eur(sum(L.filter(p=>p.s!=='e')))} spesi`:''}</b></h3>`;
 L.slice(0,lim).forEach((p,i)=>{if(p.t!==d){d=p.t;h+=`<h3><span>${d===day()?'Oggi':cap(new Date(d+'T12:00').toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'}))}</span><b>${T[d]?'−'+eur(T[d]):''}</b></h3>`}h+=row(p,i)});
 $('list').innerHTML=h+(L.length?L.length>lim?'<button id="more" class="big">Mostra altri</button>':'':`<div class="empty"><h2>${f||q||mf?'Nessun risultato':'Ancora niente'}</h2><p>${f||q||mf?'Prova a cambiare ricerca o filtri.':'In questo mese non hai registrato pagamenti.'}</p></div>`);
}
function cats(){
 $('cl').innerHTML=C.map((c,i)=>`<button data-c="${esc(c.id)}" style="--i:${i}">${badge(c.id)}<span><strong>${esc(c.n)}</strong><small>${esc(c.k.join(', ')||'Nessuna parola chiave')}</small></span></button>`).join('')+`<button class="nw" data-c="" style="--i:${C.length}">${svg('plus')}Nuova</button>`;
 const I=IDEAS.map((x,i)=>[x[0],i]).filter(([n])=>!C.some(c=>norm(c.n)===norm(n)));
 $('ideas').innerHTML=I.length?`<p class="soft">Idee pronte: tocca per aggiungerle</p>${C.length?'':'<button class="go" data-base style="width:100%;margin-bottom:14px">Crea le categorie base</button>'}<div class="chips" style="flex-wrap:wrap">${I.map(([n,i])=>`<button data-i="${i}">${n}</button>`).join('')}</div>`:'';
}
function sets(){
 const w=(t,i,c,n,s,x)=>`<${t} class="w">${ic(i,c)}<span>${n}${s?`<small>${s}</small>`:''}</span>${x}</${t}>`,b=(id,i,c,n,s)=>`<button class="w" id="${id}">${ic(i,c)}<span>${n}${s?`<small>${s}</small>`:''}</span></button>`;
 $('set').innerHTML=`<div class="g" style="margin-top:18px">${b('gokar','card','#4f8dff','Carte e conti',K.length?esc(K.map(x=>x.n).join(', ')):'Revolut, Postepay, banca')}${b('gocat','grid','#ff8a4c','Categorie',`${C.length} ${C.length===1?'categoria':'categorie'}, con parole chiave`)}</div><h2>Aspetto</h2><div class="g"><div id="th">${Object.entries(THEMES).map(([k,n])=>`<button data-th="${k}" data-t="${k}" aria-pressed="${S.th===k}"><i></i>${n}</button>`).join('')}</div><div class="md">${[['dark','Scuro'],['light','Chiaro'],['auto','Auto']].map(([k,n])=>`<button data-md="${k}" aria-pressed="${S.md===k}">${n}</button>`).join('')}</div>${w('label','wand','#a67cff','Animazioni','','<input type="checkbox" class="sw" id="smo">')}</div>
 <h2>Soldi</h2><div class="g">${w('label','goal','#ff6b6b','Budget mensile','Vuoto per non usarlo','<input id="sbu" inputmode="decimal" placeholder="Nessuno" autocomplete="off">')}${w('label','coin','#ffc93c','Valuta','Cambia solo il simbolo',`<select id="scu">${CUR.map(c=>`<option>${c}</option>`).join('')}</select>`)}${w('label','off','#4f8dff','Nascondi importi','','<input type="checkbox" class="sw" id="shi">')}</div>
 <h2>Dati</h2><div class="g">${b('exp','save','#2ed3b7','Salva una copia','Tienila al sicuro ogni tanto')}${b('imp','load','#35c5f0','Importa una copia','Anche da telefono a PC e viceversa')}${b('csv','list','#6fd35b','Esporta per Excel','File CSV con tutti i pagamenti')}${b('wipe','bin','#ff6b6b','Elimina tutti i pagamenti','Categorie, fisse e Tesoretto restano')}</div>
 ${pk?'':`<h2>App</h2><div class="g">${b('siri','mic','#ff5fa2','Aggiungi con Siri',S.siri?'Attivo':'Si prepara una volta sola')}${b('upd','rep','#a67cff','Aggiorna',`Versione ${VER}. Si aggiorna anche da sola quando la apri`)}</div>`}
 <p class="soft" style="text-align:center;margin-top:22px">Pagamenti ${VER} · ${P.length} ${P.length===1?'pagamento':'pagamenti'}, solo su questo ${pk?'PC':'dispositivo'}</p>`;
 $('smo').checked=S.mo;$('shi').checked=S.hide;$('scu').value=S.cur;$('sbu').value=S.bud?dec(S.bud):'';
}
const dec=c=>(c/100).toFixed(2).replace('.',',').replace(',00','');
function cents(s){s=s.replace(/[€$£\s]/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return /^\d+(\.\d{0,2})?$/.test(s)?Math.round(+s*100):0}
function toast(m,u){$('toast').firstChild.textContent=m;undo=u;$('toast').lastChild.hidden=!u;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),5000)}
$('toast').lastChild.onclick=()=>{$('toast').classList.remove('on');undo?.()};
function close(d){if(calm())return d.close();d.classList.add('out');setTimeout(()=>{d.classList.remove('out');d.close()},230)}
for(const d of[$('pd'),$('cd'),$('sd'),$('gd'),$('nd'),$('kd')]){d.addEventListener('cancel',e=>{e.preventDefault();close(d)});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))close(d)})}
function fail(e,i,m){$(e).textContent=m;const x=$(i);x.classList.remove('shake');x.offsetWidth;x.classList.add('shake');if(i!=='amt')x.focus()}

function amt(n){const [i,d]=am.split(','),s=(i||'0').replace(/\B(?=(\d{3})+$)/g,'.')+(d!=null?','+d:'');$('amt').className=(am?'':'z')+(s.length>8?' s':'');$('amt').innerHTML=[...s].map((c,j)=>n&&j===s.length-1?`<i>${c}</i>`:c).join('')+`<small>${esc(money(0).replace(/[\d,.\s]/g,''))}</small>`}
function key(k){$('pe').textContent='';const o=am;if(k==='<')am=am.slice(0,-1);else if(k===','){if(!am.includes(','))am=(am||'0')+','}else if(am.includes(',')?am.split(',')[1].length<2:am.length<7)am=am==='0'?k:am+k;amt(am.length>o.length)}
$('pad').innerHTML=[...'123456789,0<'].map(k=>`<button type="button" data-n="${k}" aria-label="${k==='<'?'Cancella':k===','?'Virgola':k}">${k==='<'?svg('back'):k}</button>`).join('');
$('pad').onclick=e=>{const b=e.target.closest('[data-n]');if(b)key(b.dataset.n)};
$('pd').addEventListener('keydown',e=>{if(/INPUT/.test(e.target.tagName)&&e.target.type!=='radio')return;const k=e.key==='.'?',':e.key==='Backspace'?'<':e.key;if(/^[\d,<]$/.test(k)){e.preventDefault();key(k)}});
$('desc').onfocus=()=>{if(matchMedia('(pointer:coarse)').matches)$('pf').classList.add('ty')};$('desc').onblur=()=>setTimeout(()=>$('pf').classList.remove('ty'),120);
function picks(){
 const d=$('desc').value.trim(),a=auto(d),x=$('pick').scrollLeft;
 $('pick').innerHTML=[['',a?name(a):'Automatica'],...C.map(c=>[c.id,c.n])].map(([i,n],j)=>`<button type="button" data-k="${esc(i)}" aria-pressed="${pick===i}" style="--c:${j?hue(i):a?hue(a):NO}">${j?badge(i):ic(a?cat(a).i:'wand',a?hue(a):NO)}<span>${j||!a?esc(n):'Auto: '+esc(n)}</span></button>`).join('');$('pick').scrollLeft=x;
 const on=pick&&d&&a!==pick;$('remw').hidden=!on;if(!on)$('rem').checked=false;$('remt').textContent=on?`Metti sempre “${d}” in ${name(pick)}`:'';
}
// Legge frasi come "12 euro e 50 pizza", "benzina 40", "ho ricevuto cento euro da Marco", "ieri 9,90 Netflix".
const NUM=(()=>{const u=['','uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove'],t=['','','venti','trenta','quaranta','cinquanta','sessanta','settanta','ottanta','novanta'],m={mille:1000};
 const w=n=>n<20?u[n]:n<100?(n%10===1||n%10===8?t[n/10|0].slice(0,-1):t[n/10|0])+u[n%10]:(n>199?u[n/100|0]:'')+'cento'+w(n%100);
 for(let i=1;i<1000;i++){m[w(i)]=i;if(i>1)m[w(i)+'mila']=i*1000;m['mille'+w(i)]=1000+i}return m})();
function phrase(raw){
 let x=' '+String(raw).replace(/[’`]/g,"'").replace(/[;!?]|[.,:](?=\s|$)/g,'').replace(/\s+/g,' ').trim()+' ',a=0,cut='',s='u',t='';
 x=x.replace(/€\s*([\d.,:]+)/g,'$1 euro ').replace(/€/g,' euro ').replace(/\beur\b/gi,'euro').replace(/\s+/g,' ');
 const num=w=>NUM[norm(w).trim()],low=()=>x.toLowerCase().replace(/[.,;:!?]+(?= )/g,'');
 x=x.replace(/ (un|uno|1)(?= euro\b)/gi,' 1').replace(/( euro (?:e )?)(\S+)(?= )/gi,(m,p,w)=>num(w)>9&&num(w)<100?p+num(w):m);
 x=x.replace(/ (\S+)(?= euro\b)/gi,(m,w)=>num(w)?' '+num(w):m).replace(/( euro (?:e )?)(\S+)(?= centesimi| $)/gi,(m,p,w)=>num(w)?p+num(w):m).replace(/ (\S+)(?= centesimi\b)/gi,(m,w)=>num(w)?' '+num(w):m);
 if(!/\d/.test(x))x=x.replace(/ (\S+)(?= )/g,(m,w)=>!a&&num(w)&&!/^(uno|sei)$/i.test(w)?(a=1,' '+num(w)):m);
 a=0;const I='(\\d{1,3}(?:\\.\\d{3})+|\\d+)';
 for(const [e,f] of[[I+'[,.:](\\d{1,2})(?!\\d)(?: ?euro)?',m=>cents(m[1])+ +m[2].padEnd(2,'0')],[I+' ?euro(?: e)? (\\d{1,2}) centesimi',m=>cents(m[1])+ +m[2]],[I+' ?euro(?: e)? (\\d{2})(?= )',m=>cents(m[1])+ +m[2]],[I+' ?euro',m=>cents(m[1])],['(\\d{1,2}) centesimi',m=>+m[1]],[I+' e (\\d{2})(?= )',m=>cents(m[1])+ +m[2]],[I,m=>cents(m[1])]]){const m=x.match(new RegExp('(?<![\\d.,])'+e,'i'));if(m){a=f(m);cut=m[0];break}}
 if(cut)x=x.replace(cut,' ');
 const d0=new Date();if(/ (l'altro ieri|altro ieri|l'altroieri) /.test(low()))t=day(new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()-2));else if(/ ieri /.test(low()))t=day(new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()-1));
 let m='',op='',w='';for(const z of[...K].sort((a,b)=>b.n.length-a.n.length)){const e=new RegExp(' (?:con (?:la |il |l\'|carta )?|col |dalla |dal |sulla |sul |da )'+z.n.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?= )','i');if(e.test(x)){x=x.replace(e,' ');m='k';w=z.id;break}}
 if(!m){const l=low(),L=/ tesoretto /;if(L.test(l)){op=/ (metti|metto|ho messo|messo|messi|aggiungi|aggiunto) /.test(l)?'in':/ (prendi|prendo|ho preso|preso|presi|togli|ho tolto|preleva|prelevato) /.test(l)?'out':'';m='t'}else if(/ (contanti|cash) /.test(l))m='c';else if(/ (con la carta|con carta|bancomat|con postepay|con la postepay|apple pay|carta di credito) /.test(l))m='k';
  x=x.replace(/ (con i soldi del|con il|col|nel|dal|del|al) tesoretto(?= )/gi,' ').replace(/ (in contanti|con i contanti|coi contanti|contanti|in cash|cash|con la carta di credito|con la carta|con carta|con il bancomat|col bancomat|bancomat|con postepay|con la postepay|con apple pay|apple pay)(?= )/gi,' ');if(op)x=x.replace(/ (metti|metto|ho messo|messo|messi|aggiunto|prendi|prendo|ho preso|preso|presi|togli|ho tolto|preleva|ho prelevato|prelevato)(?= )/gi,' ')}
 const rep=/ (ogni mese|al mese|mensili|mensile) /.test(low());
 if(/ (ho ricevuto|ricevuto|ho incassato|incassato|ho guadagnato|entrata|mi ha pagato|mi hanno pagato) /.test(low()))s='e';
 x=x.replace(/ (l'altro ieri|altro ieri|l'altroieri|ieri|oggi|ogni mese|al mese|mensili|mensile)(?= )/gi,' ').replace(/ (ho ricevuto|ricevuto|ho incassato|incassato|ho guadagnato|entrata|uscita|ho pagato|ho speso|ho comprato|ho preso|pagato|speso|aggiungi|segna|registra|nuovo pagamento|nuova spesa)(?= )/gi,' ').replace(/ euro(?= )/gi,' ').replace(/[.,;:!?]+(?= )/g,'').replace(/\s+/g,' ').trim();
 for(let o='';o!==x;){o=x;x=x.replace(/^(di|del|della|dello|dei|delle|per|da|dal|dalla|a|al|alla|in|e|il|lo|la|i|gli|le|un|una)\s+/i,'').replace(/^(l'|un'|dell'|all'|dall')/i,'').replace(/\s+(di|per|da|a|in|e|il|la|un|una)$/i,'').trim()}
 if(/^(di|per|da|a|in|e|il|la|un|una)$/i.test(x))x='';
 return{a:a>0&&a<1e9?a:0,d:x?(x[0].toUpperCase()+x.slice(1)).slice(0,120):'',s,t:t||day(),rep,m,w,op:op==='out'&&x?'':op}}
let lastV='';
async function voice(){
 let q;try{q=await navigator.clipboard.readText()}catch{return toast('Tocca Incolla quando iPhone lo chiede')}
 q=q.trim();const o=q.length<200?phrase(q):{a:0,d:''};if(!o.a&&!/\d/.test(q)&&!o.d||q.length>=200||!q)return toast('Negli appunti non c’è un pagamento dettato');
 let seen;try{seen=sessionStorage.getItem('voce')===q}catch{}seen=seen||lastV===q;
 if(o.op&&o.a&&!seen){if(o.op==='out'&&o.a>bal())return toast('Nel Tesoretto non ci sono abbastanza soldi');const z={id:uid(),a:o.op==='in'?o.a:-o.a,d:o.d,t:o.t,n:Date.now()};if(await commit(n=>n.T.push(z))){lastV=q;try{sessionStorage.setItem('voce',q)}catch{}show(2);if(z.a>0)drop();toast(`${money(o.a)} ${z.a>0?'nel':'presi dal'} Tesoretto`,()=>commit(n=>{n.T=n.T.filter(y=>y.id!==z.id)}))}return}
 if(!o.a||!o.d||o.rep||seen||o.m==='t'&&o.s==='u'&&o.a>bal()){openP();am=o.a?dec(o.a):'';amt();$('desc').value=o.d;$(o.s==='e'?'se':'su').checked=true;$('date').value=o.t;dt=true;$('rep').checked=!!o.rep;if(o.m)method(o.m,o.w||S.w);hint();picks();repl();$('pe').textContent=seen?'Questa frase l’hai già registrata. Salva solo se è un altro pagamento.':!o.a?'Non ho capito l’importo.':!o.d?'Scrivi per cosa è.':'';return}
 const p={id:uid(),a:o.a,d:o.d,t:o.t,c:'',s:o.s,n:Date.now(),m:o.m||S.m,...((o.m||S.m)==='k'?{w:(card(o.w)||card(S.w)||K[0])?.id}:{})};ym=o.t.slice(0,7);
 if(await commit(n=>n.P.push(p))){lastV=q;try{sessionStorage.setItem('voce',q)}catch{}yay();toast(`${p.s==='e'?'+':'−'}${money(p.a)} ${p.d}, ${name(catOf(p))}`,()=>commit(n=>{n.P=n.P.filter(z=>z.id!==p.id)}))}}
function openS(){$('sl').textContent=link;$('son').checked=true;$('sd').showModal();$('sd').scrollTop=0;document.activeElement?.blur()}
const link=(location.host+location.pathname).replace(/^/,'webapp://').replace(/index\.html$/,'');
function method(m,w){met={m:m||'',w:m==='k'&&card(w)?w:''};if(m==='k'&&!met.w&&K.length&&!ed&&!fx)met.w=K[0].id;
 const x=mk(met),L=[...K.map(z=>'k:'+z.id),...(!K.length||x==='k:'?['k:']:[]),'c','t'];
 $('mseg').innerHTML=L.map(z=>`<button type="button" data-m="${esc(z)}" aria-pressed="${z===x}" style="--c:${mc(z)}">${svg(mi(z))}${esc(mn(z))}</button>`).join('')+`<button type="button" data-m="+">${svg('plus')}${K.length?'':'Le tue carte'}</button>`;
 const b=$('mseg').querySelector('[aria-pressed=true]');if(b){const e=$('mseg');e.scrollLeft=b.offsetLeft-e.clientWidth/2+b.offsetWidth/2}}
// Stessa scheda, usata per mettere o prendere contanti dal Tesoretto.
function openT(x,out){openP();tx=x||{};$('pf').classList.add('tes');$('pt').textContent='Tesoretto';$('sut').textContent='Metti';$('set2').textContent='Prendi';$('desc').placeholder='Nota, se vuoi';$('pdel').hidden=!x;$(x?x.a<0?'se':'su':out?'se':'su').checked=true;if(x){$('desc').value=x.d;$('date').value=x.t;am=dec(Math.abs(x.a));amt()}hint()}
function hint(){const t=tx||met.m==='t';$('th2').hidden=!t;if(t)$('th2').textContent=`Nel Tesoretto: ${money(bal((tx?.id)||ed?.id))}`}
function openP(p,x){
 tx=null;$('pf').classList.remove('tes');$('sut').textContent='Uscita';$('set2').textContent='Entrata';$('desc').placeholder='Per cosa?';fx=x||null;ed=p||null;dt=false;pick=p&&cat(p.c)?p.c:'';$('pf').reset();$('pf').classList.remove('ty');$('pe').textContent='';$('pt').textContent=x?'Spesa fissa':p?'Modifica':'Nuovo pagamento';$('pdel').hidden=!p&&!x;$('rep').hidden=!!x;$('rev').value=(x||F.find(q=>q.id===p?.r))?.e||1;$('rep').checked=!!p&&F.some(q=>q.id===p.r);if(x){p={...x,t:nextDay(x)};pick=cat(x.c)?x.c:''}$('date').value=p?.t||day();am=p?dec(p.a):'';
 if(p){$('desc').value=p.d;$(p.s==='e'?'se':'su').checked=true}amt();picks();repl();$('pd').showModal();method(p?p.m:S.m,p?p.w:S.w);hint();$('pd').scrollTop=0;$('pick').scrollLeft=0;document.activeElement?.blur();$('pd').tabIndex=-1;$('pd').style.outline='0';$('pd').focus();
}
function repl(){const g=+$('date').value.slice(8)||+day().slice(8);$('rept').textContent=fx?'Prossima nella data scelta, poi':$('rep').checked?`Si ripete il giorno ${g}`:'Si ripete';$('rev').hidden=!fx&&!$('rep').checked}
function face(){$('prev2').innerHTML=ic(icon,COL[color]);$('cols').innerHTML=COL.map((c,i)=>`<button type="button" data-h="${i}" style="--c:${c}" aria-pressed="${i===color}" aria-label="Colore ${i+1}"></button>`).join('');$('ics').innerHTML=Object.keys(IC).map(k=>`<button type="button" data-i="${k}" style="--c:${COL[color]}" aria-pressed="${k===icon}" aria-label="Icona ${k}">${svg(k)}</button>`).join('')}
const freeCol=(n=C)=>{const i=COL.findIndex((_,i)=>!n.some(x=>x.h===i));return i<0?n.length%COL.length:i};
function openC(c){edC=c||null;$('cf').reset();$('ce').textContent='';$('ct').textContent=c?'Modifica categoria':'Nuova categoria';$('cdel').hidden=!c;$('cn').value=c?.n||'';$('ck').value=c?c.k.join(', '):'';color=c?c.h:freeCol();icon=c?.i||'tag';face();$('cd').showModal();$('cd').scrollTop=0;document.activeElement?.blur()}
function yay(){if(calm())return;const o=$('ok');o.classList.remove('on');o.offsetWidth;o.classList.add('on');setTimeout(()=>o.classList.remove('on'),1400)}
document.querySelectorAll('#ok b').forEach((b,i)=>b.style.setProperty('--r',i*45+'deg'));
const once2=fn=>async e=>{if(busy)return;busy=true;try{await fn(e)}finally{busy=false}};
const once=fn=>async e=>{e.preventDefault();if(busy||e.target.closest('dialog')?.classList.contains('out'))return;busy=true;try{await fn()}finally{busy=false}};
async function saveT(a,d,t){
 if(!t)return fail('pe','date','Scegli una data.');const out=$('se').checked,x=tx,b=bal(x.id),o={id:x.id||uid(),a:out?-a:a,d,t,n:x.n||Date.now()};
 if(out&&a>b)return fail('pe','amt',`Nel Tesoretto ci sono ${money(Math.max(0,b))}.`);
 const was=S.ga&&bal()>=S.ga;if(!await commit(n=>{n.T=[...n.T.filter(z=>z.id!==o.id),o]}))return;close($('pd'));if(v!==2)show(2);if(!out&&!x.id)drop();toast(S.ga&&!was&&bal()>=S.ga?`Obiettivo raggiunto: ${S.gn||money(S.ga)}`:x.id?'Movimento modificato':`${money(a)} ${out?'presi dal':'nel'} Tesoretto`)}
function drop(){if(calm())return;const j=$('jar');j.classList.remove('drop');j.getBoundingClientRect();j.classList.add('drop');setTimeout(()=>j.classList.remove('drop'),1700)}
$('pf').onsubmit=once(async()=>{
 const a=cents(am),d=$('desc').value.trim(),t=dt||ed||fx?$('date').value:day();
 if(!a)return fail('pe','amt','Inserisci un importo.');if(tx)return saveT(a,d,t);if(!d)return fail('pe','desc','Scrivi per cosa è il pagamento.');if(!t)return fail('pe','date','Scegli una data.');
 const rem=$('rem').checked&&pick,was=ed,s=$('se').checked?'e':'u',g=+t.slice(8),m=met.m,w=met.w,me=m?{m,w:w||undefined}:{},e=+$('rev').value,learn=n=>{if(rem)n.C=n.C.map(c=>c.id===rem?{...c,k:[...c.k,d.replace(/,/g,' ')]}:c)};
 if(m==='t'&&s==='u'&&!fx&&a>bal(ed?.id))return fail('pe','amt',`Nel Tesoretto ci sono ${money(Math.max(0,bal(ed?.id)))}. Scegli Contanti o un altro importo.`);
 if(fx){const x=fx,same=t===nextDay(x)&&e===x.e,at=same?{}:{g:t===nextDay(x)?x.g:g,u:addM(t.slice(0,7),-e)};if(await commit(n=>{learn(n);n.F=n.F.map(q=>q.id===x.id?{...q,a,d,s,...at,e,...me,c:rem?'':pick}:q);due(n)})){close($('pd'));toast('Spesa fissa aggiornata: '+when(F.find(q=>q.id===x.id)))}return}
 const old=ed&&F.find(q=>q.id===ed.r),rep=$('rep').checked,rid=rep?old?.id||uid():'',o={id:ed?.id||uid(),a,d,t,c:rem?'':pick,s,n:ed?.n||Date.now(),...me,...(rid||ed?.r?{r:rid||ed.r}:{})};
 ym=(rep?day():t).slice(0,7);if(!await commit(n=>{learn(n);if(m==='k'||m==='c'){n.S.m=m;if(w)n.S.w=w}n.P=[...n.P.filter(p=>p.id!==o.id),o];if(old&&!rep)n.F=n.F.filter(q=>q.id!==old.id);if(rep){n.F=[...n.F.filter(q=>q.id!==rid),{id:rid,a,d,s,e,...me,c:o.c,g:old&&t===ed.t?old.g:g,u:old&&t<=day()?old.u:t.slice(0,7)}];due(n)}}))return;
 close($('pd'));if(was)toast('Pagamento modificato');else{yay();toast(rep&&t>day()?'Spesa fissa salvata: '+when(F.find(q=>q.id===rid)):catOf(o)?`Aggiunto in ${name(catOf(o))}`:'Aggiunto, da classificare')}});
$('kf').onsubmit=once(async()=>{const n=$('kn').value.trim(),z=$('kb').value.trim(),neg=z[0]==='-',a=cents(z.replace(/^-/,''));
 if(!n)return fail('ke','kn','Scrivi il nome della carta.');if(K.some(x=>x.id!==edK?.id&&norm(x.n)===norm(n)))return fail('ke','kn','Hai già una carta con questo nome.');if(z&&!a&&!/^-?0+([.,]0+)?$/.test(z))return fail('ke','kb','Scrivi una cifra, per esempio 120,50.');
 const b=z?neg?-a:a:null,o={...(edK||addK(n,kc)),n,h:kc};if(b===null)o.b=null;else if(!edK||cbal(edK)!==b){o.b=b;o.bn=Date.now()}
 if(!await commit(x=>{x.K=edK?x.K.map(y=>y.id===o.id?o:y):[...x.K,o]}))return;close($('kd'));if(back){method('k',o.id);hint()}else toast(edK?'Carta modificata':'Carta aggiunta')});
$('kdel').onclick=once(async()=>{const o=card(edK?.id);if(o&&await commit(n=>{n.K=n.K.filter(x=>x.id!==o.id)})){close($('kd'));toast('Carta eliminata, i pagamenti restano',()=>commit(n=>{n.K.push(o);n.K.sort((a,b)=>a.o-b.o)}))}});
$('cf').onsubmit=once(async()=>{const n=$('cn').value.trim();
 if(!n)return fail('ce','cn','Scrivi il nome della categoria.');if(C.some(c=>c.id!==edC?.id&&c.n.toLowerCase()===n.toLowerCase()))return fail('ce','cn','Hai già una categoria con questo nome.');
 const o={id:edC?.id||uid(),n,k:[...new Set($('ck').value.split(',').map(x=>x.trim()).filter(Boolean))],h:color,i:icon};if(await commit(x=>{x.C=[...x.C.filter(c=>c.id!==o.id),o]}))close($('cd'))});
const delP=async o=>{const r=P.find(p=>p.id===o);if(r&&await commit(n=>{n.P=n.P.filter(p=>p.id!==o)})){toast(F.some(x=>x.id===r.r)?'Eliminato solo per questo mese':'Pagamento eliminato',()=>commit(n=>n.P.push(r)));return true}};
$('pdel').onclick=once(async()=>{if(tx){const x=T.find(z=>z.id===tx.id);if(x&&await commit(n=>{n.T=n.T.filter(z=>z.id!==x.id)})){close($('pd'));toast('Movimento eliminato',()=>commit(n=>n.T.push(x)))}return}if(fx){const x=fx;if(await commit(n=>{n.F=n.F.filter(q=>q.id!==x.id)})){close($('pd'));toast('Spesa fissa tolta',()=>commit(n=>n.F.push(x)))}return}if(await delP(ed?.id))close($('pd'))});
$('cdel').onclick=once(async()=>{const o=C.find(c=>c.id===edC?.id);if(o&&await commit(n=>{n.C=n.C.filter(c=>c.id!==o.id)})){close($('cd'));toast('Categoria eliminata',()=>commit(n=>n.C.push(o)))}});
$('desc').oninput=()=>{$('pe').textContent='';picks()};$('date').oninput=()=>{dt=true;repl()};
$('rep').onchange=repl;$('mseg').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const x=b.dataset.m;if(x==='+')return openK(null,1);method(x[0],x.slice(2));hint()};
// Carte e conti.
let back=0;
function openK(x,b){edK=x||null;back=b||0;$('kf').reset();$('ke').textContent='';$('kh').textContent=x?'Modifica carta':'Nuova carta';$('kdel').hidden=!x;$('kn').value=x?.n||'';const z=x&&cbal(x);$('kb').value=z==null?'':(z<0?'-':'')+dec(Math.abs(z));kc=x?x.h:freeCol(K);kface();$('kd').showModal();$('kd').scrollTop=0;document.activeElement?.blur()}
function kface(){const z=$('kb').value.trim();$('kp').style.setProperty('--c',COL[kc]);$('kp').innerHTML=`<span class="cn">${esc($('kn').value.trim()||'Nome')}</span><i></i><span class="cb"><small>${z?'Saldo':'Saldo non indicato'}</small><b>${z?esc(money((z[0]==='-'?-1:1)*cents(z.replace(/^-/,'')))):'–'}</b></span>`;$('kcol').innerHTML=COL.map((c,i)=>`<button type="button" data-h="${i}" style="--c:${c}" aria-pressed="${i===kc}" aria-label="Colore ${i+1}"></button>`).join('')}
$('kn').oninput=$('kb').oninput=kface;$('kcol').onclick=e=>{const h=e.target.dataset.h;if(h){kc=+h;kface()}};
$('cal').onclick=e=>{const b=e.target.closest('[data-k]');if(b)openK(card(b.dataset.k))};
const addK=(n,h)=>({id:uid(),n,h,b:null,o:Date.now()});
$('kid').onclick=e=>{const x=KI.find(z=>z[0]===e.target.dataset.n);if(x)commit(n=>{if(!n.K.some(z=>norm(z.n)===norm(x[0])))n.K.push(addK(...x))})};
$('bk2').onclick=()=>show(3);$('kall').onclick=()=>show(5);$('kl').onclick=e=>{const b=e.target.closest('[data-m]');if(b){f='';$('q').value='';mf=b.dataset.m;show(1)}};
$('fx').onclick=e=>{if(e.target.closest('[data-nfx]')){openP();$('rep').checked=true;repl();return}const b=e.target.closest('[data-fx]'),x=b&&F.find(q=>q.id===b.dataset.fx);if(x)openP(null,x)};
$('pick').onclick=e=>{const b=e.target.closest('[data-k]');if(b){pick=b.dataset.k;picks()}};$('cols').onclick=e=>{const h=e.target.dataset.h;if(h){color=+h;face()}};$('ics').onclick=e=>{const b=e.target.closest('[data-i]');if(b){icon=b.dataset.i;face()}};

const show=n=>{root.style.setProperty('--dir',n<v?-1:1);v=n;lim=60;draw();scrollTo(0,0)},move=n=>{ym=addM(ym,n);lim=60;draw()};
const nv=document.querySelector('nav');['home','list','','jar','gear'].forEach((n,i)=>n&&nv.querySelectorAll('button')[i].insertAdjacentHTML('afterbegin',svg(n)));$('add').innerHTML=svg('plus');
for(const [i,n] of[['prev','left'],['next','right'],['pdel','bin'],['cdel','bin'],['ii','down'],['io','scale'],['is','find'],['vi','mic'],['bk','left'],['bk2','left'],['kdel','bin'],['ti','jar'],['tq','plus']])$(i).innerHTML=svg(n);document.querySelectorAll('[data-x]').forEach(b=>b.innerHTML=svg('x'));
nv.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='add')openP();else{if(b.dataset.v==='1')f=mf='';show(+b.dataset.v)}};
$('voice').onclick=once(voice);
$('sc').onclick=()=>navigator.clipboard.writeText(link).then(()=>{$('sc').textContent='Copiato'},()=>{$('sc').textContent='Tieni premuto l’indirizzo'});
$('st').oninput=()=>{const o=phrase($('st').value);$('sr').textContent=!$('st').value.trim()?'':o.a?o.op?`${o.op==='in'?'Metti':'Prendi'} ${money(o.a)} ${o.op==='in'?'nel':'dal'} Tesoretto`:`${o.s==='e'?'Entrata':'Uscita'} di ${money(o.a)}${o.d?', '+o.d+', '+name(auto(o.d)):', manca per cosa'}${o.m?', '+mn(mk(o)):''}`:'Non trovo l’importo'};
$('sf').onsubmit=e=>{e.preventDefault();const on=$('son').checked;commit(n=>{n.S.siri=on}).then(k=>{if(k){close($('sd'));toast(on?'Tasto Siri attivo nella Home':'Tasto Siri tolto dalla Home')}})};
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('eye').onclick=()=>commit(n=>{n.S.hide=!S.hide});$('all').onclick=()=>{f=mf='';show(1)};
$('bars').onclick=e=>{const b=e.target.closest('[data-m]');if(b){ym=b.dataset.m;draw()}};$('cats').onclick=e=>{const b=e.target.closest('[data-f]');if(b){f=b.dataset.f;mf='';$('q').value='';show(1)}};
$('flt').onclick=e=>{const b=e.target.closest('[data-f]');if(b){const s=$('flt').scrollLeft;f=b.dataset.f;lim=60;draw();$('flt').scrollLeft=s}};$('q').oninput=()=>{lim=60;moves()};
$('cl').onclick=e=>{const b=e.target.closest('[data-c]');if(b)openC(cat(b.dataset.c))};
const base=()=>commit(n=>{for(const x of IDEAS.slice(0,BASE))if(!n.C.some(c=>norm(c.n)===norm(x[0])))n.C.push({id:uid(),n:x[0],k:x[1].split(', '),h:freeCol(n.C),i:x[2]})}).then(k=>k&&toast('Categorie create: puoi cambiarle da Opzioni'));
$('frl').onclick=once2(async e=>{const p=FR[e.target.closest('button')?.dataset.i];if(!p)return;if(p.m==='t'&&p.s!=='e'&&p.a>bal())return toast('Nel Tesoretto non ci sono abbastanza soldi');const o={id:uid(),a:p.a,d:p.d,t:day(),c:p.c,s:p.s,n:Date.now(),...(p.m?{m:p.m,w:p.w}:{})};ym=o.t.slice(0,7);if(await commit(n=>n.P.push(o))){yay();toast(`Aggiunto ${o.d}, ${money(o.a)}`,()=>commit(n=>{n.P=n.P.filter(z=>z.id!==o.id)}))}});
$('ml').onclick=e=>{const b=e.target.closest('[data-m]');if(b){f='';mf=b.dataset.m;show(1)}};$('mfl').onclick=e=>{const b=e.target.closest('[data-mf]');if(b){mf=b.dataset.mf;lim=60;draw()}};
$('tcard').onclick=e=>{if(e.target.closest('#tq'))openT();else show(2)};$('tin').onclick=()=>openT();$('tou').onclick=()=>bal()>0?openT(null,1):toast('Il Tesoretto è vuoto');$('bk').onclick=()=>show(3);
$('tl').onclick=e=>{if(e.target.id==='tmore'){lim+=60;return draw()}const a=e.target.closest('[data-t]'),b=e.target.closest('[data-p]');if(a)openT(T.find(x=>x.id===a.dataset.t));else if(b)openP(P.find(p=>p.id===b.dataset.p))};
$('tgo').onclick=()=>{$('gn').value=S.gn;$('ga').value=S.ga?dec(S.ga):'';$('ge').textContent='';$('gx').hidden=!S.ga;$('gd').showModal();$('gd').scrollTop=0;document.activeElement?.blur()};
$('gf').onsubmit=once(async()=>{const a=cents($('ga').value.trim());if(!a)return fail('ge','ga','Scrivi quanto vuoi mettere da parte.');if(await commit(n=>{n.S.ga=a;n.S.gn=$('gn').value.trim()})){close($('gd'));toast('Obiettivo salvato')}});
$('gx').onclick=once(async()=>{if(await commit(n=>{n.S.ga=0;n.S.gn=''})){close($('gd'));toast('Obiettivo tolto')}});
// Conta dei contanti: allinea il Tesoretto ai soldi che ci sono davvero.
const DE=[20000,10000,5000,2000,1000,500,200,100,50,20,10,5,2,1];let cn={};
const ctot=()=>DE.reduce((s,x)=>s+x*(cn[x]||0),0);
function cres(){const t=ctot(),d=t-bal();$('nt').textContent=money(t);$('ns').textContent=!d?'Torna tutto':d>0?`${money(d)} in più di quanto segnato`:`${money(-d)} in meno di quanto segnato`;for(const x of DE){const i=$('n'+x);if(document.activeElement!==i)i.value=cn[x]||''}}
$('nl').innerHTML=DE.map(x=>`<div class="${x>=500?'nb':'nc'}"><span>${x>=100?x/100:'0,'+p2(x)}</span><button type="button" data-d="-${x}" aria-label="Togli uno">−</button><input id="n${x}" inputmode="numeric" placeholder="0" aria-label="Quanti da ${dec(x)}"><button type="button" data-d="${x}" aria-label="Aggiungi uno">+</button></div>`).join('');
$('nl').onclick=e=>{const d=+e.target.dataset.d;if(d){const x=Math.abs(d);cn[x]=Math.max(0,Math.min(9999,(cn[x]||0)+Math.sign(d)));cres()}};$('nl').oninput=e=>{cn[+e.target.id.slice(1)]=Math.min(9999,parseInt(e.target.value.replace(/\D/g,''))||0);cres()};
$('tco').onclick=()=>{cn={...S.cnt};$('nd').showModal();$('nd').scrollTop=0;document.activeElement?.blur();cres()};
$('nf').onsubmit=once(async()=>{const d=ctot()-bal(),o={id:uid(),a:d,d:'Conta dei contanti',t:day(),n:Date.now()};if(await commit(n=>{n.S.cnt=Object.fromEntries(Object.entries(cn).filter(([,k])=>k>0));if(d)n.T.push(o)})){close($('nd'));toast(d?'Tesoretto allineato':'Torna tutto',d?()=>commit(n=>{n.T=n.T.filter(z=>z.id!==o.id)}):0)}});
document.addEventListener('click',e=>{if(e.target.closest('[data-base]'))base()});
$('ideas').onclick=e=>{const x=IDEAS[e.target.dataset.i];if(x)commit(n=>{if(!n.C.some(c=>norm(c.n)===norm(x[0])))n.C.push({id:uid(),n:x[0],k:x[1].split(', '),h:freeCol(n.C),i:x[2]})})};
// Scorri un movimento verso sinistra per eliminarlo.
let sw=null,skip=false;
for(const id of['list','recent']){const el=$(id);
 el.onclick=e=>{if(skip){skip=false;return}if(e.target.id==='more'){lim+=60;return draw()}if(e.target.closest('[data-new]'))return openP();const b=e.target.closest('[data-p]'),p=b&&P.find(p=>p.id===b.dataset.p);if(p)openP(p)};
 el.addEventListener('touchstart',e=>{const b=e.target.closest('.r');skip=false;sw=b&&{b,x:e.touches[0].clientX,y:e.touches[0].clientY,d:0}},{passive:true});
 el.addEventListener('touchmove',e=>{if(!sw)return;const dx=e.touches[0].clientX-sw.x,dy=e.touches[0].clientY-sw.y;if(!sw.on){if(Math.abs(dy)>10){sw=null;return}if(dx>-12)return;sw.on=1;sw.b.style.background=id==='list'?'var(--bg)':'var(--card)';sw.b.previousSibling.style.opacity=1}sw.d=Math.min(0,dx);sw.b.style.transition='none';sw.b.style.transform=`translateX(${sw.d}px)`},{passive:true});
 const end=e=>{const s=sw;sw=null;if(!s?.on)return;skip=e.type==='touchend';setTimeout(()=>skip=false,350);s.b.style.transition='';if(e.type==='touchend'&&s.d<-s.b.offsetWidth*.38){s.b.style.transform='translateX(-100%)';delP(s.b.dataset.p).then(k=>{if(!k)s.b.style.transform=''})}else{s.b.style.transform='';setTimeout(()=>s.b.previousSibling.style.opacity=0,250)}};
 el.addEventListener('touchend',end);el.addEventListener('touchcancel',end)}
let hx,hy;$('hero').addEventListener('touchstart',e=>{hx=e.touches[0].clientX;hy=e.touches[0].clientY},{passive:true});$('hero').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-hx,dy=e.changedTouches[0].clientY-hy;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))move(dx<0?1:-1)},{passive:true});
// Passa il dito sulla curva per leggere ogni giorno.
const scrub=e=>{if(!pts.length||e.pointerType!=='mouse'&&!e.buttons)return;const x=e.clientX-$('curve').getBoundingClientRect().left;let i=0;pts.forEach((p,j)=>{if(Math.abs(p[0]-x)<Math.abs(pts[i][0]-x))i=j});for(const c of $('curve').querySelectorAll('circle')){c.setAttribute('cx',pts[i][0]);c.setAttribute('cy',pts[i][1])}$('tip').textContent=lab(i)};
$('curve').addEventListener('pointerdown',scrub);$('curve').addEventListener('pointermove',scrub);

const put=(name,s,type)=>{const file=new File([s],name,{type}),dl=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9999)};if(!pk&&matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]}))navigator.share({files:[file]}).catch(e=>{if(e.name!=='AbortError')dl()});else dl()};
let arm=0;
$('set').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {th,md}=b.dataset;
 if(th)commit(n=>{n.S.th=th});else if(md)commit(n=>{n.S.md=md});
 else if(b.id==='gocat')show(4);else if(b.id==='gokar')show(5);else if(b.id==='exp')put('pagamenti-'+day()+'.json',dump({P,C,F,T,K,S}),'application/json');else if(b.id==='imp')$('file').click();else if(b.id==='upd')update(true);else if(b.id==='siri')openS();
 else if(b.id==='csv'){const q=s=>'"'+String(s).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';put('pagamenti-'+day()+'.csv','\ufeffData;Descrizione;Categoria;Metodo;Importo\r\n'+newest([...P]).reverse().map(p=>[p.t,q(p.d),q(name(catOf(p))),q(mn(mk(p))),((p.s==='e'?1:-1)*p.a/100).toFixed(2).replace('.',',')].join(';')).join('\r\n'),'text/csv')}
 else if(b.id==='wipe'){if(!P.length)return toast('Non ci sono pagamenti.');if(Date.now()-arm>4000){arm=Date.now();return toast('Tocca ancora per eliminarli tutti')}arm=0;const o=P;commit(n=>{n.P=[]}).then(k=>k&&toast('Pagamenti eliminati',()=>commit(n=>{n.P=[...o,...n.P]})))}};
$('set').onchange=e=>{const {id,checked,value}=e.target;if(id==='smo')commit(n=>{n.S.mo=checked});if(id==='shi')commit(n=>{n.S.hide=checked});if(id==='scu')commit(n=>{n.S.cur=value});if(id==='sbu'){const b=cents(value.trim());if(value.trim()&&!b){toast('Scrivi una cifra, per esempio 800.');return sets()}commit(n=>{n.S.bud=b}).then(k=>k&&toast(b?'Budget salvato':'Budget tolto'))}};
$('file').onchange=async e=>{const x=e.target.files[0];e.target.value='';if(!x)return;let d;try{d=parse((await x.text()).replace(/^\ufeff/,''))}catch{return toast('Questo file non è una copia di Pagamenti.')}
 const o=[P,C,F,T,K],mix=(m,n)=>[...new Map([...m,...n].map(i=>[i.id,i])).values()];if(await commit(n=>{n.P=mix(n.P,d.P);n.C=mix(n.C,d.C);n.F=mix(n.F,d.F);n.T=mix(n.T,d.T);n.K=mix(n.K,d.K);if(!n.S.ga&&d.S.ga){n.S.ga=d.S.ga;n.S.gn=d.S.gn}due(n)}))toast(`Importati ${d.P.length} pagamenti e ${d.T.length} movimenti del Tesoretto`,()=>commit(n=>{[n.P,n.C,n.F,n.T,n.K]=o}))};
addEventListener('storage',e=>{if(e.key===KEY)load().then(()=>{look();draw()})});day0.addEventListener('change',()=>look());
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;if(v===0)home()}});
// Confronta la versione pubblicata con questa: se è nuova ricarica. Mai mentre si sta scrivendo.
let upd=false;
async function update(ask){
 if(pk||upd)return;upd=true;if(ask){$('upd')?.classList.add('spin');toast('Controllo…')}
 try{const r=await fetch('version.json?'+Date.now(),{cache:'no-store'});if(!r.ok)throw r;const n=(await r.json()).v;
  if(typeof n!=='string'||n===VER){if(ask)toast('Hai già la versione più recente')}
  else if(document.querySelector('dialog[open]'))setTimeout(update,8000);
  else{let t;try{t=sessionStorage.getItem('agg');sessionStorage.setItem('agg',n)}catch{t=n}
   if(ask||t!==n){toast('Aggiorno alla versione '+n+'…');await chain;await(await navigator.serviceWorker?.getRegistration())?.update().catch(()=>{});setTimeout(()=>document.querySelector('dialog[open]')?0:location.reload(),900)}}
 }catch{if(ask)toast('Sei offline: riprova quando hai internet')}finally{upd=false;$('upd')?.classList.remove('spin')}}
async function alive(){for(let i=0;i<3;i++){try{const r=await api('alive');if(r.ok){i=-1;await r.text()}}catch{}await new Promise(r=>setTimeout(r,700))}ready=false;toast('Il programma si è chiuso: riaprilo dal desktop.')}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();update()}});setInterval(tick,6e5);
load().then(()=>{look();draw();tick();if(pk)alive();else if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});update()});
}
