/* Двойной удар: two worlds in one frame, a spark runs along the seam; the seam follows the finger. Then a pack that empties day by day */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,h=$('.u-h');
/* the pair: one choice for the whole page */
const pair=v=>{$$('[data-pf]').forEach(e=>e.hidden=e.dataset.pf!==v);$$('[data-pb]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pb===v));h.dataset.pr=v;hit=1;$$('.u-caps img').forEach(e=>{e.src=v==='i'?'../a/p/v6_impegra_capsule.webp':'../a/p/forte_capsule_code-420.webp'});if(window.__fx)window.__fx.go()};let hit=1;
$$('[data-pb]').forEach(b=>b.addEventListener('click',()=>{pair(b.dataset.pb);const t=$(b.dataset.pb==='f'?'#p0':'#p1');if(t)t.click()}));
['p0','p1'].forEach((i,k)=>{const b=document.getElementById(i);if(b)b.addEventListener('click',e=>{if(e.isTrusted)pair(k?'i':'f')})});
/* seam */
const cv=$('#arc'),x=cv.getContext('2d');let W=0,H=0,D=1,tall=0,m=0,g=0,on=0,last=0,next=.4,bolts=[],sp=[];
const size=()=>{const r=h.getBoundingClientRect();D=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;tall=innerWidth<641;cv.width=W*D;cv.height=H*D};
/* ends of the seam in px */
const ends=()=>tall?[[-20,H*(.565+m*.05)],[W+20,H*(.485+m*.05)]]:[[W*(.565+m*.05),-20],[W*(.435+m*.05),H+20]];
const clip=()=>{const[a,b]=ends(),p=v=>v.toFixed(1)+'px';const c=tall?`polygon(0 0,100% 0,100% ${p(b[1])},0 ${p(a[1])})`:`polygon(0 0,${p(a[0])} 0,${p(b[0])} 100%,0 100%)`;$$('.u-l',h).forEach(e=>{e.style.clipPath=c;e.style.webkitClipPath=c})};
const jag=(a,b,n,am)=>{let p=[a,b];for(let i=0;i<n;i++){const q=[p[0]];for(let j=1;j<p.length;j++){const u=p[j-1],v=p[j],dx=v[0]-u[0],dy=v[1]-u[1],k=(Math.random()-.5)*am;q.push([(u[0]+v[0])/2-dy*k,(u[1]+v[1])/2+dx*k],v)}p=q;am*=.92}return p};
const strike=()=>{const[a,b]=ends(),L=jag(a,b,7,.22);bolts=[{p:L,l:1,w:3.2}];for(let i=0;i<4;i++){const s=L[8+Math.random()*(L.length-20)|0],q=Math.random()*6.283,r=60+Math.random()*(tall?90:190);bolts.push({p:jag(s,[s[0]+Math.cos(q)*r,s[1]+Math.sin(q)*r],5,.34),l:.8,w:1.4})}
 for(let i=0;i<46;i++){const s=L[Math.random()*L.length|0],q=Math.random()*6.283,v=60+Math.random()*340;sp.push({x:s[0],y:s[1],u:Math.cos(q)*v,v:Math.sin(q)*v-60,l:.5+Math.random()*.7,c:Math.random()<.5})}};
const line=(p,w,c,a)=>{x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()};
const frame=t=>{if(!on)return;const dt=Math.min((t-last)/1000,.05);last=t;m+=(g-m)*Math.min(1,dt*7);clip();x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';x.lineJoin='round';x.lineCap='round';
 const[a,b]=ends(),I=h.dataset.pr==='i',C1=I?'#ff2f56':'#ffb21a',C2='#38a0ff';
 /* resting seam: a thin live thread */
 const n=tall?26:44,e=[];for(let i=0;i<=n;i++){const k=i/n,o=(Math.sin(k*23+t*.006)+Math.sin(k*41-t*.0093))*2.1;e.push([a[0]+(b[0]-a[0])*k+(tall?0:o),a[1]+(b[1]-a[1])*k+(tall?o:0)])}
 line(e,16,C1,.10);line(e,7,C2,.22);line(e,2.2,'#fff',.92);
 next-=dt;if(next<0||hit){strike();hit=0;next=2.6+Math.random()*2.6}
 for(const o of bolts){o.l-=dt*2.1;if(o.l<=0)continue;const f=o.l*(.65+.35*Math.random());line(o.p,o.w*9,C1,.16*f);line(o.p,o.w*4,C2,.34*f);line(o.p,o.w,'#fff',f)}bolts=bolts.filter(o=>o.l>0);
 for(const s of sp){s.l-=dt;s.v+=520*dt;s.x+=s.u*dt;s.y+=s.v*dt;if(s.l>0)line([[s.x,s.y],[s.x-s.u*.028,s.y-s.v*.028]],2,s.c?C1:C2,Math.min(1,s.l*1.8))}sp=sp.filter(s=>s.l>0);
 x.globalAlpha=1;if(!still)requestAnimationFrame(frame)};
size();clip();addEventListener('resize',()=>{size();clip();if(still){on=1;frame(1);on=0}});new ResizeObserver(()=>{size();clip()}).observe(h);
new IntersectionObserver(E=>{const v=E[0].isIntersecting;if(v&&!on){on=1;last=performance.now();requestAnimationFrame(t=>{frame(t);if(still)on=0})}else if(!v)on=0}).observe(h);
h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();g=tall?((e.clientY-r.top)/r.height-.5)*2:((e.clientX-r.left)/r.width-.5)*2},{passive:true});h.addEventListener('pointerleave',()=>g=0);h.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a'))hit=1});
/* packs run out */
const s=$('[data-count]'),cp=$$('.u-caps img',s),tb=$$('.u-tabs img',s);let d=1,per=2;
const show=()=>{const c=Math.min(10,d*2),t=Math.min(30,d*3*per);cp.forEach((e,i)=>e.classList.toggle('g',i<c));tb.forEach((e,i)=>e.classList.toggle('g',i<t));$$('[data-d]',s).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===d));$$('[data-per]',s).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.per===per));
 const w=(n,a,b,c)=>n+' '+(n%10===1&&n!==11?a:n%10>1&&n%10<5&&(n<10||n>20)?b:c),lc=10-c,lt=30-t;
 $('.u-say',s).textContent=per===2?(d<5?`К вечеру останется ${w(lc,'капсула','капсулы','капсул')} и ${w(lt,'таблетка','таблетки','таблеток')}.`:'Обе упаковки закончились в один вечер. Трёх таких пар хватит на пятнадцать дней.'):d<4?`К вечеру останется ${w(lc,'капсула','капсулы','капсул')} и ${w(lt,'таблетка','таблетки','таблеток')}.`:d===4?'Утром ушли последние три таблетки, пора открывать новую упаковку Prostate Complex.':'Капсулы закончились. Таблеток по три за раз хватило на три дня и одно утро.'};
$$('[data-d]',s).forEach(b=>b.addEventListener('click',()=>{d=+b.dataset.d;show()}));$$('[data-per]',s).forEach(b=>b.addEventListener('click',()=>{per=+b.dataset.per;show()}));show();
})();
