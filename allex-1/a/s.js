(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.body.dataset.r;
// dialogs
const show=d=>{$$('dialog[open]').forEach(x=>x!==d&&x.close());d.showModal();document.documentElement.style.overflow='hidden'};
$$('dialog').forEach(d=>{d.addEventListener('close',()=>{document.documentElement.style.overflow='';if(d.id==='vid')$('#vbox').textContent=''});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})});
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{show($('#'+b.dataset.open));if(b.dataset.open==='search')find()}));
// formulas panel
const nb=$('.nb'),mg=$('#mega'),tog=o=>{nb.setAttribute('aria-expanded',o);mg.hidden=!o};nb.addEventListener('click',()=>tog(mg.hidden));
document.addEventListener('click',e=>{if(!mg.hidden&&!e.target.closest('.dd'))tog(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mg.hidden){tog(false);nb.focus()}});
// search, index is loaded on the first open
const q=$('#q'),res=$('#res');let ld;const nz=s=>s.toLowerCase().replace(/ё/g,'е');const ws=v=>nz(v.trim()).split(/\s+/).filter(Boolean).map(w=>w.length>4?w.slice(0,-1):w);
function draw(){const w=ws(q.value);res.textContent='';let L=window.QI||[];
 if(!w.length)L=L.filter(x=>x[3]==='Формула'||x[3]==='Раздел');else L=L.map(x=>{const a=nz(x[0]),b=nz(x[1]+' '+x[3]);let s=0;for(const t of w){if(a.includes(t))s+=a.startsWith(t)?4:3;else if(b.includes(t))s+=1;else return 0}return[s,x]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).slice(0,12);
 if(!L.length){const p=document.createElement('p');p.textContent='Ничего не нашлось. Попробуй короче, например «состав» или «доставка».';res.append(p)}
 L.forEach(x=>{const a=document.createElement('a'),e=(t,s)=>{const n=document.createElement(t);n.textContent=s;a.append(n)};a.href=/^http/.test(x[2])?x[2]:R+x[2];if(/^http/.test(x[2])){a.target='_blank';a.rel='noopener'}e('b',x[0]);e('small',x[3]);e('span',x[1]);res.append(a)})}
function find(){q.focus();if(ld)return draw();ld=document.createElement('script');ld.src=R+'a/q.js';ld.onload=draw;document.head.append(ld)}q.addEventListener('input',draw);
res.addEventListener('click',e=>{if(e.target.closest('a'))$('#search').close()});
// double impact: the two boxes fly in, clash, throw sparks and settle against each other
const still=matchMedia('(prefers-reduced-motion:reduce)');
function bang(st){if(!st||still.matches||!st.animate)return;const L=$$('.d1 img',st).find(x=>x.offsetWidth),Q=$('.d2 img',st);if(!L||!Q)return;
 (st._a||[]).forEach(a=>a.cancel());const W=Math.min(620,st.clientWidth*.62),D=1150,k=.36,go=(el,s)=>el.animate([{transform:`translate(${s*W}px,34px) rotate(${s*46}deg) scale(.86)`,opacity:0,easing:'cubic-bezier(.55,0,.9,.5)'},{opacity:1,offset:.1},{transform:'translate(0,0) rotate(0) scale(1.03)',offset:k,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:`translate(${s*46}px,-6px) rotate(${s*7}deg) scale(1)`,offset:.58,easing:'cubic-bezier(.5,0,.6,1)'},{transform:`translate(${-s*3}px,0) rotate(${-s}deg)`,offset:.84,easing:'ease-out'},{transform:'none'}],{duration:D,fill:'backwards'});
 const x=$('.dx',st),a=[go(L,-1),go(Q,1),st.animate([0,1,2,3,4,5,6].map(i=>({translate:i&&i<6?`${(i%2?-1:1)*(12-i*2)}px ${(i%2?1:-1)*(7-i)}px`:'0 0'})),{duration:300,delay:D*k}),x.animate([{scale:1},{scale:1.09,offset:.25,easing:'ease-out'},{scale:1}],{duration:620,delay:D*k})];st._a=a;
 clearTimeout(st._t);st._t=setTimeout(()=>{st.closest('[data-w]')?.hit?.();spark(st,Q)},D*k)}
function spark(st,Q){let c=$('.spk',st);if(!c){c=document.createElement('canvas');c.className='spk';st.append(c)}const r=c.getBoundingClientRect(),p=Q.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=r.width*d;c.height=r.height*d;const g=c.getContext('2d'),X=p.left-r.left+4,Y=p.top-r.top+p.height*.1,S=[];
 for(let i=0;i<110;i++){const a=Math.random()*6.283,v=(.25+Math.random()**2*1.5)*620;S.push([X,Y,Math.cos(a)*v,Math.sin(a)*v-160,.35+Math.random()*.75,1+Math.random()*1.8])}
 let t=0,l=performance.now();const id=st._s=(st._s||0)+1;
 const f=n=>{if(st._s!==id)return;const e=Math.max(0,Math.min(.04,(n-l)/1000));l=n;t+=e;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,r.width,r.height);g.globalCompositeOperation='lighter';
  if(t<.22){const q=1-t/.22,R=60+t*900,h=g.createRadialGradient(X,Y,0,X,Y,R);h.addColorStop(0,`rgba(255,244,214,${.95*q})`);h.addColorStop(.25,`rgba(227,188,108,${.5*q})`);h.addColorStop(1,'rgba(227,188,108,0)');g.fillStyle=h;g.fillRect(X-R,Y-R,R*2,R*2)}
  g.lineCap='round';let on=t<.25;for(const s of S){const q=1-t/s[4];if(q<=0)continue;on=true;s[3]+=900*e;s[2]*=1-1.6*e;s[0]+=s[2]*e;s[1]+=s[3]*e;g.strokeStyle=`rgba(255,${190+50*q|0},${90+130*q|0},${q})`;g.lineWidth=s[5];g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[0]-s[2]*.022,s[1]-s[3]*.022);g.stroke()}
  if(on)requestAnimationFrame(f);else g.clearRect(0,0,r.width,r.height)};requestAnimationFrame(f)}
{const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);bang(e.target)}}),{threshold:.55});$$('.ds,.ppk').forEach(x=>o.observe(x))}
// tabs with arrow keys
const tabs=(l,fn)=>{if(!l)return;const b=$$('[role=tab]',l),go=i=>{b.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1});fn(i,b[i])};b.forEach((x,i)=>{x.addEventListener('click',()=>go(i));x.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(i+d+b.length)%b.length;go(n);b[n].focus()}})});go(0)};
tabs($('.gl'),(i,b)=>{const k=b.dataset.k.split(' ');$$('.gk').forEach(a=>{const o=k.includes(a.dataset.k);a.hidden=!o;if(o)$('img',a).loading='eager'});$('.tk').classList.toggle('two',k.length>1);$$('.gt').forEach(t=>t.hidden=+t.dataset.i!==i)});
const sg=$('.sg'),und=i=>{const b=sg&&$$('button',sg)[i];if(b){sg.style.setProperty('--x',b.offsetLeft+'px');sg.style.setProperty('--w',b.offsetWidth+'px')}};let sgi=0;und(0);document.fonts?.ready.then(()=>und(sgi));addEventListener('resize',()=>und(sgi));
tabs(sg,i=>{sgi=i;und(i);$$('.pk1').forEach((a,j)=>a.hidden=j!==i);$$('.pt').forEach(t=>t.hidden=+t.dataset.i!==i);bang($('.ds'))});
tabs($('.cd2'),i=>$$('#cdt p').forEach((p,j)=>p.hidden=j!==i));
// documents
const nb1=t=>t.replace(/ (о|и|на|к|с|в) /g,' $1\u00a0');
$$('[data-doc]').forEach(b=>b.addEventListener('click',()=>{const d=JSON.parse(b.dataset.doc),im=$('#dvimg');im.src=d.i;im.width=d.w;im.height=d.h;im.alt=d.t+', первая страница';$('#dvh').textContent=nb1(d.t);$('#dvs').textContent=d.s+'. '+d.x;const l=$('#dvl');l.textContent='';[['Номер',d.n],['Дата',d.d],['Кто выдал',d.o],['Объём',d.p+', '+d.m]].forEach(([a,c])=>{if(!c)return;const w=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=c;w.append(t,v);l.append(w)});$('#dva').href=d.u;show($('#docv'))}));
// video only on press
$$('[data-yt]').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0&playsinline=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=b.getAttribute('aria-label');$('#vid').classList.toggle('up',!!b.dataset.v);$('#vbox').append(f);show($('#vid'))}));
// gallery
const gs=$('.gs');if(gs){const fs=$$('figure',gs),th=$$('.gth button');let c=0;const go=i=>{i=(i+fs.length)%fs.length;gs.scrollTo({left:fs[i].offsetLeft-gs.offsetLeft-parseFloat(getComputedStyle(gs).paddingLeft),behavior:'smooth'});set(i)},set=i=>{c=i;th.forEach((t,j)=>t.setAttribute('aria-current',j===i))};th.forEach((t,i)=>t.addEventListener('click',()=>go(i)));$$('[data-g]').forEach(b=>b.addEventListener('click',()=>go(c+ +b.dataset.g)));
 let tm;gs.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(gs.scrollLeft+gs.clientWidth>=gs.scrollWidth-4)return set(Math.max(c,fs.length-1));let b=0,m=1e9;fs.forEach((f,i)=>{const d=Math.abs(f.getBoundingClientRect().left-gs.getBoundingClientRect().left-parseFloat(getComputedStyle(gs).paddingLeft));if(d<m){m=d;b=i}});set(b)},160)},{passive:true});gs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(c+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(c-1)}})}
// a sideways row with two arrows
$$('[data-rows]').forEach(rw=>{const h=$('.rw',rw.closest('section')),bs=$$('[data-row]',h),ct=$('.rc',h),it=[...rw.children],st=()=>{const b=rw.getBoundingClientRect(),v=it.map((x,i)=>{const r=x.getBoundingClientRect();return r.left>b.left-r.width*.2&&r.right<b.right+r.width*.2?i+1:0}).filter(Boolean),a=v[0]||1,z=v[v.length-1]||1;bs[0].disabled=rw.scrollLeft<4;bs[1].disabled=rw.scrollLeft+rw.clientWidth>rw.scrollWidth-4;ct.textContent=(a===z?a:a+'-'+z)+' из '+it.length};bs.forEach(b=>b.addEventListener('click',()=>rw.scrollBy({left:+b.dataset.row*(it[1].offsetLeft-it[0].offsetLeft),behavior:'smooth'})));rw.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st()});
// sideways menus, a fade while there is more to the right, and the chosen item is brought into view
$$('.pb-bar nav,.tfr,.vn').forEach(n=>{const f=()=>n.classList.toggle('mo',n.scrollLeft+n.clientWidth<n.scrollWidth-6);n.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);document.fonts.ready.then(f);f()});
const mid=(n,a)=>{if(n.scrollWidth>n.clientWidth)n.scrollTo({left:n.scrollLeft+a.getBoundingClientRect().left-n.getBoundingClientRect().left-(n.clientWidth-a.offsetWidth)/2,behavior:'smooth'})};
const spy=(n,at)=>{const L=$$('a',n),T=L.map(a=>$(a.hash));let c=-2,k=0;const u=()=>{k=0;let i=0,m=-1e9;T.forEach((t,j)=>{if(!t||!t.offsetHeight)return;const y=t.getBoundingClientRect().top;if(y<innerHeight*at&&y>m){m=y;i=j}});if(i===c)return;c=i;L.forEach((a,j)=>{a.classList.toggle('on',j===i);j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});mid(n,L[i])},q=()=>k||(k=requestAnimationFrame(u));addEventListener('scroll',q,{passive:true});addEventListener('resize',q);u()};
// views of a pack on a stage
tabs($('.vwb'),i=>$$('.vwi').forEach((v,j)=>{v.hidden=j!==i;if(j===i)$('img',v).loading='eager'}));
// the shop bar at the bottom comes only after the buttons of the opening have gone, and leaves at the last shop block
const mb=$('.mbar'),tp=$('.tbs');if(mb&&tp){let a=true,z=false;const u=()=>mb.classList.toggle('on',!a&&!z);new IntersectionObserver(e=>{const r=e[e.length-1];a=r.isIntersecting;u()},{rootMargin:'0px 0px 99999px 0px'}).observe(tp);new IntersectionObserver(e=>{z=e[e.length-1].isIntersecting;u()}).observe($('.pend .bs'))}
// document filters by group and formula, a link to one sheet opens it
const F=$$('[data-fg],[data-fp]');if(F.length){let g='',p='';const T=$$('.tg'),run=()=>{let n=0;T.forEach(s=>{let k=0;$$('.ti',s).forEach(t=>{const o=(!g||s.id===g)&&(!p||t.dataset.p.split(' ').includes(p));t.hidden=!o;k+=o});s.hidden=!k;s.classList.toggle('one',!!p);n+=k});$('#tcnt').textContent='Показано '+n+' из '+$$('.ti').length;$('#tnone').hidden=n>0;F.forEach(b=>b.setAttribute('aria-pressed',b.dataset.fg!==undefined?b.dataset.fg===g:b.dataset.fp===p))};
F.forEach(b=>b.addEventListener('click',()=>{b.dataset.fg!==undefined?g=b.dataset.fg:p=b.dataset.fp;run();mid(b.parentElement,b)}));$('#trs').addEventListener('click',()=>{g=p='';run();F[0].focus()});
const go=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));if(t&&t.classList.contains('ti')){g=p='';run();t.scrollIntoView({block:'center'});$('[data-doc]',t).click()}};go();addEventListener('hashchange',go)}
// questions search
const fq=$('#fq');if(fq){const all=$$('.vq details'),was=all.map(d=>d.open),N=all.length,pl=n=>n+(n%10===1&&n%100!==11?' ответ':n%10>1&&n%10<5&&(n%100<10||n%100>20)?' ответа':' ответов');fq.addEventListener('input',()=>{const w=ws(fq.value);let n=0;all.forEach((d,i)=>{const t=nz(d.textContent),o=w.every(x=>t.includes(x));d.hidden=!o;n+=o;d.open=w.length?o&&n<4:was[i]});$$('.vq').forEach(s=>s.hidden=!$$('details:not([hidden])',s).length);$('#fno').hidden=n>0;$('#fcnt').textContent=pl(w.length?n:N)});
spy($('.vn'),.45)}
// QR codes
tabs($('.qt'),i=>$$('.qpi').forEach((v,j)=>v.hidden=j!==i));
$$('[data-copy]').forEach(b=>{const t=b.textContent;b.addEventListener('click',async()=>{let ok=true;try{await navigator.clipboard.writeText(b.dataset.copy)}catch(e){const i=document.createElement('textarea');i.value=b.dataset.copy;b.after(i);i.select();ok=document.execCommand('copy');i.remove();b.focus()}b.textContent=ok?'Ссылка скопирована':'Не получилось';setTimeout(()=>b.textContent=t,2200)})});
// section menu
if($('#pbar'))spy($('#pbar nav'),.4)
})();
