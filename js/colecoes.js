/* Sequências e trilogias: selo no pôster e a coleção inteira na ficha do filme. */
'use strict';
const Col=(()=>{
  const M=new Map(),L=DB.col||[];L.forEach((c,x)=>c[1].forEach((i,n)=>M.set(i,[x,n])));DB.col=null;
  const de3=c=>c[1].length===3,tem=f=>!f.tipo&&M.has(f.i);
  const selo=f=>{if(!tem(f))return'';const[x,n]=M.get(f.i),c=L[x];return`<span class="sq">${de3(c)?'trilogia':'sequência'} ${n+1}/${c[1].length}</span>`};
  let ult=null;
  const mudou=z=>{if(ult?.el.isConnected&&tem(z)&&M.get(z.i)[0]===M.get(ult.f.i)[0]){const a=document.activeElement?.closest?.('#colec [data-a]'),q=a&&[a.dataset.a,a.dataset.k];pintar(ult.el,ult.f,1);if(q)$$('#colec [data-a]').find(b=>b.dataset.a===q[0]&&b.dataset.k===q[1])?.focus()}};
  async function pintar(el,f,rever){if(!el||!tem(f))return;const[x]=M.get(f.i),[nome,I]=L[x];el.hidden=false;if(I.some(i=>i>=CORE())&&F.length===CORE()){el.innerHTML='<h2>Carregando a sequência…</h2>';try{await carregar('ext')}catch{el.hidden=true;return}if(!el.isConnected)return}
    const A=I.map(i=>F[i]).filter(Boolean),ja=A.filter(visto).length,hoje=new Date().getFullYear(),prox=A.find(z=>!visto(z)&&z.y<=hoje),falta=A.filter(z=>!visto(z)&&!quer(z)),eu=!!P(),nomeia=z=>z===f?'este':`<a href="${link(z)}" data-t="${esc(z.k)}">${esc(T(z))}</a>`;ult={el,f};const rol=rever&&$('.trilho',el)?.scrollLeft;
    const fala=!eu?'Assista nesta ordem, a do lançamento.':ja===A.length?'Você já viu todos.':ja?`Você já viu ${ja} de ${A.length}.${prox?` O próximo é ${nomeia(prox)}.`:''}`:`Você ainda não viu nenhum. Comece por ${nomeia(A[0])}.`;
    el.innerHTML=`<h2>${esc(nome||(A.length===3?'A trilogia completa':`A sequência completa, ${A.length} filmes`))}</h2><p>${fala}</p>${eu?`<div class="fita" role="img" aria-label="${ja} de ${A.length} vistos">${A.map(z=>`<i class="${visto(z)?'on':''}"></i>`).join('')}</div>`:''}<ul class="trilho gr cole" style="grid-template-columns:none">${A.map((z,n)=>cartao(z,{pos:n+1,semSelo:1}).replace('class="fi','class="'+(z===f?'este ':'')+'fi')).join('')}</ul>${falta.length>1?`<button class="b s m" id="cq">Pôr ${falta.length===A.length?'todos':'os '+falta.length+' que faltam'} em Quero ver</button>`:''}`;
    observar(el);$('.este',el)?.querySelector('a').setAttribute('aria-current','true');const e=$('.este',el),t=$('.trilho',el);if(rol!=null&&rol!==false)t.scrollLeft=rol;else if(e)t.scrollLeft=e.offsetLeft-t.offsetLeft-t.clientWidth/2+e.offsetWidth/2;
    if($('#cq',el))$('#cq',el).onclick=()=>{if(!precisa())return;for(const z of falta){P().listas[0].f.push(z.k);lembrar(z)}salvar();falta.forEach(repintar);avisar(`${falta.length} filmes em Quero ver`)}}
  return{selo,pintar,tem,mudou};
})();
