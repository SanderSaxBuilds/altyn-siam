'use strict'
const one=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>[...r.querySelectorAll(s)]
const still=matchMedia('(prefers-reduced-motion:reduce)').matches, ROOT=document.body.dataset.r
/* menu */
const menu=one('#mega'), opener=one('[aria-controls="mega"]')
const showMenu=o=>{menu.hidden=!o;opener.setAttribute('aria-expanded',o)}
opener.addEventListener('click',()=>showMenu(menu.hidden))
for(const t of ['click','focusin'])document.addEventListener(t,e=>{if(!e.target.closest('.dd'))showMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){showMenu(false);opener.focus()}})
all('[data-open]').forEach(b=>b.addEventListener('click',()=>{const d=document.getElementById(b.dataset.open);d.showModal();if(d.id==='search'){one('#q').focus();index()}}))
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target.closest('[data-close],a'))return d.close();if(e.target!==d)return;const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}))
/* one note: a plant, or how to take it */
function note(b){one('#plant-title').textContent=b.dataset.title||b.textContent;one('#plant-info').textContent=b.dataset.info;const p=one('#plant-pic');p.hidden=!b.dataset.pic;if(b.dataset.pic)p.src=ROOT+'a/f/'+b.dataset.pic;one('.botany').showModal()}
all('[data-info]').forEach(b=>b.addEventListener('click',()=>note(b)))
/* search uses the index of the whole site */
let asked
function index(){if(window.QI)return look();if(asked)return;asked=1;const s=document.createElement('script');s.src=ROOT+'a/q.js';s.onload=look;document.head.append(s)}
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim()
function look(){const w=norm(one('#q').value).split(' ').filter(Boolean),out=one('#res');out.replaceChildren();if(!window.QI)return index()
 const hit=QI.filter(r=>{const t=norm(r.join(' '));return w.every(x=>t.includes(x))}).slice(0,w.length?14:9)
 for(const [name,,href] of hit){const a=document.createElement('a');a.textContent=name.replace(/Impegra/g,'IMPEGRA');a.href=/^https?:/.test(href)?href:ROOT+href;if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener'}out.append(a)}
 if(!hit.length)out.textContent='Ничего не найдено'}
one('#q').addEventListener('input',look)
/* films load shortly before they are seen, play only on screen */
const small=innerWidth<800&&innerHeight>innerWidth
const play=v=>{if(still||v.closest('[hidden]')||!v.offsetParent)return;if(!v.src){v.src=v.dataset.s+(small?'-m.mp4':'.mp4');v.addEventListener('playing',()=>v.classList.add('on'),{once:true})}const p=v.play();if(p)p.catch(()=>{})}
const films=new IntersectionObserver(E=>E.forEach(e=>{e.target._on=e.isIntersecting;e.isIntersecting?play(e.target):e.target.src&&e.target.pause()}),{rootMargin:'120px 0px'})
all('video[data-s]').forEach(v=>films.observe(v))
const seen=new IntersectionObserver(E=>E.forEach(e=>{e.target.classList.toggle('visible',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('seen')}),{threshold:.12})
all('main section').forEach(s=>seen.observe(s))
/* two halves meet */
const hit=c=>{if(!c||still)return;c.classList.remove('go');void c.offsetWidth;c.classList.add('go')}
all('[data-hit]').forEach(c=>{const o=new IntersectionObserver(E=>{if(E[0].isIntersecting){o.disconnect();hit(c)}},{threshold:.3});o.observe(c)})
const picks=all('.picks button')
picks.forEach(b=>b.addEventListener('click',()=>{document.body.dataset.pair=b.dataset.k;picks.forEach(x=>x.setAttribute('aria-pressed',x===b));hit(one('[data-hit]'));all('video[data-s]').forEach(v=>{if(!v.offsetParent)v.pause();else if(v._on!==false)play(v)})}))
/* six reliefs, one at a time */
const rel=one('.relief')
if(rel){const M=all('.card',rel).map(c=>c.dataset.m),buy=one('.buyone')
 const set=m=>{if(!M.includes(m))return;for(const s of [rel,buy]){s.dataset.m=m;all('.card',s).forEach(c=>c.hidden=c.dataset.m!==m)}one('#cnt').textContent=M.indexOf(m)+1+' из '+M.length}
 const go=d=>set(M[(M.indexOf(rel.dataset.m)+d+M.length)%M.length])
 all('[data-go]',rel).forEach(b=>b.addEventListener('click',()=>go(+b.dataset.go)))
 rel.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)})
 let x0,y0;rel.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});rel.addEventListener('pointerup',e=>{const d=e.clientX-x0;if(Math.abs(d)>44&&Math.abs(d)>Math.abs(e.clientY-y0))go(d<0?1:-1)})
 rel.addEventListener('dragstart',e=>e.preventDefault())
 const byHash=()=>{const h=location.hash.slice(1);if(M.includes(h)){set(h);rel.scrollIntoView({behavior:'instant'})}};byHash();addEventListener('hashchange',byHash)}
/* the ring, closer */
all('.parts button').forEach(b=>b.addEventListener('click',()=>{b.closest('section').dataset.z=b.dataset.z;all('.parts button').forEach(x=>x.setAttribute('aria-pressed',x===b))}))
/* a link straight to "how to take it" opens the note */
const ask=()=>{const b=location.hash==='#kak'&&one('button#kak');if(b){b.scrollIntoView({block:'center',behavior:'instant'});if(!one('dialog[open]'))note(b)}}
ask();addEventListener('hashchange',ask)
