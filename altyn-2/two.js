// Second site: the header knows when the large logo has gone up, the first screen rests when nobody sees it.
(()=>{const N=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.add('near');N.unobserve(e.target)}}),{rootMargin:'900px 0px'});document.querySelectorAll('.g-pond,.g-bro,.g-pet').forEach(e=>N.observe(e))})();
(()=>{const B=document.body,H=document.querySelector('.hd'),z=document.querySelector('.zh'),lk=z&&z.querySelector('.lk');
if(!lk)return;let t=0;const f=()=>{t=0;B.classList.toggle('scr',scrollY>6);B.classList.toggle('past',lk.getBoundingClientRect().bottom<H.offsetHeight+6)};
f();addEventListener('scroll',()=>{t=t||requestAnimationFrame(f)},{passive:true});
new IntersectionObserver(L=>L.forEach(e=>z.classList.toggle('rest',!e.isIntersecting))).observe(z)})();
