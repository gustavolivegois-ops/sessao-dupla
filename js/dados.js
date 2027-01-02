/* Base de filmes, busca, semelhança e complemento em português */
'use strict';
const DB={done(){}};
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const norm=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,'e').replace(/[^a-z0-9\u0400-\u9fff\uac00-\ud7af]+/g,' ').trim();
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=[];const POR=new Map();const CORE=()=>DB.core.length;
const PAIS={'EUA':'en','Reino Unido':'en','France':'fr','Germany':'de','West Germany':'de','Italy':'it','Spain':'es','Japan':'ja','South Korea':'ko','Brazil':'pt','India':'hi','China':'zh','Hong Kong':'cn','Canada':'en','Australia':'en','Mexico':'es','Argentina':'es','Russia':'ru','Denmark':'da','Sweden':'sv','Ireland':'en'};
const PT=LS.get('sd.pt',{}); // cache dos títulos: chave -> [título, direção, wiki pt, wiki en, imdb, pôster]
let ptSujo=false;
function mk(a,i){
  const f={i,t:a[0],y:a[1],g:a[2],d:a[3].replace(/\. (It|Its|It's|The|A|This|In|The di)$/,''),th:a[4],ir:a[5],iv:a[6],im:a[7]?'tt'+a[7]:'',m:a[8],c:a[9],p:a[10],o:a[11]||null,s:a[12]||'',lang:a[13]||PAIS[a[9]]||'',r:a[14]||0,v:a[15]||0,pt:a[16]||'',dt:a[17]||0};
  let k=f.s||f.im||norm(f.t)+'~'+f.y;if(POR.has(k))k+='~'+i;
  f.k=k;POR.set(k,i);
  f.sc=f.v?(f.r*2*f.v+6.4*60)/(f.v+60):(f.iv?(f.ir*f.iv+5.8*2500)/(f.iv+2500):5);
  const c=PT[k];if(c){if(c[0]&&!f.pt)f.pt=c[0];if(c[1]&&!f.d)f.d=c[1];if(c[4]&&!f.im)f.im=c[4]}
  f.n=null;F[i]=f;return f;
}
const nm=f=>f.n||(f.n=[norm(f.t),f.pt?norm(f.pt):'']);
const T=f=>f.pt||f.t;
function iniciar(){DB.core.forEach(mk);const b=atob(DB.sim),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);DB.nb=new Uint16Array(u.buffer);DB.sim=null}
const espera={};
const ARQ={ext:'data/acervo.js',syn:'data/sinopses.js',oscar:'data/oscar.js'};
function carregar(n){
  if(espera[n])return espera[n];
  return espera[n]=new Promise((ok,no)=>{
    const fim=()=>{if(n==='ext'&&F.length===CORE()){const b=CORE();DB.ext.forEach((a,i)=>{mk(a,b+i).dt=DB.extD[i]||0})}ok()};
    if(DB[n])return fim();
    const s=document.createElement('script');s.src=ARQ[n];s.onload=fim;s.onerror=()=>{delete espera[n];no(new Error('Não deu para carregar '+n))};document.head.append(s);
  });
}
const poster=(f,g)=>{
  if(f.img)return f.img;const p=f.p;if(!p)return (PT[f.k]&&PT[f.k][5])||'';
  if(p[0]==='~')return 'https://upload.wikimedia.org/wikipedia/'+p.slice(1);
  const t=g?'-0-600-0-900-crop.jpg':'-0-230-0-345-crop.jpg',b='https://a.ltrbxd.com/resized/';
  if(p[0]==='^')return b+'sm/upload/'+p.slice(1)+(g?'-0-500-0-750-crop.jpg':'-0-230-0-345-crop.jpg');
  return b+'film-poster/'+p.match(/^\d+/)[0].split('').join('/')+'/'+p+t;
};
/* ---- busca ---- */
function buscar(q,n=8,filtro){
  q=norm(q);if(!q)return[];const out=[];
  for(const f of F){if(filtro&&!filtro(f))continue;let best=0;
    for(const t of nm(f)){if(!t)continue;let s=0;
      if(t===q||t.replace(/^(the|a|an|o|os|as|um|uma) /,'')===q)s=100;else if(t.startsWith(q))s=70;else{const p=t.indexOf(q);if(p>0&&t[p-1]===' ')s=48;else if(q.length>4&&p>0)s=20}
      if(s>best)best=s}
    if(best)out.push([best+Math.log10(1+f.v*400+f.iv)*9,f])}
  return out.sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1]);
}
async function buscarOnline(q){ // títulos em português que ainda não estão na base
  const u='https://www.wikidata.org/w/api.php?origin=*&format=json&action=query&generator=search&gsrlimit=6&prop=info&gsrsearch='+encodeURIComponent(q+' haswbstatement:P6127|P345');
  const r=await(await fetch(u)).json(),ids=Object.values(r.query?.pages||{}).map(p=>p.title);if(!ids.length)return[];
  const e=await(await fetch('https://www.wikidata.org/w/api.php?origin=*&format=json&action=wbgetentities&props=claims|labels&languages=pt-br|pt&ids='+ids.join('|'))).json(),out=[];
  for(const x of Object.values(e.entities||{})){const v=p=>x.claims?.[p]?.[0]?.mainsnak?.datavalue?.value,s=v('P6127'),im=v('P345');
    let i=POR.get(s);if(i==null)i=POR.get(im);if(i==null)continue;const f=F[i],l=(x.labels?.['pt-br']||x.labels?.pt)?.value;if(l&&!f.pt){f.pt=l;f.n=null}out.push(f)}
  return out;
}
/* ---- semelhança ---- */
const raro=()=>DB.raro||(DB.raro=DB.T.map((_,k)=>{let n=1;for(let i=0;i<CORE();i++)if(F[i].th.includes(k))n++;return Math.log(CORE()/n)}));
const dirs=f=>f.d?f.d.split(', '):[];
function parecidos(f,n=24){
  if(f.i<CORE()&&n<=24)return[...DB.nb.subarray(f.i*24,f.i*24+n)].map(i=>F[i]);
  const R=raro(),D=new Set(dirs(f)),out=[];
  for(const x of F){if(x===f||x.sc<5.6&&f.sc>6)continue;let s=0;
    for(const t of x.th)if(f.th.includes(t))s+=R[t]*.5;let g=0;for(const a of x.g)if(f.g.includes(a))g++;
    if(!s&&!g)continue;s+=g*1.1-(x.g.length-g)*.25;if(D.size&&dirs(x).some(d=>D.has(d)))s+=2;
    s+=1.1*Math.exp(-Math.abs(x.y-f.y)/9)+(x.sc-6)*.7;if(x.lang&&x.lang===f.lang)s+=.5;out.push([s,x])}
  return out.sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1]);
}
function motivo(a,b){ // por que b combina com a
  const r=[],D=dirs(a),R=raro(),d=dirs(b).find(x=>D.includes(x));if(d)r.push('também dirigido por '+d);
  const t=b.th.filter(x=>a.th.includes(x)).sort((x,y)=>R[y]-R[x]).slice(0,2);if(t.length)r.push('os dois têm '+t.map(x=>DB.T[x].toLowerCase()).join(' e '));
  const g=b.g.filter(x=>a.g.includes(x)&&x!==0).slice(0,2);if(g.length&&r.length<2)r.push('mesmo clima de '+g.map(x=>DB.G[x].toLowerCase()).join(' e '));
  if(a.lang&&a.lang===b.lang&&a.lang!=='en'&&r.length<2)r.push('também em '+idioma(a.lang));
  if(!r.length)r.push(!a.tipo&&!b.tipo&&a.i<CORE()&&b.i<CORE()?'quem gosta de um costuma dar nota alta para o outro':'gênero e época próximos');
  return r.join(', ');
}
function porTema(f){const R=raro(),t=[...f.th].filter(k=>R[k]>2.6).sort((a,b)=>R[b]-R[a])[0];return t}
/* recomendação a partir de vários filmes. gosto: [[filme,peso]] */
function recomendar(gosto,fora,n=60){
  const S=new Map(),P=new Map();
  for(const[f,w]of gosto){const L=parecidos(f);L.forEach((x,k)=>{if(fora.has(x.k))return;const s=w*(1-k/34);S.set(x,(S.get(x)||0)+s);if(w>0){const p=P.get(x);if(!p||p[1]<s)P.set(x,[f,s])}})}
  const z=[];for(const[x,s]of S)if(s>0&&P.has(x))z.push([Math.pow(s,.75)*(.25+Math.max(0,x.sc-5.2)/3.2),x,P.get(x)[0]]);
  return z.sort((a,b)=>b[0]-a[0]).slice(0,n);
}
function perfilDe(itens){ // itens: [[filme,peso>0]]
  const G=new Map(),Th=new Map(),De=new Map(),La=new Map(),Di=new Map();let W=0;const ad=(m,k,w)=>m.set(k,(m.get(k)||0)+w);
  for(const[f,w]of itens){W+=w;f.g.forEach(g=>ad(G,g,w/Math.sqrt(f.g.length)));f.th.forEach(t=>ad(Th,t,w));ad(De,Math.floor(f.y/10)*10,w);if(f.lang)ad(La,f.lang,w);dirs(f).slice(0,2).forEach(d=>ad(Di,d,w))}
  const o=m=>[...m].sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,v/W]);return{W,G:o(G),T:o(Th),D:o(De),L:o(La),Di:o(Di),n:itens.length};
}
const TIPO={3:['Inquilino da casa mal-assombrada','Você procura filme que dê medo de apagar a luz depois.'],10:['Passageiro da nave-mãe','Você gosta de futuro, máquinas e perguntas grandes demais para um planeta só.'],6:['Conselheiro da família','Crime, lealdade e traição: você torce por gente que não devia.'],8:['Guardião do portal','Você entra fácil em mundos com regras próprias, magia e criaturas.'],9:['Dono do traço','Para você, animação é cinema de gente grande.'],1:['Rei da última fileira','Você quer rir, de preferência de um texto afiado.'],5:['Romântico de sessão da tarde','Você assiste por causa das pessoas e do que elas não dizem.'],4:['Dublê de plantão','Ritmo, impacto e uma boa perseguição seguram você na cadeira.'],2:['Mestre da tensão','Você gosta de ficar um passo atrás do filme até a última cena.'],12:['Detetive de sofá','Você junta as pistas antes do personagem.'],7:['Explorador de mapa aberto','Você vai pelo caminho, pela turma e pelo tesouro.'],16:['Correspondente de guerra','Conflito, escolha difícil e história real chamam você.'],17:['Pistoleiro do entardecer','Silêncio, poeira e um duelo bem filmado.'],13:['Caçador de verdades','Você prefere quando aconteceu mesmo.'],14:['Ouvido de ouro','A trilha pesa tanto quanto o roteiro.'],22:['Ouvido de ouro','A trilha pesa tanto quanto o roteiro.'],15:['Historiador da sala 3','Você viaja no tempo pelo figurino e pela política.'],11:['Capitão da sessão em família','Filme bom é o que todo mundo no sofá aproveita.'],0:['Leitor de silêncios','Você vai pelo personagem: conflito, culpa e gente complicada.']};
function tipo(p){
  const ant=p.D.filter(([d])=>d<1970).reduce((a,x)=>a+x[1],0),est=p.L.filter(([l])=>l!=='en').reduce((a,x)=>a+x[1],0),t=new Map(p.T);
  if(ant>.4)return['Guardião da película','Você confia nos clássicos: o cinema que inventou as regras.'];
  if((t.get(0)||0)>.25)return['Aventureiro do Olimpo','Deuses, monstros e heróis: mitologia é a sua casa.'];
  if(est>.5)return['Cidadão da legenda','Seu mapa de cinema tem poucas fronteiras.'];
  const base=new Map([[0,.62],[1,.42],[2,.3],[5,.24],[4,.26],[7,.22],[6,.2],[3,.2],[10,.17],[8,.17],[9,.14],[12,.13],[11,.15]]);
  const g=p.G.filter(([k])=>TIPO[k]).map(([k,v])=>[k,v/(base.get(k)||.12)*Math.min(1,v*5)]).sort((a,b)=>b[1]-a[1])[0];
  return TIPO[g?g[0]:0];
}
function obrigatorios(p,fora,n=25){ // os essenciais do perfil: muito bem avaliados e com a cara da pessoa
  const G=new Map(p.G),Th=new Map(p.T),R=raro(),De=new Map(p.D),L=new Map(p.L),z=[];
  for(let i=0;i<CORE();i++){const f=F[i];if(f.sc<7.7||f.v<90||fora.has(f.k)||f.g.includes(21))continue;
    let s=0;f.g.forEach(g=>s+=(G.get(g)||0)/Math.sqrt(f.g.length)*1.6);f.th.forEach(t=>s+=(Th.get(t)||0)*R[t]*.55);s+=(De.get(Math.floor(f.y/10)*10)||0)*.6+(L.get(f.lang)||0)*.35;
    z.push([s*(f.sc-6.6),f])}
  const out=[],D=new Map();for(const[,f]of z.sort((a,b)=>b[0]-a[0])){const d=dirs(f)[0]||f.k,c=D.get(d)||0;if(c>1)continue;D.set(d,c+1);out.push(f);if(out.length>=n)break}
  return out;
}
/* ---- frases: "gostei muito de Percy Jackson" ---- */
function entender(q){
  let s=norm(q).replace(/^(eu )?(gosto|gostei|curti|curto|amo|amei|adoro|adorei|quero|queria|vi|assisti)( muito| demais| bastante)?( de| do| da| dos| das)?( ver)?( um| uns)?( filmes?)?( sobre| de| do| da| tipo| como| parecidos? com)? /,'').trim();
  if(!s)return null;
  const tem=DB.T.findIndex(t=>norm(t).split(' e ').some(p=>p===s||s.length>4&&(p.startsWith(s)||s.startsWith(p)&&p.length>4)));
  const gen=DB.G.findIndex(g=>norm(g)===s);
  const f=buscar(s,1)[0];const forte=f&&nm(f).some(t=>t===s||t.startsWith(s)&&s.length>5);
  if(tem>=0&&(!f||!nm(f).includes(s)||f.v<1500))return{tema:tem};if(gen>=0)return{genero:gen};
  if(forte)return{filme:f};
  const d=F.slice(0,CORE()).flatMap(dirs).find(x=>norm(x)===s||norm(x).endsWith(' '+s));if(d)return{diretor:d};
  return f?{filme:f}:null;
}
function listaDe(e,n=60){ // do melhor avaliado para o pior
  const ord=(a,b)=>b.sc-a.sc,longa=f=>!f.g.includes(21)&&!(f.m&&f.m<45);
  if(e.tema!=null)return F.filter(f=>f.th.includes(e.tema)&&longa(f)&&(f.v||f.iv>500)).sort(ord).slice(0,n);
  if(e.genero!=null)return F.filter(f=>f.g.includes(e.genero)&&longa(f)&&f.i<CORE()).sort(ord).slice(0,n);
  if(e.diretor)return F.filter(f=>dirs(f).includes(e.diretor)).sort(ord);
  const t=porTema(e.filme),S=new Set(parecidos(e.filme).filter(f=>t==null||f.th.includes(t)||!e.so));
  const G=e.filme.g.filter(g=>g!==0),clima=f=>!G.length||f.g.some(g=>G.includes(g));
  if(t!=null)F.filter(f=>f!==e.filme&&f.th.includes(t)&&clima(f)&&longa(f)&&(f.v>=30||f.iv>3000)).forEach(f=>S.add(f));
  return[...S].sort(ord).slice(0,n);
}
const _dn=(()=>{try{return new Intl.DisplayNames(['pt-BR'],{type:'language'})}catch{return null}})();
const idioma=l=>l==='cn'?'cantonês':l==='xx'?'sem diálogos':(()=>{try{return _dn.of(l)}catch{return l}})();
/* ---- complemento em português (Wikidata/Wikipédia), só do que está na tela ---- */
const fila=new Set(),pedidos=new Set();let tm;
function completar(fs){for(const f of fs)if(f.tipo!=='anime'&&!PT[f.k]&&!pedidos.has(f.k)){if(f.s||f.im)fila.add(f);else if(!f.p){pedidos.add(f.k);procurarFoto(f)}};clearTimeout(tm);tm=setTimeout(rodarFila,250)}
async function rodarFila(){
  const L=[...fila].slice(0,45);if(!L.length)return;L.forEach(f=>{fila.delete(f);pedidos.add(f.k)});
  const q=v=>v.map(x=>'"'+x.replace(/[^\w-]/g,'')+'"').join(' '),a=L.filter(f=>f.s),b=L.filter(f=>!f.s);
  const alvo=[a.length&&`{VALUES ?k {${q(a.map(f=>f.s))}} ?i wdt:P6127 ?k}`,b.length&&`{VALUES ?k {${q(b.map(f=>f.im))}} ?i wdt:P345 ?k}`].filter(Boolean).join(' UNION ');
  const s=`SELECT ?k (SAMPLE(?b) AS ?ptb) (SAMPLE(?p) AS ?pt) (GROUP_CONCAT(DISTINCT ?dl;separator=", ") AS ?dir) (SAMPLE(?w) AS ?pw) (SAMPLE(?e) AS ?ew) (SAMPLE(?im) AS ?imdb) (SAMPLE(?ft) AS ?foto) WHERE{${alvo} OPTIONAL{?i rdfs:label ?b FILTER(lang(?b)="pt-br")} OPTIONAL{?i rdfs:label ?p FILTER(lang(?p)="pt")} OPTIONAL{?i wdt:P57 ?d. ?d rdfs:label ?dl FILTER(lang(?dl)="en")} OPTIONAL{?i wdt:P345 ?im} OPTIONAL{?i wdt:P18 ?ft} OPTIONAL{?wa schema:about ?i;schema:isPartOf <https://pt.wikipedia.org/>;schema:name ?w} OPTIONAL{?ea schema:about ?i;schema:isPartOf <https://en.wikipedia.org/>;schema:name ?e}} GROUP BY ?k`;
  try{
    const r=await fetch('https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(s));if(!r.ok)throw 0;
    const M=new Map((await r.json()).results.bindings.map(x=>[x.k.value,x])),sem=[];
    for(const f of L){const x=M.get(f.s||f.im),v=k=>x?.[k]?.value||'';
      const w=v('pw').replace(/ \([^)]*\)$/,'');const p=v('ptb')||w||v('pt');
      PT[f.k]=[p&&norm(p)!==norm(f.t)?p:'',v('dir').split(', ').slice(0,3).join(', '),v('pw'),v('ew'),v('imdb'),''];
      if(!f.pt&&PT[f.k][0]){f.pt=PT[f.k][0];f.n=null}if(!f.d&&PT[f.k][1])f.d=PT[f.k][1];if(!f.im)f.im=v('imdb');if(!f.p&&!f.tipo){if(v('foto'))PT[f.k][5]=v('foto').replace(/^http:/,'https:')+'?width=330';if(v('ew'))sem.push(f);else if(!PT[f.k][5])procurarFoto(f)}}
    if(sem.length){const u='https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=pageimages&pithumbsize=330&pilicense=any&pilimit=50&titles='+encodeURIComponent(sem.map(f=>PT[f.k][3]).join('|'));
      const j=await(await fetch(u)).json(),I=new Map(Object.values(j.query?.pages||{}).map(p=>[p.title,p.thumbnail?.source]));
      for(const f of sem){const s=I.get(PT[f.k][3]);if(s&&/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(s))PT[f.k][5]=s;else if(!PT[f.k][5])procurarFoto(f)}}
    clearTimeout(ptSujo);ptSujo=setTimeout(()=>{const k=Object.keys(PT);if(k.length>6000)k.slice(0,2000).forEach(x=>delete PT[x]);LS.set('sd.pt',PT)},800);
    document.dispatchEvent(new CustomEvent('completado',{detail:L}));
  }catch{/* sem internet: fica o título original */}
  if(fila.size)tm=setTimeout(rodarFila,300);
}
/* última tentativa de foto: procura o filme pelo nome e ano na Wikipédia, um por vez */
const fotos=[];let buscando=false;
function procurarFoto(f){fotos.push(f);if(fotos.length>60)pedidos.delete(fotos.shift().k);if(!buscando)rodarFotos()}
async function rodarFotos(){
  buscando=true;
  while(fotos.length){const f=fotos.pop();try{
    const j=await(await fetch('https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&generator=search&gsrlimit=3&prop=pageimages|description&pithumbsize=330&pilicense=any&gsrsearch='+encodeURIComponent('intitle:"'+f.t.replace(/"/g,'')+'" '+f.y+' film'))).json();
    const p=Object.values(j.query?.pages||{}).find(p=>norm(p.title.replace(/ \([^)]*\)$/,''))===norm(f.t)&&/film|movie|short/i.test(p.description||'')&&(p.description||'').includes(f.y)&&/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(p.thumbnail?.source||''));
    const c=PT[f.k]||(PT[f.k]=['','','','','','']);if(p){c[5]=p.thumbnail.source;document.dispatchEvent(new CustomEvent('completado',{detail:[f]}))}
  }catch{break}await new Promise(r=>setTimeout(r,120))}
  buscando=false;LS.set('sd.pt',PT);
}
/* fotos dos diretores */
const DF=LS.get('sd.dir',{});
async function fotosDir(ns){
  const falta=[...new Set(ns)].filter(n=>DF[n]===undefined).slice(0,100),ok=new Set();
  const lote=async(L,suf)=>{for(let i=0;i<L.length;i+=50){const g=L.slice(i,i+50),j=await(await fetch('https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&redirects=1&prop=pageimages|description&pithumbsize=250&pilimit=50&titles='+encodeURIComponent(g.map(n=>n+suf).join('|')))).json(),m=new Map();for(const r of[...(j.query.normalized||[]),...(j.query.redirects||[])])m.set(r.from,r.to);
    const P_=new Map(Object.values(j.query.pages||{}).map(p=>[p.title,p]));for(const n of g){let t=n+suf;for(let k=0;k<3&&m.has(t);k++)t=m.get(t);const p=P_.get(t);if(p?.thumbnail&&/film|direct|animator|screenw|producer|documentar/i.test(p.description||'')&&/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(p.thumbnail.source)){DF[n]=p.thumbnail.source;ok.add(n)}}}};
  if(!falta.length)return;try{await lote(falta,'');const r=falta.filter(n=>!ok.has(n));if(r.length)await lote(r,' (director)');falta.forEach(n=>{if(DF[n]===undefined)DF[n]=''});LS.set('sd.dir',DF)}catch{}
}
async function resumoPT(f){const c=PT[f.k];if(!c||!c[2])return'';
  try{const j=await(await fetch('https://pt.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=extracts&exintro=1&explaintext=1&redirects=1&titles='+encodeURIComponent(c[2]))).json();return Object.values(j.query.pages)[0]?.extract||''}catch{return''}}
