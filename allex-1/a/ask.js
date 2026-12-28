// questions page: one press on a question brings its cloth with the answer. docs.js goes before it (ALXF search, ALXS sheet viewer)
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)'),wide=matchMedia('(min-width:1024px)'),H=document.documentElement;
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const A=$$('.aqa'),box=$('#aql'),q=$('#aq'),all=$('#aqo'),res=$('#aqr');let cur=$('.aqa.on'),over=false,back=null;document.body.classList.add('jq');
const id=()=>decodeURIComponent(location.hash.slice(1)),art=k=>A.find(a=>a.id===k),links=()=>$$('a[href^="#v-"]',box);
const sign=()=>links().forEach(a=>{const o=(wide.matches||over)&&a.hash==='#'+cur.id;a.classList.toggle('on',o);o?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
let topic=()=>{},hits=[];
// while a search is on, earlier and later walk through what was found
function near(){const L=hits.length>1&&hits.some(h=>h.a===cur)?hits.map(h=>h.a):A,i=L.indexOf(cur);$$('.aqf a',cur).forEach((a,j)=>{const n=L[(i+(j?1:-1)+L.length)%L.length];a.setAttribute('href','#'+n.id);$('b',a).textContent=$('h2',n).textContent})}
function show(n,an){if(n&&n!==cur){$$('.aqa.was').forEach(x=>x.classList.remove('was'));$$('.aqa.in').forEach(x=>x.classList.remove('in'));cur.classList.remove('on');
  if(an&&wide.matches&&!calm.matches){const p=cur;p.classList.add('was');n.classList.add('in');n.addEventListener('animationend',e=>{if(e.target===n)p.classList.remove('was')},{once:false});clearTimeout(show.t);show.t=setTimeout(()=>{p.classList.remove('was');n.classList.remove('in')},1100)}
  n.classList.add('on');n.scrollTop=0;cur=n;near();const c=$('[data-w]',n);setTimeout(()=>c&&c.hit&&c.hit(),90)}sign();if(wide.matches)topic(cur.id.split('-')[1])}
// phone and tablet: the answer comes over the list, back returns to the same place
const rest=()=>[box,$('.top'),$('.dend'),$('footer')].filter(Boolean);
function lift(){if(over)return;over=true;clearTimeout(lift.t);H.classList.add('aqv0');void $('#aqs').offsetWidth;H.classList.add('aqv1');rest().forEach(x=>x.inert=true);$('.aqz',cur).focus({preventScroll:true})}
function drop(){if(!over)return;over=false;H.classList.remove('aqv1');rest().forEach(x=>x.inert=false);clearTimeout(lift.t);lift.t=setTimeout(()=>{if(!over)H.classList.remove('aqv0')},calm.matches?0:350);sign();const a=links().find(a=>a.hash==='#'+cur.id&&a.offsetWidth);(a||q).focus({preventScroll:true});if(a){const r=a.getBoundingClientRect();if(r.top<190||r.bottom>innerHeight-10)a.scrollIntoView({block:'center'})}}
function close(){if(history.state&&history.state.aq)history.back();else{history.replaceState(null,'',location.pathname+location.search);drop()}}
function go(n){if(!n)return;if(wide.matches){show(n,1);history.replaceState(history.state,'','#'+n.id);const a=links().find(a=>a.hash==='#'+n.id&&a.offsetWidth);if(a&&(a.getBoundingClientRect().top<230||a.getBoundingClientRect().bottom>innerHeight-10)){const g=a.closest('.aqg1'),t=g&&a.getBoundingClientRect().bottom-g.getBoundingClientRect().top<innerHeight-300?g:a;t.scrollIntoView({block:t===a?'nearest':'start',behavior:calm.matches?'auto':'smooth'})}return}
  show(n);if(over){history.replaceState(history.state,'','#'+n.id);$('.aqz',n).focus({preventScroll:true})}else{history.pushState({aq:n.id},'','#'+n.id);lift()}}
document.addEventListener('click',e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey)return;const a=e.target.closest('a[href^="#v-"]');if(a){e.preventDefault();go(art(a.hash.slice(1)));return}if(e.target.closest('.aqz'))close()});
addEventListener('popstate',()=>{const n=art(id());if(n){show(n);if(!wide.matches)lift()}else if(!(window.ALXS&&ALXS.byKey[id()]))drop()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&over&&!$('dialog[open]'))close()});
wide.addEventListener('change',()=>{if(wide.matches&&over){over=false;H.classList.remove('aqv0','aqv1');rest().forEach(x=>x.inert=false)}sign()});
// a topic brings its first question along on a wide screen
$$('#aqn a').forEach(a=>a.addEventListener('click',()=>{if(q.value){q.value='';find()}if(wide.matches)show($('.aqa[id^="v-'+a.hash.slice(1)+'-"]'),1)}));
{const L=$$('#aqn a'),nv=$('#aqn'),on=k=>L.forEach(a=>{const o=a.hash==='#'+k;if(o&&!a.classList.contains('on')&&nv.scrollWidth>nv.clientWidth){const p=[...nv.children].filter(x=>x.offsetWidth),S=p.map(x=>x.offsetLeft-nv.offsetLeft-parseFloat(getComputedStyle(nv).paddingLeft)),i=p.indexOf(a),w=nv.scrollWidth-nv.clientWidth;nv.scrollTo({left:i===p.length-1?w:Math.max(0,...S.filter(x=>x<=Math.min(S[Math.max(0,i-1)],w+1))),behavior:calm.matches?'auto':'smooth'})}a.classList.toggle('on',o)});topic=on;const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting&&!wide.matches)on(e.target.id)}),{rootMargin:'-42% 0px -56% 0px'});nv.addEventListener('scroll',()=>nv.classList.toggle('sc',nv.scrollLeft>6),{passive:true});$$('.aqg1').forEach(s=>o.observe(s))}
// search: people's words, one typo, the wrong keyboard. The first answer opens by itself on a wide screen
const F=window.ALXF,S=window.ALXS,IDX=A.map(a=>({a,f:[[$('h2',a).textContent,5],[a.dataset.o,3.5],[a.dataset.k,3.5],[$('.aqm',a).textContent,1]]})),
 DOC=S?Object.keys(S.data).map(k=>{const d=S.data[k];return{k,c:d.n+' '+d.x,f:[[d.t,5],[d.s,3],[d.w,3.5],[d.n+' '+d.d,2]]}}):[],
 PRO=[['forte','форте forte сила императора жёлтая'],['impegra','импегра impegra'],['prostate-complex','простата простейт prostate complex комплекс']].map(([k,w])=>({k,f:[[w,5]]}));let tm;
function find(){const v=q.value.trim();$('#aqx').hidden=!v;all.hidden=!!v;res.hidden=!v;$('#aqn').classList.toggle('mute',!!v);res.textContent='';if(!v){hits=[];near();sign();return}
 hits=F.rank(IDX,v).slice(0,8);const d=F.rank(DOC,v).slice(0,4),p=F.rank(PRO,v);
 if(hits.length){const u=el('ul');hits.forEach(h=>{const s=links().find(a=>a.hash==='#'+h.a.id).cloneNode(true),l=el('li');F.mark($('span',s),$('span',s).textContent,v);l.append(s);u.append(l)});res.append(u);clearTimeout(tm);if(wide.matches)tm=setTimeout(()=>hits.length&&show(hits[0].a,1),160)}
 else{const b=el('div','aqe'),w=el('a','bt dk','Спросить в WhatsApp');w.href=$('.dend a').href.split('?')[0]+'?text='+encodeURIComponent('Здравствуйте. Вопрос с сайта: '+v);w.target='_blank';w.rel='noopener';b.append(el('h2','','Такого ответа пока нет'),el('p','',d.length||p.length?'Посмотри ниже или спроси нас, ответим лично.':'Спроси нас, ответим лично.'),w);res.append(b)}
 if(p.length){res.append(el('h2','',p.length>1?'Формулы':'Формула'));p.forEach(x=>res.append($(`template[data-pk="${x.k}"]`).content.cloneNode(true)))}
 if(d.length){const cr=/^Свидетельство\s+на\s+/,two=d.filter(x=>cr.test(S.data[x.k].t)),put=(h,L,cut)=>{if(!L.length)return;res.append(el('h2','',h));const g=el('div','aqd');g.style.setProperty('--n',Math.max(3,L.length));L.forEach(x=>{const D=S.data[x.k],f=D.f[0],c=el('div'),b=el('button','sh'),i=new Image(f[0],f[1]);b.type='button';b.dataset.sheet=x.k;b.dataset.n=1;b.setAttribute('aria-label','Открыть, '+D.t);i.alt='';i.src=`a/dp/${x.k}-1-${f[2][0]}.webp`;b.append(i);c.append(b,cut?D.t.replace(cr,''):D.t);g.append(c)});res.append(g)};
  if(two.length>1){put('Свидетельства',two,1);put(d.length-two.length>1?'Ещё документы':'Ещё документ',d.filter(x=>!two.includes(x)))}else put('Документы',d)}
 near();sign()}
q.addEventListener('input',find);$('#aqx').addEventListener('click',()=>{q.value='';find();q.focus()});
q.addEventListener('focus',()=>{if(!wide.matches&&box.getBoundingClientRect().top>-40){const y=$('.aqs1').getBoundingClientRect().top-$('.top').offsetHeight;if(y>4)scrollBy({top:y,behavior:calm.matches?'auto':'smooth'})}});
q.addEventListener('keydown',e=>{const L=links().filter(a=>a.offsetWidth);if(e.key==='Enter'){e.preventDefault();clearTimeout(tm);const a=hits.length?hits.find(h=>wide.matches&&h.a===cur)||hits[0]:null;if(a){go(a.a);if(!wide.matches)q.blur();else cur.focus({preventScroll:true})}}
 if((e.key==='ArrowDown'||e.key==='ArrowUp')&&wide.matches&&L.length){e.preventDefault();clearTimeout(tm);const i=L.findIndex(a=>a.hash==='#'+cur.id),n=L[(i+(e.key==='ArrowDown'?1:-1)+L.length)%L.length];go(art(n.hash.slice(1)));q.focus({preventScroll:true})}
 if(e.key==='Escape'&&q.value){q.value='';find()}});
// arriving with a link to one question or to a topic
{const k=id(),n=art(k);if(n){show(n);if(!wide.matches)lift();else{H.style.scrollBehavior='auto';scrollTo(0,0);const a=links().find(a=>a.hash==='#'+k);requestAnimationFrame(()=>{if(a.getBoundingClientRect().bottom>innerHeight-10)a.scrollIntoView({block:'center'});H.style.scrollBehavior=''})}}
 else if(k&&wide.matches){const f=$('.aqa[id^="v-'+CSS.escape(k)+'-"]');if(f)show(f)}sign();if(wide.matches)topic(cur.id.split('-')[1])}})();
