/* ALLEX round 3, 28.12.2026: light runs through the engraved vessels, the rubber moves, everything sleeps off screen */
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=(s,r=document)=>[...r.querySelectorAll(s)],me=document.currentScript&&document.currentScript.src||'',A=me.replace(/[^/]*$/,'')||'a/n/';
/* the rubber under the boxes */
$$('.sp-v video,.bg-v video,.tv video').forEach(v=>{if(still)return;const io=new IntersectionObserver(E=>{if(E[0].isIntersecting){if(!v.src)v.src=v.dataset.s+(innerWidth<740?'-m.mp4':'.mp4');const p=v.play();if(p)p.catch(()=>{})}else if(v.src)v.pause()});io.observe(v)});
})();
