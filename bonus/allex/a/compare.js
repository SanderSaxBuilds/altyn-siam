// comparison page: the stage, the days, the threads. el.aim() of the woven ground is in weave.js
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],O=['forte','impegra','prostate-complex'],DY={forte:'black',impegra:'wine','prostate-complex':'emerald'},calm=matchMedia('(prefers-reduced-motion:reduce)');
const line=(box,b)=>{const i=$(':scope>i',box);if(!b){i.style.setProperty('--w',0);return}i.style.setProperty('--x',b.offsetLeft+'px');i.style.setProperty('--w',b.offsetWidth)};
const keys=(L,cur,go)=>L.forEach((b,i)=>b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const n=(cur()+d+L.length)%L.length;go(n);L[n].focus()}));
const sheet=matchMedia('(max-width:599px)'),slim=matchMedia('(min-width:1024px) and (max-width:1199px)');

// STAGE
const cq=$('.cq'),st=$('.cq-st'),s=$('.cq-s'),pk=$$('.cq-p',s),g=$('.cq-g'),col=$$('.cq-c',g),wish=$$('.cq-w button'),dot=$$('.cq-d button'),PR=[[0,1],[1,2],[2,3]];let f='',p=0,tx=0;
const mid=el=>[el.offsetLeft,el.offsetLeft+el.offsetWidth];
const place=()=>{if(!sheet.matches){s.style.removeProperty('--tx');return}const[a,b]=PR[p].map(i=>pk[i]);tx=(st.clientWidth-(mid(a)[0]+mid(b)[1]))/2;s.style.setProperty('--tx',tx+'px')};
const pair=n=>{const d=n-p;p=n;const v=PR[p].map(i=>i%3);col.forEach((c,i)=>{c.classList.toggle('no',!v.includes(i));c.style.order=sheet.matches?v.indexOf(i):''});dot.forEach((b,i)=>b.setAttribute('aria-current',i===p));place();tall();if(d&&sheet.matches&&!calm.matches)col.forEach(c=>c.animate([{transform:`translateX(${d>0?36:-36}px)`,opacity:.2},{transform:'none',opacity:1}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'}))};
const CL={forte:1,impegra:2,'prostate-complex':3};   // the cloth of each product, the same as on its own page
const ground=()=>{const a=f&&pk.filter(x=>x.dataset.k===f&&x.offsetWidth).map(x=>x.getBoundingClientRect()).sort((x,y)=>Math.abs(x.left+x.width/2-innerWidth/2)-Math.abs(y.left+y.width/2-innerWidth/2))[0],b=cq.getBoundingClientRect();cq.dataset.f=f||'';cq.aim?.(a?(a.left+a.width/2-b.left)/b.width:.5,a?(a.top+a.height*.45-b.top)/b.height:.42,f?DY[f]:'black',f?CL[f]:0)};
const focus=(k,shock=true)=>{f=k;s.classList.toggle('f',!!k);g.classList.toggle('f',!!k);pk.forEach(x=>{x.classList.toggle('on',x.dataset.k===k);if(!x.classList.contains('tw'))x.setAttribute('aria-pressed',x.dataset.k===k)});col.forEach(x=>x.classList.toggle('on',x.dataset.k===k));wish.forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k));line($('.cq-w'),wish.find(x=>x.dataset.k===k));
 if(k&&sheet.matches){const i=O.indexOf(k);if(!PR[p].map(n=>n%3).includes(i))pair(i===0?0:1)}
 setTimeout(ground,sheet.matches?470:60);if(k&&shock)cq.hit?.()};
let moved=0;const pick=k=>focus(f===k?'':k);
wish.forEach(b=>b.addEventListener('click',()=>pick(b.dataset.k)));pk.forEach(b=>b.addEventListener('click',e=>{if(moved){e.preventDefault();return}pick(b.dataset.k)}));dot.forEach((b,i)=>b.addEventListener('click',()=>turn(i)));
const turn=n=>{n=Math.max(0,Math.min(2,n));pair(n);if(f&&!PR[p].map(i=>i%3).includes(O.indexOf(f)))focus('',false);else setTimeout(ground,470)};
// a finger moves the packs on a phone, a pressed mouse carries the light from pack to pack on a computer
[st,g].forEach(z=>{let x0=0,y0=0,t0=0,on=0,dx=0;z.addEventListener('pointerdown',e=>{if(e.button)return;moved=0;if(e.target.closest('.bs,h2'))return;on=1;x0=e.clientX;y0=e.clientY;t0=e.timeStamp;dx=0});
 addEventListener('pointermove',e=>{if(!on)return;dx=e.clientX-x0;if(on===1){if(Math.abs(dx)<8)return;if(e.pointerType!=='mouse'&&Math.abs(e.clientY-y0)>Math.abs(dx)){on=0;return}on=2;moved=1;s.classList.add('dr')}
  if(sheet.matches){const end=p===0&&dx>0||p===2&&dx<0;s.style.setProperty('--tx',tx+dx*(end?.25:1)+'px')}else if(z===st){let b=0,m=1e9;pk.slice(0,3).forEach((q,i)=>{const r=q.getBoundingClientRect(),d=Math.abs(e.clientX-r.left-r.width/2);if(d<m){m=d;b=i}});if(O[b]!==f)focus(O[b])}},{passive:true});
 const up=e=>{if(!on)return;const was=on;on=0;s.classList.remove('dr');if(was<2)return;setTimeout(()=>moved=0,60);if(!sheet.matches)return;const v=Math.abs(dx)/Math.max(1,e.timeStamp-t0);if(e.type==='pointerup'&&(Math.abs(dx)>st.clientWidth*.22||v>.45&&Math.abs(dx)>24))turn(p+(dx<0?1:-1));else place()};addEventListener('pointerup',up);addEventListener('pointercancel',up);z.addEventListener('dragstart',e=>e.preventDefault())});
// questions
const tall=()=>{const v=col.filter(c=>!c.classList.contains('no')).map(c=>$('.an.on',c).offsetHeight);g.style.setProperty('--ah',sheet.matches?Math.max(...v)+'px':'auto')};
const l=$('.cq-l'),tb=$$('[role=tab]',l),dm=$(':scope>.dia',l),an=$$('.an',g);let q=0;const cx=b=>b.offsetLeft+b.offsetWidth/2;
const ask=(n,see=true)=>{q=n;tb.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});an.forEach(a=>{const o=+a.dataset.q===n;a.classList.toggle('on',o);a.toggleAttribute('inert',!o)});dm.style.setProperty('--x',cx(tb[n])+'px');tall();if(see&&l.scrollWidth>l.clientWidth)l.scrollTo({left:cx(tb[n])-l.clientWidth/2,behavior:calm.matches?'auto':'smooth'})};
tb.forEach((b,i)=>b.addEventListener('click',()=>ask(i)));keys(tb,()=>q,ask);
{let on=0,x0=0;l.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;on=1;x0=e.clientX});addEventListener('pointermove',e=>{if(!on||on===1&&Math.abs(e.clientX-x0)<5)return;on=2;l.classList.add('dr');const r=l.getBoundingClientRect(),x=Math.max(cx(tb[0]),Math.min(cx(tb[6]),e.clientX-r.left+l.scrollLeft));let b=0,m=1e9;tb.forEach((t,i)=>{const d=Math.abs(cx(t)-x);if(d<m){m=d;b=i}});if(b!==q)ask(b,false);dm.style.setProperty('--x',x+'px')});
 addEventListener('pointerup',()=>{if(on===2){l.classList.remove('dr');ask(q)}on=0});l.addEventListener('dragstart',e=>e.preventDefault())}
{const fade=()=>{l.classList.toggle('le',l.scrollLeft>6);l.classList.toggle('mo',l.scrollLeft+l.clientWidth<l.scrollWidth-6)};l.addEventListener('scroll',fade,{passive:true});addEventListener('resize',fade);fade()}

if(!calm.matches&&matchMedia('(hover:hover)').matches)setTimeout(()=>{if(q||scrollY>200)return;const a=x=>({transform:`translateX(${cx(tb[0])+x}px) rotate(45deg)`});dm.animate([a(0),a(46),a(0)],{duration:1100,easing:'cubic-bezier(.4,0,.3,1)'})},1300);

// DAYS
const cd=$('.cd');let day=3,big=0,laid=()=>{};if(cd){const L=$$('.cd-l',cd),bd=$('.cd-b',cd),z=$('.cd-z',cd),x=$('.cd-x',cd),sw=$$('.cd-t button',cd),ru=$$('.cd-r span',cd),w=(n,W)=>W[n%10===1&&n%100!==11?0:n%10>1&&n%10<5&&(n%100<10||n%100>20)?1:2],DN=['день','дня','дней'];
 const per=r=>({a:+r.dataset[big?'b':'a'],t:+r.dataset.t,n:+r.dataset.n,W:r.dataset.u.split('|')});
 const state=()=>{L.forEach(r=>{const o=per(r),e=o.a*o.t,left=Math.max(0,o.n-day*e);$$('.un',r).forEach((u,i)=>u.classList.toggle('t',i<day*e));$('.cd-o span',r).textContent=left?(sheet.matches||slim.matches?'ещё ':'осталось ')+left+' '+w(left,o.W):'упаковка пуста'});ru.forEach((r,i)=>r.classList.toggle('on',i===day-1));$('b',x).textContent=day?(day===1?'Прошёл ':'Прошло ')+day+' '+w(day,DN):'Начало';x.setAttribute('aria-valuenow',day);x.setAttribute('aria-valuetext',day?$('b',x).textContent+', '+L.map(r=>$('h3',r).textContent+' '+$('.cd-o span',r).textContent).join(', '):'Начало')};
 const kh=$('.cd-k',bd);const put=v=>{bd.style.setProperty('--x',v+'px');const b=$('b',x),h=b.offsetWidth/2,W=z.clientWidth;b.style.translate=Math.max(h,Math.min(W-h,v))-v+'px'},at=()=>put(z.clientWidth*day/10);
 laid=()=>{L.forEach(r=>{const o=per(r),e=o.a*o.t,B=$('.cd-u',r),U=$$('.un',r),dw=B.clientWidth/10,H=B.clientHeight,W=U[0].offsetWidth,h=U[0].offsetHeight;U.forEach((u,i)=>{const d=i/e|0,j=i%e;let X,Y;if(o.t===1){const gap=Math.min(6,Math.max(1,(dw-2*W)/3));X=(j-(o.a-1)/2)*(W+gap);Y=(H-h)/2}else{const cw=Math.min(W+3,(dw-6)/3),vh=h*(W<15?1.12:.9);X=((j/o.a|0)-1)*cw;Y=H/2+(o.a*vh)/2-h-(j%o.a)*vh}u.style.transform=`translate(${(d*dw+dw/2+X-W/2).toFixed(1)}px,${Y.toFixed(1)}px)`});
   const full=o.n/e|0;$('.cd-o b',r).innerHTML='<i>на</i> <em>'+full+'</em> '+w(full,DN);$('.cd-n p',r).textContent='по '+o.a+' '+({1:o.W[0]==='капсула'?'капсуле':'таблетке'}[o.a]||o.W[1])+(o.t>1?' три раза в день':' в день')});bd.style.setProperty('--kh',getComputedStyle(kh).position==='static'?kh.offsetHeight+18+'px':'0px');line($('.cd-t'),sw[big]);state();at()};
 const set=d=>{day=Math.max(0,Math.min(10,d));state();at()};
 sw.forEach((b,i)=>b.addEventListener('click',()=>{big=i;sw.forEach((c,j)=>c.setAttribute('aria-pressed',i===j));laid()}));
 x.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-10,End:10}[e.key];if(d){e.preventDefault();set(day+d)}});
 if(!calm.matches){set(0);const io=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;io.disconnect();let k=0;const go=()=>{if(on||day!==k)return;set(++k);if(k<3)setTimeout(go,420)};setTimeout(go,350)},{threshold:.55});io.observe(bd)}
 let on=0,x0=0,y0=0;const to=(e,free)=>{const r=z.getBoundingClientRect(),v=Math.max(0,Math.min(r.width,e.clientX-r.left)),d=Math.ceil(v/r.width*10-.12);if(d!==day){day=d;state()}if(free)put(v)};
 z.addEventListener('pointerdown',e=>{if(e.button)return;on=1;x0=e.clientX;y0=e.clientY;if(e.pointerType==='mouse'){on=2;bd.classList.add('dr');to(e,true);e.preventDefault();x.focus({preventScroll:true})}});
 addEventListener('pointermove',e=>{if(!on)return;if(on===1){if(Math.abs(e.clientX-x0)<6)return;if(Math.abs(e.clientY-y0)>Math.abs(e.clientX-x0)){on=0;return}on=2;bd.classList.add('dr')}to(e,true)},{passive:true});
 addEventListener('pointerup',e=>{if(!on)return;to(e);on=0;bd.classList.remove('dr');at()});addEventListener('pointercancel',()=>{if(on){on=0;bd.classList.remove('dr');at()}})}

// THREADS. A thread runs from a pack to each of its components, a shared component is held by two
const cl=$('.cl'),B=$('.cl-b',cl),svg=$('.cl-s',cl),H=JSON.parse(B.dataset.has),it=$$('.cl-i',cl),pt=$$('.cl-p [role=tab]',cl);let n=0,cur=0,A='',Z='',TH=[],hov=-1;
const NS='http://www.w3.org/2000/svg';
function draw(){const r=B.getBoundingClientRect(),a=$('.cl-a a:not([hidden]) .pk img',cl).getBoundingClientRect(),z=$('.cl-z a:not([hidden]) .pk img',cl).getBoundingClientRect(),col=innerWidth<1024,N={};TH.forEach(t=>N[t.k]=Math.max(N[t.k]||0,t.n+1));
 TH.forEach(t=>{const w=t.el.getBoundingClientRect(),cs=t.pad,L=t.side==='a',m=(N[t.k]-1)/2,wx=(L?w.left+cs[0]-10:w.right-cs[1]+10)-r.left,wy=w.top+w.height/2-r.top;let d;
  if(col){const o=t.n*(innerWidth<600?2.6:5),x=L?4+o:r.width-4-o,R=L?a:z,y=R.top-r.top+R.height*.8,s0=(L?R.left+16+t.n*4:R.right-16-t.n*4)-r.left,y1=y+R.height*.2+34,q=Math.min(46,(wy-y1)*.8);d=`M${s0} ${y}C${s0} ${y+(y1-y)*.6} ${x} ${y+(y1-y)*.4} ${x} ${y1}L${x} ${wy-q}Q${x} ${wy} ${L?Math.min(x+q,wx):Math.max(x-q,wx)} ${wy}L${wx} ${wy}`}
  else{const x=(L?a.right-6:z.left+6)-r.left,y=(L?a:z).top-r.top+(L?a:z).height*.27+t.n*9,h=(wx-x)*.55;d=`M${x} ${y}C${x+h} ${y} ${wx-h} ${wy} ${wx} ${wy}`}
  t.p.setAttribute('d',d)})}
const hi=()=>TH.forEach(t=>t.p.classList.toggle('hi',+t.el.dataset.i===(hov<0?cur:hov)));
const tell=i=>{cur=i;it.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));$$('.cl-t',cl).forEach(t=>t.hidden=+t.dataset.i!==i);hi()};
let raf=0;function pairUp(i,move=true){n=i;const t=pt[i];pt.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});line($('.cl-p'),t);A=t.dataset.a;Z=t.dataset.b;$('.cl-c',cl).textContent=t.dataset.s;
 const old=new Map(it.filter(b=>!b.hidden).map(b=>[b,b.getBoundingClientRect()]));$$('.cl-a a,.cl-z a',cl).forEach(a=>{const k=a.dataset.k,on=a.closest('.cl-a')?k===A:k===Z,was=!a.hidden;a.hidden=!on;if(on&&!was&&move&&!calm.matches)a.animate([{opacity:0,transform:`translateX(${a.closest('.cl-a')?-60:60}px)`},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})});
 const S=H[A].filter(x=>H[Z].includes(x)),a=H[A].filter(x=>!S.includes(x)),z=H[Z].filter(x=>!S.includes(x));it.forEach(b=>{b.hidden=true;b.className='cl-i'});const put=(x,c,r,gc)=>{const b=it[x];b.hidden=false;b.className='cl-i '+c;b.style.gridRow=r;b.style.gridColumn=gc;b.style.marginTop=c!=='s'&&r===S.length+1?'12px':''};
 S.forEach((x,j)=>put(x,'s',j+1,'1/-1'));a.forEach((x,j)=>put(x,'a',S.length+j+1,'1'));z.forEach((x,j)=>put(x,'b',S.length+j+1,'2'));
 // the order in the page follows the order on the screen
 const W=$('.cl-w',cl);[...S,...a,...z].forEach(x=>W.append(it[x]));
 svg.textContent='';TH=[];const mk=(k,side,L)=>L.forEach((x,j)=>{const e=document.createElementNS(NS,'path');e.setAttribute('class',k);svg.append(e);const c=getComputedStyle(it[x]);TH.push({k,side,n:j,el:it[x],p:e,pad:[parseFloat(c.paddingLeft),parseFloat(c.paddingRight)]})});mk(A,'a',[...S,...a]);mk(Z,'b',[...S,...z]);
 if(it[cur].hidden)tell(S[0]);else hi();
 if(move&&!calm.matches){it.filter(b=>!b.hidden).forEach(b=>{const o=old.get(b),r=b.getBoundingClientRect(),e={duration:620,easing:'cubic-bezier(.25,.8,.2,1)'};if(o)b.animate([{transform:`translate(${o.left-r.left+(o.width-r.width)/2}px,${o.top-r.top}px)`},{transform:'none'}],e);else b.animate([{opacity:0,transform:`translateX(${b.classList.contains('b')?70:-70}px)`},{opacity:1,transform:'none'}],e)});
  cancelAnimationFrame(raf);const t0=performance.now(),run=t=>{draw();if(t-t0<720)raf=requestAnimationFrame(run)};raf=requestAnimationFrame(run);cl.hit?.()}else draw()}
pt.forEach((b,i)=>b.addEventListener('click',()=>pairUp(i)));keys(pt,()=>n,pairUp);
it.forEach(b=>{b.addEventListener('click',()=>tell(+b.dataset.i));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hov=+b.dataset.i;hi()}});b.addEventListener('pointerleave',()=>{hov=-1;hi()})});

// sizes
const all=()=>{pair(p);ask(q,false);line($('.cq-w'),wish.find(x=>x.dataset.k===f));laid();pairUp(n,false)};
all();tell(cur);document.fonts.ready.then(all);let W0=innerWidth;addEventListener('resize',()=>{if(innerWidth!==W0){W0=innerWidth;all();ground()}});$$('.cl .pk img').forEach(i=>i.complete||i.addEventListener('load',draw));new ResizeObserver(()=>draw()).observe(B)})();
