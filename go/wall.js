(()=>{const C=[...document.querySelectorAll('.qw-c')];if(!C.length)return;
/* the category that is on screen is marked in the bar */
const T=[...document.querySelectorAll('.qw-k a')],S=T.map(a=>document.getElementById(a.hash.slice(1)));let w=0;const mark=()=>{w=0;let k=0;S.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});T.forEach((a,i)=>{if(i===k){if(!a.hasAttribute('aria-current')){a.setAttribute('aria-current','true');const n=a.parentElement;n.scrollLeft=a.offsetLeft-(n.clientWidth-a.offsetWidth)/2}}else a.removeAttribute('aria-current')})};
addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(mark)},{passive:true});mark();
const d=document.querySelector('.qw-d');if(!d||!d.showModal)return;const b=d.querySelector('.qw-b'),p=d.querySelector('p'),a=d.querySelector('a'),l=d.querySelector('.dl');
C.forEach(c=>c.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();b.replaceChildren(c.querySelector('svg').cloneNode(true));p.textContent=c.dataset.n;a.href=c.href;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()});
l.addEventListener('click',()=>{const s=b.querySelector('svg'),n=+s.getAttribute('viewBox').split(' ')[2],k=Math.ceil(1200/n),c=document.createElement('canvas');c.width=c.height=n*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#000';x.scale(k,k);x.fill(new Path2D(s.querySelector('path').getAttribute('d')));c.toBlob(f=>{const u=URL.createObjectURL(f),t=document.createElement('a');t.href=u;t.download='ALLEX '+p.textContent.replace(/[^\wа-яё]+/gi,' ').trim()+'.png';t.click();setTimeout(()=>URL.revokeObjectURL(u),5000)})})
})()
