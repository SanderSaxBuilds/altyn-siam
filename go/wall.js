(()=>{const C=[...document.querySelectorAll('.qw-c')];if(!C.length)return;
/* the category that is on screen is marked in the bar */
const T=[...document.querySelectorAll('.qw-k a')],S=T.map(a=>document.getElementById(a.hash.slice(1)));let w=0;const mark=()=>{w=0;let k=0;S.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});T.forEach((a,i)=>{if(i===k){if(!a.hasAttribute('aria-current')){a.setAttribute('aria-current','true');const n=a.parentElement;n.scrollLeft=a.offsetLeft-(n.clientWidth-a.offsetWidth)/2}}else a.removeAttribute('aria-current')})};
addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(mark)},{passive:true});mark();
const d=document.querySelector('.qw-d');if(!d||!d.showModal)return;const b=d.querySelector('.qw-b'),p=d.querySelector('p'),a=d.querySelector('a'),l=d.querySelector('.dl');
C.forEach(c=>c.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();b.replaceChildren(c.querySelector('svg').cloneNode(true));p.textContent=c.dataset.n;a.href=c.href;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()});
l.addEventListener('click',()=>{const s=b.querySelector('svg'),n=+s.getAttribute('viewBox').split(' ')[2],k=Math.ceil(1200/n),c=document.createElement('canvas');c.width=c.height=n*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#000';x.scale(k,k);x.fill(new Path2D(s.querySelector('path').getAttribute('d')));c.toBlob(f=>{const u=URL.createObjectURL(f),t=document.createElement('a');t.href=u;t.download='ALLEX '+p.textContent.replace(/[^\wа-яё]+/gi,' ').trim()+'.png';t.click();setTimeout(()=>URL.revokeObjectURL(u),5000)})})
})()

;/* the packs do what they promise */
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=t=>new Promise(r=>setTimeout(r,t)),$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const go=(e,k,o)=>calm?Promise.resolve():e.animate(k,Object.assign({duration:600,easing:'ease'},typeof o==='number'?{duration:o}:o)).finished.catch(()=>{});
const act=(box,fn)=>{const p=$('.qw-n p',box.closest('article,section')),was=p.textContent;let busy=0,t;const say=(w,ms)=>{clearTimeout(t);p.textContent=w||was;p.classList.toggle('now',!!w);if(ms)t=setTimeout(say,ms)};
box.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||busy)return;busy=1;try{await fn(b,say,e)}finally{busy=0}})};
const shake=(e,a,ms)=>{const k=[];for(let i=0;i<=ms/38;i++){const f=a*(1-i/(ms/38));k.push({transform:`translate(${(Math.random()*2-1)*f}px,${(Math.random()*2-1)*f*.7}px) rotate(${(Math.random()*2-1)*f*.09}deg)`})}k[k.length-1]={transform:'none'};return go(e,k,{duration:ms,easing:'linear'})};
const A={
/* knocked down, counted, up again */
async forte(b,say,e){const s=$('span',b),r=s.getBoundingClientRect(),d=e.clientX&&e.clientX<r.left+r.width/2?1:-1,x=-d*(r.width+r.height)/2,at=a=>({transform:`translateX(${x*Math.sin(Math.min(Math.abs(a),90)*Math.PI/180)}px) rotate(${d*a}deg)`}),f=$('.gd',b.parentNode);s.style.transformOrigin=d>0?'100% 100%':'0 100%';b.classList.add('low');
if(!calm){const fall=s.animate([at(0),Object.assign(at(7),{offset:.3}),at(88)],{duration:560,easing:'cubic-bezier(.55,0,.9,.5)',fill:'forwards'});await fall.finished;buzz(40);shake(f,7,260);const bo=s.animate([at(88),at(80),at(88),at(86),at(88)],{duration:420,fill:'forwards'});await bo.finished;
for(const w of['Раз','Два','Три']){say(w);await wait(520)}
const up=s.animate([at(88),Object.assign(at(-13),{offset:.42,easing:'ease-in-out'}),Object.assign(at(8),{offset:.64,easing:'ease-in-out'}),Object.assign(at(-4),{offset:.83,easing:'ease-in-out'}),at(0)],{duration:1500,easing:'cubic-bezier(.5,0,.3,1)'});fall.cancel();bo.cancel();setTimeout(()=>say('Встал',2200),480);await up.finished}else say('Встал',2200);s.style.transformOrigin=''},
/* walks away along the platform and comes back */
async impegra(b,say){const s=$('span',b),box=b.parentNode.getBoundingClientRect(),r=s.getBoundingClientRect(),c=getComputedStyle(b),vx=box.left+box.width*(+c.getPropertyValue('--vx')||.5)-(r.left+r.width/2),vy=box.top+box.height*(+c.getPropertyValue('--vy')||.46)-r.bottom,N=44,k=[];
for(let i=0;i<=N;i++){const q=1/(1+Math.pow(i/N,2.5)*26);k.push({transform:`translate(${vx*(1-q)}px,${vy*(1-q)}px) scale(${q}) rotate(${i===0||i===N?0:Math.sin(i*1.55)*4.5}deg)`,opacity:i>N-4?(N-i)/4:1})}
if(!calm){const a=s.animate(k,{duration:3000,easing:'linear',fill:'forwards'});setTimeout(()=>say('Ушёл'),1500);await a.finished;await wait(900);setTimeout(()=>say('Вернулся',3200),1500);await s.animate(k.slice().reverse(),{duration:2600,easing:'linear'}).finished.finally(a.cancel());await go(s,[{transform:'none'},{transform:'translateY(-4%)'},{transform:'none'}],260)}else say('Вернулся',2200)},
/* everything shakes, he stands */
async prostate(b,say){const all=b.closest('.qw-p');say('Трясёт');buzz([60,40,60,40,120]);const o=$$('.gd,.qw-n',all).concat($$('.pk span',all).filter(x=>x!==$('span',b)));await Promise.all(o.map(e=>shake(e,11,1500)));await wait(160);say('А он стоит',2400)},
/* the curtain, every time someone else comes out */
async sekret(b,say){const[l,r]=$$('.cu',b.parentNode),I=$$('img',b),n=I.findIndex(i=>!i.hidden),o={duration:850,easing:'cubic-bezier(.5,0,.25,1)',fill:'forwards'},C=[{transform:'scaleX(.16)'},{transform:'scaleX(1)'}];I[(n+1)%I.length].loading='eager';
if(!calm){const X=[l,r].map(e=>e.animate(C,o));await X[0].finished;say('Не подглядывай');I[n].hidden=true;I[(n+1)%I.length].hidden=false;await wait(1500);say();const Y=[l,r].map(e=>e.animate(C.slice().reverse(),Object.assign({},o,{duration:1100,fill:'none'})));X.forEach(a=>a.cancel());await Y[0].finished}else{I[n].hidden=true;I[(n+1)%I.length].hidden=false}},
/* two hits */
async udar(b,say){const[l,r]=$$('span',b),g=(b.getBoundingClientRect().width-l.offsetWidth-r.offsetWidth)/2,f=$('.gd',b.parentNode);if(calm)return say('Раз, два',1800);
for(const[w,a,z]of[['Раз',1.1,240],['Два',1.9,300]]){const K=s=>[{transform:'none',easing:'ease-out'},{transform:`translateX(${-s*g*a*1.6}px) rotate(${-s*5*a}deg)`,offset:.55,easing:'cubic-bezier(.7,0,1,.6)'},{transform:`translateX(${s*g}px) rotate(${s*3}deg)`,offset:.78,easing:'ease-out'},{transform:'none'}];const m=[l.animate(K(1),760),r.animate(K(-1),760)];await wait(593);say(w);buzz(50);shake(f,6*a,z);go(b.parentNode,[{filter:'brightness(1.22)'},{filter:'none'}],240);await m[0].finished}say('Двойной',1600)},
/* six acts */
async rezina(b,say){const H=[...b.parentNode.children],i=H.indexOf(b),m=$('img',b),J=[[['0',0,1],['-70%',-180,1],['0',-360,1]],[['0',0,1],['-26%',0,-1],['0',0,1],['-26%',0,-1],['0',0,1]],[['0',0,1],['-105%',360,1.1],['0',720,1]],[['0',0,1],['-46%',16,1],['0',0,1],['-46%',-16,1],['0',0,1]],[['0',0,1],['8%',0,1.18],['-88%',0,.94],['0',0,1]],[['0',0,1],['-60%',180,1],['0',360,1]]][i].map(([y,a,s])=>({transform:`translateY(${y}) rotate(${a}deg) scale(${s},${Math.abs(s)})`}));say(b.dataset.n,2000);buzz(25);H.forEach((e,j)=>{if(j!==i)go($('img',e),[{transform:'none'},{transform:'translateY(-7%)'},{transform:'none'}],{duration:260,delay:620+Math.abs(j-i)*60})});await go(m,J,{duration:820,easing:'ease-in-out'})}};
/* sand on a plate: it runs to the lines that stay still */
const plate=c=>{const x=c.getContext('2d'),W=c.width,H=c.height,N=innerWidth<900?5200:8200,P=new Float32Array(N*2),M=[[2,3],[1,4],[3,5],[2,5],[4,5],[1,6],[3,7]];let q=0,left=0,on=0;for(let i=0;i<N*2;i++)P[i]=Math.random();
const F=(u,v)=>{const[n,m]=M[q],p=Math.PI;return Math.cos(n*p*u)*Math.cos(m*p*v)-Math.cos(m*p*u)*Math.cos(n*p*v)};
const Q=(u,v)=>{const k=1/(1+(1-v)*.85);return[W/2+(u-.5)*(W-24)*k,H*.02+(H*.96)*(k-.5405)/.4595,k]};
const draw=()=>{x.clearRect(0,0,W,H);const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#3a4066');g.addColorStop(.5,'#1c2140');g.addColorStop(1,'#2d3259');x.beginPath();[[0,0],[1,0],[1,1],[0,1]].forEach(([u,v],i)=>{const q=Q(u,v);x[i?'lineTo':'moveTo'](q[0],q[1])});x.closePath();x.fillStyle=g;x.fill();x.strokeStyle='#8f97c8';x.lineWidth=3;x.stroke();x.fillStyle='#FFE9BE';for(let i=0;i<N;i++){const q=Q(.015+P[i*2]*.97,.015+P[i*2+1]*.97),r=3.4*q[2];x.fillRect(q[0]-r/2,q[1]-r/2,r,r*.8)}};
const step=()=>{for(let i=0;i<N;i++){const a=Math.min(.05,Math.abs(F(P[i*2],P[i*2+1]))*.034+.0006);for(let j=0;j<2;j++){let v=P[i*2+j]+(Math.random()*2-1)*a;P[i*2+j]=v<0?-v:v>1?2-v:v}}};
const run=()=>{step();step();draw();if(--left>0)requestAnimationFrame(run);else on=0};for(let i=0;i<260;i++)step();draw();return{next(){q=(q+1)%M.length;for(let i=0;i<N*2;i++)P[i]=Math.min(1,Math.max(0,P[i]+(Math.random()-.5)*.1));if(calm){for(let i=0;i<260;i++)step();draw();return}left=150;if(!on){on=1;run()}}}};
const cv=$('.qw-kolco canvas');let pl;if(cv){const mk=()=>pl||(pl=plate(cv));A.kolco=async(b,say)=>{mk().next();say('Вжжж',1700);buzz([30,20,30,20,30,20,60,20,60,20,90]);const k=[];for(let i=0;i<46;i++)k.push({transform:`translate(${i%2?1.6:-1.6}px,${i%3?0:-1.4}px) rotate(${i%2?.55:-.55}deg)`});k.push({transform:'none'});await go($('span',b),k,{duration:1700,easing:'linear'})};
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){mk();o.disconnect()}},{rootMargin:'300px'}).observe(cv)}
$$('[data-a]').forEach(b=>A[b.dataset.a]&&act(b,A[b.dataset.a]));
/* each one shows once that it is alive */
if(!calm){const o=new IntersectionObserver(E=>E.filter(e=>e.isIntersecting).forEach((e,i)=>{o.unobserve(e.target);$$('.pk span,.ob img',e.target).forEach((s,j)=>s.animate([{transform:'none'},{transform:'rotate(4deg)'},{transform:'rotate(-3deg)'},{transform:'rotate(1.5deg)'},{transform:'none'}],{duration:900,delay:500+i*260+j*90,easing:'ease-in-out'}))}),{threshold:.55});$$('[data-a]').forEach(b=>o.observe(b))}
})();
