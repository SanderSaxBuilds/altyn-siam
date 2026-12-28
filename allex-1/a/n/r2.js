/* ALLEX grounds, 28.12.2026: flat drawings from the packs, moved only by transform and dash, asleep off screen */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=(s,r=document)=>[...r.querySelectorAll(s)],R2=n=>+n.toFixed(1);
const svg=(b,h)=>`<svg viewBox="${b}" aria-hidden="true" focusable="false">${h}</svg>`;
const rays=(n,r0,r1,w,alt=1)=>{let d='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,h=w/2,q=i%2?r0+(r1-r0)*alt:r1,p=(r,t)=>R2(Math.cos(t)*r)+' '+R2(Math.sin(t)*r);d+=`M${p(r0,a-h)}L${p(q,a)}L${p(r0,a+h)}Z`}return d};
const star=(x,y,s)=>`M${R2(x)} ${R2(y-s)}Q${R2(x)} ${R2(y)} ${R2(x+s)} ${R2(y)}Q${R2(x)} ${R2(y)} ${R2(x)} ${R2(y+s)}Q${R2(x)} ${R2(y)} ${R2(x-s)} ${R2(y)}Q${R2(x)} ${R2(y)} ${R2(x)} ${R2(y-s)}Z`;
const F=()=>'<div class="sun"></div><div class="swp"></div>';
const P=()=>'';
const K=()=>{let g='';const q=1.17,n=17;for(let k=0;k<n;k++){const r=60*Math.pow(q,k);let d='';for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,x=r*(1+.055*Math.sin(5*a)+.03*Math.sin(3*a+1.1));d+=(i?'L':'M')+R2(Math.cos(a)*x)+' '+R2(Math.sin(a)*x)}g+=`<path d="${d}Z" stroke-width="${R2(r*.017)}"/>`}
 return svg('-600 -600 1200 1200',`<g class="kw" fill="none" stroke="#8F86FF">${g}</g>`)};
const make={f:F,p:P,k:K,i:()=>'<div class="cr c1"></div><div class="cr c2"></div>',s:()=>'<div class="sx fe"></div><div class="sx ma"></div>'};
const place=w=>{const k=w.dataset.k,a=w.closest('section'),t=a&&a.querySelector('.pk img,.h-stage img');if(!t||!w._g)return;const r=t.getBoundingClientRect(),o=w.getBoundingClientRect();if(!r.width||!o.width)return;
 const m=Math.max(r.width,r.height);w.style.setProperty('--gx',Math.round(r.left-o.left+r.width/2)+'px');w.style.setProperty('--gy',Math.round(r.top-o.top+r.height*(k==='p'?.5:.48))+'px');w.style.setProperty('--gs',Math.round(m)+'px')};
const W=$$('.n-w[data-k]').filter(w=>make[w.dataset.k]);
const near=new IntersectionObserver(E=>E.forEach(e=>{if(!e.isIntersecting)return;const w=e.target;near.unobserve(w);const g=document.createElement('div');g.className='g2';g.innerHTML=make[w.dataset.k]();w.append(g);w._g=1;place(w)}),{rootMargin:'600px 0px'});
const live=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('go2',e.isIntersecting&&!still)));
W.forEach(w=>{w.classList.add('r2');near.observe(w);live.observe(w);const t=w.closest('section')&&w.closest('section').querySelector('.pk img,.h-stage img');if(t&&'ResizeObserver'in window)new ResizeObserver(()=>place(w)).observe(t)});
addEventListener('resize',()=>W.forEach(place));addEventListener('load',()=>W.forEach(place));
/* one felt, four cases: only the chosen horn stays lit */
$$('[data-one]').forEach(s=>{const B=$$('.on-b',s),T=$$('.on-t',s),go=i=>{B.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));T.forEach((t,j)=>t.hidden=i!==j);s.dataset.one=i};B.forEach((b,i)=>b.addEventListener('click',()=>go(i)));go(+s.dataset.one)});
/* capsules that leave the row day by day */
$$('[data-row]').forEach(s=>{const C=$$('.ro-c>*',s),A=$$('[data-per]',s),J=$$('[data-jar]',s),n=s.querySelector('.ro-n'),w=s.querySelector('.ro-w');let per=1,jar=1;
 const pl=d=>d%10===1&&d%100!==11?'день':d%10>1&&d%10<5&&(d%100<10||d%100>20)?'дня':'дней',go=()=>{const d=Math.floor(C.length*jar/per);n.textContent=d;w.textContent=pl(d);C.forEach((c,i)=>c.classList.toggle('off',i%per!==0&&false));s.dataset.p=per;A.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.per===per));J.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.jar===jar))};
 A.forEach(b=>b.addEventListener('click',()=>{per=+b.dataset.per;go()}));J.forEach(b=>b.addEventListener('click',()=>{jar=+b.dataset.jar;go()}));go()});
/* the page takes the colour of the chosen box */
$$('.pg-shipastaya-rezina [data-sw],.pg-shipastaya-rezina[data-sw]').forEach(s=>{const f=()=>{document.body.dataset.box=s.dataset.v||''};new MutationObserver(f).observe(s,{attributes:true,attributeFilter:['data-v']});f()});
})();
