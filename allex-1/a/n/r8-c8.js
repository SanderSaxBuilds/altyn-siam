/* round 8, резина: the silk behind the six follows the last one picked, only one film runs */
(()=>{const s=document.querySelector('.c8');if(!s)return;const V=[...s.querySelectorAll('.c8-v video')],ph=matchMedia('(max-width:740px)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches;let on=0,cur=V[0];
const run=()=>V.forEach(v=>{if(v===cur&&on&&!still){if(!v.src)v.src=v.dataset.c8+(ph?'-m.mp4':'.mp4');const p=v.play();p&&p.catch(()=>{})}else if(v.src)v.pause()});
s.querySelectorAll('.c6-g button').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{const P=b.getAttribute('aria-pressed')==='true'?b:[...s.querySelectorAll('.c6-g [aria-pressed=true]')].pop();const v=P&&V.find(x=>x.dataset.n===P.dataset.n);if(v&&v!==cur){cur.classList.remove('on');cur=v;v.classList.add('on');run()}},0)));
new IntersectionObserver(E=>{on=E[E.length-1].isIntersecting;run()},{rootMargin:'100px 0px'}).observe(s)})();
