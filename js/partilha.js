/* Imagem para compartilhar (Instagram, WhatsApp…): tudo é desenhado aqui no aparelho, nada é enviado. */
'use strict';
const Partilha=(()=>{
  const TEMAS={pipoca:['Pipoca',{a:'#ffc917',b:'#ffdb62',papel:'#fff6d6',tinta:'#3a0709',suave:'#7a3a35',est:'#d0141c',vaga:'#ecd48b',som:'#d0141c'}],cinema:['Vermelho',{a:'#d0141c',b:'#b30f16',papel:'#fff6d6',tinta:'#3a0709',suave:'#7a3a35',est:'#d0141c',vaga:'#ecd48b',som:'#ffc917'}],noite:['Noite',{a:'#171717',b:'#222222',papel:'#050505',tinta:'#fff6d6',suave:'#c9b79a',est:'#ffc917',vaga:'#3b3830',som:'#d0141c'}]};
  const abre=(u,anon=1)=>new Promise((ok,no)=>{const i=new Image();if(anon){i.crossOrigin='anonymous';i.referrerPolicy='no-referrer'}i.onload=()=>ok(i);i.onerror=no;i.src=u;setTimeout(no,9000)});
  const tenta=async u=>{try{return await abre(u)}catch{return abre(u+(u.includes('?')?'&':'?')+'sd=1')}};
  const cache=new Map();
  async function capa(f){ // só fontes que deixam a foto entrar numa imagem
    if(cache.has(f.k))return cache.get(f.k);let i=null;
    const L=[];if(f.img){if(/cdn\.myanimelist/.test(f.img))L.push(f.img.replace(/l?\.(jpg|webp)$/,'l.$1'));if(/media-amazon/.test(f.img))L.push(f.img.replace(/\._V1_.*(\.\w+)$/,'._V1_SX800$1'));L.push(f.img)}
    for(const u of L)if(!i)i=await tenta(u).catch(()=>null);
    if(!i&&!f.tipo){try{if(!PT[f.k]){const w=new Promise(r=>{const h=e=>{if(e.detail.includes(f)){document.removeEventListener('completado',h);r()}};document.addEventListener('completado',h);setTimeout(r,7000)});completar([f]);await w}let larga='';
      for(const[l,t]of[['en',PT[f.k]?.[3]],['pt',PT[f.k]?.[2]]]){if(!t||i)continue;const r=await fetch(`https://${l}.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=original&pilicense=any&titles=`+encodeURIComponent(t)),p=Object.values((await r.json()).query?.pages||{})[0]?.original;if(!p||!/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(p.source))continue;if(p.height>p.width*1.15)i=await tenta(p.source).catch(()=>null);else if(l==='en')larga=p.source}
      if(!i&&larga)i=await tenta(larga).catch(()=>null)}catch{}
      const u=poster(f,1);if(!i&&/wikimedia/.test(u))i=await tenta(u).catch(()=>null)}
    if(!i){const cs={'--des':'#ffc917','--sdes':'#3a0709','--verm':'#d0141c','--dv':'#ffc917','--clara':'#fff0c4','--verm2':'#a50d14'},s=desenho(f.tipo?{...f,g:[],t:f.t}:f).match(/<svg.*<\/svg>/)[0].replace(/var\((--\w+)\)/g,(m,v)=>v==='--f'?m:cs[v]||'#ffc917'),bg=s.match(/background:([^;]+)/)[1];i=await abre('data:image/svg+xml,'+encodeURIComponent(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" ').replace('<g ',`<style>.f{fill:${bg}}</style><rect width="120" height="180" fill="${bg}"/><g `)),0).catch(()=>null);if(i)i.dz=1}
    if(i)cache.set(f.k,i);return i}
  /* ---- peças de desenho ---- */
  const DELA='"Dela",sans-serif',INS='"Instr",sans-serif';
  const quebra=(c,t,w)=>{const L=[];for(const par of String(t).split(/\n+/)){let l='';for(let p of par.split(/\s+/)){while(c.measureText(p).width>w&&p.length>1){let n=p.length-1;while(n>1&&c.measureText(p.slice(0,n)).width>w)n--;if(l){L.push(l);l=''}L.push(p.slice(0,n));p=p.slice(n)}const q=l?l+' '+p:p;if(c.measureText(q).width>w&&l){L.push(l);l=p}else l=q}if(l)L.push(l)}return L};
  const corta=(c,L,n,w)=>{if(L.length<=n)return L;L=L.slice(0,n);let u=L[n-1];while(u&&c.measureText(u+'…').width>w)u=u.replace(/\s*\S+$/,'');L[n-1]=u.replace(/[,.;:\s]+$/,'')+'…';return L};
  const cabe=(c,t,w)=>{if(c.measureText(t).width<=w)return t;while(t&&c.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'};
  const titulo=(c,t,w,max,min,ln)=>{let s=max,L;do{c.font=`400 ${s}px ${DELA}`;L=quebra(c,t,w);s-=4}while((L.length>ln||String(t).split(/\s+/).some(l=>c.measureText(l).width>w))&&s>=min);return{s:s+4,L:corta(c,L,ln,w)}};
  function raios(c,W,H,cx,cy,T){c.fillStyle=T.a;c.fillRect(0,0,W,H);c.fillStyle=T.b;const n=12,R=W+H;for(let i=0;i<n;i++){const a=i*2*Math.PI/n-.13;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R,a,a+Math.PI/n);c.fill()}}
  function bilhete(c,x,y,w,h,pic,T){const r=34,q=30;c.fillStyle=T.papel;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);if(pic){c.lineTo(x+w,pic-q);c.arc(x+w,pic,q,-Math.PI/2,Math.PI/2,true)}c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);if(pic){c.lineTo(x,pic+q);c.arc(x,pic,q,Math.PI/2,-Math.PI/2,true)}c.arcTo(x,y,x+w,y,r);c.fill();if(pic){c.strokeStyle=T.vaga;c.lineWidth=5;c.setLineDash([4,16]);c.lineCap='round';c.beginPath();c.moveTo(x+q+22,pic);c.lineTo(x+w-q-22,pic);c.stroke();c.setLineDash([])}}
  function foto(c,i,x,y,w,h,r=16){c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();c.fillStyle='#222';c.fillRect(x,y,w,h);if(i){const iw=i.naturalWidth||i.width,ih=i.naturalHeight||i.height,s=Math.max(w/iw,h/ih);c.imageSmoothingQuality='high';c.drawImage(i,x+(w-iw*s)/2,y+(h-ih*s)/2,iw*s,ih*s)}c.restore()}
  const P5=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.45:1;return[Math.cos(a)*r,Math.sin(a)*r]});
  const estrela=(c,x,y,r)=>{c.beginPath();P5.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](x+a*r,y+b*r));c.closePath()};
  function estrelas(c,n,x,y,r,T){const g=r*2.16;c.lineJoin='round';c.lineWidth=r*.2;for(let i=0;i<5;i++){const X=x+r+i*g;for(const[cor,f]of[[T.vaga,1],[T.est,Math.min(1,Math.max(0,n-i))]]){if(!f)continue;c.save();c.beginPath();c.rect(X-r*1.2,y-r*1.3,r*2.4*f,r*2.6);c.clip();c.fillStyle=c.strokeStyle=cor;estrela(c,X,y,r);c.fill();c.stroke();c.restore()}}return g*4+r*2}
  const marca=(c,x,y,s,T,al='left')=>{c.textAlign=al;c.fillStyle=T.est;c.font=`400 ${s}px ${DELA}`;c.fillText('Sessão Dupla',x,y)};
  const linhas=(c,L,x,y,a)=>{for(const l of L){c.fillText(l,x,y);y+=a}return y};
  /* ---- um título ---- */
  async function desenhaTitulo(cv,f,o){const T=TEMAS[o.tema][1],st=o.fmt==='story',W=1080,H=st?1920:1350,c=cv.getContext('2d');const img=o.img||await capa(f);cv.width=W;cv.height=H;c.textBaseline='alphabetic';
    const x=fl(f.k)||{},viu=!!(x.v||x.n),n=x.n||0,txt=o.txt.trim(),de_=!f.tipo&&f.d?dirs(f).slice(0,2).join(' e '):f.tipo==='serie'?'série':f.tipo==='anime'?'anime':'';
    const sub=[f.y||'',f.tipo?de_:de_&&'de '+de_].filter(Boolean).join(', '),nome=P()?.nome||'',frase=nome?nome+(viu?' assistiu':' quer assistir'):viu?'Assisti':'Quero assistir';
    const iw=img?img.naturalWidth||img.width:2,ih=img?img.naturalHeight||img.height:3,pr=ih<iw*1.1?Math.max(.6,ih/iw):1.5;
    if(st){
      const bx=80,bw=W-160;c.font=`500 41px ${INS}`;const rl=txt?corta(c,quebra(c,txt,bw-130),9,bw-130):[],tt=titulo(c,T_(f),bw-120,txt?76:88,40,txt?2:3),py=0;let pw=pr<1.5?800:txt?520:620,ph,by,t0,ys,yE,pic,fim;
      const mede=()=>{ph=pw*pr;by=ph*.56;t0=ph+54+tt.s*.8;ys=t0+tt.L.length*tt.s*1.14-tt.s*.35;yE=ys+34;pic=yE+34+(n?112:0)+34;fim=pic+(rl.length?70+rl.length*56+18:44)+92};mede();while(fim>1500&&pw>340){pw-=20;mede()}
      const dy=Math.round((H-fim)/2);raios(c,W,H,W/2,dy+ph*.5,T);c.save();c.translate(0,dy);bilhete(c,bx,by,bw,fim-by,pic,T);
      c.save();c.translate(W/2,py+ph/2);c.rotate(-.035);c.fillStyle=T.som;c.beginPath();c.roundRect(-pw/2+20,-ph/2+20,pw,ph,18);c.fill();foto(c,img,-pw/2,-ph/2,pw,ph,18);c.restore();
      c.textAlign='center';c.fillStyle=T.tinta;c.font=`400 ${tt.s}px ${DELA}`;linhas(c,tt.L,W/2,t0,tt.s*1.14);c.fillStyle=T.suave;c.font=`500 37px ${INS}`;c.fillText(corta(c,quebra(c,sub,bw-120),1,bw-120)[0]||'',W/2,ys+14);
      if(n){const r=43;estrelas(c,n,W/2-(r*2.16*4+r*2)/2,yE+66,r,T)}
      let y=pic+84;if(rl.length){c.textAlign='left';c.fillStyle=T.tinta;c.font=`500 41px ${INS}`;y=linhas(c,rl,bx+65,y,56)+18}else y=pic+60;
      c.fillStyle=T.suave;c.textAlign='left';c.font=`600 34px ${INS}`;const yb=fim-50;c.fillText(cabe(c,frase,430),bx+65,yb);marca(c,bx+bw-65,yb,34,T,'right');c.restore();
    }else{
      const bx=60,bw=W-120,pw=pr<1.5||txt?410:450,ph=pw*pr,px=110,by=pr<1.5?0:120,py=pr<1.5?60:0,pic=Math.max(ph+py,by+430)+64,tx=px+pw+56,tw=bx+bw-50-tx;c.font=`500 39px ${INS}`;const rl=txt?corta(c,quebra(c,txt,bw-120),6,bw-120):[],fim=pic+(rl.length?56+rl.length*54+14:36)+96,dy=Math.round((H-fim)/2);raios(c,W,H,330,dy+ph/2,T);c.save();c.translate(0,dy);bilhete(c,bx,by,bw,fim-by,pic,T);
      c.save();c.translate(px+pw/2,py+ph/2);c.rotate(-.03);c.fillStyle=T.som;c.beginPath();c.roundRect(-pw/2+16,-ph/2+16,pw,ph,16);c.fill();foto(c,img,-pw/2,-ph/2,pw,ph);c.restore();
      const tt=titulo(c,T_(f),tw,66,34,4);c.textAlign='left';c.fillStyle=T.tinta;let y=linhas(c,tt.L,tx,by+66+tt.s*.5,tt.s*1.14);c.fillStyle=T.suave;c.font=`500 32px ${INS}`;y=linhas(c,corta(c,quebra(c,sub,tw),2,tw),tx,y+4,42);if(n)estrelas(c,n,tx,y+38,Math.min(34,tw/10.8),T);
      c.fillStyle=T.tinta;c.font=`500 39px ${INS}`;linhas(c,rl,bx+60,pic+76,54);
      c.fillStyle=T.suave;c.font=`600 33px ${INS}`;c.textAlign='left';c.fillText(cabe(c,frase,440),bx+60,fim-48);marca(c,bx+bw-60,fim-48,33,T,'right');c.restore()}
    return img}
  const T_=f=>T(f);
  /* ---- os cinco primeiros de um ranking ou lista ---- */
  async function desenhaLista(cv,nome,L,o){const Tm=TEMAS[o.tema][1],W=1080,H=1920,c=cv.getContext('2d'),A=L.slice(0,5),I=await Promise.all(A.map(capa));cv.width=W;cv.height=H;raios(c,W,H,W/2,300,Tm);const claro=o.tema==='pipoca',cT=claro?Tm.tinta:'#fff6d6';
    const tt=titulo(c,nome,900,84,44,2);c.textAlign='left';c.fillStyle=cT;c.font=`400 ${tt.s}px ${DELA}`;const y0=linhas(c,tt.L,80,270,tt.s*1.12)-tt.s*.3,lh=236,h=A.length*lh+130;bilhete(c,60,y0,W-120,h,y0+A.length*lh+30,Tm);
    A.forEach((f,i)=>{const y=y0+28+i*lh,n=fl(f.k)?.n||0;c.textAlign='center';c.fillStyle=Tm.est;c.font=`400 82px ${DELA}`;c.fillText(i+1,132,y+132);foto(c,I[i],200,y,136,204,10);const t=titulo(c,T_(f),590,44,30,2);c.textAlign='left';c.fillStyle=Tm.tinta;const bl=t.L.length*t.s*1.14+(n?66:0)+40;let yy=y+102-bl/2+t.s*.85;c.font=`400 ${t.s}px ${DELA}`;yy=linhas(c,t.L,376,yy,t.s*1.14);c.fillStyle=Tm.suave;c.font=`500 31px ${INS}`;c.fillText(f.y||'',376,yy);if(n)estrelas(c,n,376,yy+46,21,Tm)});
    const yb=y0+h-32;c.textAlign='left';c.fillStyle=Tm.suave;c.font=`600 34px ${INS}`;c.fillText(P()?.nome||'',120,yb);marca(c,W-120,yb,34,Tm,'right')}
  /* ---- janela ---- */
  const o={tema:'pipoca',fmt:'story'};
  async function abrir(alvo){if(!precisa())return;const f=alvo.f,x=f&&fl(f.k)||{};let img=null,vez=0;
    dlg2.innerHTML=`<button class="fx" aria-label="Fechar">×</button><div class="dc ptl"><canvas id="pt-c" role="img" aria-label="Prévia da imagem"></canvas><div class="form"><h2>${f?(x.v||x.n?'Compartilhar minha avaliação':'Compartilhar este título'):'Compartilhar os 5 primeiros'}</h2>${f?`<div class="chips"><button class="chip" data-f="story">Story</button><button class="chip" data-f="post">Publicação</button></div>`:''}<div class="chips">${Object.entries(TEMAS).map(([k,[n]])=>`<button class="chip" data-t="${k}">${n}</button>`).join('')}</div>${f?`<label class="r">Texto da imagem<textarea class="campo" id="pt-x" rows="4" maxlength="600">${esc(x.c||'')}</textarea></label><label class="lk pt-i">Usar outra foto<input type="file" accept="image/*" hidden></label>`:''}<button class="b" id="pt-s">Compartilhar</button><button class="b s" id="pt-b">Baixar a imagem</button><p class="me" id="pt-m" role="status"></p></div></div>`;
    const cv=$('#pt-c'),pinta=async()=>{const v=++vez,t=document.createElement('canvas');$$('[data-f]',dlg2).forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===o.fmt));$$('.chip[data-t]',dlg2).forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===o.tema));await Promise.all([document.fonts.load(`400 60px "Dela"`,'Aã'),document.fonts.load(`500 40px "Instr"`,'Aã'),document.fonts.load(`600 40px "Instr"`,'Aã')]).catch(()=>{});
      const i=f?await desenhaTitulo(t,f,{...o,img,txt:$('#pt-x')?.value||''}):await desenhaLista(t,alvo.nome,alvo.L,o);if(v!==vez||!cv.isConnected)return;cv.width=t.width;cv.height=t.height;cv.getContext('2d').drawImage(t,0,0);if(i?.dz)$('#pt-m').textContent='Não achei um pôster liberado para este título. Você pode usar outra foto.'};
    fechavel(dlg2);$$('[data-f]',dlg2).forEach(b=>b.onclick=()=>{o.fmt=b.dataset.f;pinta()});$$('.chip[data-t]',dlg2).forEach(b=>b.onclick=()=>{o.tema=b.dataset.t;pinta()});let q;if($('#pt-x'))$('#pt-x').oninput=()=>{clearTimeout(q);q=setTimeout(pinta,250)};
    if($('.pt-i input',dlg2))$('.pt-i input',dlg2).onchange=async e=>{try{img=await createImageBitmap(e.target.files[0]);$('#pt-m').textContent='';pinta()}catch{$('#pt-m').textContent='Essa foto não abriu. Tente uma em JPG ou PNG.'}};
    const arq=()=>new Promise(r=>cv.toBlob(b=>r(new File([b],`sessao-dupla-${norm(f?T(f):alvo.nome).replace(/ /g,'-').slice(0,50)}.png`,{type:'image/png'})),'image/png')),baixar=async()=>{const a=document.createElement('a'),b=await arq();a.href=URL.createObjectURL(b);a.download=b.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)};
    const cel=matchMedia('(pointer:coarse)').matches;$('#pt-b').onclick=async()=>{await baixar();$('#pt-m').textContent='Imagem baixada.'};
    $('#pt-s').onclick=async()=>{const b=await arq();if(navigator.canShare?.({files:[b]})){try{await navigator.share({files:[b]});return}catch(e){if(e.name==='AbortError')return}}await baixar();$('#pt-m').textContent='Este navegador não abre o menu de compartilhar. Baixei a imagem para você postar.'};
    if(!cel)$('#pt-m').textContent='Para cair direto no Instagram, abra o site no celular e toque em Compartilhar.';pinta()}
  return{titulo:f=>abrir({f}),lista:(nome,L)=>abrir({nome,L}),_d:desenhaTitulo,_l:desenhaLista};
})();
