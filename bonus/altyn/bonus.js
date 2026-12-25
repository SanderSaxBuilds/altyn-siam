// the shelf of chosen goods. site.js keeps the list, this only shows it
(()=>{const ln=document.querySelector('#ln'),sd=document.querySelector('#send'),G=window.GOODS;if(!ln||!sd||!G)return;const R=document.documentElement.dataset.root||'',s=document.createElement('div');s.className='shf';s.hidden=true;s.innerHTML='<button type="button" data-open="list" aria-label="Открыть список"></button><a class="b"><span>В WhatsApp</span></a>';document.body.append(s);
const b=s.firstChild,a=s.lastChild,z=document.querySelector('#zakaz');let out=false;
const show=()=>{let L={};try{L=JSON.parse(localStorage['altyn-list']||'{}')}catch(e){}const k=Object.keys(L).filter(x=>G[x]),n=k.reduce((t,x)=>t+L[x],0);s.hidden=!n||out;document.body.classList.toggle('shy',!!n);if(!n)return;b.innerHTML=k.slice(-4).map(x=>`<img src="${R}a/goods/${G[x].i}-s.webp" alt="">`).join('')+`<b>${n} шт.</b>`;a.href=sd.href};
new MutationObserver(show).observe(ln,{childList:true,characterData:true,subtree:true});
if(z)new IntersectionObserver(e=>{out=e[0].isIntersecting;show()}).observe(z);show()})();
