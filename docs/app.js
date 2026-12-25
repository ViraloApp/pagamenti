{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),root=document.documentElement;
const VER='2.2',KEY='pagamenti.v1',COL=['#ff8a4c','#4f8dff','#2ed3b7','#ff5fa2','#ffc93c','#a67cff','#6fd35b','#ff6b6b','#35c5f0','#e07be0'],NO='#9a95ab';
// Icone 24x24, solo tratti.
const IC={
 tag:'M4 4h8l8 8-8 8-8-8zM8.5 8.5h0',cart:'M3 4h2.5l2.3 11h9.7L20 7.5H6.3M9 19.5h0M16.500 19.5h0',food:'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 1-4 5-4 9h4',cup:'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 9h2a2.500 2.500 0 0 1 0 5h-2M8 3v2M12 3v2',car:'M4 16v-4l2-6h12l2 6v4zM4 12h16M7 16v3M17 16v3',plane:'M21 3L3 10l7 4 4 7zM10 14l5-5',home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',bolt:'M13 2L5 14h6l-1 8 9-13h-6z',play:'M4 5h16v14H4zM10 9v6l5-3z',music:'M9 18V5l11-2v13M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM20 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z',game:'M7 8h10a4 4 0 0 1 4 4v2a4 4 0 0 1-7 2h-4a4 4 0 0 1-7-2v-2a4 4 0 0 1 4-4zM8 10.500v4M6 12.500h4M16 12.500h0',laptop:'M5 5h14v11H5zM2 19.500h20',phone:'M7 2h10v20H7zM11 18.500h2',bag:'M5 8h14l1 13H4zM8.500 8a3.500 3.500 0 0 1 7 0',shirt:'M8 3l-5 4 3 4 1-1v11h10V10l1 1 3-4-5-4a4 4 0 0 1-8 0z',gift:'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-6 0-5-5-2-4 1 .5 2 4 2 4zM12 7c6 0 5-5 2-4-1 .5-2 4-2 4z',heart:'M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z',pill:'M8 21a5 5 0 0 1-4-8l8-8a5 5 0 0 1 7 7l-8 8a5 5 0 0 1-3 1zM8 9l7 7',gym:'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',book:'M4 4h6a2 2 0 0 1 2 2v14a3 3 0 0 0-3-2H4zM20 4h-6a2 2 0 0 0-2 2v14a3 3 0 0 1 3-2h5z',doc:'M6 2h9l4 4v16H6zM9 11h7M9 15h7',work:'M3 8h18v12H3zM8 8V4h8v4M3 13h18',coin:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM15 8.500a4 4 0 1 0 0 7M8 11h5M8 13.500h5',star:'M12 3l2.700 6 6.300.600-4.800 4.300 1.500 6.300L12 17l-5.700 3.200 1.500-6.300L3 9.600 9.300 9z'};
const UI={left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',off:'M3 3l18 18M6 6.500C3.500 8.500 2 12 2 12s4 7 10 7c2 0 3.700-.700 5.200-1.600M10 5.200c.600-.100 1.300-.200 2-.200 6 0 10 7 10 7s-.900 1.600-2.500 3.300',down:'M12 4v16M5 13l7 7 7-7',scale:'M12 3v18M7 21h10M4 7h16M4 7l-2 7h5zM20 7l-3 7h5z',rep:'M4 11V9a3 3 0 0 1 3-3h13M17 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H4M7 21l-3-3 3-3',ok:'M5 12l5 5 9-10',list:'M4 6h16M4 12h16M4 18h10',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',gear:'M4 7h10M18 7h2M4 17h2M10 17h10M18 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM10 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6L6 18',bin:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',find:'M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM16 16l4 4',q:'M9 9a3 3 0 1 1 4 3c-1 .500-1 1-1 2M12 18h0',back:'M9 6h12v12H9l-6-6zM13 10l4 4M17 10l-4 4',save:'M12 3v12M7 10l5 5 5-5M4 20h16',mic:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',load:'M12 15V3M7 8l5-5 5 5M4 20h16',wand:'M4 20L15 9M15 3v3M21 9h-3M19 5l-1.500 1.500M12 5l1 1M19 12l-1-1',goal:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${UI[n]||IC[n]||IC.tag}"/></svg>`;
const THEMES={viola:'Viola',oceano:'Oceano',tramonto:'Tramonto',menta:'Menta',rosa:'Rosa',grafite:'Grafite'},CUR=['EUR','USD','GBP','CHF'];
const IDEAS=[['Abbonamenti','netflix, spotify, palestra','play'],['Spesa','supermercato, coop, esselunga, conad','cart'],['Trasporti','benzina, treno, autostrada','car'],['Lavoro','software, licenza, commercialista','work'],['Tasse','f24, inps, bollo','doc'],['Svago','pizzeria, ristorante, bar, cinema','food'],['Casa','affitto, bolletta, luce, gas','home'],['Salute','farmacia, medico, dentista','pill']];
const S0={th:'viola',md:'dark',mo:true,hide:false,bud:0,cur:'EUR',siri:false};
const p2=n=>String(n).padStart(2,'0'),day=(d=new Date())=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),addM=(s,n)=>{const [y,m]=s.split('-').map(Number);return day(new Date(y,m-1+n,1)).slice(0,7)},mdate=s=>{const [y,m]=s.split('-').map(Number);return new Date(y,m-1,1)},cap=s=>s[0].toUpperCase()+s.slice(1);
const norm=s=>' '+String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ',uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const red=matchMedia('(prefers-reduced-motion:reduce)'),day0=matchMedia('(prefers-color-scheme:light)');
let P=[],C=[],F=[],fx=null,S={...S0},v=0,ym=day().slice(0,7),f='',lim=60,ed=null,edC=null,pick='',color=0,icon='tag',dt=false,am='',undo,tt,sel='',busy=false,ready=false,chain=Promise.resolve();
const calm=()=>!S.mo||red.matches,money=c=>(c/100).toLocaleString('it-IT',{style:'currency',currency:S.cur,useGrouping:'always'}),eur=c=>S.hide?'••••':money(c);

// Dati: nel browser del telefono, oppure nel file del programma per PC.
const pk=location.hostname==='127.0.0.1'&&/^#[0-9a-f]{32}$/.test(location.hash)&&location.hash.slice(1),api=(p,o)=>fetch('/api/'+p,{...o,headers:{'X-Key':pk}});
const store=pk?{async get(){const r=await api('data');if(!r.ok)throw r;return r.text()},async set(s){const r=await api('data',{method:'PUT',body:s});if(!r.ok)throw r}}:{async get(){return localStorage.getItem(KEY)},async set(s){localStorage.setItem(KEY,s);navigator.storage?.persist?.()}};
const list=o=>Object.entries(o&&typeof o==='object'?o:{}).filter(([,b])=>b&&typeof b==='object').map(([id,b])=>({...b,id})),byN=a=>a.sort((x,y)=>x.n.localeCompare(y.n,'it'));
function parse(s){const d=JSON.parse(s);if(!d||!d.pagamenti||typeof d.pagamenti!=='object'||!d.categorie||typeof d.categorie!=='object')throw Error();const x=d.impostazioni?.app||{};
 return{P:list(d.pagamenti).filter(p=>typeof p.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(p.t)&&Number.isFinite(p.a)&&p.a>0),
  C:byN(list(d.categorie).filter(c=>typeof c.n==='string'&&c.n).map((c,i)=>({...c,k:Array.isArray(c.k)?c.k.filter(k=>typeof k==='string'):[],h:Number.isInteger(c.h)&&c.h>=0?c.h%COL.length:i%COL.length,i:Object.hasOwn(IC,c.i||'')?c.i:IDEAS.find(q=>norm(q[0])===norm(c.n))?.[2]||'tag'}))),
  F:list(d.fisse).filter(x=>typeof x.d==='string'&&Number.isFinite(x.a)&&x.a>0&&x.g>=1&&x.g<=31&&/^\d{4}-\d\d$/.test(x.u)),
  S:{th:THEMES[x.th]?x.th:S0.th,md:['dark','light','auto'].includes(x.md)?x.md:S0.md,mo:x.mo!==false,hide:x.hide===true,bud:Number.isFinite(x.bud)&&x.bud>0?x.bud:0,cur:CUR.includes(x.cur)?x.cur:'EUR',siri:x.siri===true}}}
const dump=n=>{const o=a=>Object.fromEntries(a.map(({id,...b})=>[id,b]));return JSON.stringify({pagamenti:o(n.P),categorie:o(n.C),fisse:o(n.F),impostazioni:{app:n.S}})};
async function load(){let s;try{s=await store.get()}catch{return toast(pk?'Il programma si è chiuso: riaprilo dal desktop.':'Questo browser non permette di salvare i dati.')}
 if(s)try{({P,C,F,S}=parse(s))}catch{if(pk)return toast('Dati non leggibili: non modifico nulla.');try{localStorage.setItem(KEY+'.rotto',s)}catch{return}toast('Dati non leggibili: ne ho messa da parte una copia.')}ready=true}
// Una modifica alla volta: prima salva, poi mostra. Se il salvataggio fallisce non cambia nulla.
const commit=fn=>chain=chain.then(async()=>{if(!ready){toast('Dati non disponibili, non posso salvare.');return false}const n={P:[...P],C:[...C],F:[...F],S:{...S}};fn(n);byN(n.C);try{await store.set(dump(n))}catch{toast('Non sono riuscito a salvare. Riprova.');return false}({P,C,F,S}=n);look();draw();return true});

// Spese fisse: g = giorno, u = ultimo mese già registrato. Ogni mese si registra una volta sola.
const onDay=(m,g)=>m+'-'+p2(Math.min(g,new Date(+m.slice(0,4),+m.slice(5),0).getDate()));
function due(n){const now=day();let k=0;n.F=n.F.map(x=>{let u=x.u;for(let m=addM(u,1);m<=now.slice(0,7);m=addM(m,1)){const t=onDay(m,x.g);if(t>now)break;n.P.push({id:x.id+'_'+m,a:x.a,d:x.d,t,c:x.c||'',s:x.s,n:Date.now()+k++,r:x.id});u=m}return u===x.u?x:{...x,u}});return k}
async function tick(){if(!ready||!due({P:[],F}))return;let k=0;if(await commit(n=>{k=due(n)}))toast(k===1?'Registrata 1 spesa fissa':`Registrate ${k} spese fisse`)}
const nextDay=x=>{const now=day(),m=x.u>=now.slice(0,7)?addM(x.u,1):now.slice(0,7);return onDay(m,x.g)};
function look(){root.dataset.t=S.th;const l=S.md==='light'||S.md==='auto'&&day0.matches;root.classList.toggle('light',l);root.classList.toggle('calm',calm());document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).backgroundColor}
function auto(d){const n=norm(d);let b='',l=0;for(const c of C)for(const k of c.k){const w=norm(k);if(w.length>2&&w.length>l&&n.includes(w)){b=c.id;l=w.length}}return b}
const cat=i=>C.find(c=>c.id===i),catOf=p=>p.c&&cat(p.c)?p.c:auto(p.d),name=i=>cat(i)?.n||'Da classificare',hue=i=>cat(i)?COL[cat(i).h]:NO,ic=(n,c)=>`<span class="ic" style="--c:${c}">${svg(n)}</span>`,badge=i=>ic(cat(i)?.i||'q',hue(i));
const month=(m=ym)=>P.filter(p=>p.t.startsWith(m)).map(p=>({...p,k:catOf(p)})),sum=a=>a.reduce((s,p)=>s+p.a,0),spent=m=>sum(month(m).filter(p=>p.s!=='e')),newest=a=>a.sort((a,b)=>b.t.localeCompare(a.t)||(b.n||0)-(a.n||0));

let shape='';
function odo(s){const t=$('tot');t.setAttribute('aria-label',S.hide?'Importo nascosto':s);const sh=s.replace(/\d/g,'0');
 if(sh!==shape){shape=sh;t.innerHTML=[...s].map((c,k)=>/\d/.test(c)?`<span class="d" style="--k:${k};--n:0"><i>${[0,1,2,3,4,5,6,7,8,9].join('\n')}</i></span>`:`<span>${esc(c)}</span>`).join('');t.style.fontSize=s.length>11?'clamp(30px,10vw,46px)':'';t.offsetWidth}
 [...s].forEach((c,k)=>/\d/.test(c)&&t.children[k].style.setProperty('--n',c))}
function draw(){
 document.querySelectorAll('nav [data-v]').forEach(b=>{const on=+b.dataset.v===v;on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');$('v'+b.dataset.v).hidden=!on});
 const nv=document.querySelector('nav');nv.style.setProperty('--s',v>1?v+1:v);nv.style.setProperty('--s1',v);
 [home,moves,cats,sets][v]();
}
function home(){
 const now=day(),M=month(),out=M.filter(p=>p.s!=='e'),tot=sum(out),inc=sum(M)-tot,pv=addM(ym,-1),cur=now.startsWith(ym);
 $('mname').textContent=cap(mdate(ym).toLocaleDateString('it-IT',{month:'long',year:'numeric'}));
 odo(eur(tot));$('inc').textContent=eur(inc);$('sal').textContent=eur(inc-tot);$('eye').innerHTML=svg(S.hide?'off':'eye');
 const dl=cur?now.slice(8):'31',pt=sum(month(pv).filter(p=>p.s!=='e'&&p.t.slice(8)<=dl)),df=tot-pt,pm=mdate(pv).toLocaleDateString('it-IT',{month:'long'});
 $('cmp').textContent=pt&&tot?`${eur(Math.abs(df))} in ${df>0?'più':'meno'} rispetto a ${pm}${cur?', stesso periodo':''}`:'';
 $('bud').hidden=!S.bud;if(S.bud){$('bud').querySelector('u').style.transform=`scaleX(${Math.min(1,tot/S.bud)})`;$('bud').lastChild.textContent=tot>S.bud?`Hai superato il budget di ${eur(tot-S.bud)}`:`Ti restano ${eur(S.bud-tot)} su ${eur(S.bud)}`}
 $('voice').hidden=pk||!S.siri;curve(out);
 const B=[-5,-4,-3,-2,-1,0].map(n=>addM(now.slice(0,7)<ym?ym:addM(ym,Math.min(5,(+now.slice(0,4)-ym.slice(0,4))*12+(+now.slice(5,7)-ym.slice(5)))),n)),V=B.map(spent),mx=Math.max(...V,1),nz=V.filter(Boolean);
 $('avg').textContent=nz.length?'Media '+eur(Math.round(sum(nz.map(a=>({a})))/nz.length)):'';
 $('bars').innerHTML=B.map((m,i)=>`<button data-m="${m}" aria-pressed="${m===ym}" aria-label="${mdate(m).toLocaleDateString('it-IT',{month:'long'})}: ${eur(V[i])}" style="--i:${i};--h:${V[i]/mx*100}"><i></i><span>${mdate(m).toLocaleDateString('it-IT',{month:'short'})}</span></button>`).join('');
 const g={};for(const p of out)g[p.k]=(g[p.k]||0)+p.a;const G=Object.entries(g).sort((a,b)=>b[1]-a[1]);donut(G,tot);
 $('cats').innerHTML=G.map(([k,a],i)=>`<button data-f="${esc(k||'-')}" style="--i:${i};--c:${hue(k)}">${badge(k)}<strong>${esc(name(k))}</strong><b>${eur(a)}</b><i><u style="width:${a/G[0][1]*100}%"></u></i></button>`).join('');
 fixed();
 $('recent').innerHTML=newest(M).slice(0,4).map((p,i)=>row(p,i,1)).join('')||`<div class="empty"><h2>Iniziamo</h2><p>Aggiungi il primo pagamento di questo mese.</p><button class="go" data-new>Aggiungi pagamento</button></div>`;$('all').hidden=!M.length;
}
function fixed(){
 const now=day(),m=now.slice(0,7),U=F.filter(x=>x.s!=='e'),left=U.filter(x=>x.u<m),L=[...F].sort((a,b)=>nextDay(a).localeCompare(nextDay(b)));
 $('fxs').textContent=U.length?`${eur(sum(U))} al mese`:'';
 $('fx').innerHTML=L.length?(U.length?`<div class="fp"><div><u style="transform:scaleX(${1-left.length/U.length})"></u></div><p>${left.length?`Ancora da uscire questo mese: <b>${eur(sum(left))}</b>`:'Questo mese sono uscite tutte'}</p></div>`:'')+L.map((x,i)=>{const t=nextDay(x),g=Math.round((new Date(t+'T12:00')-new Date(now+'T12:00'))/864e5),k=x.c&&cat(x.c)?x.c:auto(x.d);
  return `<button class="r" data-fx="${esc(x.id)}">${badge(k)}<span><strong>${esc(x.d)}</strong><small>Il ${x.g} del mese · ${g<=0?'oggi':g===1?'domani':`tra ${g} giorni`}</small></span><b class="${x.s==='e'?'in':''}">${x.s==='e'?'+':'−'}${eur(x.a)}</b></button>`}).join('')+'<button class="big" data-nfx>Aggiungi spesa fissa</button>':'<p class="soft">Affitto, abbonamenti, rate: scrivile una volta e si registrano da sole ogni mese.</p><button class="big" data-nfx>Aggiungi spesa fissa</button>';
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
const row=(p,i,d)=>`<div class="rw" style="--i:${i}"><span>${svg('bin')}</span><button class="r" data-p="${esc(p.id)}">${badge(p.k)}<span><strong>${esc(p.d)}</strong><small>${p.r?'Fissa · ':''}${esc(name(p.k))}${d?' · '+new Date(p.t+'T12:00').toLocaleDateString('it-IT',{day:'numeric',month:'short'}):''}</small></span><b class="${p.s==='e'?'in':''}">${p.s==='e'?'+':'−'}${eur(p.a)}</b></button></div>`;
function moves(){
 if(f&&f!=='-'&&!cat(f))f='';const q=norm($('q').value).trim();
 $('flt').innerHTML=[['','Tutti'],...C.map(c=>[c.id,c.n]),['-','Da classificare']].map(([i,n])=>`<button data-f="${esc(i)}" aria-pressed="${f===i}">${esc(n)}</button>`).join('');
 const L=newest((q?P.map(p=>({...p,k:catOf(p)})):month()).filter(p=>(!f||(p.k||'-')===f)&&(!q||norm(p.d).includes(q)))),T={};for(const p of L)if(p.s!=='e')T[p.t]=(T[p.t]||0)+p.a;
 let d='',h=`<h3><span>${q?'In tutti i mesi':cap(mdate(ym).toLocaleDateString('it-IT',{month:'long',year:'numeric'}))}</span></h3>`;
 L.slice(0,lim).forEach((p,i)=>{if(p.t!==d){d=p.t;h+=`<h3><span>${d===day()?'Oggi':cap(new Date(d+'T12:00').toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'}))}</span><b>${T[d]?'−'+eur(T[d]):''}</b></h3>`}h+=row(p,i)});
 $('list').innerHTML=h+(L.length?L.length>lim?'<button id="more" class="big">Mostra altri</button>':'':`<div class="empty"><h2>${f||q?'Nessun risultato':'Ancora niente'}</h2><p>${f||q?'Prova a cambiare ricerca o categoria.':'In questo mese non hai registrato pagamenti.'}</p></div>`);
}
function cats(){
 $('cl').innerHTML=C.map((c,i)=>`<button data-c="${esc(c.id)}" style="--i:${i}">${badge(c.id)}<span><strong>${esc(c.n)}</strong><small>${esc(c.k.join(', ')||'Nessuna parola chiave')}</small></span></button>`).join('')+`<button class="nw" data-c="" style="--i:${C.length}">${svg('plus')}Nuova</button>`;
 const I=IDEAS.map((x,i)=>[x[0],i]).filter(([n])=>!C.some(c=>norm(c.n)===norm(n)));
 $('ideas').innerHTML=I.length?`<p class="soft">Idee pronte: tocca per aggiungerle</p><div class="chips" style="flex-wrap:wrap">${I.map(([n,i])=>`<button data-i="${i}">${n}</button>`).join('')}</div>`:'';
}
function sets(){
 const w=(t,i,c,n,s,x)=>`<${t} class="w">${ic(i,c)}<span>${n}${s?`<small>${s}</small>`:''}</span>${x}</${t}>`,b=(id,i,c,n,s)=>`<button class="w" id="${id}">${ic(i,c)}<span>${n}${s?`<small>${s}</small>`:''}</span></button>`;
 $('set').innerHTML=`<h2>Aspetto</h2><div class="g"><div id="th">${Object.entries(THEMES).map(([k,n])=>`<button data-th="${k}" data-t="${k}" aria-pressed="${S.th===k}"><i></i>${n}</button>`).join('')}</div><div class="md">${[['dark','Scuro'],['light','Chiaro'],['auto','Auto']].map(([k,n])=>`<button data-md="${k}" aria-pressed="${S.md===k}">${n}</button>`).join('')}</div>${w('label','wand','#a67cff','Animazioni','','<input type="checkbox" class="sw" id="smo">')}</div>
 <h2>Soldi</h2><div class="g">${w('label','goal','#ff6b6b','Budget mensile','Vuoto per non usarlo','<input id="sbu" inputmode="decimal" placeholder="Nessuno" autocomplete="off">')}${w('label','coin','#ffc93c','Valuta','Cambia solo il simbolo',`<select id="scu">${CUR.map(c=>`<option>${c}</option>`).join('')}</select>`)}${w('label','off','#4f8dff','Nascondi importi','','<input type="checkbox" class="sw" id="shi">')}</div>
 <h2>Dati</h2><div class="g">${b('exp','save','#2ed3b7','Salva una copia','Tienila al sicuro ogni tanto')}${b('imp','load','#35c5f0','Importa una copia','Anche da telefono a PC e viceversa')}${b('csv','list','#6fd35b','Esporta per Excel','File CSV con tutti i pagamenti')}${b('wipe','bin','#ff6b6b','Elimina tutti i pagamenti','Categorie e spese fisse restano')}</div>
 ${pk?'':`<h2>App</h2><div class="g">${b('siri','mic','#ff5fa2','Aggiungi con Siri',S.siri?'Attivo':'Si prepara una volta sola')}${b('upd','rep','#a67cff','Aggiorna',`Versione ${VER}. Si aggiorna anche da sola quando la apri`)}</div>`}
 <p class="soft" style="text-align:center;margin-top:22px">Pagamenti ${VER} · ${P.length} ${P.length===1?'pagamento':'pagamenti'}, solo su questo ${pk?'PC':'dispositivo'}</p>`;
 $('smo').checked=S.mo;$('shi').checked=S.hide;$('scu').value=S.cur;$('sbu').value=S.bud?dec(S.bud):'';
}
const dec=c=>(c/100).toFixed(2).replace('.',',').replace(',00','');
function cents(s){s=s.replace(/[€$£\s]/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return /^\d+(\.\d{0,2})?$/.test(s)?Math.round(+s*100):0}
function toast(m,u){$('toast').firstChild.textContent=m;undo=u;$('toast').lastChild.hidden=!u;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),5000)}
$('toast').lastChild.onclick=()=>{$('toast').classList.remove('on');undo?.()};
function close(d){if(calm())return d.close();d.classList.add('out');setTimeout(()=>{d.classList.remove('out');d.close()},230)}
for(const d of[$('pd'),$('cd'),$('sd')]){d.addEventListener('cancel',e=>{e.preventDefault();close(d)});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))close(d)})}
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
 let x=' '+String(raw).replace(/[’`]/g,"'").replace(/\s+/g,' ').trim()+' ',a=0,cut='',s='u',t='';
 x=x.replace(/€\s*([\d.,:]+)/g,'$1 euro ').replace(/€/g,' euro ').replace(/\beur\b/gi,'euro').replace(/\s+/g,' ');
 const num=w=>NUM[norm(w).trim()],low=()=>x.toLowerCase();
 x=x.replace(/ (un|uno|1)(?= euro\b)/gi,' 1').replace(/( euro (?:e )?)(\S+)(?= )/gi,(m,p,w)=>num(w)>9&&num(w)<100?p+num(w):m);
 x=x.replace(/ (\S+)(?= euro\b)/gi,(m,w)=>num(w)?' '+num(w):m).replace(/( euro (?:e )?)(\S+)(?= centesimi| $)/gi,(m,p,w)=>num(w)?p+num(w):m).replace(/ (\S+)(?= centesimi\b)/gi,(m,w)=>num(w)?' '+num(w):m);
 if(!/\d/.test(x))x=x.replace(/ (\S+)(?= )/g,(m,w)=>!a&&num(w)&&!/^(uno|sei)$/i.test(w)?(a=1,' '+num(w)):m);
 a=0;const I='(\\d{1,3}(?:\\.\\d{3})+|\\d+)';
 for(const [e,f] of[[I+'[,.:](\\d{1,2})(?!\\d)(?: ?euro)?',m=>cents(m[1])+ +m[2].padEnd(2,'0')],[I+' ?euro(?: e)? (\\d{1,2}) centesimi',m=>cents(m[1])+ +m[2]],[I+' ?euro(?: e)? (\\d{2})(?= )',m=>cents(m[1])+ +m[2]],[I+' ?euro',m=>cents(m[1])],['(\\d{1,2}) centesimi',m=>+m[1]],[I+' e (\\d{2})(?= )',m=>cents(m[1])+ +m[2]],[I,m=>cents(m[1])]]){const m=x.match(new RegExp('(?<![\\d.,])'+e,'i'));if(m){a=f(m);cut=m[0];break}}
 if(cut)x=x.replace(cut,' ');
 const d0=new Date();if(/ (l'altro ieri|altro ieri|l'altroieri) /.test(low()))t=day(new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()-2));else if(/ ieri /.test(low()))t=day(new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()-1));
 const rep=/ (ogni mese|al mese|mensili|mensile) /.test(low());
 if(/ (ho ricevuto|ricevuto|ho incassato|incassato|ho guadagnato|entrata|mi ha pagato|mi hanno pagato) /.test(low()))s='e';
 x=x.replace(/ (l'altro ieri|altro ieri|l'altroieri|ieri|oggi|ogni mese|al mese|mensili|mensile)(?= )/gi,' ').replace(/ (ho ricevuto|ricevuto|ho incassato|incassato|ho guadagnato|entrata|uscita|ho pagato|ho speso|ho comprato|ho preso|pagato|speso|aggiungi|segna|registra|nuovo pagamento|nuova spesa)(?= )/gi,' ').replace(/ euro(?= )/gi,' ').replace(/[.,;:!?]+(?= )/g,'').replace(/\s+/g,' ').trim();
 for(let o='';o!==x;){o=x;x=x.replace(/^(di|del|della|dello|dei|delle|per|da|dal|dalla|a|al|alla|in|e|il|lo|la|i|gli|le|un|una)\s+/i,'').replace(/^(l'|un'|dell'|all'|dall')/i,'').replace(/\s+(di|per|da|a|in|e|il|la|un|una)$/i,'').trim()}
 if(/^(di|per|da|a|in|e|il|la|un|una)$/i.test(x))x='';
 return{a:a>0&&a<1e9?a:0,d:x?(x[0].toUpperCase()+x.slice(1)).slice(0,120):'',s,t:t||day(),rep}}
let lastV='';
async function voice(){
 let q;try{q=await navigator.clipboard.readText()}catch{return toast('Tocca Incolla quando iPhone lo chiede')}
 q=q.trim();const o=q.length<200?phrase(q):{a:0,d:''};if(!o.a&&!/\d/.test(q)&&!o.d||q.length>=200||!q)return toast('Negli appunti non c’è un pagamento dettato');
 let seen;try{seen=sessionStorage.getItem('voce')===q}catch{}seen=seen||lastV===q;
 if(!o.a||!o.d||o.rep||seen){openP();am=o.a?dec(o.a):'';amt();$('desc').value=o.d;$(o.s==='e'?'se':'su').checked=true;$('date').value=o.t;dt=true;$('rep').checked=!!o.rep;picks();repl();$('pe').textContent=seen?'Questa frase l’hai già registrata. Salva solo se è un altro pagamento.':!o.a?'Non ho capito l’importo.':!o.d?'Scrivi per cosa è.':'';return}
 const p={id:uid(),a:o.a,d:o.d,t:o.t,c:'',s:o.s,n:Date.now()};ym=o.t.slice(0,7);
 if(await commit(n=>n.P.push(p))){lastV=q;try{sessionStorage.setItem('voce',q)}catch{}yay();toast(`${p.s==='e'?'+':'−'}${money(p.a)} ${p.d}, ${name(catOf(p))}`,()=>commit(n=>{n.P=n.P.filter(z=>z.id!==p.id)}))}}
function openS(){$('sl').textContent=link;$('son').checked=true;$('sd').showModal();$('sd').scrollTop=0;document.activeElement?.blur()}
const link=(location.host+location.pathname).replace(/^/,'webapp://').replace(/index\.html$/,'');
function openP(p,x){
 fx=x||null;ed=p||null;dt=false;pick=p&&cat(p.c)?p.c:'';$('pf').reset();$('pf').classList.remove('ty');$('pe').textContent='';$('pt').textContent=x?'Spesa fissa':p?'Modifica':'Nuovo pagamento';$('pdel').hidden=!p&&!x;$('repw').hidden=!!x;$('rep').checked=!!p&&F.some(q=>q.id===p.r);if(x){p={...x,t:nextDay(x)};pick=cat(x.c)?x.c:''}$('date').value=p?.t||day();am=p?dec(p.a):'';
 if(p){$('desc').value=p.d;$(p.s==='e'?'se':'su').checked=true}amt();picks();repl();$('pd').showModal();$('pd').scrollTop=0;$('pick').scrollLeft=0;document.activeElement?.blur();$('pd').tabIndex=-1;$('pd').style.outline='0';$('pd').focus();
}
function repl(){const g=+$('date').value.slice(8)||+day().slice(8);$('rept').textContent=fx?'':`Si ripete ogni mese, il giorno ${g}`}
function face(){$('prev2').innerHTML=ic(icon,COL[color]);$('cols').innerHTML=COL.map((c,i)=>`<button type="button" data-h="${i}" style="--c:${c}" aria-pressed="${i===color}" aria-label="Colore ${i+1}"></button>`).join('');$('ics').innerHTML=Object.keys(IC).map(k=>`<button type="button" data-i="${k}" style="--c:${COL[color]}" aria-pressed="${k===icon}" aria-label="Icona ${k}">${svg(k)}</button>`).join('')}
const freeCol=(n=C)=>{const i=COL.findIndex((_,i)=>!n.some(x=>x.h===i));return i<0?n.length%COL.length:i};
function openC(c){edC=c||null;$('cf').reset();$('ce').textContent='';$('ct').textContent=c?'Modifica categoria':'Nuova categoria';$('cdel').hidden=!c;$('cn').value=c?.n||'';$('ck').value=c?c.k.join(', '):'';color=c?c.h:freeCol();icon=c?.i||'tag';face();$('cd').showModal();$('cd').scrollTop=0;document.activeElement?.blur()}
function yay(){if(calm())return;const o=$('ok');o.classList.remove('on');o.offsetWidth;o.classList.add('on');setTimeout(()=>o.classList.remove('on'),1400)}
document.querySelectorAll('#ok b').forEach((b,i)=>b.style.setProperty('--r',i*45+'deg'));
const once=fn=>async e=>{e.preventDefault();if(busy||e.target.closest('dialog')?.classList.contains('out'))return;busy=true;try{await fn()}finally{busy=false}};
$('pf').onsubmit=once(async()=>{
 const a=cents(am),d=$('desc').value.trim(),t=dt||ed||fx?$('date').value:day();
 if(!a)return fail('pe','amt','Inserisci un importo.');if(!d)return fail('pe','desc','Scrivi per cosa è il pagamento.');if(!t)return fail('pe','date','Scegli una data.');
 const rem=$('rem').checked&&pick,was=ed,s=$('se').checked?'e':'u',g=+t.slice(8),learn=n=>{if(rem)n.C=n.C.map(c=>c.id===rem?{...c,k:[...c.k,d.replace(/,/g,' ')]}:c)};
 if(fx){const x=fx,g1=t===nextDay(x)?x.g:g;if(await commit(n=>{learn(n);n.F=n.F.map(q=>q.id===x.id?{...q,a,d,s,g:g1,c:rem?'':pick}:q);due(n)})){close($('pd'));toast('Spesa fissa aggiornata, vale dai prossimi mesi')}return}
 const old=ed&&F.find(q=>q.id===ed.r),rep=$('rep').checked,rid=rep?old?.id||uid():'',o={id:ed?.id||uid(),a,d,t,c:rem?'':pick,s,n:ed?.n||Date.now(),...(rid||ed?.r?{r:rid||ed.r}:{})};
 ym=t.slice(0,7);if(!await commit(n=>{learn(n);n.P=[...n.P.filter(p=>p.id!==o.id),o];if(old&&!rep)n.F=n.F.filter(q=>q.id!==old.id);if(rep){n.F=[...n.F.filter(q=>q.id!==rid),{id:rid,a,d,s,c:o.c,g:old&&t===ed.t?old.g:g,u:old?.u||t.slice(0,7)}];due(n)}}))return;
 close($('pd'));if(was)toast('Pagamento modificato');else{yay();toast(catOf(o)?`Aggiunto in ${name(catOf(o))}`:'Aggiunto, da classificare')}});
$('cf').onsubmit=once(async()=>{const n=$('cn').value.trim();
 if(!n)return fail('ce','cn','Scrivi il nome della categoria.');if(C.some(c=>c.id!==edC?.id&&c.n.toLowerCase()===n.toLowerCase()))return fail('ce','cn','Hai già una categoria con questo nome.');
 const o={id:edC?.id||uid(),n,k:[...new Set($('ck').value.split(',').map(x=>x.trim()).filter(Boolean))],h:color,i:icon};if(await commit(x=>{x.C=[...x.C.filter(c=>c.id!==o.id),o]}))close($('cd'))});
const delP=async o=>{const r=P.find(p=>p.id===o);if(r&&await commit(n=>{n.P=n.P.filter(p=>p.id!==o)})){toast(F.some(x=>x.id===r.r)?'Eliminato solo per questo mese':'Pagamento eliminato',()=>commit(n=>n.P.push(r)));return true}};
$('pdel').onclick=once(async()=>{if(fx){const x=fx;if(await commit(n=>{n.F=n.F.filter(q=>q.id!==x.id)})){close($('pd'));toast('Spesa fissa tolta',()=>commit(n=>n.F.push(x)))}return}if(await delP(ed?.id))close($('pd'))});
$('cdel').onclick=once(async()=>{const o=C.find(c=>c.id===edC?.id);if(o&&await commit(n=>{n.C=n.C.filter(c=>c.id!==o.id)})){close($('cd'));toast('Categoria eliminata',()=>commit(n=>n.C.push(o)))}});
$('desc').oninput=()=>{$('pe').textContent='';picks()};$('date').oninput=()=>{dt=true;repl()};
$('fx').onclick=e=>{if(e.target.closest('[data-nfx]')){openP();$('rep').checked=true;return}const b=e.target.closest('[data-fx]'),x=b&&F.find(q=>q.id===b.dataset.fx);if(x)openP(null,x)};
$('pick').onclick=e=>{const b=e.target.closest('[data-k]');if(b){pick=b.dataset.k;picks()}};$('cols').onclick=e=>{const h=e.target.dataset.h;if(h){color=+h;face()}};$('ics').onclick=e=>{const b=e.target.closest('[data-i]');if(b){icon=b.dataset.i;face()}};

const show=n=>{root.style.setProperty('--dir',n<v?-1:1);v=n;lim=60;draw();scrollTo(0,0)},move=n=>{ym=addM(ym,n);lim=60;draw()};
const nv=document.querySelector('nav');['home','list','','grid','gear'].forEach((n,i)=>n&&nv.querySelectorAll('button')[i].insertAdjacentHTML('afterbegin',svg(n)));$('add').innerHTML=svg('plus');
for(const [i,n] of[['prev','left'],['next','right'],['pdel','bin'],['cdel','bin'],['ii','down'],['io','scale'],['is','find'],['vi','mic']])$(i).innerHTML=svg(n);document.querySelectorAll('[data-x]').forEach(b=>b.innerHTML=svg('x'));
nv.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='add')openP();else{if(b.dataset.v==='1')f='';show(+b.dataset.v)}};
$('voice').onclick=once(voice);
$('sc').onclick=()=>navigator.clipboard.writeText(link).then(()=>{$('sc').textContent='Copiato'},()=>{$('sc').textContent='Tieni premuto l’indirizzo'});
$('st').oninput=()=>{const o=phrase($('st').value);$('sr').textContent=!$('st').value.trim()?'':o.a?`${o.s==='e'?'Entrata':'Uscita'} di ${money(o.a)}${o.d?', '+o.d+', '+name(auto(o.d)):', manca per cosa'}`:'Non trovo l’importo'};
$('sf').onsubmit=e=>{e.preventDefault();const on=$('son').checked;commit(n=>{n.S.siri=on}).then(k=>{if(k){close($('sd'));toast(on?'Tasto Siri attivo nella Home':'Tasto Siri tolto dalla Home')}})};
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('eye').onclick=()=>commit(n=>{n.S.hide=!S.hide});$('all').onclick=()=>{f='';show(1)};
$('bars').onclick=e=>{const b=e.target.closest('[data-m]');if(b){ym=b.dataset.m;draw()}};$('cats').onclick=e=>{const b=e.target.closest('[data-f]');if(b){f=b.dataset.f;$('q').value='';show(1)}};
$('flt').onclick=e=>{const b=e.target.closest('[data-f]');if(b){const s=$('flt').scrollLeft;f=b.dataset.f;lim=60;draw();$('flt').scrollLeft=s}};$('q').oninput=()=>{lim=60;moves()};
$('cl').onclick=e=>{const b=e.target.closest('[data-c]');if(b)openC(cat(b.dataset.c))};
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
 else if(b.id==='exp')put('pagamenti-'+day()+'.json',dump({P,C,F,S}),'application/json');else if(b.id==='imp')$('file').click();else if(b.id==='upd')update(true);else if(b.id==='siri')openS();
 else if(b.id==='csv'){const q=s=>'"'+String(s).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';put('pagamenti-'+day()+'.csv','\ufeffData;Descrizione;Categoria;Importo\r\n'+newest([...P]).reverse().map(p=>[p.t,q(p.d),q(name(catOf(p))),((p.s==='e'?1:-1)*p.a/100).toFixed(2).replace('.',',')].join(';')).join('\r\n'),'text/csv')}
 else if(b.id==='wipe'){if(!P.length)return toast('Non ci sono pagamenti.');if(Date.now()-arm>4000){arm=Date.now();return toast('Tocca ancora per eliminarli tutti')}arm=0;const o=P;commit(n=>{n.P=[]}).then(k=>k&&toast('Pagamenti eliminati',()=>commit(n=>{n.P=[...o,...n.P]})))}};
$('set').onchange=e=>{const {id,checked,value}=e.target;if(id==='smo')commit(n=>{n.S.mo=checked});if(id==='shi')commit(n=>{n.S.hide=checked});if(id==='scu')commit(n=>{n.S.cur=value});if(id==='sbu'){const b=cents(value.trim());if(value.trim()&&!b){toast('Scrivi una cifra, per esempio 800.');return sets()}commit(n=>{n.S.bud=b}).then(k=>k&&toast(b?'Budget salvato':'Budget tolto'))}};
$('file').onchange=async e=>{const x=e.target.files[0];e.target.value='';if(!x)return;let d;try{d=parse((await x.text()).replace(/^\ufeff/,''))}catch{return toast('Questo file non è una copia di Pagamenti.')}
 const o=[P,C,F],mix=(m,n)=>[...new Map([...m,...n].map(i=>[i.id,i])).values()];if(await commit(n=>{n.P=mix(n.P,d.P);n.C=mix(n.C,d.C);n.F=mix(n.F,d.F);due(n)}))toast(d.P.length===1?'Importato 1 pagamento':`Importati ${d.P.length} pagamenti`,()=>commit(n=>{[n.P,n.C,n.F]=o}))};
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
