(()=>{const R=document.documentElement.dataset.root||'',$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],G=window.GOODS||{},K='altyn-list',W='https://wa.me/77015803827?text=';
let L={};try{L=JSON.parse(localStorage[K]||'{}')}catch(e){}for(const k in L)if(!G[k])delete L[k];
const nm=g=>g.t+', '+g.s,msg=()=>'Здравствуйте. Хочу заказать в ALTYN SIAM.\n'+Object.keys(L).map((k,i)=>`${i+1}. ${nm(G[k])}${G[k].c?', код '+G[k].c:''}, ${L[k]} шт.`).join('\n')+'\nПодскажите, пожалуйста, цену и наличие.';
const im=g=>`<img src="${R}a/goods/${g.i}-s.webp" width="${g.w}" height="${g.h}" alt="" loading="lazy">`;
const nb=t=>t.replace(/[^\s,]+-[^\s,]+/g,m=>m.length<19?`<n-b>${m}</n-b>`:m);const link=(e,t)=>{e.href=W+encodeURIComponent(t)};
function draw(){const a=Object.keys(L),n=a.reduce((s,k)=>s+L[k],0);$$('.cn').forEach(e=>{const t=''+(n||'');if(e.textContent!==t){e.textContent=t;if(t&&draw.r&&e.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)e.animate([{scale:1},{scale:1.45},{scale:1}],{duration:280,easing:'ease-out'})}});draw.r=1;
$$('[data-add]').forEach(b=>{const on=!!L[b.dataset.add];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const x=$('span',b);if(x)x.textContent=on?'В списке':'В список'});
const d=$('#list');if(d){$('.dl',d).innerHTML=a.map(k=>`<li>${im(G[k])}<div><b>${nb(G[k].t)}</b><span>${G[k].s}</span></div><div class="qt"><button data-m="${k}" aria-label="Меньше">-</button><output>${L[k]}</output><button data-p="${k}" aria-label="Больше">+</button></div></li>`).join('')||'<li class="nil">Здесь пока пусто. Нажмите «В список» у товара, и он появится в списке.</li>';const s=$('.b',d);s.hidden=!a.length;link(s,msg())}
const p=$('#prev');if(p&&a.length){p.textContent=msg();const l=$('#prevl');link(l,msg());const x=$('span',l);x.textContent='Отправить мой список'}}
const save=()=>{try{localStorage[K]=JSON.stringify(L)}catch(e){}draw()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.add){if(L[d.add])delete L[d.add];else L[d.add]=1;save()}
if(d.p){L[d.p]++;save()}if(d.m){if(--L[d.m]<1)delete L[d.m];save()}
if(d.open){const g=$('#'+d.open);$$('dialog[open]').forEach(x=>x.close());g.showModal();if(d.open==='find')find('')}
if('close' in d)b.closest('dialog').close();
if(d.f){$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-g]').forEach(x=>x.classList.toggle('off',d.f!=='all'&&!x.dataset.g.includes(d.f)))}
if(b.id==='mg'){const m=$('#mega');m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden)}});
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a'))setTimeout(()=>d.close(),40)}));
const shut=()=>{const m=$('#mega');if(m&&!m.hidden){m.hidden=true;$('#mg').setAttribute('aria-expanded',false);return 1}};
document.addEventListener('click',e=>{if(!e.target.closest('#mega,#mg')||e.target.closest('#mega a'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&shut())$('#mg').focus()});
$$('[role=tablist]').forEach(t=>{const B=$$('[role=tab]',t),go=b=>B.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});B.forEach((b,i)=>{b.onclick=()=>go(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const n=B[(i+d+B.length)%B.length];go(n);n.focus()}}});go(B[0])});
const hit=q=>{const n=s=>s.toLowerCase().replace(/ё/g,'е'),w=n(q).trim().split(/\s+/).map(x=>x.length>4?x.slice(0,-1):x);return Object.keys(G).filter(k=>{const g=G[k],t=n(g.t+' '+g.s+' '+g.d+' '+(g.c||''));return w.every(x=>t.includes(x))})};
const find=q=>{$('.sr').innerHTML=hit(q).slice(0,q.trim()?24:8).map(k=>`<a href="${R}item/${k}.html">${im(G[k])}<div><b>${nb(G[k].t)}</b><span>${G[k].s}</span></div></a>`).join('')||'<p class="nil">Такого слова в каталоге нет. Попробуйте название травы или марку, например имбирь или Hong Ya.</p>'};
const q=$('#q');if(q)q.oninput=()=>find(q.value);
const C=$('#cat');if(C){const cq=$('#cq'),B=$$('[data-c]'),D=$$('.cs',C),tx=n=>n+' '+(n%10==1&&n%100!=11?'товар':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'товара':'товаров');let c='all';
const go=top=>{const h=new Set(hit(cq.value));let n=0;D.forEach(s=>{let m=0;$$('[data-k]',s).forEach(l=>{const on=(c==='all'||s.dataset.d===c)&&h.has(l.dataset.k);l.hidden=!on;m+=on});s.hidden=!m;n+=m});B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));$$('.cf output,.cx output').forEach(o=>o.textContent=tx(n));$('.nof').hidden=n>0;if(top){const y=$('.ct1').offsetHeight;if(scrollY>y)scrollTo({top:y,behavior:'instant'})}};
B.forEach(b=>b.onclick=()=>{c=b.dataset.c;history.replaceState(0,'',c==='all'?location.pathname:'#'+c);const r=b.parentNode;if(r.scrollWidth>r.clientWidth)r.scrollTo({left:b.offsetLeft-(r.clientWidth-b.offsetWidth)/2,behavior:'smooth'});go(1)});cq.oninput=()=>{c='all';go(1)};$('#crs').onclick=()=>{c='all';cq.value='';go(1)};
const s=location.hash.slice(1);if(D.some(x=>x.id===s)){c=s;go();const b=B.find(x=>x.dataset.c===s),r=b.parentNode;r.scrollLeft=b.offsetLeft-(r.clientWidth-b.offsetWidth)/2}}
const ctl=()=>{const n=document.createElement('div'),v='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="';n.className='sn';n.hidden=true;n.innerHTML='<output></output><button class="ar" type="button" aria-label="Назад">'+v+'M12.5 3.5 6 10l6.5 6.5"/></svg></button><button class="ar" type="button" aria-label="Дальше">'+v+'M7.5 3.5 14 10l-6.5 6.5"/></svg></button>';return n};
// department chips: one chip is always cut by the right edge, so the row reads as a row
const cw=$('.cf .w');if(cw){const n=ctl(),x=document.createElement('div'),[a,z]=$$('.ar',n),B=$$('button',cw),M=()=>cw.scrollWidth-cw.clientWidth,P=()=>parseFloat(getComputedStyle(cw).paddingLeft);n.hidden=false;x.className='cx';x.append(n);$('.cf').after(x);$('output',n).textContent=$('output',cw).textContent;
const cut=l=>{const r=l+cw.clientWidth,b=B.find(b=>b.offsetLeft+b.offsetWidth>r-4);return b?[(r-b.offsetLeft)/b.offsetWidth,b.offsetWidth]:[.5,0]};
const fit=l=>{l=Math.max(0,Math.min(l,M()));if(l>M()-5)return M();const [f,w]=cut(l);return f<.18?l+(.24-f)*w:f>.8?l-(f-.7)*w:l};
const up=()=>{const m=M();x.hidden=m<5;a.disabled=cw.scrollLeft<5;z.disabled=cw.scrollLeft>m-5},gap=()=>{cw.style.gap='';if(M()<5)return;for(const g of [26,24,28,22,30,20,18]){cw.style.gap=g+'px';const f=cut(0)[0];if(f>.18&&f<.8)return}cw.style.gap=''};
const to=l=>cw.scrollTo({left:fit(l),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
z.onclick=()=>{const r=cw.scrollLeft+cw.clientWidth,b=B.find(b=>b.offsetLeft+b.offsetWidth>r+2);if(b)to(b.offsetLeft-P())};a.onclick=()=>{const b=B.filter(b=>b.offsetLeft<cw.scrollLeft+P()-2).pop();if(b)to(b.offsetLeft+b.offsetWidth+P()-cw.clientWidth)};
let t=0;cw.addEventListener('scroll',()=>{t=t||requestAnimationFrame(()=>{t=0;up()})},{passive:true});new ResizeObserver(()=>{gap();up()}).observe(cw);document.fonts.ready.then(()=>{gap();up()})}
$$('.sw,.shw').forEach(s=>{const n=ctl();s.after(n);
const [a,z]=$$('.ar',n),it=()=>[...(s.matches('.shw')?$('.shelf',s):s).children].filter(e=>e.offsetWidth);let c=1,t=0;
const up=()=>{const m=s.scrollWidth-s.clientWidth;n.hidden=m<5||getComputedStyle(s).overflowX=='visible';if(n.hidden)return;const b=s.getBoundingClientRect(),L=it(),f=L.map((e,i)=>{const r=e.getBoundingClientRect();return r.left>b.left-6&&r.right<b.right+6?i+1:0}).filter(Boolean);if(f.length){c=f.length;const o=f[0]+(c>1?'-'+f[c-1]:'')+' из '+L.length;if($('output',n).textContent!==o)$('output',n).textContent=o}a.disabled=s.scrollLeft<5;z.disabled=s.scrollLeft>m-5};
const go=d=>{const L=it();s.scrollBy({left:d*c*(L[1].offsetLeft-L[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
a.onclick=()=>go(-1);z.onclick=()=>go(1);s.addEventListener('scroll',()=>{t=t||requestAnimationFrame(()=>{t=0;up()})},{passive:true});new ResizeObserver(up).observe(s);document.addEventListener('click',e=>{if(e.target.closest('[data-f],[role=tab]'))requestAnimationFrame(up)})});
const ph=innerWidth<761;$$('[data-fold]').forEach(d=>{if(ph)d.open=false;else $('summary',d).tabIndex=-1});
// item page on a phone: the bottom bar comes only after the main buttons have gone up out of view
const br=$('.bar'),by=$('.byy');if(br&&by){let t=0;const f=()=>{t=0;br.classList.toggle('off',by.getBoundingClientRect().bottom>$('.hd').offsetHeight)};f();addEventListener('scroll',()=>{t=t||requestAnimationFrame(f)},{passive:true});addEventListener('resize',f)}
draw()})();
