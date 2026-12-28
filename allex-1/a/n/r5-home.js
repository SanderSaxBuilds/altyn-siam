/* ALLEX round 5, 28.12.2026, home. Everything sleeps off screen */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* grounds */
const F=x=>+x.toFixed(1),rings=()=>{let g='';for(let k=0;k<18;k++){const r=74*Math.pow(1.13,k),z=k*4*Math.PI/180;let d='';for(let i=0;i<=140;i++){const a=i/140*Math.PI*2,x=r*(1+.062*Math.sin(4*a+.4)+.034*Math.sin(7*a+2.1));d+=(i?'L':'M')+F(Math.cos(a+z)*x)+' '+F(Math.sin(a+z)*x)}g+=`<path d="${d}Z" stroke-width="${F(r*(k%2?.0055:.0165))}"${k%2?' opacity=".7"':''}/>`}
 return `<svg class="r5-rg" viewBox="-600 -600 1200 1200" aria-hidden="true"><defs><radialGradient id="r5q" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="640"><stop offset=".18" stop-color="#FF8A5C"/><stop offset=".48" stop-color="#C46BD0"/><stop offset=".8" stop-color="#6F66F2"/><stop offset="1" stop-color="#5B54D8" stop-opacity=".55"/></radialGradient></defs><g fill="none" stroke="url(#r5q)">${g}</g></svg><div class="r5-gr"></div><div class="r5-gr"></div>`};
const make={r5f:()=>'<div class="r5-oak"><i></i><i></i></div>',r5r:rings,r5c:w=>{const L=$$('.r5-six>li:not(.r5-mg)',w.closest('section'));return '<div class="r5-cl">'+L.map((l,i)=>`<u style="--c:${getComputedStyle(l).getPropertyValue('--c')};--t:${7+i*1.3}s;animation-delay:${-i*2.1}s"></u>`).join('')+'</div><div class="r5-st"></div>'}};
const put=w=>{if(!w.firstChild)return;const s=w.closest('section'),o=w.getBoundingClientRect();if(w.dataset.k==='r5c'){$$('.r5-six>li:not(.r5-mg)',s).forEach((l,i)=>{const r=l.getBoundingClientRect(),u=$$('u',w)[i],m=r.width*2.3;u.style.cssText+=`;width:${m}px;height:${m}px;left:${r.left-o.left+r.width/2-m/2}px;top:${r.top-o.top+r.height*.55-m/2}px`});return}
 const r=$('.pk img',s).getBoundingClientRect();if(!r.width)return;w.style.setProperty('--gx',Math.round(r.left-o.left+r.width/2)+'px');w.style.setProperty('--gy',Math.round(r.top-o.top+r.height*.5)+'px');w.style.setProperty('--gs',Math.round(Math.max(r.width,r.height))+'px')};
const W=$$('.n-w').filter(w=>make[w.dataset.k]);
const near=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;near.unobserve(e.target);e.target.innerHTML=make[e.target.dataset.k](e.target);put(e.target)}),{rootMargin:'700px 0px'});
const on=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('r5-on',e.isIntersecting&&!still)));
W.forEach(w=>{near.observe(w);on.observe(w);if('ResizeObserver'in window){const ro=new ResizeObserver(()=>put(w));ro.observe(w);const t=$('.pk img',w.closest('section'));if(t)ro.observe(t)}});$$('.r5-mg').forEach(m=>on.observe(m));
addEventListener('load',()=>W.forEach(put));
/* the row of goods */
const row=$('.r5-row');if(row){const B=$$('.r5-ar button'),st=()=>{if(B[0]){B[0].disabled=row.scrollLeft<8;B[1].disabled=row.scrollLeft>row.scrollWidth-row.clientWidth-8}};
 B.forEach((b,i)=>b.addEventListener('click',()=>row.scrollBy({left:(i?1:-1)*row.clientWidth*.62,behavior:still?'auto':'smooth'})));row.addEventListener('scroll',st,{passive:true});addEventListener('load',st);addEventListener('resize',st);st();
 let x0=null,s0=0,mv=0;row.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=row.scrollLeft;mv=0});
 addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>5)mv=1;if(mv){row.classList.add('drag');row.scrollLeft=s0-d}});addEventListener('pointerup',()=>{if(x0===null)return;x0=null;setTimeout(()=>row.classList.remove('drag'),30)});
 row.addEventListener('dragstart',e=>e.preventDefault());row.addEventListener('click',e=>{if(mv){e.preventDefault();mv=0}},true)}
/* four films */
$$('.r5-f video').forEach(v=>{v.muted=true;if(still)return;new IntersectionObserver(E=>{if(E[0].isIntersecting){if(!v.src)v.src=v.dataset.f;const p=v.play();if(p)p.catch(()=>{})}else if(v.src)v.pause()}).observe(v)});
/* six sheets: the front one says what it is, a tap on it opens it */
$$('.r5-fan').forEach(f=>{const m=f.closest('.n-mk'),B=$$('button',f),D=$$('[data-doc]',m).map(d=>JSON.parse(d.dataset.doc)),c=$('.r5-cap',f),L=['Сила Императора®','IMPEGRA®','SILA IMPERATORA®','Форте™','Impegra®','IMPEGRA® Prostate Complex'],say=()=>{const i=B.findIndex(b=>b.dataset.p==='0');if(i<0)return;c.innerHTML='<b></b><span></span>';c.firstChild.innerHTML=(i<3?'Товарный знак ':'Регистрация ')+L[i].replace(/[®™]/,x=>'<sup class="r6-r'+(x==='™'?' r6-t':'')+'">'+x+'</sup>');c.lastChild.textContent=D[i].n+(i<3?'':' от '+D[i].d)};
 new MutationObserver(say).observe(f,{subtree:true,attributes:true,attributeFilter:['data-p']});say();
 f.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.p==='0'&&!matchMedia('(hover:hover)').matches){e.stopPropagation();e.preventDefault();$('.n-op',m).click()}},true);
 let X=0,Y=0;f.addEventListener('touchstart',e=>{X=e.touches[0].clientX;Y=e.touches[0].clientY},{passive:true});f.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-X,dy=e.changedTouches[0].clientY-Y;if(Math.abs(dx)<40||Math.abs(dy)>Math.abs(dx))return;const n=B.find(b=>b.dataset.p===(dx<0?'1':'5'));if(n)n.click()},{passive:true})});
})();
