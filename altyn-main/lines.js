window.PLATES={"h": 48, "top": 8, "first": 10, "bg": [12, 11, 9], "on": [[".zh", 10, 1.2, 0], [".oils", 0, 1, 0.5], [".balms", 1, 0.5, 0.42], [".inh", 2, 0.8, 0.5], [".care", 5, 0.5, 0], [".her", 6, 0.5, 0.36]]};
// Quiet upright threads over each department's own dark ground. Every department has a plate, its goods laid side by side, and the threads are one row of it,
// stretched. Scrolling moves the row over the goods, so the threads shift the way the packs do. a/plates.webp holds the plates one under another.
(()=>{const R=document.documentElement,P=window.PLATES,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,preserveDrawingBuffer:true});if(!g)return;
const FS=`precision highp float;uniform sampler2D A;uniform vec2 Z,S;uniform float N,K,R,T,X,L,F,Q;
vec3 at(float x,float r){return texture2D(A,vec2(x,(K+clamp(r,.01,.99)*.98+.01)/N)).rgb;}
void main(){vec2 p=vec2(gl_FragCoord.x/S.x,Z.y-gl_FragCoord.y/S.y);
 float u=(p.x-Z.x*.5)/X+.5;u=.095+.845*(1.-abs(mod((u-.095)/.845,2.)-1.));                                        // past the plate it goes back the way it came
 float r=R+.035*sin(p.x*.006+T*.23)+.02*sin(p.x*.017-T*.31);r=abs(mod(r+1.,2.)-1.);       // the row leans a little, so the threads never change all at once
 vec3 a=at(u,r);float m=dot(a,vec3(.35,.5,.15));
 float h=fract(sin(floor(p.x*1.25)*12.9898)*4375.85);                                     // the single threads
 float v=clamp(m*1.5*(.55+.9*h),0.,1.);
 float l=exp(-pow((p.y-L)/F,2.)),e=pow(abs(p.x/Z.x-.5)*2.,2.),q=Q*(mix(.2,1.,l)+(Z.x>760.?.15*e:0.));   // stronger at the goods and at the sides, faint behind words
 float hi=v*v*.27*q,lo=(1.-v)*.17*q;
 gl_FragColor=vec4(a/max(m,.25)*.52*hi,hi*.55+lo);}`;
const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(pr,h)}
g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(pr));return}g.useProgram(pr);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
const u={};'Z S N K R T X L F Q'.split(' ').forEach(n=>u[n]=g.getUniformLocation(pr,n));
const im=new Image,go0=(u=>()=>{im.src=u;return im.decode()})((document.currentScript||{src:''}).src.replace(/lines\.js.*/,'')+'a/plates.webp');new Promise(r=>document.readyState=='complete'?r():addEventListener('load',r)).then(go0).then(()=>{
 const N=im.naturalHeight/P.h,W=im.naturalWidth,z=document.querySelector('.zh');g.bindTexture(g.TEXTURE_2D,g.createTexture());
 [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(([a,b])=>g.texParameteri(g.TEXTURE_2D,a,b));g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);
 let w=0,h=0,d=1,t0=0,last=0,run=0,mv=9;
 const H=[...document.querySelectorAll('main>section,main>div')].map(e=>{const k=P.on.find(([s])=>e.matches(s));if(!k)return;let i=e.querySelector(':scope>.th');if(!i){i=document.createElement('i');i.className='th';i.setAttribute('aria-hidden','true');e.prepend(i);e.classList.add('thh')}
  const v=document.createElement('canvas');v.className='thc';i.replaceChildren(v);i.classList.add('thl');return{e,i,v,k:k[1],q:k.slice(2),f:e===z,x:v.getContext('2d')}}).filter(Boolean);
 // the first screen: the threads come out of the goods on the table, each at its own place
 const first=()=>{if(!z)return;const q=document.createElement('canvas');q.width=W;q.height=P.h;const x=q.getContext('2d');x.drawImage(im,0,P.top*P.h,W,P.h,0,0,W,P.h);const sx=Math.max(w,W*1.12);
  document.querySelectorAll('.gds a>img:first-child').forEach(i=>{const r=i.getBoundingClientRect();if(!i.complete||!i.naturalWidth||!r.width)return;const a=((r.left-w/2)/sx+.5)*W,k=r.width/sx*W;x.drawImage(i,i.naturalWidth*.03,i.naturalHeight*.3,i.naturalWidth*.94,i.naturalHeight*.66,a+k*.03,0,k*.94,P.h)});
  g.texSubImage2D(g.TEXTURE_2D,0,0,P.first*P.h,g.RGB,g.UNSIGNED_BYTE,q)};
 const size=()=>{const n=R.clientWidth!==w;w=R.clientWidth;h=innerHeight;d=Math.min(2,devicePixelRatio||1);H.forEach(s=>{const b=s.v.clientHeight;s.v.width=Math.round(w*d);s.v.height=Math.max(1,Math.round(b/4));s.b=b;
   const o=s.e.getBoundingClientRect(),i=[...s.e.querySelectorAll('.g img')].find(i=>i.offsetParent),q=i&&i.getBoundingClientRect();s.l=q?q.top-o.top+q.height*.55:s.f?o.height*.9:o.height/2});
  const m=Math.max(...H.map(s=>s.v.height));if(c.width!==Math.round(w*d)||c.height!==m){c.width=Math.round(w*d);c.height=m}if(n)first()};
 const draw=T=>{for(const s of H){const o=s.e.getBoundingClientRect();if(o.bottom<0||o.top>h)continue;const y=s.v.getBoundingClientRect().top-o.top,k=s.v.height;
  g.viewport(0,0,c.width,k);g.uniform2f(u.Z,w,s.b);g.uniform2f(u.S,d,k/s.b);g.uniform1f(u.N,N);g.uniform1f(u.T,T);g.uniform1f(u.X,Math.max(w,W*1.12));g.uniform1f(u.K,s.k);
  g.uniform1f(u.R,calm?.3:s.f?.25+scrollY/900:.04+(h-o.top)/(o.height+h)*1.5);g.uniform1f(u.L,s.l-y);g.uniform1f(u.F,w>760?300:200);g.uniform1f(u.Q,s.q[w>760?0:1]);
  g.disable(g.BLEND);g.drawArrays(g.TRIANGLES,0,3);s.x.globalCompositeOperation='copy';s.x.drawImage(c,0,c.height-k,c.width,k,0,0,c.width,k)}};
 const f=n=>{if(document.hidden){run=0;return}requestAnimationFrame(f);if(mv>8&&n-last<40)return;last=n;mv++;t0=t0||n;draw((n-t0)/1000)};
 const go=()=>{if(calm)draw(0);else if(!run){run=1;requestAnimationFrame(f)}};
 if(!H.length)return;
 R.classList.add('lnz');size();draw(0);go();addEventListener('scroll',()=>{mv=0;if(calm)draw(0)},{passive:true});
 const re=()=>{size();if(calm)draw(0)};addEventListener('resize',re);new ResizeObserver(re).observe(document.querySelector('main'));document.addEventListener('visibilitychange',go);addEventListener('load',()=>{first();re()});
}).catch(e=>console.warn(e))})();

// ---- first screen: khom loi, the paper lanterns of the northern Thai festival, rise slowly behind the goods and show in the dark floor
(()=>{const z=document.querySelector('.zh.gd');if(!z)return;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,im=new Image,c=document.createElement('canvas'),x=c.getContext('2d');if(!x)return;
const CW=208,CH=288;let w,h,hz,ph,D,L=[],R=[],on=1,run=0,t=40,last=0;
const rnd=(s=>()=>{s=s*16807%2147483647;return s/2147483647})(4711);
// n: how near it is, u: place across, p: start of its climb, k: which of the three, v: how it sways
const all=[...Array(22)].map((_,i)=>{const n=i<4?.86+.14*rnd():i<10?.42+.2*rnd():.14+.16*rnd();return{n,u:((i*.618+.07)%1),p:(i*.377+.1*rnd())%1,k:i%3,v:rnd()*6.28}}).sort((a,b)=>a.n-b.n);
const size=()=>{w=z.clientWidth;h=z.clientHeight;ph=w<=760;D=Math.min(devicePixelRatio||1,ph?2:1.5);c.width=w*D;c.height=h*D;hz=h*parseFloat(getComputedStyle(z).getPropertyValue('--hz')||'60')/100;
L=all.filter((l,i)=>!ph||i%2||l.n>.8);const b=z.getBoundingClientRect();
R=[...z.querySelectorAll('h1,p,.word,.b'),...document.querySelectorAll('header a,header button')].flatMap(e=>{if(e.tagName!='P')return[e.getBoundingClientRect()];const g=document.createRange();g.selectNodeContents(e);return[...g.getClientRects()]}).filter(r=>r.width&&r.height).map(r=>[r.left-b.left,r.top-b.top,r.right-b.left,r.bottom-b.top])};
const draw=()=>{x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,w,h);const S=ph?92:150;
for(const l of L){const q=(l.p+t*(.0062+.0088*l.n))%1,s=S*l.n*(1-.12*q),e=s*CH/CW;
let u=l.u;if(l.n>.7)u=u<.5?-.02+u*.26:1.02-(1-u)*.26; // near ones keep to the sides
const X=u*w+Math.sin(t*.23+l.v)*(5+16*l.n),Y=hz-s*.2-q*(hz+e*1.1),a0=Math.min(1,q*7)*(l.n>.7?1:l.n>.35?.92:.7);
let d=1;for(const r of R){const dx=Math.max(r[0]-X-s*.42,0,X-s*.42-r[2]),dy=Math.max(r[1]-Y-e*.42,0,Y-e*.42-r[3]);d=Math.min(d,Math.hypot(dx,dy)/34)}
const a=a0*(.16+.84*d)*(1+.05*Math.sin(t*2.1+l.v*3)),i=l.k+(l.n>.7||l.n<.3?l.n>.7?0:3:0),r=Math.sin(t*.31+l.v*2)*.05;
x.save();x.translate(X,Y);
const g=x.createRadialGradient(0,e*.15,0,0,e*.15,s*1.25);g.addColorStop(0,`rgba(255,150,60,${.20*a})`);g.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=g;x.fillRect(-s*1.3,-s*1.2,s*2.6,s*2.8);
x.rotate(r);x.globalAlpha=Math.min(1,a);x.drawImage(im,i*CW,0,CW,CH,-s/2,-e/2,s,e);x.restore();
const f=hz-Y,ra=a*.30*Math.max(0,1-f/(h*.42));if(ra>.01){x.save();x.translate(X,hz+f*.62);x.scale(1,-.8);x.globalAlpha=ra;x.drawImage(im,(l.k+3)*CW,0,CW,CH,-s/2,-e/2,s,e);x.restore()}}};
const f=n=>{if(!on||document.hidden){run=0;return}requestAnimationFrame(f);t+=Math.min(.05,(n-last)/1000);last=n;draw()};
const go=()=>{if(calm)draw();else if(!run&&on){run=1;last=performance.now();requestAnimationFrame(f)}};
im.onload=()=>{c.className='sk';c.setAttribute('aria-hidden','true');z.prepend(c);size();draw();z.classList.add('lan');go();
new ResizeObserver(()=>{size();draw()}).observe(z);new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;go()}).observe(z);document.addEventListener('visibilitychange',go)};
im.src=(document.querySelector('link[href*="mix.css"]').getAttribute('href').replace(/mix\.css.*/,''))+'a/lan.webp'})();
// ---- pictures come long before the thumb gets there, what is on the screen goes first, the rest of the page comes quietly when the line is free
(()=>{const I=[...document.querySelectorAll('img[loading=lazy]')],wait=new Set,go=(i,f)=>{if(f)i.fetchPriority='high';if(i.loading=='eager')return;wait.add(i);const d=()=>{wait.delete(i);i.removeEventListener('load',d);i.removeEventListener('error',d);more()};i.addEventListener('load',d);i.addEventListener('error',d);i.loading='eager';if(i.complete&&i.currentSrc)d()};
let ok=0,n=0;const save=navigator.connection&&navigator.connection.saveData,more=()=>{if(!ok||save)return;while(wait.size<2&&n<I.length)go(I[n++])};
const ob=(m,fn)=>{const o=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);fn(e.target)}}),{rootMargin:m});return o};
const a=ob('250px 60px',i=>go(i,1)),b=ob('1500px 300px',i=>go(i)),p=ob('900px 200px',i=>i.classList.remove('lz'));
I.forEach(i=>{a.observe(i);b.observe(i)});document.querySelectorAll('.bo.lz').forEach(i=>p.observe(i));
const st=()=>setTimeout(()=>{ok=1;more()},300);document.readyState=='complete'?st():addEventListener('load',st)})();
// plants and small drawings move only while they are on the screen
{const o=new IntersectionObserver(L=>L.forEach(e=>e.target.classList.toggle('go4',e.isIntersecting)));document.querySelectorAll('.bo,.zh .wab,.chh .st4').forEach(e=>o.observe(e))}
