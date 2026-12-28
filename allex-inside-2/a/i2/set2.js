/* second set: living grounds asleep off screen, the pair, the order */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(E=>E.forEach(e=>{const t=e.target;if(t.tagName==='VIDEO'){if(!still&&e.isIntersecting){const p=t.play();p&&p.catch(()=>{})}else t.pause()}else t.classList.toggle('asleep',!e.isIntersecting)}),{rootMargin:'80px'});
$$('.y-tl,.rb,.y-sg1,.y-lamp,.y-cnd,.y-shd,.y-dsk,video[data-live]').forEach(e=>io.observe(e));
/* Двойной удар: the first box of the pair */
const p1=$('#p1');if(p1&&$('[data-pf]')){const sync=()=>{const i=p1.getAttribute('aria-selected')==='true',v=i?'i':'f';document.getElementById('main').dataset.first=v;$$('[data-pf]').forEach(e=>e.hidden=e.dataset.pf!==v);$$('[data-pb]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.pb===v));$$('.dcap').forEach(e=>e.src=i?'../a/p/v6_impegra_capsule.webp':'../a/p/forte_capsule_code-420.webp')};
 $$('[data-pb]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.pb==='i'?'#p1':'#p0').click()));
 new MutationObserver(sync).observe(p1,{attributeFilter:['aria-selected']});sync()}
/* Шипастая резина: the order */
const o=$('.ask[data-h]');if(o){const items=$$('[data-cs]'),bar=$('#pbar .pbb a'),go=()=>{const c=items.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.cs.toUpperCase()),n=c.join(', ');
 o.textContent=c.length===6?'Заказать все шесть':n?'Заказать '+n:'Заказать в WhatsApp';bar.href=o.href=o.dataset.h+'?text='+encodeURIComponent(n?'Здравствуйте. Хочу заказать Шипастую резину: '+n+'.':'Здравствуйте. Хочу заказать Шипастую резину.')};
 items.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');go()}));go()}
})();
