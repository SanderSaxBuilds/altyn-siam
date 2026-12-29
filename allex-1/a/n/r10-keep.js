/* round 10: a film that is on screen keeps running, some phones stop a looped film at its end */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const S=new Set(),io=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?S.add(e.target):S.delete(e.target)));
document.querySelectorAll('.r5-f video,video[data-v8]').forEach(v=>{io.observe(v);const go=()=>{if(S.has(v)&&v.src&&v.paused&&!document.hidden)v.play().catch(()=>{})};['pause','ended'].forEach(n=>v.addEventListener(n,()=>setTimeout(go,60)))})})();
