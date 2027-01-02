/* Séries, animes e rankings pessoais */
'use strict';
const X=new Map(),XT={serie:[],anime:[]};
const GG={'Drama':0,'Comédia':1,'Suspense':2,'Terror':3,'Ação':4,'Romance':5,'Crime':6,'Aventura':7,'Fantasia':8,'Animação':9,'Ficção científica':10,'Família':11,'Mistério':12,'Documentário':13,'Música':14,'História':15,'Guerra':16,'Faroeste':17,'Esporte':20,'Sobrenatural':3,'Magia':8,'Mecha':10,'Histórico':15,'Militar':16,'Psicológico':2,'Isekai':8,'Shounen':4,'Escola':1,'Cotidiano':1,'Artes marciais':4,'Vampiros':3,'Infantil':11,'Espionagem':2};
function novoX(o){const f=Object.assign({i:-1,t:'',y:0,g:[],gs:[],d:'',th:[],ir:0,iv:0,im:'',m:0,c:'',p:'',o:null,s:'',lang:'',r:0,v:0,pt:'',dt:0,n:null,nt:0,pop:0,sc:5,img:'',alt:''},o);
  // dados de fora (links, cópias, serviços): só entram nos tipos esperados
  for(const c of['y','nt','ep','mal','al','pop','fontes','mem'])if(f[c]!=null)f[c]=Number.isFinite(+f[c])?+f[c]:0;for(const c of['t','pt','alt','im','x','ca','c'])f[c]=typeof f[c]==='string'?f[c].slice(0,c==='x'?900:200):'';f.gs=(Array.isArray(f.gs)?f.gs:[]).filter(x=>typeof x==='string'&&/^[\p{L} ]{2,30}$/u.test(x)).slice(0,12);if(!/^https:\/\/[^\s"'<>]+$/.test(f.img))f.img='';if(f.im&&!/^tt\d+$/.test(f.im))f.im='';if(f.tvm)f.tvm=+f.tvm||0;if(f.tipo==='anime'&&!f.mal&&!f.al){const c=/^an:(a?)(\d+)$/.exec(f.k||'');if(c)f[c[1]?'al':'mal']=+c[2]}f.g=[...new Set(f.gs.map(x=>GG[x]).filter(x=>x!=null))];if(!f.g.length)f.g=[21];const c=PT[f.k];if(c&&c[0]&&!f.pt&&f.tipo==='serie')f.pt=c[0];X.set(f.k,f);XT[f.tipo].push(f);return f}
const notaX=f=>{f.sc=f.nt?(f.nt*f.pop+6.4*30)/(f.pop+30):4;return f};
ARQ.anime='data/animes.js?v=2';ARQ.anime2='data/animes-2.js?v=2';ARQ.serie='data/series.js';
/* anime é anime, série é série: AS diz qual anime é cada título que antes aparecia como série */
const AS=new Map(DB.animeDeSerie.map(([k,m])=>['tv:'+k,'an:'+m])),certaK=k=>AS.get(k)||k;
const ehAnime=(gs,lg)=>gs.includes('Anime')&&(!lg||/^(Japanese|Chinese|Korean)$/.test(lg))||lg==='Japanese'&&gs.includes('Animação');
/* séries que já vêm no site */
function iniciarSeries(){if(XT.serie.length)return;DB.serie.forEach((a,i)=>{const k='tv:'+(a[6]||a[10]||norm(a[0]));a.f=X.get(k)||notaX(novoX({k,tipo:'serie',t:a[0],y:a[1],gs:a[2].map(g=>DB.GS[g]),nt:a[3],votos:a[4],pop:a[6]?55+Math.min(45,Math.log10(1+a[4])*7):Math.min(60,Math.log10(1+a[4])*13),img:a[5],im:a[6],x:a[7],ca:a[8],c:a[9],s:a[10]}))})}
const DES_PT=new Set(['Ataque dos Titãs','A Voz do Silêncio','Frieren e a Jornada para o Além','O Túmulo dos Vagalumes','O Jardim das Palavras','O Mundo dos Pequeninos','Sussurro do Coração','A Garota que Salta Através do Tempo','Ponyo: Uma Amizade que Veio do Mar','A Branca de Neve com Cabelos Ruivos']);
async function carregarAnimes(){if(DB.animeOk)return;await Promise.all([carregar('anime'),carregar('anime2')]);if(DB.animeOk)return;DB.animeOk=true;DB.anime.push(...DB.anime2);DB.anime2=null;const guard=[...XT.anime];XT.anime.length=0;
  DB.anime.forEach(a=>{const k='an:'+(a[6]||(a[7]?'a'+a[7]:norm(a[0])));const p=a[10]&&DES_PT.has(a[10])?a[10]:'';X.delete(k);
    const f=novoX({k,tipo:'anime',t:a[9]||a[0],y:a[1],est:a[13],fmt:a[2],ep:a[3],nt:a[4],img:a[5].startsWith('~')?'https://cdn.myanimelist.net/images/anime/'+a[5].slice(1):a[5],mal:a[6],al:a[7],gs:a[8].map(g=>DB.GA[g]),pt:p,alt:[a[9]?a[0]:'',a[10]&&a[10]!==p?a[10]:''].filter(Boolean).join(' / '),fontes:a[11],mem:a[12],ar:a[14]});f.pop=f.fontes*5+Math.min(50,f.mem/16000)+(f.nt||0)*.6;notaX(f)});DB.anime=null;guard.forEach(g=>X.has(g.k)||(X.set(g.k,g),XT.anime.push(g)))}
/* ---- TVmaze: vai enchendo a base e guarda no navegador ---- */
const GTV={'Drama':'Drama','Comedy':'Comédia','Crime':'Crime','Thriller':'Suspense','Action':'Ação','Adventure':'Aventura','Fantasy':'Fantasia','Science-Fiction':'Ficção científica','Horror':'Terror','Mystery':'Mistério','Romance':'Romance','Family':'Família','History':'História','War':'Guerra','Western':'Faroeste','Music':'Música','Sports':'Esporte','Medical':'Médica','Legal':'Jurídica','Supernatural':'Sobrenatural','Espionage':'Espionagem','Children':'Infantil','Anime':'Anime','Travel':'Viagem','Food':'Culinária','Nature':'Natureza'};
const TTV={'Reality':'Reality','Documentary':'Documentário','Animation':'Animação','Talk Show':'Programa de entrevistas','Game Show':'Jogos'};
const compacta=s=>[s.id,s.name,+(s.premiered||'').slice(0,4)||0,[...new Set([TTV[s.type],...s.genres.map(g=>GTV[g])].filter(Boolean))],s.rating?.average||0,s.weight||0,(s.image?.medium||'').replace('https://static.tvmaze.com/uploads/images/medium_portrait/',''),s.externals?.imdb||'',(s.network?.country||s.webChannel?.country)?.code||'',s.language||'',s.status==='Running'?1:0,(s.network||s.webChannel)?.name||''];
const adulto=s=>s.genres?.includes('Adult');
let porNome=null;
function porTV(a,forcar){ // animes do TVmaze ficam de fora: a aba Animes já tem a base dela
  if(!forcar&&(AS.has('tv:'+a[7])||ehAnime(a[3],a[9])))return null;if(a[3].includes('Anime'))a[3]=a[3].map(g=>g==='Anime'?'Animação':g).filter((g,i,L)=>L.indexOf(g)===i);
  // junta com o que já existe pelo código do IMDb ou pelo nome
  if(!porNome){porNome=new Map();XT.serie.forEach(f=>porNome.has(norm(f.t))||porNome.set(norm(f.t),f))}
  let f=X.get('tv:'+a[7])||X.get('tv:'+a[0]);if(!f){const z=porNome.get(norm(a[1]));if(z&&!z.tvm&&(!z.im||!a[7])&&(!z.y||!a[2]||Math.abs(z.y-a[2])<2))f=z}
  const img=a[6]?'https://static.tvmaze.com/uploads/images/medium_portrait/'+a[6]:'';
  if(f){f.tvm=a[0];f.y=f.y||a[2];f.img=f.img||img;f.im=f.im||a[7];f.no=f.no||a[8];f.lg=a[9];f.ar=a[10];f.canal=a[11];if(!f.gs.length)f.gs=a[3];return f}
  return notaX(novoX({k:'tv:'+(a[7]||a[0]),tipo:'serie',tvm:a[0],t:a[1],y:a[2],gs:a[3],nt:a[4],pop:a[5]*.55,img,im:a[7],no:a[8],lg:a[9],ar:a[10],canal:a[11]}));
}
const TV={est:'',pag:0,fim:false,on:false,ouvir:null};
const bd=()=>new Promise((ok,no)=>{const r=indexedDB.open('sessao-dupla-tv',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function encherTV(){
  if(TV.on||TV.fim)return;TV.on=true;let d=null,tem=new Map();
  try{d=await bd();const g=n=>new Promise((ok,no)=>{const r=d.transaction('p').objectStore('p')[n]();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});const[k,v]=await Promise.all([g('getAllKeys'),g('getAll')]);k.forEach((x,i)=>tem.set(x,v[i]))}catch{}
  const velho=(tem.get('quando')||0)<Date.now()-30*864e5;let n=0;
  for(const[k,v]of tem)if(typeof k==='number'){v.forEach(a=>porTV(a));if(++n%60===0)await new Promise(r=>setTimeout(r))}
  const ult=tem.get('ultima')||0;let p=0,falha=0;TV.ouvir?.();
  const busca=async q=>{const r=await fetch('https://api.tvmaze.com/shows?page='+q);if(r.status===404)return null;if(!r.ok)throw r.status;return(await r.json()).filter(s=>!adulto(s)).map(compacta)};
  while(!TV.fim){
    while(tem.has(p)&&!(velho&&ult&&p>=ult-2))p++;
    if(ult&&p>ult&&!velho){TV.fim=true;break}
    try{const L=await busca(p);falha=0;if(!L){TV.fim=true;try{const s=d.transaction('p','readwrite').objectStore('p');s.put(p-1,'ultima');s.put(Date.now(),'quando')}catch{}break}
      L.forEach(a=>porTV(a));tem.set(p,1);try{d.transaction('p','readwrite').objectStore('p').put(L,p)}catch{}p++;TV.pag=p;if(p%4===0||p<4)TV.ouvir?.()}
    catch{if(++falha>4){TV.on=false;TV.ouvir?.();return}await new Promise(r=>setTimeout(r,4000*falha))}
    await new Promise(r=>setTimeout(r,650));
  }
  TV.on=false;TV.ouvir?.();
}
async function buscarSerieOnline(q){const r=await fetch('https://api.tvmaze.com/search/shows?q='+encodeURIComponent(q));if(!r.ok)return[];return(await r.json()).map(x=>x.show).filter(s=>!adulto(s)).map(s=>porTV(compacta(s))).filter(Boolean)}
/* ---- AniList: listas ao vivo ---- */
const GAL={'Action':'Ação','Adventure':'Aventura','Comedy':'Comédia','Drama':'Drama','Fantasy':'Fantasia','Sci-Fi':'Ficção científica','Romance':'Romance','Slice of Life':'Cotidiano','Sports':'Esporte','Mystery':'Mistério','Horror':'Terror','Supernatural':'Sobrenatural','Psychological':'Psicológico','Thriller':'Suspense','Mecha':'Mecha','Music':'Música','Mahou Shoujo':'Magia'},alc=new Map();
async function anilist(tipo){
  if(alc.has(tipo))return alc.get(tipo);const h=new Date(),m=h.getMonth(),est=['WINTER','SPRING','SUMMER','FALL'][Math.floor(m/3)];
  const v={alta:{s:['TRENDING_DESC']},pop:{s:['POPULARITY_DESC']},top:{s:['SCORE_DESC']},temp:{s:['POPULARITY_DESC'],e:est,y:h.getFullYear()},filme:{s:['SCORE_DESC'],f:'MOVIE'}}[tipo],L=[];
  for(let p=1;p<=(tipo==='alta'||tipo==='temp'?2:4);p++){
    const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({query:'query($p:Int,$s:[MediaSort],$e:MediaSeason,$y:Int,$f:MediaFormat){Page(page:$p,perPage:50){pageInfo{hasNextPage}media(type:ANIME,isAdult:false,sort:$s,season:$e,seasonYear:$y,format:$f){id idMal title{romaji english}startDate{year}averageScore format episodes genres coverImage{large}}}}',variables:{p,...v}})});
    if(!r.ok)throw r.status;const j=(await r.json()).data.Page;
    for(const a of j.media){const k='an:'+(a.idMal||'a'+a.id);let f=X.get(k);if(!f)f=notaX(novoX({k,tipo:'anime',t:a.title.english||a.title.romaji,alt:a.title.english?a.title.romaji:'',y:a.startDate?.year||0,fmt:['TV','MOVIE','OVA','ONA','SPECIAL'].indexOf(a.format),ep:a.episodes||0,nt:(a.averageScore||0)/10,img:/^https:\/\/s4\.anilist\.co\//.test(a.coverImage?.large||'')?a.coverImage.large:'',mal:a.idMal||0,al:a.id,gs:a.genres.map(g=>GAL[g]).filter(Boolean),pop:50}));L.push(f)}
    if(!j.pageInfo.hasNextPage)break}
  alc.set(tipo,L);return L;
}
/* ---- o que foi marcado como série e é anime muda de lugar, com nota, resenha e data ---- */
function trocasAnime(){const p=P();if(!p)return null;const M=new Map(),talvez=[],visto_=new Set(),olha=k=>{if(typeof k!=='string'||!k.startsWith('tv:')||visto_.has(k))return;visto_.add(k);if(AS.has(k))M.set(k,AS.get(k));else{const o=p.itens?.[k]||X.get(k);if(o&&!arrumarAnimes.nao.has(k)&&ehAnime(o.gs||[],X.get(k)?.lg||''))talvez.push([k,o])}};
  Object.keys(p.filmes).forEach(olha);p.listas.forEach(l=>l.f.forEach(olha));Object.values(p.rank||{}).forEach(r=>r.forEach(olha));for(const c of['pular','roda','obr','semRank'])if(Array.isArray(p[c]))p[c].forEach(olha);return M.size||talvez.length?[M,talvez]:null}
async function arrumarAnimes(){const z=trocasAnime();if(!z)return false;const[M,talvez]=z,p=P();await carregarAnimes().catch(()=>{});if(P()!==p)return false;
  if(talvez.length&&DB.animeOk){const I=new Map();for(const f of XT.anime)for(const t of[f.t,f.pt,...(f.alt||'').split(' / ')]){const n=norm(t||'');if(n)(I.get(n)||I.set(n,[]).get(n)).push(f)}for(const[k,o]of talvez){const c=[o.t,o.pt].flatMap(t=>I.get(norm(t||''))||[]).sort((a,b)=>(a.fmt>0)-(b.fmt>0)||(o.y?Math.abs(a.y-o.y)-Math.abs(b.y-o.y):0)||b.pop-a.pop)[0];c&&(!o.y||!c.y||Math.abs(c.y-o.y)<3)?M.set(k,c.k):arrumarAnimes.nao.add(k)}}
  if(!M.size)return false;const un=L=>[...new Set(L.map(k=>M.get(k)||k))];
  for(const[k,n]of M){const x=p.filmes[k];if(x){const y=p.filmes[n];delete p.filmes[k];const novo=!y||(x.u||x.d||0)>=(y.u||y.d||0),a=novo?x:y,b=novo?y:x;p.filmes[n]={...b,...a,v:a.v||b?.v,n:a.n||b?.n||0,c:a.c||b?.c||''};if(!p.filmes[n].n)delete p.filmes[n].n;if(!p.filmes[n].c)delete p.filmes[n].c}
    if(p.itens?.[k]){const o=p.itens[k];delete p.itens[k];if(!p.itens[n])p.itens[n]={...o,tvm:0}}}
  p.listas.forEach(l=>{l.f=un(l.f)});const R=p.rank||{},vao=(R.serie||[]).filter(k=>M.has(k)).map(k=>M.get(k));if(R.serie)R.serie=R.serie.filter(k=>!M.has(k));
  if(vao.length){const A=meuRank('anime');for(const k of vao)if(!A.includes(k)&&!p.filmes[k]?.n)A.push(k)}
  for(const c of['pular','roda','obr'])if(Array.isArray(p[c]))p[c]=un(p[c]);if(Array.isArray(p.semRank))p.semRank=p.semRank.filter(k=>!M.has(k));for(const k of M.keys()){const f=X.get(k);if(f){X.delete(k);XT.serie=XT.serie.filter(x=>x!==f)}} // tirado do ranking de séries não é tirado do de animes
  for(const n of M.values()){const f=X.get(n);if(f)lembrar(f)}encherRanks();salvar();return true}
arrumarAnimes.nao=new Set();
/* ---- guardar e recuperar itens do perfil ---- */
const itG=()=>LS.get('sd.itens',{});
const lembrar=f=>{if(!f.tipo)return;const o={t:f.t,y:f.y,img:f.img,nt:f.nt,im:f.im,gs:f.gs,pt:f.pt,tvm:f.tvm||0};if(P())(P().itens||(P().itens={}))[f.k]=o;else{const g=itG();g[f.k]=o;LS.set('sd.itens',g)}};
const doPerfil=k=>{if(!/^(tv|an):/.test(k))return null;const o=P()?.itens?.[k]||itG()[k];return o?novoX({...o,k,tipo:k.startsWith('an:')?'anime':'serie',img:/^https:\/\//.test(o.img)?o.img:''}):null};
async function garantir(ks){const f=ks.filter(k=>!X.has(k)&&!doPerfil(k));if(f.some(k=>k.startsWith('an:')))await carregarAnimes().catch(()=>{});
  await Promise.all(f.filter(k=>k.startsWith('tv:')&&!X.has(k)).slice(0,40).map(async k=>{const id=k.slice(3);try{const r=await fetch(/^tt\d+$/.test(id)?'https://api.tvmaze.com/lookup/shows?imdb='+id:/^\d+$/.test(id)?'https://api.tvmaze.com/shows/'+id:'x:');if(r.ok)porTV(compacta(await r.json()),1)}catch{}}))}
function buscarX(q,n=8,tipo){q=norm(q);if(!q)return[];const out=[];
  for(const f of tipo?XT[tipo]:[...XT.serie,...XT.anime]){const N=f.nx||(f.nx=[f.t,f.pt,...(f.alt||'').split(' / ')].filter(Boolean).map(norm));let b=0;for(const t of N){const s=t===q||t.replace(/^(the|a|o|os|as) /,'')===q?100:t.startsWith(q)?70:(' '+t).includes(' '+q)?46:0;if(s>b)b=s}if(b)out.push([b+(f.pop||0)*.45+(f.fmt===0?7:0),f])}
  return out.sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])}
/* um título por franquia: sem dez temporadas do mesmo anime */
const bases=f=>f.bs||(f.bs=[f.t,...(f.alt||'').split(' / ')].filter(Boolean).map(t=>norm(t).replace(/^(the|a|an|gekijouban|movie) /,'').split(' ').slice(0,2).join(' ')).filter(t=>t.length>3));
const umaPorFranquia=(L,ja=[])=>{const S=new Set(ja);return L.filter(f=>{if(!f.tipo)return true;const b=bases(f);if(b.some(x=>S.has(x)))return false;b.forEach(x=>S.add(x));return true})};
const parecidosX=(f,n=12)=>{const S=new Set(f.gs),r=[];for(const x of XT[f.tipo]){if(x===f||!x.nt)continue;let g=0;x.gs.forEach(a=>S.has(a)&&g++);if(!g)continue;r.push([g*2/Math.sqrt(1+x.gs.length)/Math.sqrt(1+S.size)*3+(x.sc-6)*.9+(x.no&&x.no===f.no&&x.no!=='US'?.6:0)-Math.abs((x.y||2000)-(f.y||2000))/60,x])}return umaPorFranquia(r.sort((a,b)=>b[0]-a[0]).slice(0,n*5+60).map(x=>x[1]),bases(f)).slice(0,n)};
/* ================= TELAS ================= */
const Sx={serie:{aba:'top',q:'',g:'',p:'',d:'',o:'nota',st:''},anime:{aba:'top',q:'',g:'',p:'',d:'',o:'nota',st:''}};
const PAISN=(()=>{try{return new Intl.DisplayNames(['pt-BR'],{type:'region'})}catch{return null}})(),pais=c=>{try{return PAISN.of(c)}catch{return c}};
const FMT=['Série de TV','Filme','OVA','Web','Especial','Outro'];
const subX=f=>[f.tipo==='anime'&&f.fmt>=0?FMT[f.fmt]:'',f.ep>1?f.ep+' episódios':'',f.canal||''].filter(Boolean).slice(0,2).join(', ');
function telaX(tipo){
  const E=Sx[tipo],an=tipo==='anime';
  if(an&&!DB.animeOk){app.innerHTML='<div class="w pg"><p>Carregando os animes…</p></div>';const h=location.hash;return carregarAnimes().then(()=>location.hash===h&&telaX(tipo)).catch(()=>{app.innerHTML='<div class="w pg"><div class="vazio"><p>Os animes não carregaram. Verifique a internet e abra a aba de novo.</p></div></div>'})}
  const AB=an?[['top','Melhores de todos'],['alta','Em alta agora'],['temp','Temporada atual'],['pop','Mais populares'],['filme','Filmes de anime'],['todos','Todos os animes']]:[['top','250 melhores do IMDb'],['pop','Em alta no IMDb'],['br','Séries brasileiras'],['kr','Doramas coreanos'],['mini','No ar agora'],['todos','Todas as séries']];
  const op=(L,v)=>L.map(([a,b])=>`<option value="${esc(a)}"${v===a?' selected':''}>${esc(b)}</option>`).join('');
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>${an?'Animes':'Séries'}</h1><p id="est" role="status"></p><div class="chips rol">${AB.map(([a,b])=>`<button class="chip" data-aba="${a}">${b}</button>`).join('')}</div>
  <div><a class="b m" href="#/ranking/${tipo}">Montar meu ranking de ${an?'animes':'séries'}</a>${an?' <button class="b s m" id="im">Importar do MyAnimeList ou AniList</button>':''}</div></div>
  <div class="filtros"><label class="r">Nome<input class="campo" type="search" id="q" value="${esc(E.q)}" placeholder="${an?'Ataque dos Titãs':'Breaking Bad'}"></label>
  <label class="r">Gênero<select class="campo" id="g"><option value="">Todos</option>${op((an?DB.GA:DB.GS.filter(x=>x!=='Anime')).slice().sort((a,b)=>a.localeCompare(b,'pt')).map(x=>[x,x]),E.g)}</select></label>
  ${an?`<label class="r">Formato<select class="campo" id="p"><option value="">Todos</option>${op(FMT.slice(0,5).map((x,i)=>[String(i),x]),E.p)}</select></label>`:'<label class="r">País<select class="campo" id="p"></select></label>'}
  <label class="r">Década<select class="campo" id="d"><option value="">Todas</option>${op(Array.from({length:9},(_,i)=>String(2020-i*10)).map(x=>[x,x]),E.d)}</select></label>
  <label class="r">Situação<select class="campo" id="st"><option value="">Todas</option>${op([['1','No ar'],['0','Encerrada']],E.st)}</select></label>
  <label class="r">Ordem<select class="campo" id="o">${op([['nota','Melhor avaliados'],['pop','Mais populares'],['novo','Mais novos'],['velho','Mais antigos'],['az','De A a Z']],E.o)}</select></label></div><p id="qt" role="status"></p><div id="ls"></div></div>`;
  if(an)$('#im').onclick=()=>telaImportar('mal');
  const paises=()=>{if(an)return;const M=new Map();XT.serie.forEach(f=>f.no&&M.set(f.no,(M.get(f.no)||0)+1));$('#p').innerHTML='<option value="">Todos</option>'+op([...M.keys()].map(c=>[c,pais(c)]).sort((a,b)=>a[1].localeCompare(b[1],'pt')),E.p)};paises();
  let vez=0;const pinta=async()=>{const v=++vez,el=$('#ls');$$('[data-aba]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.aba===E.aba));let L,ord=true;const T_=XT[tipo];
    try{if(an&&['top','alta','temp','pop','filme'].includes(E.aba)){el.innerHTML='<p>Buscando a lista de agora…</p>';L=await anilist(E.aba);if(v!==vez||!el.isConnected)return;if(L.length)ord=false;else L=null}}catch{if(v!==vez)return;avisar('A lista ao vivo não respondeu. Mostrando a que já está no site.');L=null}
    if(!L)L=an?(E.aba==='top'?T_.filter(f=>f.fontes>=7&&f.fmt<4&&f.nt):E.aba==='pop'?T_.filter(f=>f.mem>5000):E.aba==='filme'?T_.filter(f=>f.fmt===1):T_):E.aba==='top'?(ord=false,DB.serie250.map(i=>DB.serie[i].f)):E.aba==='pop'?(ord=false,DB.seriePop.map(i=>DB.serie[i].f)):E.aba==='br'?T_.filter(f=>f.no==='BR'||f.c==='BR'||f.lg==='Portuguese'&&f.no!=='PT'):E.aba==='kr'?T_.filter(f=>(f.no==='KR'||f.c==='KR'||f.lg==='Korean')&&f.gs.includes('Drama')):E.aba==='mini'?T_.filter(f=>f.ar):T_;
    const q=norm(E.q);if(q&&!ord||q)L=E.aba==='todos'?buscarX(q,400,tipo):L.filter(f=>[f.t,f.pt,f.alt].some(z=>z&&norm(z).includes(q)));
    L=L.filter(f=>(!E.g||f.gs.includes(E.g))&&(!E.p||(an?String(f.fmt)===E.p:f.no===E.p||f.c===E.p))&&(!E.d||f.y&&Math.floor(f.y/10)*10===+E.d)&&(!E.st||String(f.ar||0)===E.st));
    const mexeu=E.o!=='nota';if(ord&&!q||mexeu)L=L.slice().sort({nota:(a,b)=>b.sc-a.sc,pop:(a,b)=>an?(b.mem||0)-(a.mem||0)||b.pop-a.pop:b.pop-a.pop,novo:(a,b)=>b.y-a.y||b.pop-a.pop,velho:(a,b)=>(a.y||9999)-(b.y||9999)||b.pop-a.pop,az:(a,b)=>T(a).localeCompare(T(b),'pt')}[E.o]);
    $('#qt').textContent=L.length===1?'1 título':br(L.length)+' títulos';grade(el,L,{pos:!q&&E.o==='nota'&&E.aba!=='todos',sub:subX,vazio:an?'Nenhum anime com esses filtros.':'Nada por aqui ainda. Se o site ainda está buscando séries, espere um pouco ou procure pelo nome.'})};
  $$('[data-aba]').forEach(b=>b.onclick=()=>{E.aba=b.dataset.aba;pinta()});for(const k of['g','p','d','st','o'])$('#'+k).onchange=e=>{E[k]=e.target.value;pinta()};
  let t;$('#q').oninput=e=>{E.q=e.target.value;clearTimeout(t);t=setTimeout(async()=>{if(E.q.trim().length>1)E.aba='todos';pinta();if(!an&&E.q.trim().length>2)try{const q=E.q,a=XT.serie.length;await buscarSerieOnline(q);if(q===E.q&&XT.serie.length>a)pinta()}catch{}},300)};
  const diz=()=>{const e=$('#est');if(!e||!location.hash.startsWith('#/series'))return;e.textContent=TV.fim?`${br(XT.serie.length)} séries do mundo todo.`:TV.on?`${br(XT.serie.length)} séries por enquanto. O site está buscando mais no fundo, só na primeira vez. Pode ir usando.`:`${br(XT.serie.length)} séries. A busca por mais parou; abra a aba de novo para continuar.`;paises()};
  if(an)$('#est').textContent=`${br(XT.anime.length)} animes. As listas de agora vêm do AniList.`;else{let ini=XT.serie.length;TV.ouvir=()=>{diz();if(location.hash.startsWith('#/series')&&scrollY<300&&!dlg.open&&['br','kr','mini','todos'].includes(E.aba)&&(XT.serie.length-ini>2500||TV.fim&&XT.serie.length>ini)&&document.activeElement?.tagName!=='SELECT'){ini=XT.serie.length;pinta()}};encherTV();diz()}
  pinta();
}
/* detalhe de série ou anime */
function detalheX(f){
  const q=encodeURIComponent,an=f.tipo==='anime',S=parecidosX(f,14);
  dlg.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc"><div class="det">${po(f,1)}<div><h1 data-t="${esc(f.k)}">${esc(T(f))}</h1><p>${[an?'Anime':'Série',f.pt&&f.pt!==f.t?esc(f.t):'',esc(f.alt||''),f.y||''].filter(Boolean).join(', ')}</p><div class="notas">${f.nt?`<div><b>${dec(f.nt)}</b>${an?'média de vários sites, de 10':f.im&&f.votos?'IMDb, de 10':'nota do público, de 10'}</div>`:''}</div>
  <div class="linha"><button class="b s" data-a="quer" data-k="${esc(f.k)}" aria-pressed="${quer(f)}">Quero ver</button><button class="b s" data-a="visto" data-k="${esc(f.k)}" aria-pressed="${visto(f)}">Já vi</button><button class="b" id="gr">Girar a roda com este</button><button class="b s" id="rk">Colocar no meu ranking</button></div><div id="sin">${f.x?`<p lang="en">${esc(f.x)}</p>`:'<p>Buscando a sinopse…</p>'}</div><dl class="fic" id="fic"></dl></div></div>
  <section class="sec"><h2>Trailer e críticas</h2><div class="linha"><a class="b" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${q(T(f)+' trailer legendado')}">Trailer</a>${f.im?`<a class="b s" target="_blank" rel="noopener noreferrer" href="https://www.imdb.com/title/${esc(f.im)}/reviews/">Comentários no IMDb</a>`:''}${f.mal?`<a class="b s" target="_blank" rel="noopener noreferrer" href="https://myanimelist.net/anime/${+f.mal}/_/reviews">Comentários no MyAnimeList</a>`:''}</div></section>
  <section class="sec"><h2>Sua opinião</h2><div id="op"></div></section>${S.length?`<section class="sec"><h2>Parecidos com este</h2><ul class="trilho gr" style="grid-template-columns:none">${S.map(z=>cartao(z)).join('')}</ul></section>`:''}</div>`;
  const ficha=(o={})=>{const L=[['Gênero',f.gs.join(', ')],['Temporadas',o.temp||''],['Episódios',o.ep||f.ep||''],['Situação',o.sit??(f.ar?'No ar':an&&f.fmt!==1?'Encerrada':'')],['Canal',f.canal||''],['País',f.no?pais(f.no):''],['Elenco',o.elenco||f.ca||'']];$('#fic').innerHTML=L.filter(z=>z[1]).map(z=>`<dt>${z[0]}</dt><dd>${esc(z[1])}</dd>`).join('')};ficha();
  $('#gr').onclick=()=>{Roda.modo='auto';Roda.alvo=f;Roda.gen=null;Roda.tipos.add(f.tipo);dlg.close();if(location.hash==='#/'||!location.hash)rota();else location.hash='#/'};
  $('#rk').onclick=()=>{if(!precisa())return;const R=meuRank(f.tipo);if(R.includes(f.k))return avisar('Já está no seu ranking, em '+(R.indexOf(f.k)+1)+'º lugar');R.push(f.k);devolver(f.k);lembrar(f);salvar();avisar('Entrou no seu ranking, em '+R.length+'º lugar')};
  Onde.abas(f);opiniao(f,()=>fl(f.k)||{});ultimoF=f;fechavel(dlg);observar(dlg);const vivo=()=>dlg.open&&ultimoF===f&&$('#sin');
  const txt=(h,l,fonte)=>{const d=new DOMParser().parseFromString(h||'','text/html').body.textContent.trim();if(d&&vivo())$('#sin').innerHTML=`<p lang="${l}">${esc(d.length>700?d.slice(0,d.lastIndexOf(' ',700))+'…':d)}</p><p class="me">${fonte}</p>`;return!!d};
  (async()=>{let ok=false;
    if(!an){try{let id=f.tvm;if(!id&&f.im){const r=await fetch('https://api.tvmaze.com/lookup/shows?imdb='+f.im);if(r.ok){const s=await r.json();porTV(compacta(s));id=s.id}}if(id){const s=await(await fetch('https://api.tvmaze.com/shows/'+(+id)+'?embed[]=seasons&embed[]=cast')).json();if(!vivo())return;const se=(s._embedded?.seasons||[]).filter(z=>z.premiereDate||z.episodeOrder);ficha({temp:se.length||'',ep:se.reduce((a,z)=>a+(z.episodeOrder||0),0)||'',sit:s.status==='Running'?'No ar':s.status==='Ended'?'Encerrada':'Em produção',elenco:(s._embedded?.cast||[]).slice(0,5).map(z=>z.person.name).join(', ')});ok=txt(s.summary,'en','Resumo em inglês, do TVmaze.')}}catch{}
      if(f.im||f.s){if(!PT[f.k]){const h=e=>{if(e.detail.includes(f)){document.removeEventListener('completado',h);pt()}};document.addEventListener('completado',h);completar([f])}else pt()}async function pt(){const r=await resumoPT(f);if(r)txt(esc(r),'pt','Fonte: Wikipédia')}}
    else if(f.al||f.mal){try{const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({query:`query($i:Int){Media(type:ANIME,${f.al?'id':'idMal'}:$i){description(asHtml:false) episodes status studios(isMain:true){nodes{name}}}}`,variables:{i:f.al||f.mal}})});const m=(await r.json()).data?.Media;if(m&&vivo()){f.canal=f.canal||m.studios?.nodes?.[0]?.name||'';ficha({ep:m.episodes||''});ok=txt(m.description,'en','Resumo em inglês, do AniList.')}}catch{}}
    if(!ok&&vivo()&&!f.x&&/Buscando/.test($('#sin').textContent))$('#sin').innerHTML='<p>Sem sinopse para este título.</p>'})();
}
/* ================= MEU RANKING ================= */
const meuRank=t=>{const r=P().rank||(P().rank={});return r[t]||(r[t]=[])};
// o que tem nota entra sozinho no ranking, depois dos que têm nota igual ou maior; o que a pessoa tirou fica de fora
const tipoK=k=>k.startsWith('an:')?'anime':k.startsWith('tv:')?'serie':'filme',tirados=()=>Array.isArray(P().semRank)?P().semRank:(P().semRank=[]),devolver=k=>{P().semRank=tirados().filter(x=>x!==k)};
function encherRanks(){const fora=new Set(tirados()),L=Object.entries(P().filmes).filter(([k,x])=>x.n&&!fora.has(k)).sort((a,b)=>b[1].n-a[1].n);let m=0;
  for(const t of['filme','serie','anime']){const R=meuRank(t),tem=new Set(R);for(const[k,x]of L){if(tipoK(k)!==t||tem.has(k))continue;let i=R.length;while(i&&(fl(R[i-1])?.n||0)<x.n)i--;R.splice(i,0,k);tem.add(k);m++}}if(m)salvar()}
const RK={filme:['filmes','Digite um filme para colocar no ranking'],serie:['séries','Digite uma série para colocar no ranking'],anime:['animes','Digite um anime para colocar no ranking']};
async function telaRanking(t){
  if(!RK[t])t='filme';if(!P())return trancado('Meu ranking',['Montar o seu top de filmes, séries e animes, na ordem que quiser','Preencher o ranking de uma vez com as notas que você já deu','Copiar a lista e mandar para os amigos']);
  encherRanks();
  if(t==='anime'&&!DB.animeOk){app.innerHTML='<div class="w pg"><p>Carregando os animes…</p></div>';await carregarAnimes().catch(()=>{});if(!location.hash.startsWith('#/ranking/anime'))return}if(t==='filme'&&F.length===CORE())await carregar('ext').catch(()=>{});await garantir(meuRank(t).filter(k=>!de(k)&&/^(tv|an):/.test(k)));
  const R=meuRank(t);
  app.innerHTML=`<div class="w pg"><div class="cab"><h1>Meu ranking de ${RK[t][0]}</h1><div class="chips">${Object.keys(RK).map(k=>`<a class="chip" role="button" href="#/ranking/${k}" aria-pressed="${k===t}">${RK[k][0][0].toUpperCase()+RK[k][0].slice(1)} (${(P().rank?.[k]||[]).length})</a>`).join('')}</div>${caixa(RK[t][1],RK[t][1])}<div class="linha"><button class="b s m" id="nt">Ordenar pelas minhas notas</button><button class="b s m" id="tx">Copiar o ranking</button><button class="b s m" id="pt-r">Compartilhar no Instagram</button></div></div><div id="grf"></div><div id="flt" role="status"></div><ol class="rk" id="rkl"></ol></div>`;let filtro=null;
  const pinta=()=>{$('.cab .chip[aria-pressed=true]').textContent=RK[t][0][0].toUpperCase()+RK[t][0].slice(1)+` (${R.length})`;if(filtro&&!R.some(k=>filtro.ks.has(k)))filtro=null;Graf.pintar($('#grf'),R,filtro,f=>{filtro=f;pinta()},()=>pinta());$('#flt').innerHTML=filtro?`<p><strong>Mostrando só ${esc(filtro.k)}.</strong> <button class="lk">Ver o ranking inteiro</button></p>`:'';if(filtro)$('#flt button').onclick=()=>{filtro=null;pinta()};$('#rkl').innerHTML=R.map((k,i)=>{const f=(!filtro||filtro.ks.has(k))&&de(k);return f?`<li data-r="${esc(k)}"><b class="n">${i+1}</b><a class="mini" href="${link(f)}">${po(f)}</a><a class="cr" href="${link(f)}"><strong data-t="${esc(k)}">${esc(T(f))}</strong><span class="me">${f.y||''}${fl(k)?.n?', sua nota: '+br(fl(k).n):''}</span></a><span class="mv"><button data-v="-1" aria-label="Subir ${esc(T(f))}"${i?'':' disabled'}>Subir</button><button data-v="1" aria-label="Descer ${esc(T(f))}"${i<R.length-1?'':' disabled'}>Descer</button><button data-pt aria-label="Compartilhar ${esc(T(f))}">Compartilhar</button><button data-v="0" aria-label="Tirar ${esc(T(f))}">Tirar</button></span></li>`:''}).join('')||`<li class="vz">Seu ranking está vazio. Dê nota ao que você já viu e ele entra aqui sozinho, ou procure pelo nome acima.</li>`;observar($('#rkl'))};
  $('#pt-r').onclick=()=>{const L=R.map(de).filter(Boolean);L.length?Partilha.lista('Meu top '+Math.min(5,L.length)+' '+({filme:'filmes',serie:'séries',anime:'animes'}[t]||RK[t][0]),L):avisar('Seu ranking ainda está vazio')};
  $('#rkl').onclick=e=>{const p=e.target.closest('[data-pt]');if(p)return Partilha.titulo(de(p.closest('li').dataset.r));const b=e.target.closest('[data-v]');if(!b)return;const k=b.closest('li').dataset.r,i=R.indexOf(k),v=+b.dataset.v;R.splice(i,1);if(v)R.splice(i+v,0,k);else tirados().push(k);salvar();pinta();if(v)$(`[data-r="${CSS.escape(k)}"] [data-v="${v}"]`)?.focus()};
  ligarBusca($('.busca'),f=>{if(R.includes(f.k))return avisar(T(f)+' já está em '+(R.indexOf(f.k)+1)+'º lugar');R.push(f.k);devolver(f.k);lembrar(f);salvar();pinta();avisar(T(f)+' entrou em '+R.length+'º lugar')},t);
  $('#nt').onclick=()=>{Object.entries(P().filmes).forEach(([k,x])=>{if(x.n&&tipoK(k)===t&&!R.includes(k)&&de(k)){R.push(k);devolver(k)}});const p=new Map(R.map((k,i)=>[k,i]));R.sort((a,b)=>(fl(b)?.n||0)-(fl(a)?.n||0)||p.get(a)-p.get(b));salvar();pinta();avisar(R.length?'Ranking ordenado pelas suas notas':'Você ainda não deu nota para '+RK[t][0])};
  $('#tx').onclick=()=>R.length?copiar(`Meu top de ${RK[t][0]}\n`+R.map((k,i)=>de(k)&&`${i+1}. ${T(de(k))}`).filter(Boolean).join('\n'),'Ranking copiado'):avisar('Coloque algo no ranking primeiro');pinta();
}
