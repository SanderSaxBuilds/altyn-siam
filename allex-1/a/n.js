(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// walls load shortly before they are seen and the light moves only on screen
const near=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');near.unobserve(e.target)}}),{rootMargin:'700px 0px'}),
live=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)));
$$('.n-w').forEach(w=>{if(!w.closest('.n-hw'))near.observe(w);live.observe(w)});
// hero: six products side by side
const tr=$('.n-trk');if(tr){const S=$$('.n-sl',tr),T=$$('.n-tb button'),W=$$('.n-hw .n-w'),h=$('.n-hero');let c=0;
 const set=i=>{c=i;T.forEach((t,j)=>{t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1});W.forEach((w,j)=>{if(Math.abs(j-i)<2)w.classList.add('on');w.classList.toggle('now',j===i)});
  const b=T[i].parentNode;if(b.scrollWidth>b.clientWidth)b.scrollTo({left:T[i].offsetLeft-60,behavior:'smooth'})},
 to=i=>{const s=S[i];tr.scrollTo({left:s.offsetLeft-(tr.clientWidth-s.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 T.forEach((t,i)=>{t.onclick=()=>to(i);t.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=(i+d+S.length)%S.length;to(n);T[n].focus()}}});
 let q=0;tr.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;const m=tr.scrollLeft+tr.clientWidth/2;let b=0,d=1e9;S.forEach((s,i)=>{const x=Math.abs(s.offsetLeft+s.offsetWidth/2-m);if(x<d)d=x,b=i});if(b!==c)set(b)})},{passive:true});
 const mid=()=>{if(innerWidth>640){h.style.removeProperty('--sy');return}const p=$('.pk',S[0]).getBoundingClientRect(),r=h.getBoundingClientRect();h.style.setProperty('--sy',p.top-r.top+p.height/2-innerWidth*.481+'px')};
 mid();addEventListener('resize',mid);document.fonts&&document.fonts.ready.then(mid);
 // mouse drag
 let x0=null,l0;tr.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){x0=e.clientX;l0=tr.scrollLeft}});
 addEventListener('pointermove',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>4){tr.style.scrollSnapType='none';tr.scrollLeft=l0-(e.clientX-x0);tr.dataset.d=1}});
 addEventListener('pointerup',()=>{if(x0!==null){x0=null;if(tr.dataset.d){to(c);setTimeout(()=>{tr.style.scrollSnapType='';delete tr.dataset.d},420)}}});
 tr.addEventListener('click',e=>{if(tr.dataset.d)e.preventDefault()},true);tr.addEventListener('dragstart',e=>e.preventDefault());set(0)}
// sheets
$$('.n-mk').forEach(m=>{const B=$$('.n-fan button',m),L=$$('li button',m),D=$$('[data-doc]',m);let f=0;
 const front=i=>{f=i;B.forEach((b,j)=>b.dataset.p=(j-i+B.length)%B.length);L.forEach((l,j)=>l.setAttribute('aria-pressed',j===i))};
 B.forEach((b,i)=>b.onclick=()=>i===f&&matchMedia('(hover:hover)').matches?D[i].click():front(i));L.forEach((l,i)=>l.onclick=()=>front(i));$('.n-op',m).onclick=()=>D[f].click();front(0)});
// threads on the cream sections move with the page and rest when it rests
const C=$$('.n-ln');if(C.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let t,r=0;const seen=new Set,o=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?seen.add(e.target):(seen.delete(e.target),e.target.classList.remove('go'))));C.forEach(c=>o.observe(c));
 addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(()=>{r=0;const v=(scrollY*.035%26).toFixed(2)+'px';seen.forEach(c=>{c.style.setProperty('--lx',v);c.classList.add('go')});clearTimeout(t);t=setTimeout(()=>C.forEach(c=>c.classList.remove('go')),500)})},{passive:true})}
// one switch for every page: [data-sw] holds buttons and [data-sp] panels
$$('[data-sw]').forEach(s=>{const b=$$('[data-sb]',s),p=$$('[data-sp]',s),go=v=>{s.dataset.v=v;b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.sb===v));p.forEach(x=>x.hidden=!x.dataset.sp.split(' ').includes(v))};b.forEach(x=>x.addEventListener('click',()=>go(x.dataset.sb)));if(s.dataset.v!==undefined)go(s.dataset.v)});
// a shelf you can flick through: arrows of the address (#x7) and a sideways swipe pick the box
$$('[data-hash]').forEach(s=>{const b=$$('[data-sb]',s),pick=()=>{const v=location.hash.slice(1),x=b.find(y=>y.dataset.sb===v);if(x)x.click();return x};if(pick())scrollTo(0,0);addEventListener('hashchange',()=>{if(pick())s.scrollIntoView()});
const st=$('.r-st',s);let X=0,Y=0;st&&st.addEventListener('touchstart',e=>{X=e.touches[0].clientX;Y=e.touches[0].clientY},{passive:true});st&&st.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-X,dy=e.changedTouches[0].clientY-Y;if(Math.abs(dx)<44||Math.abs(dy)>Math.abs(dx))return;const i=b.findIndex(y=>y.dataset.sb===s.dataset.v);b[(i+(dx<0?1:-1)+b.length)%b.length].click()},{passive:true})});
// the pair chosen in the fire picks its day below, and the other way round
{const a=$('#p0'),c=$('#p1'),d=$('[data-pair]');if(a&&c&&d){const f=$('[data-sb=f]',d),g=$('[data-sb=i]',d);let q=0;const link=(x,y)=>x.addEventListener('click',()=>{if(q)return;q=1;y.click();q=0});link(a,f);link(c,g);link(f,a);link(g,c)}}
{const b=$('.k-r');b&&b.addEventListener('click',()=>{const h=b.closest('.k-h');h.classList.remove('go');void h.offsetWidth;h.classList.add('go')})}

/* sideways and hidden pictures of a section load as soon as the section is near */
const nearS=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){nearS.unobserve(e.target);e.target.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')}}),{rootMargin:'500px 0px'});
const arm=()=>document.querySelectorAll('main section').forEach(x=>nearS.observe(x));
document.readyState==='complete'?arm():addEventListener('load',arm);
})();
