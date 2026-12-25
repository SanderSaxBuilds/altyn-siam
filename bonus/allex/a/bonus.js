// the lion on the box chooses the box and its shop
(()=>{const g=document.querySelector('.bxg');if(!g)return;const B=[...g.querySelectorAll('[role=radio]')],go=(b,f)=>{B.forEach(x=>{const on=x===b;x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1});g.querySelectorAll('.bxp,.bxy').forEach(x=>x.hidden=x.dataset.k!==b.dataset.k);if(f)b.focus()};
B.forEach((b,i)=>{b.onclick=()=>go(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();go(B[(i+d+B.length)%B.length],1)}}});go(B.find(b=>b.getAttribute('aria-checked')==='true'))})();
