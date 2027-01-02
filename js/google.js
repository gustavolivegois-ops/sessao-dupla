/* Entrar com o Google: o perfil fica na área reservada do Drive da própria pessoa (appDataFolder).
   O dono do site não recebe nem o token nem os dados. O token vive só na memória da página. */
'use strict';
const Google=(()=>{
  const ESC='https://www.googleapis.com/auth/drive.appdata',ARQV='sessao-dupla.json',API='https://www.googleapis.com/';
  let token='',vence=0,cli=null,arq='',t=0,enviando=null,falhou=false,pedindo=false;
  const ligado=()=>/^[\w-]+\.apps\.googleusercontent\.com$/.test(CONFIG.googleClientId)&&location.protocol!=='file:';
  let pronto=null;const preparar=()=>pronto||(pronto=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>{pronto=null;no(new Error('O Google não respondeu. Verifique a internet e tente de novo.'))};document.head.append(s)}));
  const valido=()=>token&&Date.now()<vence-60000;
  function pedir(dica){return preparar().then(()=>new Promise((ok,no)=>{cli=google.accounts.oauth2.initTokenClient({client_id:CONFIG.googleClientId,scope:'openid profile '+ESC,...(dica?{login_hint:dica}:{}),callback:r=>{if(r.error)return no(new Error('O Google não liberou a entrada. Tente de novo.'));if(!google.accounts.oauth2.hasGrantedAllScopes(r,ESC))return no(new Error('Marque a permissão de guardar os dados do Sessão Dupla no seu Drive para entrar.'));token=r.access_token;vence=Date.now()+r.expires_in*1000;ok()},error_callback:e=>no(new Error(e.type==='popup_closed'?'A janela do Google foi fechada antes de terminar.':'O navegador bloqueou a janela do Google. Libere os pop-ups deste site e tente de novo.'))});cli.requestAccessToken({prompt:''})}))}
  async function api(u,o={}){const r=await fetch(API+u,{...o,headers:{authorization:'Bearer '+token,...o.headers}});if(r.status===401)token='';if(!r.ok)throw new Error('O Google Drive não respondeu. Tente de novo em instantes.');return r}
  async function baixar(){const L=(await(await api(`drive/v3/files?spaces=appDataFolder&orderBy=modifiedTime desc&fields=files(id,modifiedTime)&q=${encodeURIComponent(`name='${ARQV}'`)}`)).json()).files||[];if(!L.length){arq='';return null}arq=L[0].id;const p=await(await api(`drive/v3/files/${arq}?alt=media`)).json();return{p,rev:L[0].modifiedTime}}
  async function subir(p){const corpo=JSON.stringify({...p,pend:undefined,rev:undefined});let r;
    if(arq)r=await api(`upload/drive/v3/files/${arq}?uploadType=media&fields=modifiedTime`,{method:'PATCH',headers:{'content-type':'application/json'},body:corpo});
    else{const b='sd'+Date.now(),m=JSON.stringify({name:ARQV,parents:['appDataFolder']});r=await api('upload/drive/v3/files?uploadType=multipart&fields=id,modifiedTime',{method:'POST',headers:{'content-type':'multipart/related; boundary='+b},body:`--${b}\r\ncontent-type: application/json; charset=UTF-8\r\n\r\n${m}\r\n--${b}\r\ncontent-type: application/json\r\n\r\n${corpo}\r\n--${b}--`})}
    const j=await r.json();if(j.id)arq=j.id;return j.modifiedTime}
  const forma=(p,sub,nome)=>({...Cofre.limpar(p&&typeof p==='object'?p:{},nome||'Meu perfil'),gid:sub,desde:+p?.desde||Date.now()});
  function juntar(a,b){ // a: deste aparelho, b: do Drive. Nada marcado em um dos dois se perde.
    const f={...b.filmes};for(const[k,x]of Object.entries(a.filmes)){const y=f[k];if(!y||(x.u||x.d||0)>=(y.u||y.d||0))f[k]=x}
    const L=b.listas.map(l=>({...l,f:[...l.f]}));for(const l of a.listas){const m=L.find(z=>z.id===l.id);if(m)m.f=[...new Set([...l.f,...m.f])];else L.push(l)}
    const R={};for(const k of new Set([...Object.keys(a.rank||{}),...Object.keys(b.rank||{})]))R[k]=[...new Set([...(a.rank?.[k]||[]),...(b.rank?.[k]||[])])];
    return{...b,...a,filmes:f,listas:L,rank:R,itens:{...b.itens,...a.itens},pular:[...new Set([...b.pular,...a.pular])].slice(-400),amigos:[...a.amigos,...b.amigos.filter(z=>!a.amigos.some(q=>q.n===z.n))].slice(0,20)}}
  async function entrar(){
    await pedir();await trazer();falhou=false}
  async function trazer(){
    const eu=await(await api('oauth2/v3/userinfo')).json();if(!/^\d+$/.test(eu.sub||''))throw new Error('O Google não informou a conta. Tente de novo.');
    const nuvem=await baixar(),local=await Cofre.localGoogle(eu.sub);let p;
    if(nuvem){const n=forma(nuvem.p,eu.sub,eu.given_name||eu.name);p=local?.pend?(local.rev===nuvem.rev?local:juntar(local,n)):n;p.rev=nuvem.rev;p.pend=!!local?.pend}else{p=local||forma(null,eu.sub,eu.given_name||eu.name);p.pend=true}
    await Cofre.entrarGoogle(p);if(p.pend)await enviar();
  }
  /* Salvar sozinho: o Google só renova a permissão dentro de um clique, então o site aproveita o próximo clique da pessoa. */
  const aberto=()=>!!document.querySelector('dialog[open]'),semJanela=()=>new Promise(r=>{const v=()=>aberto()?setTimeout(v,700):r();v()});
  async function sozinho(){const p=Cofre.p;if(pedindo||falhou||!p?.gid||!p.pend||valido()||!ligado()||!window.google?.accounts?.oauth2)return;pedindo=true;const g=p.gid;
    try{await pedir(g);const eu=await(await api('oauth2/v3/userinfo')).json();if(eu.sub!==g||Cofre.p?.gid!==g){token='';throw 0}
      const n=await baixar();if(n&&n.rev===Cofre.p.rev)await enviar();else{await semJanela();if(Cofre.p?.gid!==g)return;await Cofre.gravarLocal();await trazer();entrou()}}catch{falhou=true}finally{pedindo=false;if(Cofre.p)topo()}}
  document.addEventListener('click',e=>{if(!e.target.closest?.('a[target],#conta,#sy,#gg,#sa,#ex,input[type=file],label'))setTimeout(sozinho)});
  async function enviar(){const p=Cofre.p;if(!p?.gid)return;if(!valido()){p.pend=true;return}
    if(enviando)return enviando.then(enviar);const marca=p.mud||0;enviando=(async()=>{const rev=await subir(p);p.rev=rev;if((p.mud||0)===marca)p.pend=false;await Cofre.gravarLocal()})().finally(()=>{enviando=null});try{await enviando}catch{p.pend=true}topo();if(p.pend&&valido())agendar()}
  const agendar=()=>{clearTimeout(t);t=setTimeout(enviar,1800)};
  function mudou(){const p=Cofre.p;if(!p?.gid)return;p.mud=(p.mud||0)+1;p.pend=true;if(valido())agendar();else topo()}
  async function sincronizar(){const g=Cofre.p?.gid;await entrar();if(g&&Cofre.p.gid!==g)avisar('Você entrou com outra conta do Google')}
  async function apagarNuvem(){if(!valido())await pedir();if(!arq)await baixar();if(arq)await api('drive/v3/files/'+arq,{method:'DELETE'});arq=''}
  addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&Cofre.p?.gid&&Cofre.p.pend&&valido())enviar()});
  const acordar=()=>{if(Cofre.p?.gid&&ligado())preparar().catch(()=>{falhou=true;topo()})};
  return{ligado,preparar,acordar,falhou:()=>falhou,entrar,mudou,sincronizar,apagarNuvem,valido,esquecer(){clearTimeout(t);token='';vence=0;arq='';falhou=false}};
})();
