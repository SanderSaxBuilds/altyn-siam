// Double impact burns. A small heat field rises off the arms of the X behind the two packs: cold while the boxes fly, a blast at the hit, then steady flames while the block is on screen.
const Fire=(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)'),N={hit(){},cool(){},still(){}},q=document.createElement('canvas'),g=q.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!g)return N;
const NZ=`precision highp float;varying vec2 v;uniform float T,A,P,B;uniform vec2 H;uniform sampler2D a,m;
float h(vec2 p){p=mod(p,289.);return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+19.)*.15;}`,
STEP=NZ+`void main(){vec2 u=vec2(v.x*A,v.y),d=u-vec2(H.x*A,H.y);float r=length(d),s=.030;
vec2 w=vec2((n(u*7.+vec2(3.,-T*2.1))-.5)*.62+(n(u*17.+vec2(9.,-T*4.))-.5)*.42,.34+.42*n(u*5.+vec2(T*.6,-T*1.4)));w.y*=1.+B*.7;w+=d/(r+.02)*B*B*1.7*exp(-r*2.6);
vec2 o=u-w*s;float e=texture2D(a,vec2(o.x/A,o.y)).r;e-=s*mix(1.55+2.1*n(u*9.+vec2(0.,-T*2.6)),.75,min(B,1.));
float k=texture2D(m,v).r,z=fb(u*vec2(8.,6.)+vec2(T*.35,-T*1.5));e=max(e,k*smoothstep(.33,.58,z+B*.3)*P);e=max(e,k*(.13+.17*n(u*13.+vec2(0.,T*.5)))*P);
e=max(e,smoothstep(.17,.05,r+(z-.5)*.12)*step(.86,B));gl_FragColor=vec4(clamp(e,0.,1.),0.,0.,1.);}`,
SHOW=NZ+`void main(){vec2 u=vec2(v.x*A,v.y);float e=texture2D(a,v).r;e*=.60+.78*fb(u*vec2(26.,10.)+vec2(sin(T)*.3,-T*3.6));
vec3 c=vec3(smoothstep(.02,.42,e),smoothstep(.16,.92,e)*.80,smoothstep(.62,1.12,e)*.62);c.r*=.98;
vec2 d=(v-vec2(H.x,H.y*.92))*vec2(2.1,2.);float gl=exp(-dot(d,d)*2.4)*smoothstep(0.,.16,min(min(v.x,1.-v.x),min(v.y,1.-v.y)))*(.17+.05*n(vec2(T*3.,1.))+B*.5)*min(P*1.2+B,1.);
c+=vec3(.95,.30,.05)*gl;gl_FragColor=vec4(c,max(smoothstep(.03,.5,e)*.82,gl*.35));}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x},
pr=f=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'p');g.linkProgram(p);const u={};for(const n of['T','A','P','B','H','a','m'])u[n]=g.getUniformLocation(p,n);return{p,u,ok:g.getProgramParameter(p,g.LINK_STATUS)}},S1=pr(STEP),S2=pr(SHOW);if(!S1.ok||!S2.ok)return N;
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const tx=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[k,x]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,x);return t},X=[tx(),tx()],MT=tx(),fb=X.map(()=>g.createFramebuffer());
let st=null,cv,x2,w,h,cw,ch,at=[.5,.5],T=3,P=0,to=0,B=0,flip=0,raf=0,last=0,seen=new WeakMap(),em=[];
function set(s){const R=s.getBoundingClientRect(),dx=s.querySelector('.dx');if(!dx||!R.width)return 0;cv=s.querySelector('.fr');if(!cv){cv=document.createElement('canvas');cv.className='fr';cv.setAttribute('aria-hidden','true');dx.after(cv);io.observe(s)}
 cw=cv.clientWidth;ch=cv.clientHeight;const k=Math.min(.62,330/Math.max(cw,ch)),W=Math.round(cw*k),H=Math.round(ch*k);if(s===st&&W===w&&H===h)return 1;st=s;w=W;h=H;const d=Math.min(1.5,devicePixelRatio||1);cv.width=cw*d;cv.height=ch*d;x2=cv.getContext('2d');q.width=w*2;q.height=h*2;
 X.forEach((t,i)=>{g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,fb[i]);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0)});
 // the X itself is the fuel, drawn from the same outlines as the logo
 const c=document.createElement('canvas'),y=c.getContext('2d');c.width=w*2;c.height=h*2;const o=cv.getBoundingClientRect(),t=dx.style.transform;dx.style.transform='';const r=dx.getBoundingClientRect();dx.style.transform=t;y.fillStyle='#000';y.fillRect(0,0,w*2,h*2);y.setTransform(w*2/o.width,0,0,h*2/o.height,0,0);y.translate(r.left-o.left,r.top-o.top);y.scale(r.height/1000,r.height/1000);y.fillStyle='#f00';
 document.querySelectorAll('#x>path').forEach(p=>{y.save();y.transform(...p.getAttribute('transform').match(/-?[\d.]+/g).map(Number));y.fill(new Path2D(p.getAttribute('d')));y.restore()});
 y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='multiply';const gr=y.createLinearGradient(0,0,0,h*2),b=(r.top-o.top)/o.height,e=r.height/o.height;gr.addColorStop(Math.max(0,b),'#fff');gr.addColorStop(Math.min(1,b+e*.55),'#ddd');gr.addColorStop(Math.min(1,b+e),'#777');y.fillStyle=gr;y.fillRect(0,0,w*2,h*2);
 g.bindTexture(g.TEXTURE_2D,MT);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);em=[];return 1}
function pass(s,to){g.bindFramebuffer(g.FRAMEBUFFER,to);g.viewport(0,0,to?w:w*2,to?h:h*2);g.useProgram(s.p);const u=s.u;g.uniform1f(u.T,T);g.uniform1f(u.A,w/h);g.uniform1f(u.P,P);g.uniform1f(u.B,B);g.uniform2f(u.H,at[0],at[1]);g.uniform1i(u.a,0);g.uniform1i(u.m,1);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,MT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,X[flip]);g.drawArrays(g.TRIANGLES,0,3)}
const step=()=>{T+=.030;P+=(to-P)*.12;B=Math.max(0,B-.036);pass(S1,fb[1-flip]);flip=1-flip};
function show(){pass(S2,null);x2.setTransform(1,0,0,1,0,0);x2.clearRect(0,0,cv.width,cv.height);x2.imageSmoothingQuality='high';x2.drawImage(q,0,0,cv.width,cv.height);
 // embers that leave the flame and go out
 const k=cv.width/cw;if(P>.3&&em.length<(cw>500?26:15)&&Math.random()<.5)em.push({x:cw*(.14+.72*Math.random()),y:ch*(.32+.4*Math.random()),v:50+Math.random()*90,s:.8+Math.random()*1.5,l:1,p:Math.random()*6});
 x2.globalCompositeOperation='lighter';em=em.filter(e=>(e.l-=.022)>0);for(const e of em){e.y-=e.v*.033;e.x+=Math.sin(T*3+e.p)*.9;x2.fillStyle=`rgba(255,${120+110*e.l|0},${50*e.l|0},${Math.min(1,e.l*1.6)})`;x2.beginPath();x2.arc(e.x*k,e.y*k,e.s*k*(.5+e.l*.5),0,7);x2.fill()}x2.globalCompositeOperation='source-over'}
const loop=n=>{raf=0;if(!st||!seen.get(st)||document.hidden)return;raf=requestAnimationFrame(loop);if(n-last<31)return;last=n;step();show()},go=()=>{if(!raf&&!calm.matches)raf=requestAnimationFrame(loop)};
const io=new IntersectionObserver(E=>E.forEach(e=>{seen.set(e.target,e.isIntersecting);if(e.isIntersecting&&e.target===st)go()}));document.addEventListener('visibilitychange',go);
const where=(x,y)=>{const o=cv.getBoundingClientRect();at=[(x-o.left)/o.width,1-(y-o.top)/o.height]};
return{hit(s,x,y){if(!set(s))return;where(x,y);seen.set(s,true);to=.94;P=Math.max(P,.5);B=1;go()},cool(s){if(s===st){to=.12}},
 still(s,x,y){if(!set(s))return;where(x,y);to=P=.94;B=0;for(let i=0;i<60;i++)step();em=[];show()}}})();
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.body.dataset.r;
// a page with a base address (404 on any depth) keeps its own anchors
if($('base'))$$('a[href^="#"]').forEach(a=>a.href=location.pathname+location.search+a.getAttribute('href'));
// dialogs
const show=d=>{$$('dialog[open]').forEach(x=>x!==d&&x.close());d.showModal();document.documentElement.style.overflow='hidden'};
$$('dialog').forEach(d=>{d.addEventListener('close',()=>{document.documentElement.style.overflow='';if(d.id==='vid')$('#vbox').textContent=''});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})});
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{show($('#'+b.dataset.open));if(b.dataset.open==='search')find()}));
// formulas panel
const nb=$('.nb'),mg=$('#mega'),tog=o=>{nb.setAttribute('aria-expanded',o);mg.hidden=!o};nb.addEventListener('click',()=>tog(mg.hidden));
document.addEventListener('click',e=>{if(!mg.hidden&&!e.target.closest('.dd'))tog(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mg.hidden){tog(false);nb.focus()}});
// search, index is loaded on the first open
const q=$('#q'),res=$('#res');let ld;const nz=s=>s.toLowerCase().replace(/ё/g,'е');const ws=v=>nz(v.trim()).split(/\s+/).filter(Boolean).map(w=>w.length>3?w.slice(0,-1):w);
function draw(){const w=ws(q.value);res.textContent='';let L=window.QI||[];
 if(!w.length)L=L.filter(x=>x[3]==='Формула'||x[3]==='Раздел');else L=L.map(x=>{const a=nz(x[0]),b=nz(x[1]+' '+x[3]),c=nz(x[4]||'');let s=0;for(const t of w){if(a.includes(t))s+=a.startsWith(t)?4:3;else if(c.includes(t))s+=2;else if(b.includes(t))s+=1;else return 0}if(x[3]==='Формула'&&w.some(t=>a.includes(t)))s+=2;return[s,x]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).slice(0,12);
 if(!L.length){const p=document.createElement('p');p.textContent='Ничего не нашлось. Попробуй короче, например «состав» или «доставка».';res.append(p)}
 L.forEach(x=>{const a=document.createElement('a'),e=(t,s)=>{const n=document.createElement(t);n.textContent=s;a.append(n)};a.href=/^http/.test(x[2])?x[2]:R+x[2];if(/^http/.test(x[2])){a.target='_blank';a.rel='noopener'}e('b',x[0]);e('small',x[3]);e('span',x[1]);res.append(a)})}
function find(){q.focus();if(ld)return draw();ld=document.createElement('script');ld.src=R+'a/q.js';ld.onload=draw;document.head.append(ld)}q.addEventListener('input',draw);
res.addEventListener('click',e=>{if(e.target.closest('a'))$('#search').close()});
// double impact: the two boxes fly in, clash, throw sparks and settle against each other
const still=matchMedia('(prefers-reduced-motion:reduce)');
// the clash of two boxes is drawn frame by frame from one clock. A press puts the clock back to zero, so it always plays in full, also in the middle of a run
const K=.36,mixn=(a,b,q)=>a+(b-a)*q,run=(t,W,s,R=0)=>{const q=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));let e;
 if(t<K){e=q(0,K)**2.6;return[s*W*(1-e),14*(1-e),s*17*(1-e),mixn(.95,1.03,e),Math.min(1,t/.1)]}
 if(t<.4)return[0,0,0,1.03,1];
 if(t<.58){e=1-(1-q(.4,.58))**3;return[s*Math.min(46,W*.1)*e,-6*e,s*7*e,mixn(1.03,1,e),1]}
 if(R){e=q(.58,1);const w=1-Math.exp(-5.2*e)*Math.cos(e*9.5),x=s<0?9:-11,y=s<0?3:-4,z=s<0?9:-10;return[mixn(s*Math.min(46,W*.1),x,w),mixn(-6,y,w),mixn(s*7,z,w),1,1]}
 if(t<.84){e=q(.58,.84);e=e*e*(3-2*e);return[mixn(s*Math.min(46,W*.1),-s*3,e),mixn(-6,0,e),mixn(s*7,-s,e),1,1]}
 e=1-(1-q(.84,1))**2;return[-s*3*(1-e),0,-s*(1-e),1,1]};
function bang(st,on){if(!st)return;if(still.matches){const p=$$('.d2 img',st).find(x=>x.offsetWidth)?.getBoundingClientRect();if(p)Fire.still(st,p.left,p.top+p.height*.2);if(!on)return}else Fire.cool(st);const own=s=>$$(s,st).find(x=>x.offsetWidth&&!x.closest('.mir')),L=own('.d1 img'),Q=own('.d2 img'),X=$('.dx',st),M=$$('.mir',st);if(!L||!Q)return;
 const W=Math.min(210,st.clientWidth*.24),D=900,id=st._b=(st._b||0)+1,put=(el,[x,y,r,c,o])=>{el.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${c})`;el.style.opacity=o};let t0=0,hit=0;
 $$('.d1 img,.d2 img',st).forEach(i=>{i.style.transform='';i.style.opacity=''});put(L,run(0,W,-1));put(Q,run(0,W,1));M.forEach(m=>m.style.opacity=0);
 const f=n=>{if(st._b!==id)return;t0||(t0=n);const t=(n-t0)/D,h=(n-t0-D*K)/620;let sx=0,sy=0;
  if(h>=0&&h<.5){const k=(1-h/.5)*12;sx=Math.sin(h*76)*k;sy=Math.cos(h*61)*k*.6}
  if(t<1){const R=st.classList.contains('ds'),a=run(t,W,-1,R),b=run(t,W,1,R);if(hit){a[0]+=sx;a[1]+=sy;b[0]+=sx;b[1]+=sy}put(L,a);put(Q,b)}else{L.style.transform=Q.style.transform=L.style.opacity=Q.style.opacity=''}
  if(X)X.style.transform=h>=0&&h<1?`translateX(-50%) translate(${-sx}px,${-sy}px) scale(${1+.09*(h<.25?h/.25:1-(h-.25)/.75)})`:'';
  M.forEach(m=>m.style.opacity=t<.62?0:t<1?(t-.62)/.38:'');
  if(!hit&&t>=K){hit=1;st.dataset.n=(+st.dataset.n||0)+1;st.closest('[data-w]')?.hit?.();spark(st,Q.closest('.d2'),L.matches('.ht-impegra')?.27:.1)}
  if(t<1||h<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function spark(st,Q,h){let c=$('.spk',st);if(!c){c=document.createElement('canvas');c.className='spk';st.append(c)}const r=c.getBoundingClientRect(),p=Q.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=r.width*d;c.height=r.height*d;const g=c.getContext('2d'),X=p.left-r.left+4,Y=p.top-r.top+p.height*h,S=[];if(!still.matches)Fire.hit(st,X+r.left,Y+r.top);
 for(let i=0;i<110;i++){const a=Math.random()*6.283,v=(.25+Math.random()**2*1.5)*620;S.push([X,Y,Math.cos(a)*v,Math.sin(a)*v-160,.35+Math.random()*.75,1+Math.random()*1.8])}
 let t=0,l=performance.now();const id=st._s=(st._s||0)+1;
 const f=n=>{if(st._s!==id)return;const e=Math.max(0,Math.min(.04,(n-l)/1000));l=n;t+=e;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,r.width,r.height);g.globalCompositeOperation='lighter';
  if(t<.22){const q=1-t/.22,R=60+t*900,h=g.createRadialGradient(X,Y,0,X,Y,R);h.addColorStop(0,`rgba(255,244,214,${.95*q})`);h.addColorStop(.25,`rgba(227,188,108,${.5*q})`);h.addColorStop(1,'rgba(227,188,108,0)');g.fillStyle=h;g.fillRect(X-R,Y-R,R*2,R*2)}
  g.lineCap='round';let on=t<.25;for(const s of S){const q=1-t/s[4];if(q<=0)continue;on=true;s[3]+=900*e;s[2]*=1-1.6*e;s[0]+=s[2]*e;s[1]+=s[3]*e;g.strokeStyle=`rgba(255,${190+50*q|0},${90+130*q|0},${q})`;g.lineWidth=s[5];g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[0]-s[2]*.022,s[1]-s[3]*.022);g.stroke()}
  if(on)requestAnimationFrame(f);else g.clearRect(0,0,r.width,r.height)};requestAnimationFrame(f)}
{const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);bang(e.target)}}),{threshold:.55});$$('.ds,.ppk').forEach(x=>{o.observe(x);$('.rep',x)?.addEventListener('click',()=>bang(x,1))})}
// tabs with arrow keys
const tabs=(l,fn)=>{if(!l)return;const b=$$('[role=tab]',l),go=i=>{b.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1});fn(i,b[i])};b.forEach((x,i)=>{x.addEventListener('click',()=>go(i));x.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(i+d+b.length)%b.length;go(n);b[n].focus()}})});go(0)};
let mq=0;const goal=(i,b)=>{const k=b.dataset.k.split(' ');$$('.cgk').forEach(a=>{const o=k.includes(a.dataset.k);a.hidden=!o;if(o&&!mq)$('img',a).loading='eager'});$('.cgp').classList.toggle('two',k.length>1);$$('.cgt').forEach(t=>t.hidden=+t.dataset.i!==i)};tabs($('.cgn'),goal);
// the panel keeps the height of its tallest task, so nothing below jumps
if($('#gp')){let gw=0;const gp=$('#gp'),hold=()=>{if(gw===innerWidth)return;gw=innerWidth;gp.style.minHeight='';const B=$$('.cgn button');let m=0;mq=1;B.forEach((b,i)=>{goal(i,b);m=Math.max(m,gp.offsetHeight)});const n=B.findIndex(b=>b.getAttribute('aria-selected')==='true');goal(n,B[n]);mq=0;gp.style.minHeight=m+'px'};document.fonts.ready.then(()=>(window.requestIdleCallback||setTimeout)(hold));addEventListener('resize',hold)}
// a name brings its own sheet to the front
if($('.mks')){const A=$$('.mkl button'),S=$$('.mks button'),f=i=>[A,S].forEach(l=>l.forEach((b,j)=>b.classList.toggle('on',j===i)));A.forEach((b,i)=>['pointerenter','focus'].forEach(n=>b.addEventListener(n,()=>f(i))));S.forEach((b,i)=>b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')f(i)}))}
const sg=$('.sg'),und=i=>{const b=sg&&$$('button',sg)[i];if(b){sg.style.setProperty('--x',b.offsetLeft+'px');sg.style.setProperty('--w',b.offsetWidth+'px')}};let sgi=0;und(0);document.fonts?.ready.then(()=>und(sgi));addEventListener('resize',()=>und(sgi));
tabs(sg,i=>{sgi=i;und(i);const st=$('.ds');$$('.pk1').forEach((a,j)=>a.hidden=j%2!==i);$$('.pt').forEach(t=>t.hidden=+t.dataset.i!==i);if(st.dataset.n)bang(st,1)});
tabs($('.cd2'),i=>$$('#cdt p').forEach((p,j)=>p.hidden=j!==i));
// documents
const nb1=t=>t.replace(/ (о|и|на|к|с|в) /g,' $1\u00a0');
$$('[data-doc]').forEach(b=>b.addEventListener('click',()=>{const d=JSON.parse(b.dataset.doc),im=$('#dvimg');im.src=d.i;im.width=d.w;im.height=d.h;im.alt=d.t+', первая страница';$('#dvh').textContent=nb1(d.t);$('#dvs').textContent=d.s+'. '+d.x;const l=$('#dvl');l.textContent='';[['Номер',d.n],['Дата',d.d],['Кто выдал',d.o],['Объём',d.p+', '+d.m]].forEach(([a,c])=>{if(!c)return;const w=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=c;w.append(t,v);l.append(w)});$('#dva').href=d.u;show($('#docv'))}));
// video only on press
$$('[data-yt]').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0&playsinline=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=b.getAttribute('aria-label');$('#vid').classList.toggle('up',!!b.dataset.v);$('#vbox').append(f);show($('#vid'))}));
// the length of film: the frame under the hand opens and runs through its stills, a press plays the video in the same frame
{const kn=$('.kns');if(kn){const row=$('.knr',kn),C=$$('.knc',kn),touch=matchMedia('(hover:none)').matches;let live=null;{const o=new IntersectionObserver(E=>{if(E[0].isIntersecting){o.disconnect();kn.classList.add('in')}},{threshold:.12});o.observe(kn)}
 const more=c=>{const l=$('.knl',c);if(l.dataset.more){l.dataset.more.split(' ').forEach(n=>{const i=new Image;i.alt='';i.src='a/v/'+n+'.webp';l.append(i)});l.dataset.more=''}return l},
 roll=c=>{if(c._t||c===live||still.matches)return;const l=more(c),n=l.children.length;if(n<2)return;let i=0;c._t=setInterval(()=>{const x=l.children[(i+1)%n];if(!x.complete||!x.naturalWidth)return;i=(i+1)%n;[...l.children].forEach((y,j)=>y.classList.toggle('on',j===i||j===0&&i>0))},1900)},
 halt=c=>{clearInterval(c._t);c._t=0;[...$('.knl',c).children].forEach(y=>y.classList.remove('on'))},
 stop=()=>{if(!live)return null;const c=live;live=null;$('.knv',c).textContent='';c.classList.remove('live');kn.classList.remove('play','wide');return c},
 seen=c=>{if(live!==c)return;if(row.scrollWidth>row.clientWidth+4)row.scrollTo({left:c.offsetLeft-(row.clientWidth-c.offsetWidth)/2,behavior:'smooth'});const r=kn.getBoundingClientRect(),t=($('.top')?.offsetHeight||0)+10,d=r.top<t||r.height>innerHeight-t?r.top-t:r.bottom>innerHeight?r.bottom-innerHeight+10:0;if(d)scrollBy({top:d,behavior:still.matches?'auto':'smooth'})},
 play=c=>{stop();halt(c);live=c;const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+c.dataset.film+'?autoplay=1&rel=0&playsinline=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=$('.knp',c).getAttribute('aria-label');$('.knv',c).append(f);c.classList.add('live');kn.classList.add('play');kn.classList.toggle('wide',c.matches('.knc-film'));setTimeout(()=>seen(c),500)};
 C.forEach(c=>{const b=$('.knp',c);b.addEventListener('click',()=>play(c));$('.knx',c).addEventListener('click',()=>{stop();b.focus({preventScroll:true})});
  if(!touch){c.addEventListener('pointerenter',()=>roll(c));c.addEventListener('pointerleave',()=>halt(c))}});
 kn.addEventListener('keydown',e=>{if(e.key==='Escape'){const c=stop();if(c)$('.knp',c).focus()}});
 // on a touch screen the frame in the middle runs by itself
 if(touch){const o=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?roll(e.target):halt(e.target)),{threshold:.92});C.forEach(c=>o.observe(c))}}}
// gallery
const gs=$('.gs');if(gs){const fs=$$('figure',gs),th=$$('.gth button');let c=0,want=-1;['wheel','touchstart','pointerdown'].forEach(n=>gs.addEventListener(n,()=>want=-1,{passive:true}));const go=i=>{want=i=(i+fs.length)%fs.length;gs.scrollTo({left:fs[i].offsetLeft-gs.offsetLeft-parseFloat(getComputedStyle(gs).paddingLeft),behavior:'smooth'});set(i)},set=i=>{c=i;th.forEach((t,j)=>t.setAttribute('aria-current',j===i))};th.forEach((t,i)=>t.addEventListener('click',()=>go(i)));$$('[data-g]').forEach(b=>b.addEventListener('click',()=>go(c+ +b.dataset.g)));
 let tm;gs.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(want>=0){set(want);want=-1;return}if(gs.scrollLeft+gs.clientWidth>=gs.scrollWidth-4)return set(fs.length-1);let b=0,m=1e9;fs.forEach((f,i)=>{const d=Math.abs(f.getBoundingClientRect().left-gs.getBoundingClientRect().left-parseFloat(getComputedStyle(gs).paddingLeft));if(d<m){m=d;b=i}});set(b)},160)},{passive:true});gs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(c+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(c-1)}})}
// a sideways row with two arrows
$$('[data-rows]').forEach(rw=>{const h=$('.rw',rw.closest('section')),bs=$$('[data-row]',h),ct=$('.rc',h),it=[...rw.children],st=()=>{const b=rw.getBoundingClientRect(),v=it.map((x,i)=>{const r=x.getBoundingClientRect();return r.left>b.left-r.width*.2&&r.right<b.right+r.width*.2?i+1:0}).filter(Boolean),a=v[0]||1,z=v[v.length-1]||1;bs[0].disabled=rw.scrollLeft<4;bs[1].disabled=rw.scrollLeft+rw.clientWidth>rw.scrollWidth-4;ct.textContent=(a===z?a:a+'-'+z)+' из '+it.length};bs.forEach(b=>b.addEventListener('click',()=>rw.scrollBy({left:+b.dataset.row*(it[1].offsetLeft-it[0].offsetLeft),behavior:'smooth'})));rw.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st()});
// sideways menus, a fade on the side where there is more, and the chosen item is brought into view
$$('.pb-bar nav,.tfr,.vn').forEach(n=>{const f=()=>{n.classList.toggle('mo',n.scrollLeft+n.clientWidth<n.scrollWidth-6);n.classList.toggle('mls',n.scrollLeft>6)};n.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);document.fonts.ready.then(f);f()});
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
const fq=$('#fq'),say=t=>[['kaspi','каспи'],['ozon','озон'],['impegra','импегра'],['whatsapp','ватсап вотсап']].reduce((a,[k,v])=>a.includes(k)?a+' '+v:a,t);if(fq){const all=$$('.vq details'),was=all.map(d=>d.open),N=all.length,pl=n=>n+(n%10===1&&n%100!==11?' ответ':n%10>1&&n%10<5&&(n%100<10||n%100>20)?' ответа':' ответов');fq.addEventListener('input',()=>{const w=ws(fq.value);let n=0;all.forEach((d,i)=>{const t=say(nz(d.textContent)),o=w.every(x=>t.includes(x));d.hidden=!o;n+=o;d.open=w.length?o&&n<4:was[i]});$$('.vq').forEach(s=>s.hidden=!$$('details:not([hidden])',s).length);$('#fno').hidden=n>0;$('#fcnt').textContent=pl(w.length?n:N);$$('.vn a').forEach(a=>{const k=$$('details:not([hidden])',$(a.hash)).length;$('span',a).textContent=k;a.classList.toggle('z',!k)})});
 const clr=()=>{if(fq.value){fq.value='';fq.dispatchEvent(new Event('input'))}};$$('.vn a').forEach(a=>a.addEventListener('click',clr));
 const one=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));if(t&&t.matches('details')){clr();t.open=true;t.scrollIntoView({block:'center'})}};one();addEventListener('hashchange',one);
spy($('.vn'),.45)}
// QR codes
tabs($('.qt'),i=>$$('.qpi').forEach((v,j)=>v.hidden=j!==i));
$$('[data-copy]').forEach(b=>{const t=b.textContent;b.addEventListener('click',async()=>{let ok=true;try{await navigator.clipboard.writeText(b.dataset.copy)}catch(e){const i=document.createElement('textarea');i.value=b.dataset.copy;b.after(i);i.select();ok=document.execCommand('copy');i.remove();b.focus()}b.textContent=ok?'Ссылка скопирована':'Не получилось';setTimeout(()=>b.textContent=t,2200)})});
// section menu, and on phones the header with the burger comes back on the way up
if($('#pbar')){spy($('#pbar nav'),.4);let y=scrollY,d=0,no=0;const B=document.body;$('#pbar nav').addEventListener('click',()=>{no=performance.now()+1200;B.classList.remove('hup')});
 addEventListener('scroll',()=>{const n=scrollY,s=n-y;y=n;if(performance.now()<no)return;d=s>0===d>0?d+s:s;if(n<80||d>24)B.classList.remove('hup');else if(d<-40)B.classList.add('hup')},{passive:true})}

tabs($('.jqn'),i=>$$('.jqs').forEach((x,j)=>{x.hidden=i!==j;if(i===j&&i)$('img',x).loading='eager'}));
// on a phone a table and the certificates show one formula at a time
[['.jct','.ct table'],['.jrg','.rgg']].forEach(([a,b])=>{const B=$$(a+' button'),t=$(b);B.forEach((x,i)=>x.addEventListener('click',()=>{t.dataset.s=i;B.forEach((y,j)=>y.setAttribute('aria-pressed',i===j))}))});
// on a phone a long section menu is one line with the current section, a press opens the whole list
['#pbar nav','.dcb nav','#aqn','.cq-l'].forEach(q=>{const n=$(q);if(!n)return;const b=document.createElement('button'),L=()=>$$('a,[role=tab]',n).filter(a=>!a.classList.contains('nil')),o=v=>{n.classList.toggle('pko',v);b.setAttribute('aria-expanded',v)};b.type='button';b.className='pkb';b.innerHTML='<span></span><small></small><i class="dia"></i>';b.setAttribute('aria-expanded',false);n.before(b);n.classList.add('pkn');n.parentElement.classList.add('pkw');
 const u=()=>{const l=L(),i=Math.max(0,l.findIndex(a=>a.classList.contains('on')||a.getAttribute('aria-selected')==='true'));if(!l[i])return;$('span',b).textContent=l[i].textContent;$('small',b).textContent=(i+1)+' из '+l.length};new MutationObserver(u).observe(n,{subtree:true,attributes:true,attributeFilter:['class','aria-selected']});u();
 b.addEventListener('click',()=>o(!n.classList.contains('pko')));n.addEventListener('click',e=>{if(e.target.closest('a,[role=tab]'))o(false)});document.addEventListener('click',e=>{if(!n.contains(e.target)&&!b.contains(e.target))o(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('pko')){o(false);b.focus()}})});
// the real blister: press a capsule, the count goes down
{const x=$('.jbx');if(x){const B=$$('button',x),n=$('.jbc b');B.forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);n.textContent=B.filter(q=>q.getAttribute('aria-pressed')!=='true').length}))}}
})();
