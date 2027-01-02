/* Onde assistir: só serviços oficiais. Com a chave da TMDB (js/config.js) o site confirma o que está no Brasil agora;
   sem ela, mostra as páginas que o título tem em cada serviço e a busca de todos eles. */
'use strict';
const Onde=(()=>{
  const e=encodeURIComponent,g=d=>t=>`https://www.google.com/search?q=${e(`site:${d} "${t}"`)}`;
  // g: assina (assinatura), gratis, cult (clássicos e cinema de arte), loja (aluguel e compra)
  const S=[
    ['netflix','Netflix','assina',t=>'https://www.netflix.com/search?q='+e(t),/^netflix/i],
    ['prime','Prime Video','assina',t=>'https://www.primevideo.com/search/?phrase='+e(t),/amazon|prime video/i],
    ['disney','Disney+','assina',g('disneyplus.com'),/disney/i],
    ['hbo','HBO Max','assina',t=>'https://www.hbomax.com/search/result?q='+e(t),/^(hbo )?max/i],
    ['globoplay','Globoplay e Telecine','assina',t=>'https://globoplay.globo.com/busca/?q='+e(t),/globoplay|telecine/i],
    ['paramount','Paramount+','assina',g('paramountplus.com'),/paramount/i],
    ['appletv','Apple TV','assina',t=>'https://tv.apple.com/br/search?term='+e(t),/apple tv/i],
    ['crunchyroll','Crunchyroll','assina',t=>'https://www.crunchyroll.com/pt-br/search?q='+e(t),/crunchyroll/i],
    ['claro','Claro tv+','assina',g('clarotvmais.com.br'),/claro/i],
    ['universal','Universal+','assina',g('universalplus.com'),/universal\+|universal plus/i],
    ['oldflix','Oldflix','cult',g('oldflix.com.br'),/oldflix/i],
    ['mubi','MUBI','cult',t=>'https://mubi.com/pt/search/films?query='+e(t),/mubi/i],
    ['belasartes','Belas Artes à La Carte','cult',g('belasartesalacarte.com.br'),/belas artes/i],
    ['filmicca','Filmicca','cult',g('filmicca.com.br'),/filmicca/i],
    ['imovision','Reserva Imovision','cult',g('reservaimovision.com.br'),/imovision/i],
    ['looke','Looke','cult',g('looke.com.br'),/looke/i],
    ['darkflix','Darkflix','cult',g('darkflix.com.br'),/darkflix/i],
    ['macabra','Macabra TV','cult',g('macabra.tv'),/macabra/i],
    ['pluto','Pluto TV','gratis',g('pluto.tv'),/pluto/i],
    ['mercado','Mercado Play','gratis',g('play.mercadolivre.com.br'),/mercado ?play/i],
    ['netmovies','NetMovies','gratis',g('netmovies.com.br'),/netmovies/i],
    ['plex','Plex','gratis',t=>'https://watch.plex.tv/pt-BR/search?q='+e(t),/^plex/i],
    ['tela','Tela Brasil','gratis',g('telabrasil.cultura.gov.br'),/tela brasil/i],
    ['sesc','Sesc Digital','gratis',g('sesc.digital'),/sesc/i],
    ['spcine','Spcine Play','gratis',g('spcineplay.com.br'),/spcine/i],
    ['itau','Itaú Cultural Play','gratis',g('itauculturalplay.com.br'),/ita[uú]/i],
    ['libreflix','Libreflix','gratis',g('libreflix.org'),/libreflix/i],
    ['youtube','YouTube Filmes','loja',t=>'https://www.youtube.com/results?search_query='+e(t)+'&sp=EgIQBA%3D%3D',/youtube|google play/i]
  ].map(([id,n,g,u,re])=>({id,n,g,u,re})),I=new Map(S.map(s=>[s.id,s]));
  const meus=()=>{const a=P()?P().servicos:LS.get('sd.servicos',[]);return new Set((Array.isArray(a)?a:[]).filter(x=>I.has(x)))},guardar=m=>{if(P()){P().servicos=[...m];salvar()}else LS.set('sd.servicos',[...m])};
  const WD={P1874:['netflix',v=>/^\d+$/.test(v)&&'https://www.netflix.com/title/'+v],P7595:['disney',v=>/^[\w-]+$/.test(v)&&'https://www.disneyplus.com/pt-br/movies/wd/'+v],P7596:['disney',v=>/^[\w-]+$/.test(v)&&'https://www.disneyplus.com/pt-br/series/wd/'+v],P9586:['appletv',v=>/^umc\.[\w.]+$/.test(v)&&'https://tv.apple.com/br/movie/'+v],P9751:['appletv',v=>/^umc\.[\w.]+$/.test(v)&&'https://tv.apple.com/br/show/'+v],P7299:['mubi',v=>/^\d+$/.test(v)&&'https://mubi.com/films/'+v]};
  const cache=new Map();
  async function diretos(f){ // página do título em cada serviço
    const D=new Map();
    if(f.tipo==='anime'){if(!f.al&&!f.mal)return D;const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({query:`query($i:Int){Media(type:ANIME,${f.al?'id':'idMal'}:$i){externalLinks{site url type}}}`,variables:{i:f.al||f.mal}})});
      for(const l of(await r.json()).data?.Media?.externalLinks||[]){if(l.type!=='STREAMING')continue;let h='';try{h=new URL(l.url).hostname.replace(/^www\./,'')}catch{continue}const id={'netflix.com':'netflix','crunchyroll.com':'crunchyroll','disneyplus.com':'disney'}[h];if(id&&!D.has(id))D.set(id,String(l.url).replace(/^http:/,'https:'))}return D}
    const alvo=/^tt\d+$/.test(f.im||'')?`wdt:P345 "${f.im}"`:/^[\w-]+$/.test(f.s||'')?`wdt:P6127 "${f.s}"`:'';if(!alvo)return D;
    const q=`SELECT ?p ?v WHERE{?w ${alvo}.VALUES ?p{${Object.keys(WD).map(p=>'wdt:'+p).join(' ')}}?w ?p ?v}`,r=await fetch('https://query.wikidata.org/sparql?format=json&query='+e(q));if(!r.ok)throw r.status;
    for(const b of(await r.json()).results.bindings){const w=WD[b.p.value.split('/').pop()],u=w&&w[1](b.v.value);if(u&&!D.has(w[0]))D.set(w[0],u)}return D}
  async function noBrasil(f){ // TMDB, com dados do JustWatch
    const c=CONFIG.tmdb;if(!c)return null;const api=p=>fetch('https://api.themoviedb.org/3/'+p+(p.includes('?')?'&':'?')+'api_key='+e(c)).then(r=>{if(!r.ok)throw r.status;return r.json()});
    let tv=f.tipo==='serie'||f.tipo==='anime'&&f.fmt!==1,id=0;
    if(/^tt\d+$/.test(f.im||'')){const r=await api('find/'+f.im+'?external_source=imdb_id');id=r.movie_results?.[0]?.id||0;tv=!id;id=id||r.tv_results?.[0]?.id||0}
    if(!id){const r=await api(`search/${tv?'tv':'movie'}?language=pt-BR&query=${e(f.t)}${f.y?`&${tv?'first_air_date_year':'year'}=${f.y}`:''}`);id=r.results?.[0]?.id||0}
    if(!id)return{L:[],u:''};const b=(await api(`${tv?'tv':'movie'}/${id}/watch/providers`)).results?.BR;if(!b)return{L:[],u:''};
    const L=[];for(const[k,n]of[['flatrate','Na assinatura'],['free','Grátis'],['ads','Grátis com anúncios'],['rent','Para alugar'],['buy','Para comprar']]){const v=[];for(const p of b[k]||[]){const s=S.find(z=>z.re.test(p.provider_name));if(!v.some(z=>(z.s||z.n)===(s||p.provider_name)))v.push({s,n:s?s.n:String(p.provider_name).slice(0,40)})}if(v.length)L.push([n,v])}
    return{L,u:/^https:\/\/www\.themoviedb\.org\//.test(b.link||'')?b.link:''}}
  const a=(u,t,cl='')=>`<a class="sv ${cl}" target="_blank" rel="noopener noreferrer" href="${esc(u)}">${t}</a>`,jw=t=>'https://www.justwatch.com/br/busca?q='+e(t);
  const GR={meus:'Os que eu assino',assina:'Por assinatura',cult:'Clássicos, antigos e cinema de arte',gratis:'De graça',loja:'Alugar ou comprar'};
  const cabe=(s,f,m)=>m.has(s.id)||(s.id==='crunchyroll'?f.tipo==='anime':s.id==='tela'||s.id==='itau'?f.c==='Brazil'||f.c==='BR'||f.no==='BR'||f.lang==='pt':/^(darkflix|macabra)$/.test(s.id)?f.tipo!=='anime'&&(f.tipo?f.gs:f.g.map(z=>DB.G[z])).some(z=>/Terror|Suspense|Ficção|Fantasia|Sobrenatural/.test(z)):s.id==='oldflix'?!f.y||f.y<2006:true);
  function pintar(el,f,R){const t=T(f),m=meus(),D=R.d||new Map(),velho=f.y&&f.y<1990,ord=['meus',...(velho?['cult','gratis','assina','loja']:['assina','cult','gratis','loja'])];
    const ir=s=>D.get(s.id)||s.u(t);let h='';
    if(R.b)h+=R.b.L.length?`<h3>No Brasil agora</h3>${R.b.L.map(([n,L])=>`<p class="me">${n}</p><div class="svs">${L.map(x=>a(x.s?ir(x.s):R.b.u||jw(t),esc(x.n),'sim'+(x.s&&m.has(x.s.id)?' meu':''))).join('')}</div>`).join('')}<p class="me">Dados do JustWatch, pela TMDB.</p>`:'<p><b>Nenhum streaming do Brasil tem este título agora.</b> Os botões abaixo procuram mesmo assim.</p>';
    else if(D.size)h+=`<h3>Página do título, sem confirmar o Brasil</h3><div class="svs">${[...D].map(([id,u])=>a(u,esc(I.get(id).n),'sim'+(m.has(id)?' meu':''))).join('')}</div><p class="me">Estes serviços têm uma página do título em algum país. A lista não é completa: pode faltar serviço, e algum destes pode não ter no Brasil. Para ter certeza, use o botão abaixo.</p>`;
    else if(R.on)h+='<p class="me">Procurando a página em cada serviço…</p>';
    if(!R.b)h+=`<p>${a(jw(t),'Ver quem tem no Brasil, com preços','jw')}</p>`;
    h+=`<h3>Procurar em cada serviço</h3>${f.y&&f.y<=1931&&!f.tipo?`<p class="me">Filme de ${f.y}, em domínio público</p><div class="svs">${a('https://archive.org/search?query='+e(`title:(${f.t}) AND mediatype:movies`),'Internet Archive','sim')}</div>`:''}`;
    for(const k of ord){const L=S.filter(s=>(k==='meus')===m.has(s.id)&&(k==='meus'||s.g===k)&&cabe(s,f,m));if(L.length)h+=`<p class="me">${GR[k]}</p><div class="svs">${L.map(s=>a(s.u(t),esc(s.n),k==='meus'?'meu':'')).join('')}</div>`}
    h+=`<details class="sas"${el._ab?' open':''}><summary>Marcar os serviços que eu assino</summary><div class="svc">${S.map(s=>`<label class="cx"><input type="checkbox" value="${s.id}"${m.has(s.id)?' checked':''}>${esc(s.n)}</label>`).join('')}</div></details>`;
    el.innerHTML=h;$('.sas',el).ontoggle=x=>{el._ab=x.target.open};$$('.svc input',el).forEach(i=>i.onchange=()=>{const n=meus();i.checked?n.add(i.value):n.delete(i.value);guardar(n);const v=i.value;pintar(el,f,R);$(`.svc [value="${v}"]`,el)?.focus()})}
  async function abrir(el,f){if(cache.has(f.k))return pintar(el,f,cache.get(f.k));const R={on:1};pintar(el,f,R);const[d,b]=await Promise.allSettled([diretos(f),noBrasil(f)]);R.on=0;R.d=d.value;R.b=b.value||null;if(d.status==='fulfilled'&&b.status==='fulfilled')cache.set(f.k,R);if(el.isConnected)pintar(el,f,R)}
  /* abas dentro da ficha: o conteúdo que já existia vira a primeira */
  function abas(f){const c=$('.det>div',dlg),h=$('h1',c);if(!c)return;const info=document.createElement('div'),on=document.createElement('div'),nav=document.createElement('div');let n=h.nextElementSibling;const ano=n;n=ano.nextElementSibling;while(n){const p=n.nextElementSibling;info.append(n);n=p}
    nav.className='abs';nav.setAttribute('role','tablist');nav.innerHTML='<button role="tab" id="ab1" aria-controls="pn1" aria-selected="true">Informações</button><button role="tab" id="ab2" aria-controls="pn2" aria-selected="false" tabindex="-1">Onde assistir</button>';
    info.id='pn1';on.id='pn2';for(const[p,i]of[[info,1],[on,2]]){p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby','ab'+i)}on.hidden=true;on.className='onde';c.append(nav,info,on);
    const B=$$('button',nav),ver=i=>{B.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});info.hidden=i!==0;on.hidden=i!==1;if(i)abrir(on,f)};B.forEach((b,i)=>b.onclick=()=>ver(i));nav.onkeydown=x=>{if(/^Arrow(Left|Right)$/.test(x.key)){const i=B.indexOf(document.activeElement)?0:1;B[i].focus();ver(i)}}}
  return{abas};
})();
