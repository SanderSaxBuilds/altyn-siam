/* round 8: films play only while they are on screen, phones take the light file */
(()=>{const ph=matchMedia('(max-width:740px)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('video[data-v8]').forEach(v=>{const b=v.dataset.v8;v.muted=true;if(ph&&b.includes('/r8-'))v.poster=b+'-m.webp';if(still)return;
const go=()=>{const p=v.play();p&&p.catch(()=>addEventListener('touchstart',()=>v.dataset.on&&v.play().catch(()=>{}),{once:true,passive:true}))};
new IntersectionObserver(E=>{const on=E[E.length-1].isIntersecting;v.dataset.on=on?'1':'';if(on){if(!v.src){if(v.dataset.from)v.addEventListener('loadedmetadata',()=>{v.currentTime=+v.dataset.from},{once:true});v.src=b+(ph?'-m.mp4':'.mp4')}go()}else if(v.src)v.pause()},{rootMargin:'120px 0px'}).observe(v)})})();
