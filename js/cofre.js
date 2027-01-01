/* Contas: a senha nunca é guardada. Ela gera (PBKDF2-SHA-256) a chave que cifra o perfil (AES-256-GCM). */
'use strict';
const Cofre=(()=>{
  const IT=600000,TE=new TextEncoder(),TD=new TextDecoder();
  const b64=u=>{let s='';for(const c of new Uint8Array(u))s+=String.fromCharCode(c);return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const chaveLS=n=>'sd.conta.'+norm(n).replace(/ /g,'-');
  let atual=null,chave=null,fila=Promise.resolve();
  const vazio=n=>({nome:n,desde:Date.now(),filmes:{},listas:[{id:'quero',n:'Quero ver',f:[]}],pular:[],amigos:[]});
  async function derivar(senha,sal,it=IT){const m=await crypto.subtle.importKey('raw',TE.encode(senha.normalize('NFKC')),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:sal,iterations:it},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
  async function cifrar(k,o,aad){const iv=crypto.getRandomValues(new Uint8Array(12));return{iv:b64(iv),d:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:TE.encode(aad)},k,TE.encode(JSON.stringify(o))))}}
  async function abrir(k,c,aad){return JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(c.iv),additionalData:TE.encode(aad)},k,un(c.d))))}
  // sessão: guarda a chave como objeto não exportável do navegador
  const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('sessao-dupla',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  async function sess(op,v){try{const d=await idb();return await new Promise((ok,no)=>{const t=d.transaction('s',op==='get'?'readonly':'readwrite').objectStore('s'),r=op==='get'?t.get('x'):op==='put'?t.put(v,'x'):t.delete('x');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}catch{return null}}
  const reg=n=>LS.get(chaveLS(n),null),reservado=n=>/^google \d/.test(norm(n));
  // confere a forma do perfil que vem de cópia ou do Drive antes de usar
  function limpar(p,nome){const o=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},ks=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.length<200).slice(0,20000):[],f={};
    for(const[k,x]of Object.entries(o(p.filmes)))if(k!=='__proto__'&&x&&typeof x==='object'){const y={};if(x.v)y.v=1;if(+x.n>0)y.n=Math.min(5,+x.n);if(typeof x.c==='string')y.c=x.c.slice(0,2000);if(+x.d)y.d=+x.d;if(+x.u)y.u=+x.u;f[k]=y}
    let L=(Array.isArray(p.listas)?p.listas:[]).filter(l=>l&&/^[\w-]{1,40}$/.test(l.id)).map(l=>({id:l.id,n:String(l.n||'Lista').slice(0,80),f:ks(l.f)}));if(L[0]?.id!=='quero')L=[L.find(l=>l.id==='quero')||{id:'quero',n:'Quero ver',f:[]},...L.filter(l=>l.id!=='quero')];
    const r={};for(const t of['filme','serie','anime'])if(p.rank?.[t])r[t]=ks(p.rank[t]);
    return{...p,nome:String(p.nome||nome).slice(0,40),filmes:f,listas:L,rank:r,itens:o(p.itens),pular:ks(p.pular),roda:ks(p.roda).slice(0,24),obr:p.obr?ks(p.obr).slice(0,60):null,amigos:(Array.isArray(p.amigos)?p.amigos:[]).filter(a=>a&&typeof a.n==='string'&&/^[\w-]+$/.test(a.c)).slice(0,20)}}
  const idDe=p=>chaveLS(p.gid?'google '+p.gid:p.nome);
  function gravar(){if(atual.gid)Google.mudou();return gravarLocal()}
  function gravarLocal(){if(!atual)return Promise.resolve();const p=atual,k=chave,ls=idDe(p);const foto=JSON.parse(JSON.stringify(p));
    fila=fila.catch(()=>{}).then(async()=>{const r=LS.get(ls,null);if(!r)return;const c=await cifrar(k,foto,ls);if(!LS.set(ls,{...r,...c}))throw new Error('Sem espaço no navegador para salvar.')});return fila}
  return{
    ok:!!(globalThis.crypto&&crypto.subtle),get p(){return atual},existe:n=>!!reg(n),
    async criar(n,senha,fica){n=n.trim();if(reservado(n))throw new Error('Escolha outro nome.');if(reg(n))throw new Error('Já existe um perfil com esse nome neste navegador.');const sal=crypto.getRandomValues(new Uint8Array(16)),k=await derivar(senha,sal),ls=chaveLS(n),p=vazio(n);
      if(!LS.set(ls,{v:1,sal:b64(sal),it:IT,...await cifrar(k,p,ls)}))throw new Error('Este navegador não deixa salvar dados. Saia da janela anônima e tente de novo.');atual=p;chave=k;if(fica)await sess('put',{n,k})},
    async entrar(n,senha,fica){const r=reg(n.trim());let p,k;if(r){k=await derivar(senha,un(r.sal),r.it);try{p=await abrir(k,r,chaveLS(n))}catch{}}
      if(!p)throw new Error('Nome ou senha não conferem neste navegador.');atual=p;chave=k;if(fica)await sess('put',{n:p.nome,k})},
    async retomar(){const s=await sess('get');if(!s)return;const r=reg(s.n);if(!r)return;try{atual=await abrir(s.k,r,chaveLS(s.n));chave=s.k}catch{}},
    async recarregar(){if(!atual)return;const ls=idDe(atual),r=LS.get(ls,null);if(r)try{atual=await abrir(chave,r,ls)}catch{}},
    chaveLS,idDe,limpar,gravar,gravarLocal,
    async localGoogle(sub){if(atual?.gid===sub)return atual;const s=await sess('get'),id='google '+sub;const r=reg(id);if(!r||s?.n!==id)return null;try{return await abrir(s.k,r,chaveLS(id))}catch{return null}},
    async entrarGoogle(p){const id='google '+p.gid,ls=chaveLS(id),k=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);if(!LS.set(ls,{v:1,g:1,...await cifrar(k,p,ls)}))throw new Error('Este navegador não deixa salvar dados. Saia da janela anônima e tente de novo.');atual=p;chave=k;await sess('put',{n:id,k})},
    async renomear(n){ // troca o apelido; no perfil com senha, o nome de entrar muda junto
      n=String(n).trim().replace(/\s+/g,' ').slice(0,40);if(!norm(n))throw new Error('Escreva um apelido com letras ou números.');if(n===atual.nome)return;
      if(atual.gid){atual.nome=n;return gravar()}
      if(reservado(n))throw new Error('Escolha outro apelido.');const a=idDe(atual),b=chaveLS(n);if(a!==b&&LS.get(b,null))throw new Error('Já existe um perfil com esse nome neste navegador.');
      await fila.catch(()=>{});const r=LS.get(a,null),velho=atual.nome;if(!r)throw new Error('Não achei o perfil neste navegador. Entre de novo.');atual.nome=n;
      if(!LS.set(b,{...r,...await cifrar(chave,atual,b)})){atual.nome=velho;throw new Error('Sem espaço no navegador para salvar.')}
      if(a!==b)try{localStorage.removeItem(a)}catch{}const s=await sess('get');if(s)await sess('put',{n,k:chave})},
    async sair(){await fila.catch(()=>{});if(atual?.gid){try{localStorage.removeItem(idDe(atual))}catch{}Google.esquecer()}atual=chave=null;await sess('del')},
    async apagar(){const n=idDe(atual);Google.esquecer();await fila.catch(()=>{});try{localStorage.removeItem(n)}catch{}atual=chave=null;await sess('del')},
    async copia(){await fila;return JSON.stringify({app:'sessao-dupla',nome:atual.nome,...reg(atual.nome)})},
    async restaurar(txt,senha){let o;try{o=JSON.parse(txt)}catch{throw new Error('Esse arquivo não é uma cópia do Sessão Dupla.')}
      if(o.app!=='sessao-dupla'||typeof o.nome!=='string'||!(o.it>=100000&&o.it<=5000000))throw new Error('Esse arquivo não é uma cópia do Sessão Dupla.');
      const ls=chaveLS(o.nome),k=await derivar(senha,un(o.sal),o.it);let p;try{p=limpar(await abrir(k,o,ls),o.nome)}catch{throw new Error('A senha não abre essa cópia.')}
      if(!LS.set(ls,{v:1,sal:o.sal,it:o.it,iv:o.iv,d:o.d}))throw new Error('Sem espaço no navegador para salvar.');atual=p;chave=k;await sess('put',{n:p.nome,k})}
  };
})();
