/* round 16, Prostate: yearly check. Three lamps for the car, one for the man, the needle goes up with each of them */
(()=>{const r=document.querySelector('.r16-to');if(!r)return;const N=r.querySelector('.nd'),q=r.querySelector('p'),B=[...r.querySelectorAll('button')],still=matchMedia('(prefers-reduced-motion:reduce)').matches;let a=0,v=0,g=0,run=0,last=0;
const A=x=>-104+208*x,put=()=>N.setAttribute('transform',`rotate(${A(a).toFixed(2)} 160 160)`);
const tick=m=>{const d=Math.min(33,m-last)/1000;last=m;for(let i=0;i<4;i++){const h=d/4;v+=(90*(g-a)-9*v)*h;a+=v*h}if(a<-.02){a=-.02;v=-v*.2}put();if(Math.abs(g-a)>.0008||Math.abs(v)>.002)requestAnimationFrame(tick);else{a=g;put();run=0}};
const go=()=>{if(still){a=g;put();return}if(!run){run=1;last=performance.now();requestAnimationFrame(tick)}};
const set=()=>{const c=B.slice(0,3).filter(b=>b.getAttribute('aria-pressed')==='true').length,me=B[3].getAttribute('aria-pressed')==='true';g=c*.155+(me?.535:0);r.classList.toggle('ok',c===3&&me);const t=!c&&!me?'Что из этого ты проверял в\u00a0этом году?':me&&c===3?'Полный порядок. Можно ехать дальше':me?'Себя проверил. Это уже больше половины':c===3?'Машина как новая. Остался хозяин':'Хорошо. Что ещё?';if(q.textContent!==t)q.textContent=t;go()};
B.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');navigator.vibrate&&navigator.vibrate(12);set()});put();
/* the key is turned: the needle runs to the end and falls back, as in every car */
if(!still)new IntersectionObserver((E,o)=>{if(!E[0].isIntersecting)return;o.disconnect();if(B.some(b=>b.getAttribute('aria-pressed')==='true'))return;g=1;go();setTimeout(set,620)},{threshold:.6}).observe(r.querySelector('svg'))})();
