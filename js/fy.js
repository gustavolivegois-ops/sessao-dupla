/* FY: o que os amigos viram, com nota e resenha */
'use strict';
const Fy=(()=>{
  const estr=n=>`<span class="es" role="img" aria-label="${br(n)} de 5 estrelas"><i style="width:${n*20}%">★★★★★</i>★★★★★</span>`,ini=n=>esc((n.trim()[0]||'?').toUpperCase()),cor=n=>[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%4,av=n=>`<span class="av c${cor(n)}" aria-hidden="true">${ini(n)}</span>`;
  const quando=d=>{const n=Math.floor((Date.now()-d)/864e5);return!d?'':n<1?'hoje':n===1?'ontem':n<7?`há ${n} dias`:n<31?`há ${Math.round(n/7)} sem.`:new Date(d).toLocaleDateString('pt-BR',{month:'short',year:'numeric'})};
  const gens=f=>f.tipo?f.gs:f.g.map(g=>DB.G[g]);let demo=false;
  const EX=[['Bia',[['Ainda Estou Aqui',5,'Saí do cinema sem conseguir falar. A cena da sorveteria ainda está comigo.',1],['Duna: Parte Dois',4.5,'Assista na maior tela que você achar. O som faz metade do filme.',4],['Parasita',5,'',9],['A Viagem de Chihiro',5,'Todo ano eu revejo e todo ano acho um detalhe novo.',13]]],['Caio',[['Coringa',2,'Bonito e vazio. O Joaquin Phoenix merecia um roteiro melhor.',2],['Duna: Parte Dois',3,'Impressiona, mas não me emocionou em nenhum momento.',3],['Cidade de Deus',5,'',6],['O Lobo de Wall Street',4,'Três horas que passam voando.',11]]],['Duda',[['Interestelar',5,'A cena das mensagens de vídeo acabou comigo. Spoiler: leve lenço.',5],['Parasita',4.5,'Comecei rindo, terminei sem piscar.',8],['Corra!',4,'',10]]]];
  function exemplo(){const I=new Map();for(const f of F)for(const t of[f.t,f.pt])if(t){const k=norm(t);if(!I.has(k)||I.get(k).v<f.v)I.set(k,f)}return EX.flatMap(([a,L])=>L.map(([t,n,c,d])=>({a,f:I.get(norm(t)),n,c,d:Date.now()-d*864e5})).filter(x=>x.f))}
  async function reunir(){const L=[];for(const a of P()?.amigos||[]){let o;try{o=await expandir(a.c)}catch{continue}if(souEu(o)){P().amigos=P().amigos.filter(z=>z.c!==a.c);salvar();continue}const r=o.r.length?o.r:o.a.slice(0,5).map(k=>({k,n:0,c:'',d:0}));for(const x of r)L.push({a:a.n,...x})}
    await garantir([...new Set(L.map(x=>x.k).filter(k=>/^(tv|an):/.test(k)))]);return L.map(x=>({...x,f:de(x.k)})).filter(x=>x.f)}
  /* ---- que cartão cada filme vira ---- */
  function montar(L){const M=new Map();for(const x of L){const g=M.get(x.f.k);g?g.push(x):M.set(x.f.k,[x])}
    const C=[...M.values()].map(g=>{g.sort((p,q)=>q.d-p.d);const x=g[0],f=x.f,eu=fl(f.k)?.n||0,dias=x.d?(Date.now()-x.d)/864e5:30;let t='nota';
      if(g.length>1)t='roda';else if(x.c)t='legenda';
      return{t,g,f,eu,s:Math.exp(-dias/14)*2+(x.c?.9:0)+(g.length>1?.9:0)+Alg.gosto(gens(f),f.tipo||'filme')*.8+(!visto(f)&&x.n>=4?.5:0)}}).sort((p,q)=>q.s-p.s);
    const O=[];while(C.length){const u=O[O.length-1];let i=C.findIndex(c=>!u||c.t!==u.t&&c.g[0].a!==u.g[0].a);if(i<0)i=C.findIndex(c=>!u||c.g[0].a!==u.g[0].a);O.push(C.splice(Math.max(0,i),1)[0])}return O}
  const quem=(x,t)=>`<header class="fq">${av(x.a)}<span><b>${esc(x.a)}</b> ${t}</span>${x.d?`<time>${quando(x.d)}</time>`:''}</header>`;
  const tit=f=>`<a class="ft" href="${link(f)}"><span data-t="${esc(f.k)}">${esc(T(f))}</span> <small>${f.y||''}</small></a>`;
  const resp=(x,f)=>`<a class="lk" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`Vi no Sessão Dupla que você deu ${br(x.n)} para ${T(f)}. `)}">Responder no WhatsApp</a>`;
  const pe=(f,x)=>`<footer class="fp">${acoes(f)}${x&&x.n&&!demo?resp(x,f):''}</footer>`;
  const fala=x=>{const sp=/spoiler/i.test(x.c)&&!visto(x.f);return`<blockquote class="lg${sp?' sp':''}"${sp?' tabindex="0" role="button" aria-label="Pode ter spoiler. Clique para ler"':''}><span>${esc(x.c)}</span></blockquote>`};
  const K={
    legenda:c=>{const x=c.g[0];return`${quem(x,'viu')}<div class="tela">${po(c.f,1)}${fala(x)}</div><div class="fl">${tit(c.f)}${x.n?estr(x.n):''}</div>${c.eu?`<p class="me">Você deu ${br(c.eu)}.</p>`:''}${pe(c.f,x)}`},
    nota:c=>{const x=c.g[0];return`${quem(x,x.n?'viu':'tem entre os favoritos')}<div class="lado"><a href="${link(c.f)}" tabindex="-1" aria-hidden="true">${po(c.f)}</a><div>${tit(c.f)}${x.n?estr(x.n):''}${c.eu?`<p class="me">Você deu ${br(c.eu)}.</p>`:''}</div></div>${pe(c.f,x)}`},
    roda:c=>{const ns=c.g.filter(x=>x.n).map(x=>x.n),d=ns.length>1?Math.max(...ns)-Math.min(...ns):0;return`<header class="fq">${c.g.slice(0,3).map(x=>av(x.a)).join('')}<span><b>${c.g.length} amigos</b> viram${d>=1.5?', e não concordam':''}</span></header><div class="lado"><a href="${link(c.f)}" tabindex="-1" aria-hidden="true">${po(c.f)}</a><div>${tit(c.f)}<ul class="cv">${c.g.slice(0,5).map(x=>`<li><p><b>${esc(x.a)}</b>${x.n?estr(x.n):''}</p>${x.c?fala(x):''}</li>`).join('')}</ul></div></div>${pe(c.f)}`}
  };
  async function tela(a){if(a==='exemplo')demo=true;
    if(!P()&&!demo)return vazio();if(F.length===CORE())return carregando('ext',tela);const L=demo?exemplo():await reunir();if(!location.hash.startsWith('#/fy'))return;if(!L.length)return vazio();
    const H=montar(L).map(c=>`<article class="fy f-${c.t}" data-c="${esc(c.f.k)}">${K[c.t](c)}</article>`),as=[...new Set(L.map(x=>x.a))];
    app.innerHTML=`<div class="w pg fyp"><div class="cab"><h1>FY</h1>${demo?'<p class="exm"><b>Isto é um exemplo</b>, com amigos inventados. <button class="lk" data-sair>Sair do exemplo</button></p>':'<p>O que a sua turma anda vendo.</p><button class="b s m so-cel" data-ir>Adicionar amigo ou mandar o meu link</button>'}</div><div class="fyg"><div class="fyl">${H.join('')}<p class="me fimf">Por enquanto é só. Mande o seu link para mais gente e o FY enche.</p></div><aside class="fya">${lado(as)}</aside></div></div>`;
    observar(app);ligar()}
  const lado=as=>`<section><h2>Sua turma</h2><ul class="tm">${as.map(a=>{const x=P()?.amigos.find(z=>z.n===a);return`<li>${av(a)}${x&&!demo?`<a href="#/amigo/${esc(x.c)}">${esc(a)}</a>`:`<span>${esc(a)}</span>`}</li>`}).join('')}</ul></section>${demo?'':`<section><h2>Viu alguma coisa?</h2>${caixa('O que você viu','Nome do filme, série ou anime')}<p class="me">Dê a nota e escreva a resenha. Ela vai no seu link.</p></section>${troca()}`}`;
  const troca=()=>`<section><h2>Mandar o meu</h2><label class="cx"><input type="checkbox" data-res ${P().semRes?'':'checked'}>Incluir minhas notas e resenhas</label><button class="b" data-meu>Copiar meu link</button><form class="linha" data-cola><input class="campo" aria-label="Link do amigo" placeholder="Cole o link de um amigo"><button class="b s m">Adicionar</button></form><p class="me">O link é uma foto do momento. Para atualizar, a pessoa manda de novo, e o novo entra no lugar do antigo.</p></section>`;
  function vazio(){if(!P()){trancado('FY',['Ver o que os seus amigos assistiram, com nota e resenha','Comparar a nota deles com a sua']);$('.vazio').insertAdjacentHTML('beforeend','<p><button class="lk" data-ex>Ver um exemplo antes</button></p>')}
    else app.innerHTML=`<div class="w pg fyp"><div class="cab"><h1>FY</h1><p>Aqui aparece o que os seus amigos viram, com a nota e a resenha de cada um. Falta colocar alguém.</p><button class="b s" data-ex>Ver um exemplo</button></div><div class="fya solta">${troca()}</div></div>`;ligar()}
  function ligar(){
    $$('[data-ex]',app).forEach(b=>b.onclick=()=>{demo=true;tela()});$$('[data-sair]',app).forEach(b=>b.onclick=()=>{demo=false;if(location.hash!=='#/fy')location.hash='#/fy';else tela()});
    const r=$('[data-res]',app);if(r)r.onchange=()=>{P().semRes=!r.checked;salvar()};const m=$('[data-meu]',app);if(m)m.onclick=async()=>copiar(await codigoPerfil(),'Link copiado. Mande para os seus amigos');
    const f=$('[data-cola]',app);if(f)f.onsubmit=async e=>{e.preventDefault();const c=$('input',f).value.trim().replace(/^.*#\/[\w-]+\//,'');try{const o=await expandir(c);if(souEu(o))return avisar('Esse é o seu próprio link. Peça o link do seu amigo.');entrarAmigo(o.n,c);avisar(o.n+' entrou no seu FY');tela()}catch{avisar('Esse link está incompleto. Peça para copiar de novo.')}};
    const irb=$('[data-ir]',app);if(irb)irb.onclick=()=>$('.fya').scrollIntoView();const b=$('.fya .busca',app);if(b)ligarBusca(b,x=>{lembrar(x);location.hash=link(x)},'tudo');
    const l=$('.fyl',app);if(!l)return;l.onclick=e=>{const s=e.target.closest('.sp');if(s){s.classList.remove('sp');s.removeAttribute('role')}};
    l.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('sp')){e.preventDefault();e.target.click()}}}
  return{tela};
})();
