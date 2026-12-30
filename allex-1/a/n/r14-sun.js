/* round 14, IMPEGRA: the sun rises once, 0 to 6.5 s, then it stays up: the film goes round from 6.5 s to its end */
(()=>{const v=document.querySelector('video[data-sun]');if(!v)return;const up=()=>{v.poster=v.dataset.v8+'-up.webp'};
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return up();
v.loop=false;v.addEventListener('ended',()=>{v.currentTime=+v.dataset.sun;v.play().catch(()=>{})});
/* a phone that refuses to play films gets the risen sun as a picture */
setTimeout(()=>{if(v.src&&v.paused&&!v.currentTime)up()},2500)})();
