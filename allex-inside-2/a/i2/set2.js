/* second set: his and her relief, the order, the days of a pair */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* Двойной удар: the first box of the pair and the days */
const p1=$('#p1');if(p1&&$('[data-pf]')){const sync=()=>{const i=p1.getAttribute('aria-selected')==='true',v=i?'i':'f';document.getElementById('main').dataset.first=v;$$('[data-pf]').forEach(e=>e.hidden=e.dataset.pf!==v);$$('[data-pb]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.pb===v));$$('.dcap').forEach(e=>e.src=i?'../a/p/v6_impegra_capsule.webp':'../a/p/forte_capsule_code-420.webp')};
 $$('[data-pb]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.pb==='i'?'#p1':'#p0').click()));
 new MutationObserver(sync).observe(p1,{attributeFilter:['aria-selected']});sync();
 const s=$('[data-count]'),cp=$$('.cps .dcap',s),tb=$$('.tbs img',s);let d=1,per=2;
 const w=(n,a,b,c)=>n+' '+(n%10===1&&n!==11?a:n%10>1&&n%10<5&&(n<10||n>20)?b:c);
 const show=()=>{const c=Math.min(10,d*2),t=Math.min(30,d*3*per),lc=10-c,lt=30-t;cp.forEach((e,i)=>e.classList.toggle('gone',i<c));tb.forEach((e,i)=>e.classList.toggle('gone',i<t));
  $$('[data-d]',s).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===d));$$('[data-per]',s).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.per===per));
  const rest=`К вечеру останется ${w(lc,'капсула','капсулы','капсул')} и ${w(lt,'таблетка','таблетки','таблеток')}.`;
  $('.say',s).textContent=per===2?(d<5?rest:'Обе упаковки закончились в один вечер. Трёх таких пар хватит на пятнадцать дней.'):d<4?rest:d===4?'Утром ушли последние три таблетки, пора открывать новую упаковку Prostate Complex.':'Капсулы закончились. Таблеток по три за раз хватило на три дня и одно утро.'};
 $$('[data-d]',s).forEach(b=>b.addEventListener('click',()=>{d=+b.dataset.d;show()}));$$('[data-per]',s).forEach(b=>b.addEventListener('click',()=>{per=+b.dataset.per;show()}));show()}
/* Шипастая резина: pair and order */
const o=$('.ask[data-h]');if(o){const items=$$('[data-cs]'),pair=$('[data-pair-order]'),bar=$('#pbar .pbb a'),url=t=>o.dataset.h+'?text='+encodeURIComponent(t);
 const sides=()=>[...new Set($$('[data-cmp] .side').map(s=>s.dataset.c))];
 const basket=c=>{const n=c.join(', ').toUpperCase();items.forEach(b=>b.setAttribute('aria-pressed',c.includes(b.dataset.cs)));o.textContent=c.length===6?'Заказать все шесть':n?'Заказать '+n:'Спросить в WhatsApp';o.href=url(n?'Здравствуйте. Хочу заказать Шипастую резину: '+n+'.':'Здравствуйте. Помогите выбрать Шипастую резину.')};
 $$('[data-single]').forEach(a=>a.href=url('Здравствуйте. Хочу заказать Шипастую резину: '+a.dataset.single.toUpperCase()+'.'));
 document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;if(b.dataset.c)pair.textContent='Выбрать '+sides().map(c=>c.toUpperCase()).join(' и ');if(b===pair)basket(sides());if(b.dataset.cs)basket(items.filter(i=>(i.getAttribute('aria-pressed')==='true')!==(i===b)).map(i=>i.dataset.cs));if(b===pair||b.dataset.cs)bar.href=o.href});
 basket(items.map(b=>b.dataset.cs))}
})();
