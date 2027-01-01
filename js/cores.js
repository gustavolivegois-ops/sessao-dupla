/* Cores escolhidas pela pessoa. O texto se ajusta sozinho para continuar legível. */
'use strict';
const Cores=(()=>{
  const PAD={barra:'#d0141c',palco:'#ffc917',fundo:'#fff6d6',des:'#ffc917'};
  const TEMAS=[['Pipoca',PAD],['Oceano',{barra:'#0b4f8a',palco:'#7fd1f0',fundo:'#eef8fc',des:'#ffd84d'}],['Floresta',{barra:'#1d5b36',palco:'#b5dc7a',fundo:'#f3f8e8',des:'#ffb938'}],['Uva',{barra:'#5a2a91',palco:'#d3b5f7',fundo:'#f7f1fe',des:'#ffd23f'}],['Chiclete',{barra:'#c2186b',palco:'#ffb3d1',fundo:'#fff1f6',des:'#7be0d6'}],['Laranjada',{barra:'#b8430a',palco:'#ffad42',fundo:'#fff4e6',des:'#fff07a'}],['Grafite',{barra:'#30343b',palco:'#c9ced6',fundo:'#f3f4f6',des:'#ff7a59'}]];
  const ESCUROS=[['Escuro padrão',{barra:'#b3131a',palco:'#1e1e1e',fundo:'#121212',des:'#ffc917'}],['Preto total',{barra:'#1a1a1a',palco:'#000000',fundo:'#000000',des:'#ffc917'}],['Grafite escuro',{barra:'#343a46',palco:'#23272f',fundo:'#181b21',des:'#ff8a66'}],['Azul noite',{barra:'#28406b',palco:'#16233d',fundo:'#0f1829',des:'#8fd0ff'}],['Verde noite',{barra:'#1f5a3c',palco:'#12261b',fundo:'#0c1a13',des:'#ffd257'}],['Vinho',{barra:'#d0141c',palco:'#4a0d12',fundo:'#25070a',des:'#ffc917'}]],PADE=ESCUROS[0][1];
  const NOMES={barra:'Barra e botões',palco:'Fundo da roda',fundo:'Fundo das páginas',des:'Destaques'};
  const V=['verm','verm2','sverm','palco','sobre','fundo','papel','tinta','suave','linha','des','sdes','amarelo2','link','marca','dv','disco','trilho','clara'];
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(x=>Math.round(Math.min(255,Math.max(0,x))).toString(16).padStart(2,'0')).join('');
  const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*t))};
  const lum=h=>{const[r,g,b]=rgb(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
  const ct=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  const texto=(f,cor)=>{const e=mix(cor,'#000000',.8),c=mix(cor,'#ffffff',.9);return ct(e,f)>=ct(c,f)?(ct(e,f)>=6?e:'#000000'):(ct(c,f)>=6?c:'#ffffff')};
  const ate=(c,f,m)=>{const p=lum(f)>.35?'#000000':'#ffffff';for(let t=0;t<=1;t+=.08){const x=mix(c,p,t);if(ct(x,f)>=m)return x}return p};
  const hsl=h=>{const[r,g,b]=rgb(h).map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let H=0;if(d)H=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[H*60,d?d/(1-Math.abs(2*l-1)):0,l]};
  const deHsl=(h,s,l)=>{const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return hex([f(0),f(8),f(4)].map(x=>x*255))};
  const ok=o=>o&&Object.keys(PAD).every(k=>/^#[0-9a-f]{6}$/i.test(o[k]));
  // cada modo (claro e escuro) guarda a sua própria combinação
  let claro=null,escuro=null;const noEscuro=()=>document.documentElement.dataset.tema==='escuro',pegar=()=>noEscuro()?escuro||PADE:claro||PAD,por=x=>{if(noEscuro())escuro=x;else claro=x};
  const igual=(a,b)=>Object.keys(PAD).every(k=>a[k].toLowerCase()===b[k].toLowerCase());
  function aplicar(){
    const s=document.documentElement.style,C=pegar();V.forEach(v=>s.removeProperty('--'+v));if(!noEscuro()&&igual(C,PAD))return;
    const B=C.barra,D=C.des,fd=C.fundo,pl=C.palco,cl=lum(fd)>.35;
    const t=texto(fd,B),v2=mix(B,'#000000',.24),o={verm:B,verm2:v2,sverm:texto(B,B),palco:pl,sobre:texto(pl,B),fundo:fd,papel:mix(fd,'#ffffff',cl?.8:.09),tinta:t,suave:ate(mix(t,fd,.32),fd,4.6),linha:mix(fd,t,.18),des:D,sdes:texto(D,B),amarelo2:mix(fd,D,cl?.5:.28),link:ate(B,fd,4.6),marca:ct(D,B)>=3?D:texto(B,B)};
    if(ct(o.amarelo2,t)<4.5)o.amarelo2=mix(fd,t,.12);o.dv=o.marca;o.disco=ate(B,pl,1.35);o.link=ate(o.link,o.papel,4.6);o.trilho=mix(o.disco,'#000000',.24);o.clara=mix(D,'#ffffff',.72);
    for(const k in o)s.setProperty('--'+k,o[k]);
  }
  const guardar=()=>{LS.set('sd.cores',claro);LS.set('sd.coresE',escuro);LS.set('sd.tema',document.documentElement.dataset.tema);if(Cofre.p){Cofre.p.cores=claro;Cofre.p.coresE=escuro;Cofre.gravar().catch(()=>{})}};
  function painel(){
    let C={...pegar()},alvo='barra',[H,S,L]=hsl(C[alvo]);const d=dlg2,bt=([n,c],i)=>`<button data-tm="${i}"><span>${['barra','palco','fundo','des'].map(k=>`<i style="background:${c[k]}"></i>`).join('')}</span>${n}</button>`;d.classList.add('lado');d.addEventListener('close',()=>d.classList.remove('lado'),{once:true});
    d.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc form"><h2>Suas cores</h2><p>Escolha um modo pronto ou monte o seu na roda de cores, mais abaixo.</p><h3>Modos escuros</h3><div class="temas">${ESCUROS.map((x,i)=>bt(x,'e'+i)).join('')}</div><h3>Modos claros</h3><div class="temas">${TEMAS.map((x,i)=>bt(x,'c'+i)).join('')}</div><h3>Montar o meu</h3><p>Escolha uma parte do site e gire a cor.</p><div class="alvos" role="group" aria-label="Parte do site">${Object.entries(NOMES).map(([k,n])=>`<button data-al="${k}"><i></i>${n}</button>`).join('')}</div><div class="rc" id="rc" tabindex="0" role="slider" aria-label="Roda de cores" aria-valuemin="0" aria-valuemax="360"><i></i></div><label class="r">Mais escura ou mais clara<input type="range" class="fx1" id="lz" min="4" max="97"></label><label class="r">Código da cor<input class="campo" id="hx" maxlength="7" spellcheck="false"></label><button class="b s" id="vp">Voltar às cores originais</button></div>`;
    const rc=$('#rc'),bola=$('i',rc);
    const ver=()=>{$$('[data-al]',d).forEach(b=>{b.setAttribute('aria-pressed',b.dataset.al===alvo);$('i',b).style.background=C[b.dataset.al]});const a=H*Math.PI/180;bola.style.left=50+Math.cos(a)*S*50+'%';bola.style.top=50+Math.sin(a)*S*50+'%';bola.style.background=C[alvo];$('#lz').value=L*100;if(document.activeElement!==$('#hx'))$('#hx').value=C[alvo];rc.setAttribute('aria-valuenow',Math.round(H));rc.setAttribute('aria-valuetext',C[alvo]);$$('[data-tm]',d).forEach(b=>{const e=b.dataset.tm[0]==='e',t=(e?ESCUROS:TEMAS)[+b.dataset.tm.slice(1)][1];b.setAttribute('aria-pressed',e===noEscuro()&&igual(t,C))});por(C);aplicar()};
    const muda=()=>{C={...C,[alvo]:deHsl(H,S,L)};ver()},ler=()=>{const n=hsl(C[alvo]);if(n[1])H=n[0];S=n[1];L=n[2];ver()};let t;const salva=()=>{clearTimeout(t);t=setTimeout(guardar,350)};
    $$('[data-al]',d).forEach(b=>b.onclick=()=>{alvo=b.dataset.al;ler()});$$('[data-tm]',d).forEach(b=>b.onclick=()=>{const e=b.dataset.tm[0]==='e';document.documentElement.dataset.tema=e?'escuro':'claro';C={...(e?ESCUROS:TEMAS)[+b.dataset.tm.slice(1)][1]};ler();topo();salva()});
    const pega=e=>{const r=rc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;H=(Math.atan2(y,x)*180/Math.PI+360)%360;S=Math.min(1,Math.hypot(x,y));muda()};
    rc.onpointerdown=e=>{rc.setPointerCapture(e.pointerId);pega(e)};rc.onpointermove=e=>{if(rc.hasPointerCapture(e.pointerId))pega(e)};rc.onpointerup=salva;
    rc.onkeydown=e=>{const k=e.key;if(k==='ArrowRight')H=(H+6)%360;else if(k==='ArrowLeft')H=(H+354)%360;else if(k==='ArrowUp')S=Math.min(1,S+.05);else if(k==='ArrowDown')S=Math.max(0,S-.05);else return;e.preventDefault();muda();salva()};
    $('#lz').oninput=e=>{L=e.target.value/100;muda();salva()};$('#hx').oninput=e=>{let v=e.target.value.trim();if(/^[0-9a-f]{6}$/i.test(v))v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v)){C={...C,[alvo]:v.toLowerCase()};ler();salva()}};
    $('#vp').onclick=()=>{C={...(noEscuro()?PADE:PAD)};ler();salva()};ver();fechavel(d);
  }
  return{painel,aplicar,iniciar(){const p=Cofre.p,le=(a,b)=>ok(p?.[a])?p[a]:LS.get(b,null);let x=le('cores','sd.cores'),y=le('coresE','sd.coresE');x=ok(x)?x:null;y=ok(y)?y:null;if(x&&lum(x.fundo)<.12){y=y||x;x=null}claro=x;escuro=y;aplicar()}};
})();
