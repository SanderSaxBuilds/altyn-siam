// catalog cabinet: search, department, feel and occasion work together. Everything is counted from the page, so more goods need no change here
(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],C=$('#yycab');if(!C)return;
const q=$('#yyq'),B=$$('[data-yd]'),F=$$('[data-yf]'),S=$$('.yysc',C),G=window.GOODS||{},no=$('#yyno'),oa=$('#yyoa');let d='all',f='';
const n=s=>s.toLowerCase().replace(/ё/g,'е').replace(/(^|\s)р(?=\d)/g,'$1p'),pl=(k,a,b,c)=>k+' '+(k%10==1&&k%100!=11?a:k%10>1&&k%10<5&&(k%100<12||k%100>14)?b:c);
const T=new Map($$('[data-k]',C).map(l=>{const g=G[l.dataset.k]||{};return[l,n([g.t,g.s,g.d,g.c,$('.yyt',l).textContent].join(' '))]}));
const go=top=>{const w=n(q.value).trim().split(/\s+/).map(x=>x.length>4?x.slice(0,-1):x);let m=0,all=0;
S.forEach(s=>{let c=0;$$('[data-k]',s).forEach(l=>{const h=w.every(x=>T.get(l).includes(x))&&(!f||l.dataset.f.split(' ').includes(f)),on=h&&(d==='all'||s.dataset.d===d);all+=h;c+=on;l.hidden=!on});s.hidden=!c;m+=c});
B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.yd===d));F.forEach(b=>b.setAttribute('aria-pressed',b.dataset.yf===f));
C.classList.toggle('few',m<7);$('#yyo').textContent=pl(m,'товар','товара','товаров');no.hidden=m>0;
if(!m){$('p',no).textContent=all?'В этом отделе такого нет, а в других есть.':'Такого слова в каталоге нет. Попробуйте название травы или марку, например имбирь или Hong Ya.';oa.hidden=!all;oa.textContent='Показать в других отделах, '+all}
if(top){const y=$('.yyfb').getBoundingClientRect().top-$('.hd').offsetHeight,c=C.getBoundingClientRect().top;if(c<y+$('.hd').offsetHeight)scrollBy({top:c-$('.hd').offsetHeight-$('.yyfb').offsetHeight,behavior:'instant'})}
const o=$('.yydp'),p=$('[aria-pressed=true]',o);if(p&&o.scrollWidth>o.clientWidth)o.scrollLeft=p.offsetLeft-o.offsetLeft-20};
const url=()=>history.replaceState(0,'',d==='all'?location.pathname:'#'+d);
B.forEach(b=>b.onclick=()=>{d=b.dataset.yd;url();go(1)});F.forEach(b=>b.onclick=()=>{f=f===b.dataset.yf?'':b.dataset.yf;go()});q.oninput=()=>go(1);
oa.onclick=()=>{d='all';url();go(1)};$('#yyrs').onclick=()=>{d='all';f='';q.value='';url();go(1)};
const hs=()=>{const h=location.hash.slice(1);if(S.some(s=>s.dataset.d===h)){d=h;go(1)}};addEventListener('hashchange',hs);hs()})();
