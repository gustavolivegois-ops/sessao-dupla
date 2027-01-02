/* Mural do ranking: os mesmos pôsteres se reorganizam a cada visão. Arrastar muda a ordem ou a nota. */
'use strict';
const Graf=(()=>{
  const VS=[['podio','Pódio'],['notas','Minhas notas'],['publico','Eu e o público'],['anos','Décadas'],['generos','Gêneros'],['diretores','Diretores']],MAX=150;
  let S=null; // estado da tela aberta
  const pub=f=>f.tipo?f.nt/2:f.v?f.r:f.iv>=5?f.ir/2:0,gens=f=>f.tipo?f.gs:f.g.map(g=>DB.G[g]),nota_=x=>fl(x.k)?.n||0,d1=n=>dec(n,1),nomeDec=y=>{const d=Math.floor(y/10)*10;return'Anos '+(d>=2000||d<1920?d:d%100)},cel=()=>S.W<620;
  /* ---- cálculo das posições: cada função devolve {p:Map(k->{x,y,w}),H,fundo,frase} ---- */
  const V={
    podio(L){
      const W=S.W,g=cel()?6:10,p=new Map(),a=Math.min(cel()?W*.34:196,W*.34),b=a*.8,y0=6,alt=a*1.5,cx=W/2;
      const put=(i,x,y,w)=>L[i]&&p.set(L[i].k,{x,y,w});put(0,cx-a/2,y0,a);put(1,cx-a/2-g*1.6-b,y0+alt-b*1.5,b);put(2,cx+a/2+g*1.6,y0+alt-b*1.5,b);
      let y=y0+alt+30;const n2=Math.min(7,Math.max(0,L.length-3)),w2=Math.min(104,(W-g*6)/7);for(let j=0;j<n2;j++)put(3+j,cx-(n2*w2+(n2-1)*g)/2+j*(w2+g),y,w2);if(n2)y+=w2*1.5+24;
      const r=L.length-10;if(r>0){const w3=cel()?38:54,per=Math.floor((W+g)/(w3+g)),sob=(W-(per*(w3+g)-g))/2;for(let j=0;j<r;j++)put(10+j,sob+(j%per)*(w3+g),y+Math.floor(j/per)*(w3*1.5+g),w3);y+=Math.ceil(r/per)*(w3*1.5+g)}
      const dz=L.slice(0,10),m=new Map();dz.forEach(x=>x.f.y&&m.set(nomeDec(x.f.y),(m.get(nomeDec(x.f.y))||0)+1));const t=[...m].sort((q,z)=>z[1]-q[1])[0];
      return{p,H:y+6,fundo:'',frase:`<b>${esc(T(L[0].f))}</b> é o seu número 1.${t&&t[1]>2&&L.length>=10?` ${t[1]} dos seus 10 primeiros são dos ${t[0].toLowerCase()}.`:''}`,dica:'Arraste um pôster para trocar de posição.'}},
    notas(L){
      const C=[];for(let n=.5;n<=5;n+=.5)C.push([br(n),L.filter(x=>nota_(x)===n),n]);const s=L.filter(x=>!nota_(x));if(s.length)C.unshift(['Sem nota',s,0]);
      const c5=L.filter(x=>nota_(x)===5).length,cn=L.length-s.length,md=cn?L.reduce((a,x)=>a+nota_(x),0)/cn:0;
      return{...colunas(C,'nota'),frase:cn?`Sua média é <b>${d1(md)}</b>.${c5?` Você deu 5 estrelas para ${c5} de ${cn}.`:''}`:'Você ainda não deu nota para estes títulos.',dica:'Arraste um pôster para outra coluna e a sua nota muda.'}},
    publico(L){
      const W=S.W,A=L.filter(x=>nota_(x)&&pub(x.f)),p=new Map(),w=cel()?26:38,ml=cel()?26:38,mr=w/2+6,topo=34,lin=cel()?44:60;
      if(A.length<2)return{p,H:90,fundo:'',frase:'Dê nota a pelo menos dois títulos para comparar com o público.',dica:''};
      const ps=A.map(x=>pub(x.f)),a=Math.max(0,Math.floor((Math.min(...ps)-.1)*2)/2),b=Math.min(5,Math.ceil((Math.max(...ps)+.1)*2)/2),n0=Math.min(...A.map(nota_)),H0=topo+(5-n0)*2*lin+lin,X=v=>ml+w/2+(v-a)/(b-a)*(W-ml-w/2-mr),Y=n=>topo+(5-n)*2*lin+w*.75;
      for(let n=5;n>=n0;n-=.5){const R=A.filter(x=>nota_(x)===n).map(x=>({k:x.k,o:X(pub(x.f)),x:X(pub(x.f))})).sort((q,z)=>q.o-z.o),mn=Math.min(w*.62,(W-ml-mr)/Math.max(1,R.length));for(let v=0;v<30;v++)for(let i=1;i<R.length;i++){const d=mn-(R[i].x-R[i-1].x);if(d>0){R[i].x+=d/2;R[i-1].x-=d/2}}for(const r of R)p.set(r.k,{x:Math.max(ml,Math.min(W-w,r.x-w/2)),y:Y(n)-w*.75,w})}
      const tk=[];for(let v=Math.ceil(a*2)/2;v<=b+.01;v+=.5)tk.push(v);const lo=Math.max(a,n0),hi=b;
      const fundo=`<svg class="gd" width="${W}" height="${H0+26}" aria-hidden="true">${tk.map(v=>`<line x1="${X(v)}" x2="${X(v)}" y1="${topo-6}" y2="${H0}"/><text x="${X(v)}" y="${H0+18}" text-anchor="middle">${br(v)}</text>`).join('')}${Array.from({length:Math.round((5-n0)*2)+1},(_,i)=>5-i*.5).map(n=>`<text x="0" y="${Y(n)+5}">${br(n)}</text>`).join('')}${hi>lo?`<line class="igual" x1="${X(lo)}" y1="${Y(lo)}" x2="${X(hi)}" y2="${Y(hi)}"/>`:''}</svg><span class="ge" style="left:${ml}px;top:0">Sua nota, para cima</span><span class="ge" style="right:0;top:${H0+22}px">Nota do público, para a direita</span>`;
      const D=A.map(x=>[nota_(x)-pub(x.f),x]),m=D.reduce((s,z)=>s+z[0],0)/D.length,mx=D.sort((q,z)=>Math.abs(z[0])-Math.abs(q[0]))[0];
      return{p,H:H0+48,fundo,frase:`${Math.abs(m)<.1?'Você e o público quase empatam.':`Você dá em média <b>${d1(Math.abs(m))}</b> estrela ${m>0?'a mais':'a menos'} que o público.`} A maior briga é <b>${esc(T(mx[1].f))}</b>.`,dica:'Acima da linha tracejada, você gostou mais que o público. Abaixo, menos.'}},
    anos(L){const A=L.filter(x=>x.f.y);if(!A.length)return{p:new Map(),H:60,fundo:'',frase:'Estes títulos estão sem ano.',dica:''};const ds=A.map(x=>Math.floor(x.f.y/10)*10),C=[];for(let d=Math.min(...ds);d<=Math.max(...ds);d+=10)C.push([nomeDec(d).replace('Anos ',cel()?'':'Anos '),A.filter(x=>Math.floor(x.f.y/10)*10===d),nomeDec(d)]);const v=A.slice().sort((q,z)=>q.f.y-z.f.y)[0],t=C.slice().sort((q,z)=>z[1].length-q[1].length)[0];return{...colunas(C,'filtro'),frase:`Os <b>${t[2].toLowerCase()}</b> são a sua década, com ${t[1].length} títulos. O mais antigo é ${esc(T(v.f))}, de ${v.f.y}.`,dica:'Clique no nome da década para ver só ela na lista.'}},
    generos(L){return grupos(L,x=>gens(x.f),cel()?5:9,'gênero','Cada título conta uma vez, no gênero dele que mais aparece no seu ranking. Clique no nome para filtrar a lista.',t=>`<b>${esc(t[0])}</b> manda no seu ranking, com ${t[1].length} títulos.`)},
    diretores(L){ // todos os filmes vistos e todos os diretores, cada um com o seu bloco
      const W=S.W,M=new Map(),G=new Map(),sem=[];L.forEach(x=>dirs(x.f).forEach(d=>M.set(d,(M.get(d)||0)+1)));
      L.forEach(x=>{const d=dirs(x.f).slice().sort((a,b)=>M.get(b)-M.get(a))[0];if(!d)return sem.push(x);G.has(d)||G.set(d,[]);G.get(d).push(x)});
      // quem dirigiu junto e não tem bloco próprio aparece ao lado do parceiro
      const C=[...G].map(([d,l])=>[[d,...new Set(l.flatMap(x=>dirs(x.f)).filter(z=>z!==d&&!G.has(z)))].join(' e '),l]).sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0],'pt-BR'));const top=C[0];if(sem.length)C.push(['Sem diretor na base',sem]);if(!top)return{p:new Map(),H:60,fundo:'',frase:'Ainda não há diretor para estes títulos.',dica:''};
      const w=cel()?52:66,g=6,vao=cel()?14:22,min=cel()?(W-vao*2)/3:118,por=Math.max(1,Math.floor((W+g)/(w+g))),p=new Map();let x=0,y=0,alt=0,h='';
      C.forEach(([n,l],c)=>{const q=Math.min(por,l.length),lw=Math.min(W,Math.max(min,q*(w+g)-g)),ah=56+Math.ceil(l.length/q)*(w*1.5+g);if(x&&x+lw>W+1){x=0;y+=alt+16;alt=0}
        h+=`<button class="gn gdn" data-c="${c}" aria-pressed="${S.filtro?.k===n}" title="${esc(n)}" style="left:${x}px;top:${y}px;width:${lw}px"><span>${esc(n)}</span>${l.length>1?` <b>${l.length}</b>`:''}</button>`;l.forEach((z,j)=>p.set(z.k,{x:x+(j%q)*(w+g),y:y+56+Math.floor(j/q)*(w*1.5+g),w}));x+=lw+vao;alt=Math.max(alt,ah)});
      return{p,H:y+alt+8,fundo:h,cols:C.map(c=>[c[0],c[1],c[0]]),frase:`Você viu filmes de <b>${M.size} diretores</b>.${top[1].length>1?` ${esc(top[0])} é quem mais aparece, com ${top[1].length}.`:''}`,dica:`Aqui entram todos os ${L.length} filmes que você marcou como vistos, mesmo fora do ranking. Clique em um nome para ver só ele.`}}
  };
  function grupos(L,fn,n,nome,dica,frase){const M=new Map();L.forEach(x=>fn(x).forEach(k=>M.set(k,(M.get(k)||0)+1)));const G=new Map(),sem=[];L.forEach(x=>{const k=fn(x).slice().sort((q,z)=>M.get(z)-M.get(q))[0];if(!k)return sem.push(x);G.has(k)||G.set(k,[]);G.get(k).push(x)});
    let C=[...G].sort((q,z)=>z[1].length-q[1].length||q[1][0].i-z[1][0].i);if(!C.length)return{p:new Map(),H:60,fundo:'',frase:`Ainda não há ${nome} para estes títulos.`,dica:''};const t=C[0],r=C.slice(n-1).flatMap(c=>c[1]).concat(sem).sort((q,z)=>q.i-z.i);if(C.length>n||sem.length)C=[...C.slice(0,n-1),['Outros',r]];return{...colunas(C.map(c=>[c[0],c[1],c[0]]),'filtro'),frase:frase(t),dica}}
  function colunas(C,modo){ // pilhas de pôsteres: altura = quantidade
    const W=S.W,pz=C.map(c=>c[1].length?1:.5),cu=W/pz.reduce((a,b)=>a+b,0),cw=cu,ws=pz.map(z=>z*cu),xs=ws.map((_,i)=>ws.slice(0,i).reduce((a,b)=>a+b,0)),mx=Math.max(...C.map(c=>c[1].length),1),HM=cel()?360:560,g=cel()?2:4;let w=Math.min(cel()?44:74,cw-g*2),per=1;for(;w>16;w--){per=Math.max(1,Math.floor((cw-6)/(w+g)));if(Math.ceil(mx/per)*(w*1.5+g)<=HM)break}
    const H=Math.ceil(mx/per)*(w*1.5+g)+28,p=new Map();C.forEach(([,l],c)=>{const q=Math.min(per,Math.max(1,l.length)),x0=xs[c]+(ws[c]-q*(w+g)+g)/2;l.forEach((x,j)=>p.set(x.k,{x:x0+(j%per)*(w+g),y:H-(Math.floor(j/per)+1)*(w*1.5+g),w}))});
    const fundo=C.map(([n,l],c)=>{const t=H-Math.ceil(l.length/per)*(w*1.5+g)-24;return`<div class="gcol" data-c="${c}" style="left:${xs[c]}px;width:${ws[c]}px;height:${H}px"></div><b class="gq" style="left:${xs[c]}px;width:${ws[c]}px;top:${t}px">${l.length||''}</b>${modo==='filtro'&&l.length?`<button class="gn" data-c="${c}" aria-pressed="${S.filtro?.k===n}" style="left:${xs[c]}px;width:${ws[c]}px;top:${H+6}px">${esc(n)}</button>`:`<span class="gn" style="left:${xs[c]}px;width:${ws[c]}px;top:${H+6}px">${esc(n)}</span>`}`}).join('')+`<i class="gbase" style="top:${H}px"></i>`;
    return{p,H:H+58,fundo,cols:C,xs,modo}}
  /* ---- desenhar ---- */
  function ficha(x){const e=$('.gfi',S.el);if(!e||!x)return;S.sel=x.k;const n=nota_(x),p=pub(x.f),f=x.f;
    e.innerHTML=`<a href="${link(f)}" class="gfp">${po(f,1)}</a><div class="gft">${x.i<0?'<span class="me">Fora do ranking</span>':`<span class="gpos">${x.i+1}<sup>º</sup></span>`}<h3 data-t="${esc(x.k)}">${esc(T(f))}</h3><p class="me">${[f.y||'',dirs(f)[0]||''].filter(Boolean).map(esc).join(', ')}</p>${n||p?`<div class="gru">${p?`<i class="pb" style="left:${p*20}%"></i>`:''}${n?`<i class="eu" style="left:${n*20}%"></i>`:''}</div><p class="gle">${n?`<span><i class="eu"></i>Você ${br(n)}</span>`:'<span>Você ainda não deu nota</span>'}${p?`<span><i class="pb"></i>Público ${d1(p)}</span>`:''}</p>`:''}<div class="linha">${x.i>0?'<button class="b s m" data-g1>Pôr em 1º</button>':''}<a class="b m" href="${link(f)}">Ver detalhes</a></div></div>`;
    if($('[data-g1]',e))$('[data-g1]',e).onclick=()=>{mover(x.k,0)};$$('.gp',S.el).forEach(q=>q.classList.toggle('sel',q.dataset.k===x.k))}
  function mover(k,para){const R=S.R,i=R.indexOf(k);if(i<0||i===para)return;R.splice(i,1);R.splice(para,0,k);salvar();S.pinta();avisar(`${T(de(k))} agora é o ${para+1}º`)}
  function desenhar(){
    const c=$('.gpl',S.el);S.W=c.clientWidth;const L=S.L,r=V[S.v](L);S.r=r;$('.gfu',c).innerHTML=r.fundo;c.style.height=r.H+'px';$('.gfr',S.el).innerHTML=`<p class="gf1">${r.frase}</p>${r.dica?`<p class="me">${r.dica}</p>`:''}`;c.dataset.v=S.v;
    const arr=S.v==='podio'||S.v==='notas';
    L.forEach((x,n)=>{let e=S.M.get(x.k);if(!e){e=document.createElement('button');e.className='gp';e.dataset.k=x.k;e.innerHTML=po(x.f)+'<em></em>';const g=$('img',e);if(g){g.loading='eager';g.draggable=false}$('.gca',c).append(e);S.M.set(x.k,e);e.style.opacity=0;e.style.transform=`translate(${S.W/2}px,${r.H/2}px) scale(.3)`;e.getBoundingClientRect()}
      const q=r.p.get(x.k);e.hidden=false;e.style.transitionDelay=Math.min(n*7,420)+'ms';e.style.opacity=q?1:0;e.style.pointerEvents=q?'':'none';e.tabIndex=q?0:-1;if(q){e.style.width=q.w+'px';e.style.height=q.w*1.5+'px';e.style.transform=`translate(${q.x}px,${q.y}px)`}e.style.zIndex=S.v==='publico'?200-x.i:1;e.classList.toggle('arr',arr);
      $('em',e).textContent=S.v==='podio'&&x.i>=0&&x.i<10?x.i+1:'';e.setAttribute('aria-label',`${x.i<0?'':x.i+1+'º, '}${T(x.f)}${nota_(x)?', sua nota '+br(nota_(x)):''}`)});
    for(const[k,e]of S.M)if(!L.some(x=>x.k===k)){e.remove();S.M.delete(k)}
    $$('button.gn',c).forEach(b=>b.onclick=()=>{const[,l,k]=r.cols[b.dataset.c];if(l.every(x=>x.i<0)){const d=dirs(l[0].f)[0];if(d)location.hash='#/diretores/'+encodeURIComponent(d);return}S.filtrar(S.filtro?.k===k?null:{k,ks:new Set(l.map(x=>x.k))})});
    $$('.gp',c).forEach(e=>e.classList.toggle('fora',!!S.filtro&&!S.filtro.ks.has(e.dataset.k)))}
  /* ---- arrastar ---- */
  function arrastar(c){let a=null,t=0;const acha=k=>S.L.find(x=>x.k===k),alvo=(X,Y)=>{const r=c.getBoundingClientRect(),x=X-r.left,y=Y-r.top;if(S.v==='notas')return{c:Math.max(0,S.r.xs.findLastIndex(v=>v<=x))};let m=null,d=1e9;for(const z of S.L){const q=S.r.p.get(z.k);if(!q)continue;const e=Math.hypot(x-q.x-q.w/2,y-q.y-q.w*.75);if(e<d){d=e;m=z}}return{k:m?.k}};
    const limpa=()=>{clearTimeout(t);$$('.alvo',c).forEach(e=>e.classList.remove('alvo'))};
    const comeca=()=>{a.on=true;a.e.classList.add('mov');a.e.style.transitionDelay='0ms';try{a.e.setPointerCapture(a.id)}catch{}};
    c.onpointerdown=e=>{const b=e.target.closest('.gp');if(!b||e.button)return;a={e:b,k:b.dataset.k,x:e.clientX,y:e.clientY,id:e.pointerId,toque:e.pointerType==='touch'};if(b.classList.contains('arr')&&a.toque)t=setTimeout(()=>{if(a){comeca();navigator.vibrate?.(15)}},320)};
    c.onpointermove=e=>{if(!a){const b=e.pointerType!=='touch'&&e.target.closest('.gp');if(b&&b.dataset.k!==S.sel)ficha(acha(b.dataset.k));return}const dx=e.clientX-a.x,dy=e.clientY-a.y;if(!a.on){if(Math.hypot(dx,dy)<7)return;if(a.toque||!a.e.classList.contains('arr')){limpa();a=null;return}comeca()}
      const q=S.r.p.get(a.k);a.e.style.transform=`translate(${q.x+dx}px,${q.y+dy}px) rotate(3deg) scale(1.12)`;limpa();const z=alvo(e.clientX,e.clientY);a.z=z;(z.c!=null?$(`.gcol[data-c="${z.c}"]`,c):z.k!==a.k&&S.M.get(z.k))?.classList?.add('alvo')};
    c.addEventListener('touchmove',e=>{if(a?.on)e.preventDefault()},{passive:false});
    const fim=e=>{if(!a)return;limpa();const g=a;a=null;g.e.classList.remove('mov');if(!g.on){if(e.type==='pointerup')ficha(acha(g.k));return}S.solto=Date.now();
      if(e.type==='pointerup'&&g.z){if(g.z.c!=null){const n=S.r.cols[g.z.c][2],x=acha(g.k);if(n!==nota_(x)){marcar(x.f,n?{n,v:1}:{n:0});S.pinta();avisar(n?`${T(x.f)} agora tem nota ${br(n)}`:`${T(x.f)} ficou sem nota`);return}}else if(g.z.k&&g.z.k!==g.k)return mover(g.k,S.R.indexOf(g.z.k))}desenhar()};
    c.oncontextmenu=e=>{if(a?.toque)e.preventDefault()};c.onpointerup=c.onpointercancel=fim;c.addEventListener('focusin',e=>{const b=e.target.closest('.gp');if(b&&b.matches(':focus-visible'))ficha(acha(b.dataset.k))});
    c.addEventListener('click',e=>{const b=e.target.closest('.gp');if(b&&e.detail===0)location.hash=link(acha(b.dataset.k).f)});c.ondblclick=e=>{const b=e.target.closest('.gp');if(b)location.hash=link(acha(b.dataset.k).f)}}
  function pintar(el,R,filtro,filtrar,pinta){
    const T0=R.map((k,i)=>({k,i,f:de(k)})).filter(x=>x.f),L=T0.slice(0,MAX);if(L.length<3){S=null;el.innerHTML=L.length?'<p class="me">Coloque pelo menos 3 títulos no ranking para ver o mural.</p>':'';return}
    if(!S||S.el!==el||!el.firstChild){const v=S?.v||'podio';S={el,v,M:new Map()};
      el.innerHTML=`<section class="graf" aria-label="Mural do ranking"><div class="chips rol gvs" role="group" aria-label="Como organizar">${VS.map(([k,n])=>`<button class="chip" data-gv="${k}">${n}</button>`).join('')}</div><div class="gfr" aria-live="polite"></div><div class="gdu"><div class="gpl"><div class="gfu"></div><div class="gca"></div></div><aside class="gfi"></aside></div></section>`;
      $$('[data-gv]',el).forEach(b=>b.onclick=()=>{S.v=b.dataset.gv;if(S.filtro)S.filtrar(null);else pintar(S.el,S.R,null,S.filtrar,S.pinta)});arrastar($('.gpl',el));let w=0;const ro=new ResizeObserver(()=>{const c=$('.gpl',el);if(!c?.isConnected)return ro.disconnect();if(Math.abs(c.clientWidth-w)>2){const p=w;w=c.clientWidth;if(p)desenhar()}});ro.observe($('.gpl',el))}
    Object.assign(S,{R,L,filtro,filtrar,pinta});const sd=$('[data-gv=diretores]',el);sd.hidden=!!L[0].f.tipo;if(sd.hidden&&S.v==='diretores')S.v='podio';$$('[data-gv]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.gv===S.v));
    if(S.v==='diretores'){const tem=new Set(R);S.L=[...T0,...Object.entries(P().filmes).filter(([k,x])=>x.v&&!tem.has(k)).map(([k])=>({k,i:-1,f:de(k)})).filter(x=>x.f&&!x.f.tipo)].slice(0,1200)}
    desenhar();if(T0.length>MAX&&S.v!=='diretores')$('.gfr',el).insertAdjacentHTML('beforeend',`<p class="me">O mural mostra os ${MAX} primeiros de ${T0.length}.</p>`);ficha(S.L.find(x=>x.k===S.sel)||L[0]);observar($('.gca',el))}
  return{pintar};
})();
