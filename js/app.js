/* Telas do Sessão Dupla */
'use strict';
if(window.top!==window.self){document.documentElement.innerHTML='';throw new Error('Este site não abre dentro de outro.')} // contra cliques roubados
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const app=$('#app'),dlg=$('#dlg'),dlg2=$('#dlg2');
const baixo=t=>DB.T[t].toLowerCase().replace(/\bia\b/,'IA');
const br=n=>Number(n).toLocaleString('pt-BR'),dec=(n,c=1)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:c,maximumFractionDigits:c});
const P=()=>Cofre.p,fl=k=>P()?.filmes[k],visto=f=>!!fl(f.k)?.v,quer=f=>!!P()?.listas[0].f.includes(f.k);
const de=k=>{const i=POR.get(k);return i!=null?F[i]:X.get(k)||doPerfil(k)};
const link=f=>'#/filme/'+encodeURIComponent(f.k);
let avT;function avisar(t){const a=$('#aviso');a.textContent=t;a.hidden=false;clearTimeout(avT);avT=setTimeout(()=>a.hidden=true,3200)}
const salvar=()=>Cofre.gravar().catch(e=>avisar(e.message));
/* ---- peças ---- */
const DES={ // ilustração por gênero, para quem não tem pôster (ou enquanto ele não chega)
 0:'<circle cx="60" cy="58" r="24"/><path d="M18 134c2-34 20-46 42-46s40 12 42 46z"/>',1:'<circle cx="60" cy="70" r="36"/><g class="f"><circle cx="47" cy="60" r="5"/><circle cx="73" cy="60" r="5"/><path d="M38 76h44c-3 16-12 22-22 22s-19-6-22-22z"/></g>',
 2:'<path d="M12 72c16-26 32-36 48-36s32 10 48 36c-16 26-32 36-48 36S28 98 12 72z"/><circle class="f" cx="60" cy="72" r="20"/><circle cx="60" cy="72" r="8"/>',3:'<path d="M28 124V66c0-22 14-36 32-36s32 14 32 36v58l-11-11-10 11-11-11-11 11-10-11z"/><g class="f"><circle cx="49" cy="66" r="6"/><circle cx="71" cy="66" r="6"/><ellipse cx="60" cy="85" rx="6" ry="9"/></g>',
 4:'<path d="M60 18l11 27 27-13-9 29 25 11-25 12 9 29-27-13-11 27-11-27-27 13 9-29-25-12 25-11-9-29 27 13z"/><circle class="f" cx="60" cy="72" r="14"/>',5:'<path d="M60 118C24 90 16 74 16 58c0-14 10-23 22-23 10 0 18 6 22 15 4-9 12-15 22-15 12 0 22 9 22 23 0 16-8 32-44 60z"/>',
 6:'<path d="M34 62c0-24 8-34 14-34 5 0 7 4 12 4s7-4 12-4c6 0 14 10 14 34z"/><path d="M10 66h100c0 10-22 16-50 16S10 76 10 66z"/><path d="M36 90h48v10c0 16-12 26-24 26s-24-10-24-26z"/>',7:'<circle cx="86" cy="42" r="15"/><path d="M4 122l38-66 24 38 12-18 38 46z"/>',
 8:'<path d="M20 124V56h10v10h10V56h8V34l12-14 12 14v22h8v10h10V56h10v68z"/><path class="f" d="M50 124v-22c0-8 5-12 10-12s10 4 10 12v22z"/>',9:'<path d="M60 20l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z"/><path d="M34 112h52v8H34z"/>',
 10:'<circle cx="60" cy="70" r="28"/><path d="M8 88c-6-10 14-30 46-42s60-10 62 0-18 28-48 39-56 11-60 3zm8-2c4 5 28 2 50-7s44-23 42-29-24-2-48 7-48 22-44 29z" fill-rule="evenodd"/>',13:'<path d="M14 56h64v52H14zM82 74l24-14v44L82 90z"/><circle cx="32" cy="40" r="13"/><circle cx="62" cy="40" r="13"/>',
 14:'<path d="M44 34l48-10v66a14 12 0 1 1-8-11V48l-32 7v45a14 12 0 1 1-8-11z"/>',15:'<path d="M22 34h76v12H22zM22 108h76v12H22zM30 50h12v54H30zM54 50h12v54H54zM78 50h12v54H78z"/>',16:'<path d="M20 84c0-28 16-44 40-44s40 16 40 44zM14 88h92v10H14zM42 102h8l6 18h8l6-18h8l-9 26H51z"/>',
 17:'<path d="M52 124V30a8 8 0 0 1 16 0v46h10V56a7 7 0 0 1 14 0v34H68v34zM52 96H28V64a7 7 0 0 1 14 0v18h10z"/>',21:'<circle cx="60" cy="72" r="42"/><g class="f"><circle cx="60" cy="48" r="10"/><circle cx="60" cy="96" r="10"/><circle cx="36" cy="72" r="10"/><circle cx="84" cy="72" r="10"/></g>'};
Object.assign(DES,{12:DES[2],18:DES[6],19:DES[0],11:DES[9],22:DES[14],20:DES[21]});
const COR=[['var(--des)','var(--sdes)'],['var(--verm)','var(--dv)'],['var(--sdes)','var(--des)'],['var(--clara)','var(--sdes)'],['var(--verm2)','var(--dv)']];
const desenho=f=>{const g=[3,17,10,16,9,8,5,1,6,4,7,2,12,13,14,22,15,0].find(x=>f.g[0]===x)??f.g.find(x=>DES[x])??21,[a,b]=COR[(f.t.length*7+f.y)%5];return`<svg viewBox="0 0 120 180" aria-hidden="true" style="background:${a};fill:${b};--f:${a}"><g transform="translate(0 -4)">${DES[g]}</g></svg><span class="nome" style="background:${b};color:${a}">`};
const po=(f,g)=>{const u=poster(f,g);return`<span class="po${visto(f)?' ja':''}" data-p="${esc(f.k)}">${desenho(f)}${esc(T(f))}</span>${u?`<img src="${esc(u)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:''}</span>`};
let fOk=0,fNo=0;
document.addEventListener('load',e=>{if(e.target.tagName==='IMG'){fOk++;$('#bloq')?.remove()}},true);
document.addEventListener('error',e=>{if(e.target.tagName!=='IMG')return;e.target.remove();if(++fNo===8&&!fOk){const d=document.createElement('p');d.id='bloq';d.textContent='As fotos dos filmes não estão chegando aqui. Se você abriu dentro de um aplicativo, abra no Chrome, com internet.';document.querySelector('.topo').after(d)}},true);
const nota=f=>f.tipo?(f.nt?`<span class="no" title="Nota do público, de 0 a 10">★ ${dec(f.nt)}</span>`:''):f.v?`<span class="no" title="Média no Letterboxd (amostra), de 0 a 5">★ ${dec(f.r)}</span>`:f.iv?`<span class="no" title="Nota no IMDb, de 0 a 10">IMDb ${dec(f.ir)}</span>`:'';
const acoes=f=>`<div class="ac"><button data-a="quer" data-k="${esc(f.k)}" aria-pressed="${quer(f)}">Quero ver</button><button data-a="visto" data-k="${esc(f.k)}" aria-pressed="${visto(f)}">Já vi</button></div>`;
const cartao=(f,o={})=>`<li class="fi${visto(f)?' visto':''}" data-c="${esc(f.k)}">${o.pos?`<span class="pos">${o.pos}</span>`:''}<a href="${link(f)}">${po(f)}<span class="tt" data-t="${esc(f.k)}">${esc(T(f))}</span><span class="me">${f.y||''} ${nota(f)}</span>${o.sub?`<span class="me">${esc(o.sub)}</span>`:''}</a>${acoes(f)}</li>`;
const vistos=new IntersectionObserver(es=>{const L=[];for(const e of es)if(e.isIntersecting){vistos.unobserve(e.target);const f=de(e.target.dataset.p);if(f)L.push(f)}if(L.length)completar(L)},{rootMargin:'200px'});
const observar=r=>$$('[data-p]',r).forEach(e=>vistos.observe(e));
function grade(el,L,o={}){ // lista com "mostrar mais"
  let n=0;const passo=o.passo||48;el.innerHTML='<ul class="gr"></ul><div class="mais"><button class="b s">Mostrar mais</button></div>';const u=$('ul',el),m=$('.mais',el);
  const mais=()=>{const t=document.createElement('template');t.innerHTML=L.slice(n,n+passo).map((f,i)=>cartao(f,{pos:o.pos&&n+i+1,sub:o.sub&&o.sub(f)})).join('');observar(t.content);u.append(t.content);n+=passo;m.hidden=n>=L.length};
  $('button',m).onclick=mais;mais();if(!L.length)el.innerHTML=`<div class="vazio"><p>${o.vazio||'Nenhum filme com esses filtros. Tire um deles para ver mais.'}</p></div>`;
}
document.addEventListener('completado',e=>{for(const f of e.detail){const k=CSS.escape(f.k);$$(`[data-t="${k}"]`).forEach(x=>x.textContent=T(f));const u=poster(f);$$(`[data-p="${k}"]`).forEach(x=>{$('.nome',x).textContent=T(f);if(u&&!$('img',x)&&!f.p){const i=new Image();i.alt='';i.referrerPolicy='no-referrer';i.src=u;x.append(i)}})}});
/* ---- ações de perfil ---- */
function precisa(){if(P())return true;telaConta('Para guardar o que você viu, quer ver e achou dos filmes, entre no seu perfil. É grátis e fica só neste navegador.');return false}
function marcar(f,c={}){const x=P().filmes[f.k]||(P().filmes[f.k]={});Object.assign(x,c);x.u=Date.now();lembrar(f);if(c.v){x.d=x.d||Date.now();const q=P().listas[0].f,i=q.indexOf(f.k);if(i>=0)q.splice(i,1)}if(!x.v&&!x.c&&!x.n)delete P().filmes[f.k];salvar();repintar(f)}
function repintar(f){const k=CSS.escape(f.k);$$(`[data-c="${k}"]`).forEach(e=>e.classList.toggle('visto',visto(f)));$$(`[data-p="${k}"]`).forEach(e=>e.classList.toggle('ja',visto(f)));$$(`[data-k="${k}"]`).forEach(b=>{const v=b.dataset.a==='visto'?visto(f):b.dataset.a==='quer'?quer(f):null;if(v!=null)b.setAttribute('aria-pressed',v)})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const f=de(b.dataset.k);if(!f||!precisa())return;e.preventDefault();
  if(b.dataset.a==='visto'){const v=!visto(f);marcar(f,v?{v:1}:{v:0,n:0});avisar(v?'Marcado como já visto':'Desmarcado')}
  if(b.dataset.a==='quer'){const L=P().listas[0].f,i=L.indexOf(f.k);i<0?L.unshift(f.k):L.splice(i,1);lembrar(f);salvar();repintar(f);avisar(i<0?'Guardado em Quero ver':'Tirado de Quero ver')}
});
const gosto=()=>{const o=[];if(P())for(const[k,x]of Object.entries(P().filmes)){const f=de(k);if(!f||f.tipo||!x.v)continue;const n=x.n||0;o.push([f,n?n>=4.5?2:n>=4?1.2:n>=3?.4:n>=2?-.6:-1.2:.6])}return o};
const foraDe=()=>new Set([...Object.entries(P()?.filmes||{}).filter(([,x])=>x.v).map(([k])=>k),...(P()?.pular||[])]);
/* ---- caixa de busca com sugestões ---- */
let sq=0;
function misturar(q){const n=norm(q),art=/^(the|a|an|o|os|as|um|uma) /,g=f=>{const N=f.tipo?f.nx:nm(f).filter(Boolean);return N.some(t=>t===n||t.replace(art,'')===n)?3:N.some(t=>t.startsWith(n)||t.replace(art,'').startsWith(n))?2:1},peso=f=>f.tipo?(f.pop||0)/100-(f.fmt>0?.12:0):Math.min(1,Math.log10(1+f.v)/3.8);
  return[...buscar(q,8),...buscarX(q,8)].map(f=>[g(f)+peso(f)*.95,f]).sort((a,b)=>b[0]-a[0]).slice(0,10).map(x=>x[1])}
function ligarBusca(cx,aoEscolher,modo){
  const loc=q=>modo==='serie'||modo==='anime'?buscarX(q,9,modo):modo==='tudo'?misturar(q):buscar(q,8),on=q=>modo==='anime'?Promise.resolve([]):modo==='serie'?buscarSerieOnline(q):modo==='tudo'?Promise.allSettled([buscarOnline(q),buscarSerieOnline(q)]).then(r=>r.flatMap(x=>(x.value||[]).slice(0,4))):buscarOnline(q);
  const inp=$('input',cx),ul=$('.sug',cx);let L=[],s=-1,t,n=0;
  const pinta=()=>{ul.innerHTML=L.map((f,i)=>`<li role="option" id="op${n}-${i}" aria-selected="${i===s}"><button type="button" tabindex="-1" data-i="${i}">${po(f)}<span>${esc(T(f))}<small>${f.tipo?(f.tipo==='anime'?'Anime':'Série')+(f.y?', '+f.y:''):f.y}${f.pt&&norm(f.pt)!==norm(f.t)?', '+esc(f.t):''}</small></span></button></li>`).join('');ul.hidden=!L.length;inp.setAttribute('aria-expanded',!!L.length);s>=0?inp.setAttribute('aria-activedescendant',`op${n}-${s}`):inp.removeAttribute('aria-activedescendant')};
  const limpa=q=>q.replace(/^\s*(eu\s+)?(gostei|curti|amei|adorei|gosto|amo|adoro)(\s+muito)?(\s+d[eoa]s?)?\s+/i,'');
  inp.oninput=()=>{clearTimeout(t);const q=limpa(inp.value);n++;const eu=n;L=q.trim().length>1?loc(q):[];s=-1;pinta();
    if(q.trim().length>3)t=setTimeout(async()=>{try{const o=await on(q);if(eu!==n)return;const novo=o.filter(f=>!L.includes(f));if(novo.length){L=[...L,...novo].sort((a,b)=>(nm(b).includes(norm(q))?1:0)-(nm(a).includes(norm(q))?1:0)).slice(0,10);pinta()}}catch{}},450)};
  const vai=f=>{L=[];pinta();inp.value='';aoEscolher(f)};
  inp.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!L.length)return;e.preventDefault();s=(s+(e.key==='ArrowDown'?1:-1)+L.length)%L.length;pinta();ul.children[s]?.scrollIntoView({block:'nearest'})}else if(e.key==='Enter'){e.preventDefault();if(L.length)vai(L[Math.max(0,s)])}else if(e.key==='Escape'){L=[];pinta()}};
  ul.onclick=e=>{const b=e.target.closest('button');if(b)vai(L[+b.dataset.i])};inp.onblur=()=>setTimeout(()=>{if(!cx.contains(document.activeElement)){ul.hidden=true}},180);
}
const caixa=(rot,ph)=>{const id='b'+(++sq);return`<div class="busca"><label class="sr" for="${id}">${rot}</label><input class="campo" id="${id}" type="search" placeholder="${ph}" autocomplete="off" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="${id}l"><ul class="sug" id="${id}l" role="listbox" hidden></ul></div>`};
/* ================= RODA ================= */
const Roda={alvo:null,gen:null,L:[],pos:0,modo:null,pq:new Map(),todos:[],pag:0,tipos:new Set(LS.get('sd.tipos',['filme']).filter(x=>['filme','serie','anime'].includes(x)))};if(!Roda.tipos.size)Roda.tipos.add('filme');
const NT={filme:'Filmes',serie:'Séries',anime:'Animes'},umTipo=f=>f.tipo==='serie'?'Série':f.tipo==='anime'?'Anime':'Filme';
const minhaRoda=()=>P()?(P().roda||(P().roda=[])):(Roda.sem||(Roda.sem=LS.get('sd.roda',[])));
const gostoX=t=>{const o=[];if(P())for(const[k,x]of Object.entries(P().filmes)){const f=x.v&&/^(tv|an):/.test(k)&&de(k);if(f&&f.tipo===t&&(!x.n||x.n>=3))o.push([f,x.n?x.n-2:1])}return o};
/* filmes, séries e animes se cruzam pelo gênero */
const PG=g=>g===0?.35:g===9||g===21?0:1;
function cruzar(a,t,n=100){const src=t==='filme'?F.slice(0,CORE()).filter(f=>f.v>=60):XT[t].filter(f=>f.nt&&f.pop>=18),A=a.g.filter(PG),z=[];
  for(const x of src){let c=0;for(const g of x.g)if(A.includes(g))c+=PG(g);if(!c&&A.length)continue;z.push([c*1.5-x.g.filter(g=>PG(g)===1&&!A.includes(g)).length*.35+(x.sc-6)*1.1-Math.abs((x.y||2005)-(a.y||2005))/70,x])}
  return umaPorFranquia(z.sort((p,q)=>q[0]-p[0]).slice(0,n*5).map(x=>x[1])).slice(0,n)}
function doGosto(t,fora){ // indicações do perfil para cada tipo
  if(t==='filme'){const R=recomendar(gosto(),fora,150);if(R.length){R.forEach(x=>Roda.pq.set(x[1],x[2]));return R.map(x=>x[1])}}
  const X_=gostoX(t),S=new Map();for(const[f,w]of X_)(t==='filme'?[]:parecidosX(f,40)).forEach((x,k)=>{if(fora.has(x.k))return;S.set(x,(S.get(x)||0)+w*(1-k/50));Roda.pq.has(x)||Roda.pq.set(x,f)});
  const base=[...gosto().filter(x=>x[1]>0),...gostoX('serie'),...gostoX('anime')].sort((a,b)=>b[1]-a[1]).slice(0,12);for(const[f,w]of base)if(f.tipo!==t)cruzar(f,t,40).forEach((x,k)=>{if(fora.has(x.k))return;S.set(x,(S.get(x)||0)+w*.45*(1-k/50));Roda.pq.has(x)||Roda.pq.set(x,f)});
  return[...S].sort((a,b)=>b[1]-a[1]).slice(0,300).map(x=>x[0])}
const intercalar=Ls=>{const o=[],S=new Set();for(let i=0;i<150&&o.length<300;i++)for(const l of Ls){const f=l[i];if(!f)continue;const k=norm(f.t)+'~'+f.y;if(S.has(k))continue;S.add(k);o.push(f)}return o};
const guardarRoda=()=>P()?salvar():LS.set('sd.roda',Roda.sem);
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const maisVistos=(t,f=()=>1)=>F.slice(0,CORE()).filter(x=>f(x)&&x.sc>=t);
function telaRoda(){
  if(Roda.modo==='perfil'&&!P())Roda.modo=null;const temGosto=()=>gosto().some(x=>x[1]>0)||gostoX('serie').length||gostoX('anime').length;
  if(!Roda.modo)Roda.modo=!Roda.alvo&&Roda.gen==null&&gosto().filter(x=>x[1]>0).length>=5?'perfil':'auto';
  if(Roda.modo==='auto'&&!Roda.alvo&&Roda.gen==null)Roda.alvo=de('city-of-god');
  app.innerHTML=`<section class="palco"><div class="w">
  <div class="abre"><div class="linha topoR"><div class="linha tipos"><span id="oq">O que vai na roda?</span><div class="chips" role="group" aria-labelledby="oq">${Object.entries(NT).map(([k,n])=>`<button class="tipo" data-tp="${k}"><i aria-hidden="true"></i>${n}</button>`).join('')}</div></div><div class="chips rol modos" role="group" aria-label="Como a roda é montada"><button class="chip" data-w="auto">Parecidos com algo que gostei</button><button class="chip" data-w="minha">Eu monto a roda</button><button class="chip" data-w="perfil">Automática, pelo meu perfil</button></div></div><div class="tit"><h1 id="per"></h1>${caixa('Título de que você gostou','Digite um filme, série ou anime')}</div>
  <div class="chips rol" id="gens" role="group" aria-label="Ou comece por um gênero">${DB.G.map((g,i)=>[g,i]).filter(([,i])=>i<18&&i!==11||i===19||i===22).map(([g,i])=>`<button class="chip" data-g="${i}" aria-pressed="${Roda.gen===i}">${g}</button>`).join('')}</div></div>
  <div class="duo"><div><div class="roda" tabindex="0" role="group" aria-label="Roda de filmes. Use as setas para girar."><div class="disco"></div><div id="slots"></div><button class="cubo" id="cubo"></button><span class="ponta"></span></div>
  <div class="ctl"><button class="b s" id="ant" aria-label="Filme anterior">Voltar um</button><button class="b" id="girar">Girar a roda</button><button class="b s" id="prox" aria-label="Próximo filme">Avançar um</button></div><div class="ctl"><button class="b s" id="troca">Nova roda</button></div></div>
  <div class="par" id="par" aria-live="polite"></div></div></div></section>
  <div class="w pg" id="abaixo"></div>`;
  ligarBusca($('.busca'),f=>Roda.modo==='minha'?porNaRoda(f):mirar(f),'tudo');{const i=$('.busca input');i.addEventListener('focus',()=>{if(!DB.animeOk)carregarAnimes().then(()=>i.value&&i.dispatchEvent(new Event('input'))).catch(()=>{})},{once:true})}
  $$('[data-tp]').forEach(b=>b.onclick=()=>{const t=b.dataset.tp;if(Roda.tipos.has(t)){if(Roda.tipos.size===1)return avisar('Deixe pelo menos um ligado');Roda.tipos.delete(t)}else Roda.tipos.add(t);LS.set('sd.tipos',[...Roda.tipos]);if(Roda.modo==='minha')pintaTipos();else encher()});
  const pintaTipos=()=>$$('[data-tp]').forEach(b=>b.setAttribute('aria-pressed',Roda.tipos.has(b.dataset.tp)));$$('[data-w]').forEach(b=>b.onclick=()=>trocar(b.dataset.w));
  $$('[data-g]').forEach(b=>b.onclick=()=>{Roda.modo='auto';Roda.gen=+b.dataset.g;Roda.alvo=null;encher();$$('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  const el=$('.roda'),CAB=10;let passo=Math.PI/5,arr=null,anim=0,sel=-1;const slots=new Map();
  const base=()=>innerWidth<=860?Math.PI/2:0,mod=(a,n)=>((a%n)+n)%n;
  // os filmes ficam fixos na roda; girar só muda qual deles para na seta
  function montar(L){
    slots.forEach(d=>d.remove());slots.clear();Roda.L=L;const N=L.length;if(!N)return;passo=2*Math.PI/N;
    const w=Math.min(14.2,N>1?200*.375*Math.sin(Math.PI/N)/1.62:14.2);
    L.forEach((f,k)=>{const d=document.createElement('button');d.className='slot';d.tabIndex=-1;d.innerHTML=po(f);d.dataset.i=k;d.setAttribute('aria-label',T(f));if(new Set(L.map(umTipo)).size>1)$('.po',d).insertAdjacentHTML('beforeend',`<span class="sel-t t-${f.tipo||'filme'}">${umTipo(f)}</span>`);d.style.width=w+'cqw';d.style.margin=`${-w*.75}cqw 0 0 ${-w/2}cqw`;const g=$('img',d);if(g){g.loading='eager';g.draggable=false}$('#slots').append(d);slots.set(k,d)})}
  function desenha(){
    const N=Roda.L.length;if(!N)return;const c=mod(Math.round(Roda.pos),N),b=base(),R=el.clientWidth*.375;
    for(const[k,d]of slots){let q=mod(k-Roda.pos,N);if(q>N/2)q-=N;const a=b+q*passo,j=1+.14*Math.max(0,1-Math.abs(q));d.style.transform=`translate(${Math.cos(a)*R}px,${Math.sin(a)*R}px) scale(${j})`;d.classList.toggle('sel',k===c)}
  }
  function parou(){const N=Roda.L.length;if(!N)return;Roda.pos=mod(Math.round(Roda.pos),N);const f=Roda.L[Roda.pos];if(f.k!==sel){sel=f.k;ficha(f)}}
  function ir(p,ms=380,fim){cancelAnimationFrame(anim);if(calmo()){Roda.pos=p;desenha();parou();fim&&fim();return}const a=Roda.pos,t0=performance.now();(function q(t){if(!el.isConnected)return;const x=Math.min(1,Math.max(0,(t-t0)/ms)),e=1-Math.pow(1-x,3.2);Roda.pos=a+(p-a)*e;desenha();if(x<1)anim=requestAnimationFrame(q);else{Roda.pos=p;desenha();parou();fim&&fim()}})(t0)}
  function trocar(m){
    if(m==='perfil'){if(!P())return telaConta('Com um perfil, a roda se monta sozinha com o que combina com você.');if(!temGosto()){location.hash='#/voce';return avisar('Marque alguns filmes de que você gostou para a roda se montar.')}}
    Roda.modo=m;if(m!=='auto'){Roda.alvo=null;Roda.gen=null}else if(!Roda.alvo&&Roda.gen==null)Roda.alvo=de('city-of-god');encher()}
  function porNaRoda(f){const L=minhaRoda();if(L.includes(f.k))return avisar(T(f)+' já está na roda');if(L.length>=24)return avisar('A roda aceita até 24 filmes. Tire um para colocar outro.');L.push(f.k);lembrar(f);guardarRoda();encher(L.length-1);avisar(T(f)+' entrou na sua roda')}
  function ficha(f){const a=Roda.alvo||Roda.pq.get(f),mi=Roda.modo==='minha';
    $('#par').innerHTML=`<p class="pq">${mi?'Da sua roda, saiu:':a?`Você gostou de <span data-t="${esc(a.k)}">${esc(T(a))}</span>? Então veja:`:`Um dos melhores de ${esc((DB.G[Roda.gen]||'').toLowerCase())}:`}</p>
    <div class="t"><a href="${link(f)}">${po(f,1)}</a><div><h2 data-t="${esc(f.k)}">${esc(T(f))}</h2><p>${f.tipo?umTipo(f)+(f.y?', ':''):''}${f.y||''}${f.d?', de '+esc(dirs(f).slice(0,2).join(' e ')):''}<br>${nota(f)}</p>${a?`<p>Combina porque ${esc(motivo(a,f))}.</p>`:`<p>${(f.tipo?f.gs.slice(0,4).map(esc):f.g.map(g=>DB.G[g])).join(', ')}</p>`}</div></div>
    <div class="linha"><button class="b" id="alvo">${a||mi?'Ver parecidos com este':'Foi desse que eu gostei'}</button><a class="b s" href="${link(f)}">Ver detalhes</a></div>
    <div class="linha"><button class="b s m" data-a="quer" data-k="${esc(f.k)}" aria-pressed="${quer(f)}">Quero ver</button><button class="b s m" data-a="visto" data-k="${esc(f.k)}" aria-pressed="${visto(f)}">Já vi</button></div>`;
    $('#alvo').onclick=()=>mirar(f);observar($('#par'))}
  function encher(ini=0){
    const mo=Roda.modo;$$('[data-w]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.w===mo));$('#gens').hidden=mo!=='auto';$('.tipos').hidden=mo==='minha';$$('[data-g]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.g===Roda.gen));
    $('#per').textContent=mo==='minha'?'O que entra na sua roda?':mo==='perfil'?'A roda do seu gosto':'Do que você gostou?';$('.busca input').placeholder=mo==='minha'?'Filme, série ou anime para colocar na roda':'Digite um filme, série ou anime';pintaTipos();
    if(!DB.animeOk&&(mo==='minha'?minhaRoda().some(k=>k.startsWith('an:')&&!de(k)):Roda.tipos.has('anime'))){$('#par').innerHTML='<p>Carregando os animes…</p>';return carregarAnimes().then(()=>el.isConnected&&encher(ini)).catch(()=>{Roda.tipos.delete('anime');Roda.tipos.add('filme');avisar('Os animes não carregaram agora.');encher(ini)})}
    Roda.pq=new Map();if(Roda.tipos.has('serie')&&mo!=='minha')encherTV();if(mo!=='auto')return encherModo(mo,ini);
    const a=Roda.alvo;
    const porTipo=t=>{
      if(!a)return t==='filme'?maisVistos(7.6,f=>f.g.includes(Roda.gen)&&(f.g[0]===Roda.gen||f.g[1]===Roda.gen)&&f.v>80&&!f.g.includes(21)).sort((x,y)=>y.sc-x.sc).slice(0,150):XT[t].filter(f=>f.g.includes(Roda.gen)&&f.nt&&f.pop>=18).sort((x,y)=>y.sc-x.sc).slice(0,500);
      if(a.tipo||t!=='filme')return a.tipo===t?parecidosX(a,100):cruzar(a,t);
      const b=parecidos(a),tm=porTema(a),j=tm!=null?b.filter(f=>f.th.includes(tm)):[],L=[...j,...b.filter(f=>!j.includes(f))];
      return[...L,...recomendar([[a,2],...b.slice(0,14).map(f=>[f,.6])],new Set([a.k,...L.map(f=>f.k)]),96).map(x=>x[1])]};
    Roda.todos=intercalar(Object.keys(NT).filter(t=>Roda.tipos.has(t)).map(t=>umaPorFranquia(porTipo(t),a?.tipo?bases(a):[])));Roda.todos=Roda.todos.slice(0,Math.max(CAB,Math.floor(Roda.todos.length/CAB)*CAB));
    $('#cubo').innerHTML=a?po(a):`<span class="gen">${DB.G[Roda.gen]}</span>`;$('#cubo').setAttribute('aria-label',a?'Escolhido: '+T(a):'Gênero: '+DB.G[Roda.gen]);observar($('#cubo'));Roda.pag=0;$$('.ctl').forEach(x=>x.hidden=!Roda.todos.length);pagina();abaixo()}
  function pagina(){cancelAnimationFrame(anim);sel=-1;montar(Roda.todos.slice(Roda.pag*CAB,Roda.pag*CAB+CAB));if(!Roda.L.length)$('#par').innerHTML='<h2>Nada com essa combinação</h2><p>Ligue outro tipo ali em cima ou troque o gênero.</p>';completar(Roda.L);$('#troca').hidden=!Roda.todos.length;observar($('#slots'));Roda.pos=-3;ir(0,900)}
  function encherModo(mo,ini){sel=-1;cancelAnimationFrame(anim);
    if(mo==='perfil')Roda.L=intercalar(Object.keys(NT).filter(t=>Roda.tipos.has(t)).map(t=>umaPorFranquia(doGosto(t,foraDe()),[...gostoX(t)].flatMap(x=>bases(x[0])))));else Roda.L=minhaRoda().map(de).filter(Boolean);
    const vazia=!Roda.L.length;$('#cubo').innerHTML=`<span class="gen">${mo==='perfil'?'Seu gosto':vazia?'Roda vazia':'Sua roda'}</span>`;$('#cubo').setAttribute('aria-label',mo==='perfil'?'Roda do seu gosto':'Sua roda');
    const U=Roda.todos=Roda.L;$('#troca').hidden=vazia;montar(mo==='minha'?U:[]);$$('.ctl').forEach(x=>x.hidden=vazia);
    if(vazia)$('#par').innerHTML='<h2>Monte a sua roda</h2><p>Digite um filme, uma série ou um anime lá em cima e ele entra na roda. Misture como quiser, até 24, e gire para sortear.</p>';else if(mo==='perfil'){Roda.pag=0;pagina()}else{observar($('#slots'));Roda.pos=ini-3;ir(ini,900)}
    const b=$('#abaixo');if(mo==='perfil'){b.innerHTML='<div class="cab"><h2>Mais opções para o seu gosto</h2><p>É daqui que saem as suas rodas. Muda conforme você marca o que viu e dá notas.</p></div><div id="ls"></div>';grade($('#ls'),U,{passo:24,sub:f=>(f.tipo?umTipo(f)+'. ':'')+(Roda.pq.get(f)?'Porque você viu '+T(Roda.pq.get(f)):'')});return}
    b.innerHTML=U.length?`<div class="cab"><h2>O que está na sua roda</h2><p>${P()?'Guardada no seu perfil.':'Guardada só neste navegador. Com login ela fica no seu perfil.'}</p></div><ul class="gr">${U.map(f=>`<li class="fi"><a href="${link(f)}">${po(f)}<span class="tt" data-t="${esc(f.k)}">${esc(T(f))}</span><span class="me">${f.tipo?umTipo(f)+' ':''}${f.y||''} ${nota(f)}</span></a><div class="ac"><button data-tira="${esc(f.k)}">Tirar da roda</button></div></li>`).join('')}</ul>`:'';observar(b);
    $$('[data-tira]',b).forEach(x=>x.onclick=()=>{const L=minhaRoda();L.splice(L.indexOf(x.dataset.tira),1);guardarRoda();encher()})}
  function mirar(f){Roda.modo='auto';Roda.alvo=f;Roda.gen=null;$$('[data-g]').forEach(x=>x.setAttribute('aria-pressed',false));encher();if(scrollY>200)scrollTo({top:0})}
  function abaixo(){const a=Roda.alvo,b=$('#abaixo');
    const mix=Roda.tipos.size>1||!Roda.tipos.has('filme'),st=f=>[f.tipo?umTipo(f):Roda.tipos.size>1?'Filme':'',f.tipo?subX(f):''].filter(Boolean).join(', ');
    if(mix||a?.tipo){const L=Roda.todos.slice().sort((x,y)=>y.sc-x.sc);b.innerHTML=`<div class="cab"><h2>${a?`Mais para quem gostou de <span data-t="${esc(a.k)}">${esc(T(a))}</span>`:`Os melhores de ${DB.G[Roda.gen].toLowerCase()}`}</h2><p>Os mais bem avaliados vêm primeiro.</p></div><div id="ls"></div>`;grade($('#ls'),L,{passo:24,sub:st});return}
    if(!a){b.innerHTML=`<div class="cab"><h2>Os melhores de ${DB.G[Roda.gen].toLowerCase()}</h2><p>Do mais bem avaliado para o menos.</p></div><div id="ls"></div>`;grade($('#ls'),listaDe({genero:Roda.gen},240),{pos:1,passo:24});return}
    const t=porTema(a);const pinta=m=>{$$('[data-m]',b).forEach(x=>x.setAttribute('aria-pressed',x.dataset.m===m));const L=m==='t'?listaDe({filme:a,so:1},180):parecidos(a).slice().sort((x,y)=>y.sc-x.sc);grade($('#ls'),L,{passo:24})};
    b.innerHTML=`<div class="cab"><h2>Mais filmes para quem gostou de <span data-t="${esc(a.k)}">${esc(T(a))}</span></h2><p>Os mais bem avaliados vêm primeiro.</p><div class="chips"><button class="chip" data-m="p">Quem gostou também gostou</button>${t!=null?`<button class="chip" data-m="t">Mesmo tema: ${esc(DB.T[t].toLowerCase())}</button>`:''}</div></div><div id="ls"></div>`;
    $$('[data-m]',b).forEach(x=>x.onclick=()=>pinta(x.dataset.m));pinta(t!=null&&DB.raro[t]>4.2?'t':'p')}
  // interação
  const ang=e=>{const r=el.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
  el.onpointerdown=e=>{if(e.target.closest('.cubo'))return;cancelAnimationFrame(anim);arr={a:ang(e),m:0,v:0,t:performance.now(),x:e.target.closest('.slot')};el.setPointerCapture(e.pointerId);el.classList.add('arr')};
  el.onpointermove=e=>{if(!arr)return;const a=ang(e);let d=a-arr.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;arr.a=a;arr.m+=Math.abs(d);const t=performance.now();arr.v=.7*arr.v+.3*(-d/passo)/Math.max(1,t-arr.t);arr.t=t;Roda.pos-=d/passo;desenha()};
  el.onpointerup=el.onpointercancel=()=>{if(!arr)return;const g=arr;arr=null;el.classList.remove('arr');if(g.m<.05&&g.x){const N=Roda.L.length;let d=mod(+g.x.dataset.i-Roda.pos,N);if(d>N/2)d-=N;return ir(Math.round(Roda.pos+d))}const q=performance.now()-g.t>80?0:g.v*420;ir(Math.round(Roda.pos+Math.max(-14,Math.min(14,q))),Math.min(1600,380+Math.abs(q)*130))};
  el.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d&&e.target===el){e.preventDefault();ir(Math.round(Roda.pos)+d)}};
  $('#prox').onclick=()=>ir(Math.round(Roda.pos)+1);$('#ant').onclick=()=>ir(Math.round(Roda.pos)-1);
  $('#girar').onclick=()=>{const N=Roda.L.length;if(N<2)return;ir(Math.round(Roda.pos)+N*Math.max(2,Math.round(24/N))+1+Math.floor(Math.random()*(N-1)),2800)};
  $('#troca').onclick=()=>{const b=$('#troca');
    if(Roda.modo==='minha'){if(!b.dataset.c){b.dataset.c=1;b.textContent='Tirar todos e começar outra?';setTimeout(()=>{delete b.dataset.c;if(b.isConnected)b.textContent='Nova roda'},4000);return}delete b.dataset.c;b.textContent='Nova roda';minhaRoda().length=0;guardarRoda();encher();$('.busca input').focus();return}
    if((Roda.pag+1)*CAB<Roda.todos.length)Roda.pag++;else{const n=Roda.todos.length;encher();avisar(Roda.todos.length>n?'Chegaram mais opções. Comecei uma roda nova.':n<=CAB?'Essas são todas as opções dessa combinação. Ligue outro tipo ou troque o gênero.':'Você já viu todas as opções. Voltei para a primeira roda.');return}pagina()};
  $('#cubo').onclick=()=>{if(Roda.alvo)location.hash=link(Roda.alvo)};
  const ro=new ResizeObserver(()=>el.isConnected?desenha():ro.disconnect());ro.observe(el);encher();
}
/* ================= EXPLORAR ================= */
const Fil={q:'',g:'',t:'',l:'',d:'',o:'nota',osc:false,nv:false};
function telaExplorar(){
  const ls=new Map();F.forEach(f=>f.lang&&ls.set(f.lang,(ls.get(f.lang)||0)+1));const L=[...ls].filter(x=>x[0]!=='xx').map(([l,n])=>[l,idioma(l),n]).sort((a,b)=>a[1].localeCompare(b[1],'pt'));
  const op=(L,v)=>L.map(([a,b])=>`<option value="${esc(a)}"${String(v)===String(a)?' selected':''}>${esc(b)}</option>`).join('');
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>Todos os filmes</h1><p>${br(F.length)} filmes, de 1874 a 2026. Combine os filtros como quiser.</p></div>
  <div class="filtros"><label class="r">Título ou diretor<input class="campo" type="search" id="q" value="${esc(Fil.q)}"></label>
  <label class="r">Gênero<select class="campo" id="g"><option value="">Todos</option>${op(DB.G.map((x,i)=>[i,x]).sort((a,b)=>a[1].localeCompare(b[1],'pt')),Fil.g)}</select></label>
  <label class="r">Tema<select class="campo" id="t"><option value="">Todos</option>${op(DB.T.map((x,i)=>[i,x]).sort((a,b)=>a[1].localeCompare(b[1],'pt')),Fil.t)}</select></label>
  <label class="r">Idioma original<select class="campo" id="l"><option value="">Todos</option>${op(L,Fil.l)}</select></label>
  <label class="r">Década<select class="campo" id="d"><option value="">Todas</option>${op(Array.from({length:16},(_,i)=>2020-i*10).map(d=>[d,d]),Fil.d)}</select></label>
  <label class="r">Ordem<select class="campo" id="o">${op([['nota','Melhor avaliados'],['pop','Mais vistos'],['novo','Mais novos'],['velho','Mais antigos'],['joia','Joias pouco vistas']],Fil.o)}</select></label>
  <label class="cx"><input type="checkbox" id="osc"${Fil.osc?' checked':''}>Indicados ao Oscar</label>${P()?`<label class="cx"><input type="checkbox" id="nv"${Fil.nv?' checked':''}>Esconder os que já vi</label>`:''}</div><p id="qt" role="status"></p><div id="ls"></div></div>`;
  let t;const roda=()=>{for(const k of['q','g','t','l','d','o'])Fil[k]=$('#'+k).value;Fil.osc=$('#osc').checked;Fil.nv=!!$('#nv')?.checked;const q=norm(Fil.q),g=Fil.g,te=Fil.t,l=Fil.l,d=Fil.d;
    let L=F.filter(f=>(!g||f.g.includes(+g))&&(!te||f.th.includes(+te))&&(!l||f.lang===l)&&(!d||Math.floor(f.y/10)*10===+d)&&(!Fil.osc||f.o)&&(!Fil.nv||!visto(f))&&(!q||nm(f).some(x=>x.includes(q))||f.d&&norm(f.d).includes(q))&&(Fil.o!=='joia'||f.v>=25&&f.v<160&&f.sc>7.2));
    const pop=f=>f.v*400+f.iv;L.sort({nota:(a,b)=>b.sc-a.sc,pop:(a,b)=>pop(b)-pop(a),novo:(a,b)=>b.y-a.y||pop(b)-pop(a),velho:(a,b)=>a.y-b.y||pop(b)-pop(a),joia:(a,b)=>b.sc-a.sc}[Fil.o]);
    $('#qt').textContent=L.length===1?'1 filme':br(L.length)+' filmes';grade($('#ls'),L)};
  $$('.filtros select,.filtros [type=checkbox]').forEach(e=>e.onchange=roda);$('#q').oninput=()=>{clearTimeout(t);t=setTimeout(roda,250)};roda();
}
/* ================= RANKINGS / ANO / DIRETORES / OSCAR ================= */
function telaRank(q){
  const lb=q!=='imdb',L=lb?DB.lb500.map(i=>F[i]):DB.imdb250.map(x=>F[x[0]]),N=new Map(DB.imdb250);if(L.some(f=>!f))return carregando('ext',()=>telaRank(q));
  const v=L.filter(visto).length;
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>${lb?'Os 500 melhores do Letterboxd':'Os 250 melhores do IMDb'}</h1><p>${lb?'Lista oficial, na ordem publicada em 29 de dezembro de 2026.':'Ordem e notas de 30 de dezembro de 2026.'}</p><div class="chips"><a class="chip" href="#/melhores/letterboxd" ${lb?'aria-current="page"':''} aria-pressed="${lb}" role="button">Letterboxd</a><a class="chip" href="#/melhores/imdb" aria-pressed="${!lb}" role="button">IMDb</a></div>${P()?`<p><strong>Você já viu ${v} de ${L.length}.</strong></p><div class="prog"><i style="width:${v/L.length*100}%"></i></div>`:''}</div><div id="ls"></div></div>`;
  grade($('#ls'),L,{pos:1,passo:50,sub:lb?null:f=>'IMDb '+dec(N.get(f.i))});
}
const Ano={y:2026,o:'nota',inv:false,g:'',m:'',nv:false,osc:false};
const MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const dia=f=>f.dt?`${f.dt%100}${f.dt%100===1?'º':''} de ${MESES[Math.floor(f.dt/100)-1].toLowerCase()}`:'';
function telaAno(q){if(+q)Ano.y=Math.min(2026,Math.max(1874,+q));
  const op=(L,v)=>L.map(([a,b])=>`<option value="${a}"${String(v)===String(a)?' selected':''}>${esc(b)}</option>`).join('');
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>Filmes de <span id="an"></span></h1>
  <div class="chips rol" id="dec" role="group" aria-label="Década">${Array.from({length:13},(_,i)=>2020-i*10).map(d=>`<button class="chip" data-d="${d}">Anos ${d>=2000||d<1920?d:d%100}</button>`).join('')}</div>
  <div class="chips rol" id="anos" role="group" aria-label="Ano"></div></div>
  <div class="filtros"><label class="r">Ordenar por<select class="campo" id="o">${op([['nota','Melhores filmes'],['est','Mais estrelas'],['pop','Mais vistos'],['data','Data de estreia'],['osc','Mais indicações ao Oscar'],['az','Título, de A a Z']],Ano.o)}</select></label><button class="b s m" id="inv" style="min-height:44px"></button>
  <label class="r">Gênero<select class="campo" id="g"><option value="">Todos</option>${op(DB.G.map((x,i)=>[i,x]).sort((a,b)=>a[1].localeCompare(b[1],'pt')),Ano.g)}</select></label>
  <label class="r">Mês de estreia<select class="campo" id="m"><option value="">O ano todo</option>${op(MESES.map((x,i)=>[i+1,x]),Ano.m)}</select></label>
  ${P()?`<label class="cx"><input type="checkbox" id="nv"${Ano.nv?' checked':''}>Esconder os que já vi</label>`:''}</div><p id="qt" role="status"></p><div id="ls"></div></div>`;
  const pop=f=>f.v*400+f.iv,ROT={nota:['Do melhor para o pior','Do pior para o melhor'],est:['Mais estrelas primeiro','Menos estrelas primeiro'],pop:['Mais vistos primeiro','Menos vistos primeiro'],data:['De janeiro a dezembro','De dezembro a janeiro'],osc:['Mais indicados primeiro','Menos indicados primeiro'],az:['De A a Z','De Z a A']};
  const pinta=()=>{const y=Ano.y,d0=Math.floor(y/10)*10;$('#an').textContent=y;$$('[data-d]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===d0));
    $('#anos').innerHTML=Array.from({length:10},(_,i)=>d0+i).filter(a=>a<=2026&&a>=1874).map(a=>`<button class="chip" data-y="${a}" aria-pressed="${a===y}">${a}</button>`).join('');$('#inv').textContent=ROT[Ano.o][+Ano.inv];
    let L=F.filter(f=>f.y===y&&(Ano.g===''?!f.g.includes(21):f.g.includes(+Ano.g))&&(!Ano.m||Math.floor(f.dt/100)===+Ano.m)&&(!Ano.nv||!visto(f)));
    if(Ano.o==='est')L=L.filter(f=>f.v>=25);if(Ano.o==='osc')L=L.filter(f=>f.o);
    const s=Ano.inv?-1:1,C={nota:(a,b)=>b.sc-a.sc,est:(a,b)=>b.r-a.r||b.v-a.v,pop:(a,b)=>pop(b)-pop(a),data:(a,b)=>a.dt-b.dt||(b.sc-a.sc)*s,osc:(a,b)=>b.o[0]-a.o[0]||b.o[1]-a.o[1],az:(a,b)=>T(a).localeCompare(T(b),'pt')}[Ano.o];L.sort((a,b)=>s*C(a,b)||b.sc-a.sc);
    $('#qt').textContent=L.length===1?'1 filme':br(L.length)+' filmes';const el=$('#ls');
    if(Ano.o==='data'&&L.length){const M=new Map();for(const f of L){const k=f.dt?Math.floor(f.dt/100):0;M.has(k)||M.set(k,[]);M.get(k).push(f)}const sem=M.get(0);M.delete(0);
      el.innerHTML='';const bloco=(t,l,o)=>{const x=document.createElement('section');x.className='sec';x.innerHTML=`<h2>${t}</h2><div></div>`;el.append(x);grade($('div',x),l,o)};
      M.forEach((l,k)=>bloco(MESES[k-1],l,{passo:14,sub:f=>'Estreou em '+dia(f)}));if(sem)bloco('Sem data de estreia na base',sem.sort((a,b)=>b.sc-a.sc),{passo:14})}
    else grade(el,L,{pos:Ano.o!=='az'&&!Ano.inv,sub:f=>Ano.o==='osc'?`${f.o[0]} ${f.o[0]>1?'indicações':'indicação'}${f.o[1]?`, ${f.o[1]} ${f.o[1]>1?'prêmios':'prêmio'}`:''}`:dia(f),vazio:'Nenhum filme desse ano com esses filtros. Troque o mês, o gênero ou a ordem.'});
  };
  const vai=y=>{Ano.y=Math.min(2026,Math.max(1874,y));pinta()};
  $('#dec').onclick=e=>{const b=e.target.closest('[data-d]');if(b)vai(+b.dataset.d+Ano.y%10)};$('#anos').onclick=e=>{const b=e.target.closest('[data-y]');if(b)vai(+b.dataset.y)};
  for(const k of['o','g','m'])$('#'+k).onchange=e=>{Ano[k]=e.target.value;if(k==='o')Ano.inv=false;pinta()};$('#inv').onclick=()=>{Ano.inv=!Ano.inv;pinta()};if($('#nv'))$('#nv').onchange=e=>{Ano.nv=e.target.checked;pinta()};pinta();
}
const retrato=(d,g)=>`<span class="ret${g?' g':''}" data-dir="${esc(d)}">${DF[d]?`<img src="${esc(DF[d])}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}<svg viewBox="0 0 120 150" aria-hidden="true"><g transform="translate(0 16)">${DES[0]}</g></svg></span>`;
async function retratos(r){const L=$$('[data-dir]',r).map(e=>e.dataset.dir);await fotosDir(L);$$('[data-dir]',r).forEach(e=>{const u=DF[e.dataset.dir];if(u&&!$('img',e)){const i=new Image();i.alt='';i.referrerPolicy='no-referrer';i.src=u;e.prepend(i)}})}
const mapaDir=()=>{const M=new Map();for(const f of F)for(const d of dirs(f)){let a=M.get(d);a||M.set(d,a=[]);a.push(f)}return M};
function notaDir(a){const s=a.map(f=>f.sc).sort((x,y)=>y-x).slice(0,6);return s.reduce((x,y)=>x+y,0)/s.length*Math.min(1,.8+s.length*.034)}
function telaDir(q){const M=mapaDir();
  if(q){const L=(M.get(q)||[]).sort((a,b)=>b.sc-a.sc);const V=new Map();L.slice(0,12).forEach(f=>parecidos(f).forEach((x,k)=>dirs(x).slice(0,1).forEach(d=>{if(d!==q)V.set(d,(V.get(d)||0)+(1-k/30)/Math.sqrt(2+(M.get(d)||[]).length*.4))})));const O=[...V].sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>x[0]);const S=new Map();L.slice(0,10).forEach(f=>parecidos(f).forEach((x,k)=>{if(!dirs(x).includes(q))S.set(x,(S.get(x)||0)+1-k/30)}));const rec=[...S].sort((a,b)=>b[1]-a[1]).slice(0,24).map(x=>x[0]).sort((a,b)=>b.sc-a.sc);
    app.innerHTML=`<div class="w pg"><div class="cab"><p><a href="#/diretores">Todos os diretores</a></p><div class="linha" style="flex-wrap:nowrap;gap:18px">${retrato(q,1)}<h1>${esc(q)}</h1></div><p>${L.length===1?'1 filme':L.length+' filmes'} na base, do melhor avaliado para o menos.</p></div><div id="ls"></div>${O.length?`<section class="sec"><h2>Quem gosta de ${esc(q)} também procura</h2><div class="chips">${O.map(d=>`<a class="chip" href="#/diretores/${encodeURIComponent(d)}">${esc(d)}</a>`).join('')}</div></section><section class="sec"><h2>Filmes de outros diretores nessa linha</h2><div id="l2"></div></section>`:''}</div>`;grade($('#ls'),L,{passo:24});if(O.length)grade($('#l2'),rec,{passo:12});retratos(app);return}
  const A=[...M].filter(([,a])=>a.filter(f=>f.v>=25).length>=4).map(([d,a])=>[d,a,notaDir(a)]).sort((a,b)=>b[2]-a[2]);
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>Diretores</h1><p>Escolha quem você gosta e veja a filmografia, do melhor para o pior, e quem filma parecido.</p><div class="busca"><label class="sr" for="dq">Nome do diretor</label><input class="campo" type="search" id="dq" placeholder="Nome do diretor"></div></div><ul class="dirs" id="dl"></ul></div>`;
  const pinta=q=>{const n=norm(q||''),L=n?[...M].filter(([d])=>norm(d).includes(n)).sort((a,b)=>b[1].reduce((x,f)=>x+f.v,0)-a[1].reduce((x,f)=>x+f.v,0)):A;$('#dl').innerHTML=L.slice(0,90).map(([d,a])=>{const m=a.slice().sort((x,y)=>y.v-x.v).slice(0,2);return`<li><a href="#/diretores/${encodeURIComponent(d)}">${retrato(d)}<span class="mini duas">${m.map(x=>po(x)).join('')}</span><span><b>${esc(d)}</b><span class="me">${esc(m.map(T).join(', '))}</span></span></a></li>`}).join('')||'<li>Ninguém com esse nome na base.</li>';observar($('#dl'));retratos($('#dl'))};$('#dq').oninput=e=>pinta(e.target.value);pinta();
}
function telaOscar(q){
  if(!DB.oscar)return carregando('oscar',()=>telaOscar(q));if(F.length===CORE())return carregando('ext',()=>telaOscar(q));
  const K=Object.keys(DB.oscar).map(Number).sort((a,b)=>b-a),n=K.includes(+q)?+q:K[0],E=DB.oscar[n],C=DB.cats.filter(c=>E.c[c]);
  const mf=(E.c['Melhor filme']||[]).slice().sort((a,b)=>b[2]-a[2]);
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>Oscar: indicados e vencedores</h1><div class="linha"><label class="r">Cerimônia<select class="campo" id="ce">${K.map(k=>`<option value="${k}"${k===n?' selected':''}>${k}ª, filmes de ${DB.oscar[k].y}</option>`).join('')}</select></label></div></div>
  <section class="sec"><h2>Melhor filme</h2><ul class="gr">${mf.map(([i,,w])=>cartao(F[i],{sub:w?'Venceu':'Indicado'})).join('')}</ul></section>
  <div class="osc sec">${C.filter(c=>c!=='Melhor filme').map(c=>`<section><h2>${c}</h2><ul>${E.c[c].slice().sort((a,b)=>b[2]-a[2]).map(([i,nome,w])=>`<li class="${w?'v':''}"><a class="mini" href="${link(F[i])}" tabindex="-1" aria-hidden="true">${po(F[i])}</a><span class="cr"><a href="${link(F[i])}" data-t="${esc(F[i].k)}">${esc(T(F[i]))}</a>${nome?`<span class="me">${esc(nome)}</span>`:''}</span></li>`).join('')}</ul></section>`).join('')}</div></div>`;
  $('#ce').onchange=e=>location.hash='#/oscar/'+e.target.value;observar(app);completar(C.flatMap(c=>E.c[c].map(x=>F[x[0]])));
}
function carregando(n,fn){app.innerHTML='<div class="w pg"><p>Carregando o acervo…</p></div>';const h=location.hash;carregar(n).then(()=>{if(location.hash===h)fn()}).catch(()=>{app.innerHTML='<div class="w pg"><div class="vazio"><p>O acervo não carregou. Verifique a internet e tente de novo.</p><button class="b">Tentar de novo</button></div></div>';$('button',app).onclick=()=>carregando(n,fn)})}
/* ================= PARA VOCÊ ================= */
function trancado(t,itens,o=''){app.innerHTML=`<div class="w pg"><div class="cab"><h1>${t}</h1>${o?`<p>${o}</p>`:''}</div><div class="vazio"><p>Essa parte usa o seu perfil. Com login você pode:</p><ul>${itens.map(x=>`<li>${x}</li>`).join('')}</ul><button class="b">Entrar ou criar perfil</button></div></div>`;$('.vazio button').onclick=()=>telaConta()}
function telaVoce(){
  if(!P())return trancado('Para você',['Descobrir qual é o seu perfil de cinéfilo','Receber a lista dos filmes obrigatórios para o seu gosto','Ter indicações automáticas que aprendem com o que você marca'],'É a sua página pessoal. Você marca os filmes de que gostou e o site descobre o seu estilo, monta suas listas e indica o próximo filme.');
  if(F.length===CORE()&&Object.keys(P().filmes).some(k=>!de(k)))return carregando('ext',telaVoce);
  const g=gosto(),bons=g.filter(x=>x[1]>0);if(bons.length<5)return telaComeco(bons.length);
  const pf=perfilDe(bons),[nome,txt]=tipo(pf),fora=foraDe(),max=pf.G[0]?.[1]||1;
  if(!P().obr||P().obr.length<1){P().obr=obrigatorios(pf,fora).map(f=>f.k);salvar()}
  app.innerHTML=`<div class="w pg"><section class="pers"><div><p>Seu perfil de cinéfilo</p><h1>${nome}</h1><p>${txt}</p><p>${[pf.T.length?`Temas que mais puxam você: ${pf.T.slice(0,3).map(([t])=>baixo(t)).join(', ')}.`:'',pf.Di[0]&&pf.Di[0][1]*pf.W>1.5?`Diretor em alta: ${esc(pf.Di[0][0])}.`:'',`Década favorita: ${pf.D[0][0]}.`].filter(Boolean).join(' ')}</p><p>Baseado em ${br(g.length)} filmes marcados.</p><button class="b" id="cod" style="background:var(--des);color:var(--sdes)">Copiar link do meu perfil</button> <button class="b s" id="im">Importar minhas notas</button></div>
  <div>${pf.G.slice(0,6).map(([k,v])=>`<div class="bar"><span>${DB.G[k]}</span><i style="width:${v/max*100}%"></i><span>${Math.round(v/pf.G.reduce((a,x)=>a+x[1],0)*100)}%</span></div>`).join('')}</div></section>
  <section class="sec"><h2>Hoje à noite</h2><div id="hj"></div></section>
  <section class="sec"><div class="cab"><h2>Conte do que você gostou</h2><p>Escreva um filme, um tema, um gênero ou um diretor. A lista sai do melhor avaliado para o pior.</p><form class="linha" id="fr"><input class="campo" style="flex:1;min-width:220px;max-width:620px" id="fq" placeholder="Gostei muito de Percy Jackson" aria-label="Do que você gostou"><button class="b">Indicar filmes</button></form></div><div id="fl"></div></section>
  <section class="sec"><div class="cab"><h2>Obrigatórios para o seu perfil</h2><p id="ob"></p><div class="prog"><i></i></div><div><button class="lk" id="nova">Montar uma lista nova com meu gosto de agora</button></div></div><div id="lo"></div></section>
  <section class="sec"><h2>Indicações automáticas</h2><div id="la"></div></section></div>`;
  const rec=()=>recomendar(gosto(),foraDe(),72);
  const prog=()=>{const o=P().obr,v=o.filter(k=>P().filmes[k]?.v).length;$('#ob').textContent=`Você viu ${v} de ${o.length}. Marque “Já vi” conforme for assistindo.`;const b=$('.prog i');b.style.width=v/o.length*100+'%'};prog();
  grade($('#lo'),P().obr.map(de).filter(Boolean),{passo:25});let R=rec();const M=new Map(R.map(x=>[x[1],x[2]]));grade($('#la'),R.map(x=>x[1]),{passo:24,sub:f=>'Porque você viu '+T(M.get(f))});
  const hoje=()=>{const[x]=R=rec(),h=$('#hj');if(!x){h.innerHTML='<p>Marque mais filmes para receber uma indicação.</p>';return}const[,f,p]=x;h.innerHTML=`<div class="hoje"><a href="${link(f)}">${po(f,1)}</a><div><h2 data-t="${esc(f.k)}">${esc(T(f))}</h2><p>${f.y}${f.d?', de '+esc(dirs(f)[0]):''} ${nota(f)}</p><p>Você viu ${esc(T(p))}, e ${esc(motivo(p,f)).replace(/^também/,'este é também')}.</p><div class="linha"><button class="b" data-h="q">Vou ver</button><button class="b s" data-h="v">Já vi esse</button><button class="b s" data-h="n">Não é para mim</button></div></div></div>`;observar(h);
    h.onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const a=b.dataset.h;if(a==='q'){if(!quer(f))P().listas[0].f.unshift(f.k);P().pular.push(f.k);salvar();repintar(f);avisar('Guardado em Quero ver')}else if(a==='v'){marcar(f,{v:1});avisar('Marcado como já visto')}else{P().pular.push(f.k);salvar()}P().pular=P().pular.slice(-400);hoje();prog()}};hoje();
  $('#nova').onclick=()=>{P().obr=obrigatorios(perfilDe(gosto().filter(x=>x[1]>0)),foraDe()).map(f=>f.k);salvar();telaVoce();avisar('Lista nova pronta')};
  $('#fr').onsubmit=async e=>{e.preventDefault();const v=$('#fq').value;if(!v.trim())return;await carregar('ext').catch(()=>{});let x=entender(v);if(!x||!x.filme&&x.tema==null&&x.genero==null&&!x.diretor){try{const[o]=await buscarOnline(v.replace(/^.*?(gostei|curti|amei|adorei)( muito)?( d[eoa]s?)? /i,''));if(o)x={filme:o}}catch{}}
    if(!x){$('#fl').innerHTML='<p>Não achei esse nome. Tente o título completo ou um tema, como mitologia ou máfia.</p>';return}
    const L=listaDe({...x,so:1}),r=x.filme,t=r&&porTema(r);$('#fl').innerHTML=`<p><strong>${r?`Para quem gostou de ${esc(T(r))}${t!=null?`: tema ${esc(DB.T[t].toLowerCase())}`:''}`:esc(x.tema!=null?DB.T[x.tema]:x.genero!=null?DB.G[x.genero]:x.diretor)}</strong></p><div></div>`;grade($('#fl div'),L,{passo:18,pos:1})};
  $('#im').onclick=()=>telaImportar();$('#cod').onclick=async()=>copiar(await codigoPerfil(),'Link do perfil copiado. Mande para um amigo.');observar(app);
}
function telaComeco(n){const L=[...maisVistos(6.8)].slice(0,400).filter(f=>!visto(f)),E=[];const D=new Map();for(const f of L){const g=f.g[0],c=D.get(g)||0;if(c<9){D.set(g,c+1);E.push(f)}if(E.length>=60)break}
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>Marque 5 filmes de que você gostou</h1><p id="ct" role="status">${n} de 5 marcados</p>${caixa('Procurar um filme para marcar','Procure um filme que não está aqui')}<div><button class="b" id="pr" hidden>Ver meu perfil</button> <button class="lk" id="im">Importar do Letterboxd, MyAnimeList ou AniList</button></div></div><ul class="gr">${E.map(f=>`<li class="fi"><button data-x="${esc(f.k)}" aria-pressed="false" style="all:unset;cursor:pointer;display:block">${po(f)}<span class="tt" data-t="${esc(f.k)}">${esc(T(f))}</span><span class="me">${f.y}</span></button></li>`).join('')}</ul></div>`;
  const ct=()=>{const c=gosto().filter(x=>x[1]>0).length;$('#ct').textContent=c<5?`${c} de 5 marcados`:`${c} marcados. Quanto mais, melhor a indicação.`;$('#pr').hidden=c<5};
  $$('[data-x]').forEach(b=>{const s=()=>{const f=de(b.dataset.x),v=!visto(f);marcar(f,v?{v:1,n:4}:{v:0,n:0});b.setAttribute('aria-pressed',v);$('.po',b).style.boxShadow=v?'0 0 0 5px var(--verm)':'';ct()};b.onclick=s});
  ligarBusca($('.busca'),f=>{marcar(f,{v:1,n:4});avisar(T(f)+' marcado');ct()});$('#pr').onclick=telaVoce;$('#im').onclick=telaImportar;observar(app);
}
/* ---- importar do Letterboxd ---- */
function csv(t){const R=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){r.push(c);c=''}else if(x==='\n'){r.push(c.replace(/\r$/,''));R.push(r);r=[];c=''}else c+=x}if(c||r.length){r.push(c);R.push(r)}return R}
async function abrirZip(buf){ // lê só os CSV de dentro do arquivo do Letterboxd
  const d=new DataView(buf),u=new Uint8Array(buf);let e=u.length-22;while(e>=0&&d.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw 0;let p=d.getUint32(e+16,true);const n=d.getUint16(e+10,true),out=[];
  for(let i=0;i<n&&d.getUint32(p,true)===0x02014b50;i++){const m=d.getUint16(p+10,true),t=d.getUint32(p+20,true),T0=d.getUint32(p+24,true),a=d.getUint16(p+28,true),b=d.getUint16(p+30,true),c=d.getUint16(p+32,true),o=d.getUint32(p+42,true),nome=new TextDecoder().decode(u.subarray(p+46,p+46+a));p+=46+a+b+c;
    if(!/^(?:[^/]+\/)?(ratings|watched|watchlist)\.csv$/i.test(nome)||T0>3e7)continue;const k=o+30+d.getUint16(o+26,true)+d.getUint16(o+28,true),z=u.subarray(k,k+t);out.push({name:nome,text:async()=>new TextDecoder().decode(m?await fluxo(z,new DecompressionStream('deflate-raw')):z)})}
  return out}
const IMPS=[['lb','Letterboxd'],['mal','MyAnimeList'],['al','AniList']];
function telaImportar(q){if(!precisa())return;q=typeof q==='string'?q:'lb';
  const abas=`<button class="fx" aria-label="Fechar">×</button><div class="dc form"><h2>Importar minhas notas</h2><div class="chips pg" style="padding:0">${IMPS.map(([k,n])=>`<button class="chip" data-im="${k}" aria-pressed="${k===q}">${n}</button>`).join('')}</div>`;
  const liga=()=>{fechavel(dlg2);$$('[data-im]',dlg2).forEach(b=>b.onclick=()=>telaImportar(b.dataset.im))};
  if(q!=='lb')return importarAnime(q,abas,liga);
  dlg2.innerHTML=abas+`<p>O Letterboxd não deixa outro site ler as notas só pelo link. Ele entrega um arquivo com tudo, e o Sessão Dupla abre esse arquivo.</p><div><p><strong>1. Baixe o arquivo</strong></p><a class="b" target="_blank" rel="noopener noreferrer" href="https://letterboxd.com/settings/data/">Abrir a exportação do Letterboxd</a><p class="me">Entre na sua conta e clique em Export your data.</p></div><label class="r">2. Escolha o arquivo baixado aqui<input class="campo" id="az" type="file" accept=".zip,.csv" multiple></label><p id="ir" role="status"></p></div>`;liga();
  $('#az').onchange=async e=>{const o=$('#ir');o.textContent='Lendo…';await carregar('ext').catch(()=>{});let ok=0,no=[];const I=new Map();for(const f of[...F,...XT.serie])for(const y of[0,1,-1]){const k=norm(f.t)+'~'+(f.y+y);if(!I.has(k)||y===0&&I.get(k).y!==f.y)I.set(k,f)}
    let A=[];try{for(const a of e.target.files)A.push(...(/\.zip$/i.test(a.name)?await abrirZip(await a.arrayBuffer()):[a]))}catch{o.textContent='Esse arquivo não abriu. Baixe de novo no Letterboxd e escolha o .zip.';return}
    const feitos=new Set();for(const a of A){const R=csv((await a.text()).replace(/^\ufeff/,'')),h=(R.shift()||[]).map(x=>x.trim()),n=h.indexOf('Name'),y=h.indexOf('Year'),r=h.indexOf('Rating');if(n<0)continue;const w=/watchlist/i.test(a.name);
      for(const l of R){if(!l[n])continue;const f=I.get(norm(l[n])+'~'+l[y]);if(!f){if(!no.includes(l[n]))no.push(l[n]);continue}feitos.add(f.k);if(w){if(!quer(f)&&!visto(f))P().listas[0].f.push(f.k)}else{const x=P().filmes[f.k]||(P().filmes[f.k]={});x.v=1;x.d=x.d||Date.now();if(r>=0&&+l[r])x.n=Math.min(5,Math.max(.5,+l[r]))}lembrar(f)}}
    ok=feitos.size;P().obr=null;await salvar();o.textContent=ok?`${br(ok)} títulos importados.${no.length?` ${br(no.length)} não estão na base: ${no.slice(0,6).join(', ')}${no.length>6?'…':''}`:''}`:'Não achei notas nesse arquivo. Escolha o .zip que o Letterboxd baixou.';rota()}}
/* animes: arquivo do MyAnimeList ou link do AniList */
async function guardarAnimes(L){ // L: [{mal,al,t,y,nota 0-10,st: visto|quer|vendo}]
  await carregarAnimes();const porAl=new Map(XT.anime.filter(f=>f.al).map(f=>[f.al,f]));let v=0,w=0;
  for(const a of L){if(!a.mal&&!a.al)continue;let f=X.get('an:'+a.mal)||porAl.get(a.al)||X.get('an:a'+a.al);if(!f)f=notaX(novoX({k:'an:'+(a.mal||'a'+a.al),tipo:'anime',t:a.t||'Anime',y:a.y||0,mal:a.mal||0,al:a.al||0,img:a.img||''}));lembrar(f);
    if(a.st==='quer'&&!a.nota){if(!quer(f)&&!visto(f)){P().listas[0].f.push(f.k);w++}}else if(a.nota||a.st==='visto'){const x=P().filmes[f.k]||(P().filmes[f.k]={});x.v=1;x.d=x.d||Date.now();if(a.nota)x.n=Math.min(5,Math.max(.5,Math.round(a.nota)/2));v++}}
  await salvar();return[v,w]}
function importarAnime(q,abas,liga){
  const diz=([v,w])=>v+w?`${br(v)} animes com nota ou já vistos${w?` e ${br(w)} em Quero ver`:''}. Estão em Minhas listas.`:'Não achei nenhum anime nessa lista.';
  if(q==='al'){dlg2.innerHTML=abas+`<p>Aqui basta o link. A sua lista no AniList precisa estar pública.</p><form class="form" id="fa"><label class="r">Link ou nome do perfil<input class="campo" id="an-u" placeholder="anilist.co/user/seu-nome" value="${esc(P().al||'')}" required></label><button class="b">Importar do AniList</button></form><p id="ir" role="status"></p></div>`;liga();
    $('#fa').onsubmit=async e=>{e.preventDefault();const o=$('#ir'),u=$('#an-u').value.trim().replace(/^.*anilist\.co\/user\//i,'').replace(/[/?#].*$/,'').replace(/^@/,'');o.textContent='Buscando…';
      try{const R=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({query:'query($u:String){MediaListCollection(userName:$u,type:ANIME){lists{isCustomList entries{status score(format:POINT_10_DECIMAL) media{id idMal title{romaji english}startDate{year}coverImage{large}}}}}}',variables:{u}})});if(R.status===404){o.textContent='Não achei esse perfil no AniList. Confira o nome.';return}if(!R.ok)throw 0;
        const L=(await R.json()).data.MediaListCollection.lists.filter(l=>!l.isCustomList).flatMap(l=>l.entries).map(z=>({mal:z.media.idMal||0,al:z.media.id,t:z.media.title.english||z.media.title.romaji,y:z.media.startDate?.year,img:/^https:\/\/s4\.anilist\.co\//.test(z.media.coverImage?.large||'')?z.media.coverImage.large:'',nota:z.score,st:z.status==='PLANNING'?'quer':z.status==='COMPLETED'||z.status==='REPEATING'?'visto':'vendo'}));
        P().al=u;o.textContent=diz(await guardarAnimes(L));rota()}catch{o.textContent='O AniList não respondeu, ou a lista está privada. Tente de novo.'}};return}
  dlg2.innerHTML=abas+`<p>O MyAnimeList entrega um arquivo com a sua lista e as suas notas. O Sessão Dupla abre esse arquivo do jeito que ele vem.</p><div><p><strong>1. Baixe o arquivo</strong></p><a class="b" target="_blank" rel="noopener noreferrer" href="https://myanimelist.net/panel.php?go=export">Abrir a exportação do MyAnimeList</a><p class="me">Entre na sua conta, escolha Anime List e clique em Export My List.</p></div><label class="r">2. Escolha o arquivo baixado aqui<input class="campo" id="az" type="file" accept=".gz,.xml"></label><p id="ir" role="status"></p></div>`;liga();
  $('#az').onchange=async e=>{const o=$('#ir'),a=e.target.files[0];if(!a)return;o.textContent='Lendo…';try{let b=new Uint8Array(await a.arrayBuffer());if(b[0]===0x1f&&b[1]===0x8b)b=await fluxo(b,new DecompressionStream('gzip'));const d=new DOMParser().parseFromString(new TextDecoder().decode(b),'text/xml'),g=(x,t)=>x.getElementsByTagName(t)[0]?.textContent.trim()||'',N=[...d.getElementsByTagName('anime')];if(!N.length)throw 0;
    const S={'completed':'visto','2':'visto','plan to watch':'quer','6':'quer'};o.textContent=diz(await guardarAnimes(N.map(x=>({mal:+g(x,'series_animedb_id')||0,t:g(x,'series_title'),nota:+g(x,'my_score')||0,st:S[g(x,'my_status').toLowerCase()]||'vendo'}))));rota()}catch{o.textContent='Esse arquivo não abriu. Baixe de novo no MyAnimeList e escolha o arquivo que veio, sem mexer nele.'}};
}
/* ================= LISTAS ================= */
function telaListas(q){
  if(!P())return trancado('Minhas listas',['Guardar o que quer ver','Criar quantas listas quiser e mandar para os amigos','Marcar o que já viu, dar nota e comentar']);
  if(F.length===CORE()&&[...P().listas.flatMap(l=>l.f),...Object.keys(P().filmes)].some(k=>!de(k)))return carregando('ext',()=>telaListas(q));
  const jv=q==='vistos',l=jv?null:P().listas.find(x=>x.id===q)||P().listas[0];
  const V=Object.entries(P().filmes).filter(([,x])=>x.v).sort((a,b)=>(b[1].d||0)-(a[1].d||0)).map(([k])=>de(k)).filter(Boolean),L=jv?V:l.f.map(de).filter(Boolean),dele=!jv&&l.id!=='quero';
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>Minhas listas</h1><div class="chips">${P().listas.map(x=>`<a class="chip" role="button" href="#/listas/${esc(x.id)}" aria-pressed="${x===l}">${esc(x.n)} (${x.f.length})</a>`).join('')}<a class="chip" role="button" href="#/listas/vistos" aria-pressed="${jv}">Já vi (${V.length})</a><a class="chip" href="#/ranking/filme">Meus rankings</a></div>
  <form class="linha" id="nl"><input class="campo" style="max-width:300px" maxlength="60" aria-label="Nome da lista nova" placeholder="Nome da lista nova"><button class="b s">Criar lista</button><button type="button" class="b" id="im">Importar minhas notas</button></form></div>
  <h2>${jv?'Já vi':esc(l.n)}</h2><div class="linha" style="margin:10px 0 18px">${jv?'':caixa('Colocar filme, série ou anime nesta lista','Colocar filme, série ou anime')+(L.length?'<button class="b s m" id="cp">Copiar link da lista</button><button class="b s m" id="cl">Completar com indicações</button>':'')+(dele?'<button class="lk" id="ap">Apagar lista</button>':'')}</div><div id="ls"></div></div>`;
  grade($('#ls'),L,{vazio:jv?'Marque “Já vi” em qualquer filme e ele aparece aqui.':'Lista vazia. Procure um filme acima para colocar o primeiro.',sub:jv?f=>{const x=fl(f.k);return x.n?'Sua nota: '+br(x.n)+' de 5':''}:null});
  $('#nl').onsubmit=e=>{e.preventDefault();const n=$('input',e.target).value.trim();if(!n)return;const id=Date.now().toString(36);P().listas.push({id,n,f:[]});salvar();location.hash='#/listas/'+id};
  if($('#im'))$('#im').onclick=telaImportar;if(jv)return;
  ligarBusca($('.busca'),f=>{if(!l.f.includes(f.k)){l.f.unshift(f.k);lembrar(f);salvar()}telaListas(q);avisar(T(f)+' entrou na lista')},'tudo');
  if($('#cp'))$('#cp').onclick=async()=>copiar(base()+'#/ver-lista/'+await compactar({n:P().nome,l:l.n,f:l.f.slice(0,200)}),'Link da lista copiado');
  if($('#cl'))$('#cl').onclick=()=>{const fora=foraDe();l.f.forEach(k=>fora.add(k));const R=recomendar(L.filter(f=>!f.tipo).slice(0,40).map(f=>[f,1]),fora,8).map(x=>x[1].k);l.f.push(...R);salvar();telaListas(q);avisar(R.length+' filmes entraram na lista')};
  if($('#ap'))$('#ap').onclick=e=>{const b=e.target;if(b.dataset.c){P().listas=P().listas.filter(x=>x!==l);salvar();location.hash='#/listas/quero'}else{b.dataset.c=1;b.textContent='Apagar mesmo? Clique de novo'}};
}
/* ================= AMIGOS ================= */
const base=()=>location.href.split('#')[0];
async function copiar(t,m){try{await navigator.clipboard.writeText(t);avisar(m)}catch{dlg2.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc form"><h2>Copie o link</h2><textarea class="campo" rows="5" readonly>${esc(t)}</textarea></div>`;fechavel(dlg2);$('textarea',dlg2).select()}}
async function fluxo(u,T_,max=6e7){ // com teto, para um arquivo malicioso não estourar a memória
  const r=new Blob([u]).stream().pipeThrough(T_).getReader(),P_=[];let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>max){r.cancel().catch(()=>{});throw new Error('Arquivo grande demais.')}P_.push(value)}const o=new Uint8Array(n);let i=0;for(const p of P_){o.set(p,i);i+=p.length}return o}
async function compactar(o){const u=await fluxo(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream('deflate-raw'));let s='';for(const c of u)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function expandir(c){c=c.trim().replace(/^.*#\/[\w-]+\//,'');if(!c||c.length>40000)throw 0;const u=Uint8Array.from(atob(c.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0)),o=JSON.parse(new TextDecoder().decode(await fluxo(u,new DecompressionStream('deflate-raw'),3e5))),l=a=>Array.isArray(a)?a.filter(x=>typeof x==='string').slice(0,1500):[];const r=(Array.isArray(o.r)?o.r:[]).filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&x[0].length<200).slice(0,60).map(x=>({k:x[0],n:num(x[1],0,5),c:typeof x[2]==='string'?x[2].slice(0,300):'',d:Math.min(Date.now(),num(x[3],0,9e9)*1000)}));return{n:String(o.n||'Amigo').slice(0,40),l:String(o.l||'').slice(0,60),f:l(o.f),a:l(o.a),v:l(o.v),r,u:typeof o.u==='string'?o.u.slice(0,24):''}}
const meuId=()=>{if(!/^[\w-]{8,24}$/.test(P().uid||'')){P().uid=Array.from(crypto.getRandomValues(new Uint8Array(9)),x=>x.toString(36).padStart(2,'0')).join('').slice(0,16);salvar()}return P().uid};
function souEu(o){ // o link é do próprio dono do perfil? Links antigos não têm código: aí vale o mesmo nome ou as mesmas notas
  if(!P())return false;if(o.u&&P().uid)return o.u===P().uid;const M=P().filmes,ks=[...new Set([...o.a,...o.v])];if(!ks.length||ks.filter(k=>M[k]?.v).length/ks.length<.9)return false;const ig=o.r.filter(x=>x.n&&M[x.k]?.n===x.n).length,n=o.r.filter(x=>x.n).length;
  return norm(o.n)===norm(P().nome)||n>=8&&ig/n>=.9}
function entrarAmigo(n,c){P().amigos=[{n,c},...P().amigos.filter(z=>z.n!==n)].slice(0,20);salvar()}
async function codigoPerfil(){const g=Object.entries(P().filmes).filter(([,x])=>x.v);const a=g.filter(([,x])=>x.n>=4).sort((x,y)=>y[1].n-x[1].n).map(x=>x[0]).slice(0,120),v=g.map(x=>x[0]).filter(k=>!a.includes(k)).slice(0,500);
  // as últimas 40 com nota ou resenha; encurta até caber num link que dá para mandar por mensagem
  let r=P().semRes?[]:g.filter(([,x])=>x.n||x.c).sort((x,y)=>(y[1].u||y[1].d||0)-(x[1].u||x[1].d||0)).slice(0,40).map(([k,x])=>{const c=(x.c||'').trim();return[k,x.n||0,c.length>280?c.slice(0,279)+'…':c,Math.round((x.d||0)/1000)]});
  for(;;){const z=await compactar({n:P().nome,a,v,r,u:meuId()});if(z.length<6000||r.length<9)return base()+'#/amigo/'+z;r=r.slice(0,-6)}}
async function telaVerLista(c){if(F.length===CORE())return carregando('ext',()=>telaVerLista(c));let o;try{o=await expandir(c)}catch{return linkRuim()}await garantir(o.f.filter(k=>/^(tv|an):/.test(k)));const L=o.f.map(de).filter(Boolean);app.innerHTML=`<div class="w pg"><div class="cab"><h1>${esc(o.l||'Lista')}</h1><p>Lista de ${esc(o.n)}, ${L.length} títulos.</p><div><button class="b" id="gd">Guardar nas minhas listas</button></div></div><div id="ls"></div></div>`;grade($('#ls'),L);$('#gd').onclick=()=>{if(!precisa())return;const id=Date.now().toString(36);P().listas.push({id,n:`${o.l||'Lista'} (${o.n})`,f:L.map(f=>f.k)});L.forEach(lembrar);salvar();location.hash='#/listas/'+id}}
const linkRuim=()=>{app.innerHTML='<div class="w pg"><div class="vazio"><h2>Esse link está incompleto</h2><p>Peça para a pessoa copiar e mandar o link de novo.</p></div></div>'};
function telaAmigos(){
  if(!P())return trancado('Ver com amigos',['Comparar o seu gosto com o de um amigo','Ver o que ele amou e você ainda não viu','Achar um filme que serve para os dois']);
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>Ver com amigos</h1><p>Cada um copia o link do próprio perfil e manda para o outro. O link leva o seu nome, os filmes que você viu e os que mais gostou${P().semRes?'':', com as suas últimas notas e resenhas'}. As resenhas aparecem no <a href="#/fy">FY</a> de quem receber.</p><div class="linha"><button class="b" id="meu">Copiar link do meu perfil</button></div><form class="linha" id="fa"><input class="campo" style="flex:1;min-width:220px;max-width:560px" aria-label="Link do amigo" placeholder="Cole aqui o link do seu amigo"><button class="b s">Comparar</button></form></div>${P().amigos.length?`<h2>Amigos salvos</h2><div class="chips" style="margin-top:12px">${P().amigos.map(a=>`<a class="chip" href="#/amigo/${esc(a.c)}">${esc(a.n)}</a>`).join('')}</div>`:''}</div>`;
  $('#meu').onclick=async()=>copiar(await codigoPerfil(),'Link do perfil copiado');$('#fa').onsubmit=async e=>{e.preventDefault();const v=$('input',e.target).value;try{await expandir(v);location.hash='#/amigo/'+v.trim().replace(/^.*#\/[\w-]+\//,'')}catch{avisar('Esse link está incompleto. Peça para copiar de novo.')}};
}
async function telaAmigo(c){
  if(!P())return trancado('Comparar com um amigo',['Ver o que o seu amigo amou e você ainda não viu','Achar um filme que serve para os dois']);
  if(F.length===CORE())return carregando('ext',()=>telaAmigo(c));let o;try{o=await expandir(c)}catch{return linkRuim()}
  // o que os dois viram, com filmes, séries e animes; primeiro o que os dois mais gostaram
  const dn=new Map(o.r.map(x=>[x.k,x.n])),amou=new Set(o.a),jk=[...new Set([...o.a,...o.v,...dn.keys()])].filter(k=>P().filmes[k]?.v);await garantir(jk.filter(k=>/^(tv|an):/.test(k)));if(!location.hash.startsWith('#/amigo/'))return;
  const nd=f=>dn.get(f.k)||0,ne=f=>P().filmes[f.k]?.n||0,val=f=>{const a=ne(f),b=nd(f)||(amou.has(f.k)?4:0);return Math.min(a,b)*10+a+b},dois=jk.map(de).filter(Boolean).sort((p,q)=>val(q)-val(p));
  o.a=o.a.filter(k=>!/^(tv|an):/.test(k));o.v=o.v.filter(k=>!/^(tv|an):/.test(k));const am=o.a.map(de).filter(Boolean),av=new Set([...o.a,...o.v]),eu=gosto(),bons=eu.filter(x=>x[1]>0),fora=foraDe(),dele=[...am.map(f=>[f,1.6]),...o.v.map(de).filter(Boolean).slice(0,120).map(f=>[f,.4])];
  const A=perfilDe(dele),B=perfilDe(bons),vet=p=>new Map([...p.G.map(([k,v])=>['g'+k,v*2]),...p.T.map(([k,v])=>['t'+k,v*2]),...p.D.map(([k,v])=>['d'+k,v])]),a=vet(A),b=vet(B);let x=0,na=0,nb=0;a.forEach((v,k)=>{x+=v*(b.get(k)||0);na+=v*v});b.forEach(v=>nb+=v*v);const af=na&&nb?Math.round(x/Math.sqrt(na*nb)*100):null;
  const ambos=new Set([...fora,...av]),ra=new Map(recomendar(bons,ambos,500).map(z=>[z[1],z[0]])),rb=recomendar(dele,ambos,500),ma=Math.max(...ra.values(),1),mb=Math.max(...rb.map(z=>z[0]),1);const J=rb.filter(z=>ra.has(z[1])).map(z=>[Math.min(z[0]/mb,ra.get(z[1])/ma),z[1]]).sort((p,q)=>q[0]-p[0]).slice(0,24).map(z=>z[1]);
  if(souEu(o)){P().amigos=P().amigos.filter(z=>z.c!==c);salvar();app.innerHTML='<div class="w pg"><div class="vazio"><h2>Esse é o seu próprio link</h2><p>Mande para um amigo. Quando ele abrir, vê a comparação com você. Para ver a dele aqui, peça o link dele.</p><a class="b" href="#/amigos">Voltar para Amigos</a></div></div>';return}
  if(!P().amigos.some(z=>z.c===c))entrarAmigo(o.n,c);
  app.innerHTML=`<div class="w pg"><div class="cab"><p><a href="#/amigos">Todos os amigos</a></p><h1>Você e ${esc(o.n)}</h1><p>${af!=null?`<strong>${af}% de sintonia.</strong> `:''}${dele.length?`${esc(o.n)} tem perfil de ${tipo(A)[0].toLowerCase()}.`:''} Vocês têm ${dois.length} ${dois.length===1?'título':'títulos'} em comum.</p></div><section class="dois"><h2>Vocês dois assistiram</h2><div id="l0"></div></section><section class="sec"><h2>Para ver juntos</h2><p>Nenhum dos dois viu, e combina com os dois.</p><div id="l1"></div></section><section class="sec"><h2>${esc(o.n)} amou e você não viu</h2><div id="l2"></div></section></div>`;
  grade($('#l0'),dois,{passo:14,vazio:'Nenhum título em comum por enquanto. Marque “Já vi” no que você assistiu.',sub:f=>`Você: ${ne(f)?br(ne(f)):'sem nota'} / ${o.n}: ${nd(f)?br(nd(f)):amou.has(f.k)?'amou':'sem nota'}`});
  grade($('#l1'),J,{passo:12,vazio:'Marque mais filmes de que você gostou para achar o ponto em comum.'});grade($('#l2'),am.filter(f=>!visto(f)).sort((p,q)=>q.sc-p.sc),{passo:12,vazio:'Você já viu todos os favoritos dessa pessoa.'});
}
/* ================= DETALHES ================= */
const fechavel=d=>{$('.fx',d).onclick=()=>d.close();if(!d.open)d.showModal();d.scrollTop=0};
[dlg,dlg2].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
let ultima='#/';dlg.addEventListener('close',()=>{if(location.hash.startsWith('#/filme/')){history.replaceState(null,'',ultima);marcaNav()}});
function telaFilme(k){
  const f=de(k);if(f?.tipo)return detalheX(f);if(!f&&/^(tv|an):/.test(k))return garantir([k]).then(()=>de(k)?detalheX(de(k)):avisar('Esse título não carregou. Verifique a internet.'));if(!f){if(F.length===CORE())return carregar('ext').then(()=>de(k)?telaFilme(k):avisar('Esse filme não está na base.')).catch(()=>avisar('O acervo não carregou.'));return avisar('Esse filme não está na base.')}
  const q=encodeURIComponent,S=parecidos(f,14),x=()=>fl(f.k)||{};
  dlg.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc"><div class="det">${po(f,1)}<div><h1 data-t="${esc(f.k)}">${esc(T(f))}</h1><p id="orig">${f.pt&&norm(f.pt)!==norm(f.t)?esc(f.t)+', ':''}${f.y}${f.m?`, ${f.m} min`:''}</p>
  <div class="notas">${f.v?`<div><b>${dec(f.r,2)}</b>Letterboxd, de 5</div>`:''}${f.iv>=5?`<div><b>${dec(f.ir)}</b>IMDb, de 10</div>`:''}${f.o?`<div><b>${f.o[0]}</b>${f.o[0]>1?'indicações':'indicação'} ao Oscar${f.o[1]?`, ${f.o[1]} ${f.o[1]>1?'prêmios':'prêmio'}`:''}</div>`:''}</div>
  <div class="linha"><button class="b s" data-a="quer" data-k="${esc(f.k)}" aria-pressed="${quer(f)}">Quero ver</button><button class="b s" data-a="visto" data-k="${esc(f.k)}" aria-pressed="${visto(f)}">Já vi</button><button class="b" id="gr">Girar a roda com este</button></div>
  <div id="sin"><p>Buscando a sinopse…</p></div><dl class="fic" id="fic"></dl></div></div>
  <section class="sec"><h2>Onde ver, trailer e críticas</h2><div class="linha">${f.s?`<a class="b" target="_blank" rel="noopener noreferrer" href="https://letterboxd.com/film/${q(f.s)}/reviews/by/activity/">Melhores comentários no Letterboxd</a>`:`<a class="b" target="_blank" rel="noopener noreferrer" href="https://letterboxd.com/search/films/${q(f.t+' '+f.y)}/">Procurar no Letterboxd</a>`}<a class="b s" target="_blank" rel="noopener noreferrer" href="https://www.justwatch.com/br/busca?q=${q(T(f))}">Onde assistir</a><a class="b s" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${q(T(f)+' '+f.y+' trailer legendado')}">Trailer</a>${f.im?`<a class="b s" target="_blank" rel="noopener noreferrer" href="https://www.imdb.com/title/${esc(f.im)}/">IMDb</a>`:''}</div></section>
  <section class="sec"><h2>Sua opinião</h2><div id="op"></div></section>
  <section class="sec"><h2>Parecidos com este</h2><ul class="trilho gr" style="grid-template-columns:none">${S.map(z=>cartao(z)).join('')}</ul></section></div>`;
  const ficha=()=>{const D=dirs(f),L=[['Direção',D.map(d=>`<a href="#/diretores/${q(d)}">${esc(d)}</a>`).join(', ')],['Elenco',esc(DB.syn?.[f.i]?.[1]||'')],['Gênero',f.g.map(g=>DB.G[g]).join(', ')],['Temas',f.th.map(t=>DB.T[t]).join(', ')],['Idioma',f.lang?idioma(f.lang):'']];const e=$('#fic');if(e)e.innerHTML=L.filter(z=>z[1]).map(z=>`<dt>${z[0]}</dt><dd>${z[1]}</dd>`).join('')};ficha();
  $('#gr').onclick=()=>{Roda.modo='auto';Roda.alvo=f;Roda.gen=null;dlg.close();if(location.hash==='#/'||!location.hash)rota();else location.hash='#/'};
  opiniao(f,x);fechavel(dlg);observar(dlg);
  let feito=false;const sin=async()=>{if(feito)return;const r=await resumoPT(f);if(!dlg.open||!$('#sin')||ultimoF!==f)return;if(r){feito=true;$('#sin').innerHTML=`<p>${esc(r.length>700?r.slice(0,r.lastIndexOf(' ',700))+'…':r)}</p><p class="me">Fonte: <a target="_blank" rel="noopener noreferrer" href="https://pt.wikipedia.org/wiki/${q(PT[f.k][2])}">Wikipédia</a></p>`}else await syn()};
  const syn=async()=>{await carregar('syn').catch(()=>{});if(feito||ultimoF!==f||!$('#sin'))return;const s=DB.syn?.[f.i]?.[0];$('#sin').innerHTML=s?`<p lang="en">${esc(s)}</p><p class="me">Resumo só disponível em inglês.</p>`:'<p>Sem sinopse para este filme.</p>';ficha()};
  ultimoF=f;if(PT[f.k])sin().then(()=>carregar('syn').then(ficha).catch(()=>{}));else{const h=e=>{if(e.detail.includes(f)){document.removeEventListener('completado',h);if(ultimoF===f){ficha();sin()}}};document.addEventListener('completado',h);completar([f]);syn()}
}
let ultimoF;
function opiniao(f,x){const e=$('#op');if(!P()){e.innerHTML='<p>Entre no seu perfil para dar nota e escrever o que achou.</p><button class="b s">Entrar ou criar perfil</button>';$('button',e).onclick=()=>telaConta();return}
  const o=x(),ou=P().listas.slice(1);
  e.innerHTML=`<div class="form"><div class="est" role="group" aria-label="Sua nota">${[1,2,3,4,5].map(n=>`<button data-n="${n}" class="${o.n>=n?'on':o.n===n-.5?'meia':''}" aria-label="${n} de 5" aria-pressed="${o.n===n}">★</button>`).join('')}<span class="me" style="align-self:center;margin-left:8px">${o.n?br(o.n)+' de 5':'Clique na metade da estrela para dar meia'}</span></div><label class="r">Comentário<textarea class="campo" rows="3" maxlength="2000">${esc(o.c||'')}</textarea></label><div class="linha"><button class="b m" id="sc">Salvar comentário</button>${ou.length?`<label class="r">Colocar na lista<select class="campo" id="pl"><option value="">Escolher…</option>${ou.map(l=>`<option value="${esc(l.id)}">${esc(l.n)}${l.f.includes(f.k)?' (já está)':''}</option>`).join('')}</select></label>`:''}</div></div>`;
  $$('[data-n]',e).forEach(b=>b.onclick=e=>{const c=b.getBoundingClientRect(),n=+b.dataset.n-(e.detail&&e.clientX<c.left+c.width/2?.5:0);marcar(f,x().n===n?{n:0}:{n,v:1});opiniao(f,x)});$('#sc').onclick=()=>{marcar(f,{c:$('textarea',e).value.trim()});avisar('Comentário salvo')};
  if($('#pl'))$('#pl').onchange=v=>{const l=P().listas.find(z=>z.id===v.target.value);if(l&&!l.f.includes(f.k)){l.f.push(f.k);salvar();avisar('Entrou em '+l.n)}opiniao(f,x)}}
/* ================= CONTA ================= */
const fraca=(p,n)=>{const q=norm(p).replace(/ /g,''),u=norm(n).replace(/ /g,'');return new Set(p).size<5||/^\d+$/.test(p)||u.length>2&&q.replace(/\d/g,'')===u||/^(senha|password|qwerty|abcdef|abc123|iloveyou|brasil|flamengo|corinthians|palmeiras)\d*$/.test(q)};
function telaConta(msg){
  if(P())return telaMinhaConta();let novo=!Object.keys(localStorage).some(k=>k.startsWith('sd.conta.')&&!k.startsWith('sd.conta.google-'));if(Google.ligado())Google.preparar().catch(()=>{});
  const pinta=()=>{dlg2.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc"><form class="form"><h2>${novo?'Criar perfil':'Entrar'}</h2>${msg?`<p>${msg}</p>`:''}${Google.ligado()?'<button type="button" class="b s" id="gg">Entrar com o Google</button><p class="me">Seu perfil fica guardado no seu próprio Google Drive e abre em qualquer aparelho.</p><p class="ou"><span>ou com nome e senha, só neste navegador</span></p>':''}<label class="r">Nome<input class="campo" name="username" autocomplete="username" maxlength="40" required></label><label class="r">Senha<input class="campo" name="password" type="password" minlength="${novo?8:1}" autocomplete="${novo?'new-password':'current-password'}" required></label>${novo?'<label class="r">Repita a senha<input class="campo" name="p2" type="password" autocomplete="new-password" required></label><p>Use 8 caracteres ou mais. A senha embaralha seus dados neste navegador e não fica guardada em lugar nenhum: se esquecer, não dá para recuperar.</p>':''}<label class="cx"><input type="checkbox" name="fica" checked>Continuar conectado neste aparelho</label><p class="erro" role="alert" hidden></p><button class="b">${novo?'Criar perfil':'Entrar'}</button><div class="linha"><button type="button" class="lk" id="tr">${novo?'Já tenho perfil':'Criar um perfil novo'}</button><button type="button" class="lk" id="rs">Abrir uma cópia salva</button></div></form></div>`;fechavel(dlg2);
    $('#tr').onclick=()=>{novo=!novo;pinta()};$('#rs').onclick=telaRestaurar;if($('#gg'))$('#gg').onclick=async()=>{const b=$('#gg'),er=$('.erro',dlg2);er.hidden=true;b.disabled=true;b.textContent='Abrindo o Google…';try{await Google.entrar();dlg2.close();entrou();if(!Object.keys(P().filmes).length)location.hash='#/voce'}catch(x){er.textContent=x.message;er.hidden=false;b.disabled=false;b.textContent='Entrar com o Google'}};
    $('form',dlg2).onsubmit=async e=>{e.preventDefault();const d=new FormData(e.target),er=$('.erro',dlg2),b=$('form .b',dlg2);er.hidden=true;try{if(!norm(d.get('username')))throw new Error('Escreva um nome com letras ou números.');if(novo&&d.get('password').length<8)throw new Error('A senha precisa de 8 caracteres ou mais.');if(novo&&fraca(d.get('password'),d.get('username')))throw new Error('Essa senha é fácil de adivinhar. Misture palavras, números ou símbolos, e não use seu nome.');if(novo&&d.get('password')!==d.get('p2'))throw new Error('As duas senhas estão diferentes.');b.disabled=true;b.textContent='Abrindo…';await Cofre[novo?'criar':'entrar'](d.get('username'),d.get('password'),!!d.get('fica'));dlg2.close();entrou();if(novo)location.hash='#/voce'}catch(x){er.textContent=x.message;er.hidden=false;b.disabled=false;b.textContent=novo?'Criar perfil':'Entrar'}}};
  if(!Cofre.ok){dlg2.innerHTML='<button class="fx" aria-label="Fechar">×</button><div class="dc"><h2>Login indisponível aqui</h2><p>A criptografia só funciona em endereço seguro (https). Abra o site pelo endereço do GitHub.</p></div>';return fechavel(dlg2)}pinta();
}
function telaRestaurar(){dlg2.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc"><form class="form"><h2>Abrir uma cópia salva</h2><p>Serve para levar o perfil para outro aparelho. Se já houver um perfil com o mesmo nome aqui, ele será trocado pelo da cópia.</p><label class="r">Arquivo<input class="campo" type="file" accept=".json" required></label><label class="r">Senha do perfil<input class="campo" type="password" autocomplete="current-password" required></label><p class="erro" role="alert" hidden></p><button class="b">Abrir cópia</button></form></div>`;fechavel(dlg2);$('form',dlg2).onsubmit=async e=>{e.preventDefault();const er=$('.erro',dlg2);er.hidden=true;try{await Cofre.restaurar(await $('[type=file]',dlg2).files[0].text(),$('[type=password]',dlg2).value);dlg2.close();entrou()}catch(x){er.textContent=x.message;er.hidden=false}}}
function ligarApelido(){$('#ap-f').onsubmit=async e=>{e.preventDefault();const er=$('.erro',dlg2);er.hidden=true;try{await Cofre.renomear($('#ap-n').value);topo();telaMinhaConta();avisar('Apelido salvo')}catch(x){er.textContent=x.message;er.hidden=false}}}
function telaContaGoogle(){const p=P();dlg2.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc form"><h2>${esc(p.nome)}</h2><form class="linha ape" id="ap-f"><label class="r" style="flex:1">Apelido<input class="campo" id="ap-n" maxlength="40" autocomplete="nickname" value="${esc(P().nome)}" required></label><button class="b s">Salvar</button></form><p>${p.pend&&!Google.valido()?'Há mudanças só neste aparelho. Sincronize para guardar no seu Google Drive.':'Perfil guardado no seu Google Drive, numa área que só você e o Sessão Dupla aberto na sua conta conseguem ler.'}</p><button class="b" id="sy">Sincronizar agora</button><button class="b s" id="il">Importar do Letterboxd, MyAnimeList ou AniList</button><button class="b s" id="sa">Sair</button><button class="lk" id="ex">Apagar meu perfil daqui e do Google Drive</button><p class="erro" role="alert" hidden></p></div>`;fechavel(dlg2);
  const er=x=>{const e=$('.erro',dlg2);e.textContent=x.message;e.hidden=false};ligarApelido();$('#il').onclick=telaImportar;
  $('#sy').onclick=async()=>{try{await Google.sincronizar();dlg2.close();entrou();avisar('Perfil sincronizado')}catch(x){er(x)}};
  $('#sa').onclick=async e=>{if(P().pend&&!e.target.dataset.c){e.target.dataset.c=1;e.target.textContent='Há mudanças não guardadas. Sair mesmo assim?';return}await Cofre.sair();dlg2.close();entrou()};
  $('#ex').onclick=async e=>{if(!e.target.dataset.c){e.target.dataset.c=1;e.target.textContent='Isso não tem volta. Clique de novo para apagar';return}try{await Google.apagarNuvem();await Cofre.apagar();dlg2.close();entrou();avisar('Perfil apagado')}catch(x){er(x)}}}
function telaMinhaConta(){if(P().gid)return telaContaGoogle();dlg2.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc form"><h2>${esc(P().nome)}</h2><form class="linha ape" id="ap-f"><label class="r" style="flex:1">Apelido<input class="campo" id="ap-n" maxlength="40" autocomplete="nickname" value="${esc(P().nome)}" required></label><button class="b s">Salvar</button></form><p class="me">É com esse nome que você entra, junto com a senha.</p><p>Seu perfil fica cifrado neste navegador. Para usar em outro aparelho, baixe a cópia e abra lá com a mesma senha.</p><button class="b" id="bk">Baixar cópia cifrada</button><button class="b s" id="il">Importar do Letterboxd, MyAnimeList ou AniList</button><button class="b s" id="sa">Sair</button><button class="lk" id="ex">Apagar meu perfil deste navegador</button><p class="erro" role="alert" hidden></p></div>`;fechavel(dlg2);ligarApelido();
  $('#bk').onclick=async()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await Cofre.copia()],{type:'application/json'}));a.download='sessao-dupla-'+norm(P().nome).replace(/ /g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};$('#il').onclick=telaImportar;$('#sa').onclick=async()=>{await Cofre.sair();dlg2.close();entrou()};$('#ex').onclick=async e=>{if(!e.target.dataset.c){e.target.dataset.c=1;e.target.textContent='Isso não tem volta. Clique de novo para apagar';return}await Cofre.apagar();dlg2.close();entrou();avisar('Perfil apagado')}}
function entrou(){Cores.iniciar();topo();const d=dlg.open;rota();if(d&&ultimoF&&$('#op')){opiniao(ultimoF,()=>fl(ultimoF.k)||{});repintar(ultimoF)}}
addEventListener('storage',async e=>{if(P()&&e.key===Cofre.idDe(P())&&e.newValue){await Cofre.recarregar();topo()}});
/* ================= TOPO E ROTAS ================= */
const NAV=[['','Roda'],['fy','FY'],['trailers','Trailers'],['filmes','Filmes'],['series','Séries'],['animes','Animes'],['melhores','Melhores'],['ano','Por ano'],['diretores','Diretores'],['oscar','Oscar'],['voce','Para você'],['listas','Minhas listas'],['amigos','Amigos']];
function marcaNav(){const r=(location.hash.slice(2).split('/')[0]||'').replace('amigo','amigos').replace('amigoss','amigos').replace('ranking','listas');$$('#nav a').forEach(a=>a.dataset.r===r?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));$('#nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})}
function topo(){$('#nav').innerHTML=NAV.map(([r,n])=>`<a href="#/${r}" data-r="${r}">${n}</a>`).join('');$('#conta').textContent=P()?(P().gid&&P().pend&&!Google.valido()?'Sincronizar':P().nome):'Entrar';$('#tema').textContent=document.documentElement.dataset.tema==='escuro'?'Claro':'Escuro';marcaNav()}
$('#conta').onclick=()=>telaConta();$('#cores').onclick=()=>Cores.painel();$('#tema').onclick=()=>{const e=document.documentElement.dataset.tema==='escuro'?'claro':'escuro';document.documentElement.dataset.tema=e;LS.set('sd.tema',e);Cores.aplicar();topo()};
const VIEW={fy:a=>Fy.tela(a),trailers:()=>Tr.tela(),series:()=>telaX('serie'),animes:()=>telaX('anime'),ranking:telaRanking,'':telaRoda,filmes:telaExplorar,melhores:telaRank,ano:telaAno,diretores:telaDir,oscar:telaOscar,voce:telaVoce,listas:telaListas,amigos:telaAmigos,amigo:telaAmigo,'ver-lista':telaVerLista};
let primeira=true;
function rota(){const h=location.hash||'#/',p=h.slice(2).split('/'),r=p[0];let a=p.slice(1).join('/');try{a=decodeURIComponent(a)}catch{}
  if(r==='filme'){if(primeira){primeira=false;telaRoda()}telaFilme(a);return}if(dlg.open){ultima=h;dlg.close()}ultima=h;primeira=false;marcaNav();document.body.dataset.v=r;(VIEW[r]||telaRoda)(a);if(h!==rota.h){scrollTo({top:0,behavior:'instant'});if(rota.h!=null)app.focus({preventScroll:true})}rota.h=h}
addEventListener('hashchange',rota);
(async()=>{document.documentElement.dataset.tema=LS.get('sd.tema','claro');iniciar();iniciarSeries();raro();topo();Cores.iniciar();await Cofre.retomar();Cores.iniciar();topo();rota();setTimeout(()=>carregar('ext').then(()=>{const h=location.hash;if(h.startsWith('#/filmes')||h.startsWith('#/ano')||Roda.modo==='minha'&&(h===''||h==='#/'))rota()}).catch(()=>{}),900)})();
