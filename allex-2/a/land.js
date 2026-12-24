// the wind blows only while the grass is on the screen
(()=>{const h=document.querySelector('.lh');if(h)new IntersectionObserver(e=>h.classList.toggle('go',e[0].isIntersecting)).observe(h)})();
