// "Выбери свой час": drag the clock, the product and its ground follow the hour
(()=>{const S=document.querySelector('.dayc');if(!S)return;
const q=(s,r=S)=>[...r.querySelectorAll(s)],H=[7,19,21,23],R=S.querySelector('input'),N=S.querySelector('.dayc-n'),X=q('.dayc-x>div'),P=q('.dayc-p a'),K=q('.dayc-k button'),W=q(':scope>.n-w'),calm=matchMedia('(prefers-reduced-motion:reduce)');
let cur=3,raf=0,tm=0;
// the light along the edge of the pack belongs to one product only
const rim=()=>window.__fx&&window.__fx.W.forEach(o=>{const j=W.indexOf(o.w);if(j>=0)o.f.style.visibility=j===cur?'':'hidden'});
const clock=v=>{const i=Math.min(2,Math.floor(v)),m=Math.round((H[i]+(H[i+1]-H[i])*(v-i))*6)*10;N.textContent=String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const show=i=>{if(i===cur)return;const old=W[cur];cur=i;clearTimeout(tm);W.forEach((w,j)=>{w.classList.toggle('was',w===old);w.classList.toggle('now',j===i)});W[i].classList.add('on');tm=setTimeout(()=>old.classList.remove('was'),720);
 P.forEach((a,j)=>{const m=a.querySelector('img');a.classList.toggle('on',j===i);a.tabIndex=j===i?0:-1;m.loading='eager';m.toggleAttribute('data-fx',j===i)});
 X.forEach((d,j)=>{d.classList.toggle('on',j===i);d.toggleAttribute('inert',j!==i)});K.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)});rim();window.__fx&&window.__fx.go()};
const put=v=>{R.value=v;clock(v);show(Math.round(v));R.setAttribute('aria-valuetext',N.textContent+', '+X[cur].querySelector('h3').textContent)};
const to=n=>{cancelAnimationFrame(raf);const a=+R.value;if(calm.matches||a===n)return put(n);const t0=performance.now(),d=240+Math.abs(n-a)*190;(function f(t){const k=Math.min(1,Math.max(0,t-t0)/d);put(k<1?a+(n-a)*(1-(1-k)**3):n);if(k<1)raf=requestAnimationFrame(f)})(t0)};
R.addEventListener('input',()=>{cancelAnimationFrame(raf);put(+R.value)});
R.addEventListener('change',()=>to(Math.round(+R.value)));
R.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-9,End:9}[e.key];if(d){e.preventDefault();to(Math.max(0,Math.min(3,cur+d)))}});
K.forEach((b,i)=>b.addEventListener('click',()=>to(i)));
// a finger on the product itself also turns the hour
const z=S.querySelector('.dayc-p');let x0=null,y0=0,mv=0;
z.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;mv=0});
z.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>44&&Math.abs(d)>Math.abs(e.clientY-y0)){mv=1;to(Math.max(0,Math.min(3,cur+(d<0?1:-1))));setTimeout(()=>mv=0,80)}x0=null});
z.addEventListener('pointercancel',()=>x0=null);z.addEventListener('dragstart',e=>e.preventDefault());z.addEventListener('click',e=>{if(mv)e.preventDefault()},true);z.style.touchAction='pan-y';rim();
})();
