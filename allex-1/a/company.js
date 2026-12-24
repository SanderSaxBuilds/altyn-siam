// Company page. The letter X is woven on scroll: every thread is a real ribbon, dyed by a/co/bands.png (three Kazakh bands on one diagonal, two Thai bands on the other).
// Loose threads cover the screen, then one after another they leave the net and lie down in the strokes of our X. The blue drop falls last. Touch plucks the threads.
(()=>{const sec=document.querySelector('.co0');if(!sec)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),stage=sec.querySelector('.co0s'),box=sec.querySelector('.cox'),cv=document.createElement('canvas');cv.className='cow';cv.setAttribute('aria-hidden','true');
const g=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;   // without WebGL2 the drawn X stays
const mix=(a,b,t)=>a+(b-a)*t,cl=t=>t<0?0:t>1?1:t,ease=t=>t*t*(3-2*t),rnd=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)};
// both edges of the five strokes, from the outer end to the crossing, in units of the letter. [x,y] line, [x,y,cx,cy] curve
const ST=[{e:[[[-42,0],[213,182,122,41],[405,462]],[[56,0],[281,141,187,0],[453,393]]],f:0,row:72,h:48,len:690},
{e:[[[-12,39],[123,188,56,91],[327,477]],[[-12,39],[183,184,107,64],[384,477]]],f:0,row:48,h:24,len:860},
{e:[[[179,0],[317,126,244,21],[476,360]],[[277,0],[425,102,359,0],[550,285]]],f:0,row:0,h:48,len:880},
{e:[[[1008,0],[832,103,902,0],[575,477]],[[1008,0],[673,477]]],f:1,row:120,h:40,len:870},
{e:[[[795,0],[539,353]],[[888,0],[799,91,842,31],[584,418]]],f:1,row:160,h:40,len:830}];
const D=[[.5637,.8260],[-.5747,.8184]];   // direction of the two diagonals, downwards
const K=44,TW=768;
const flat=e=>{const o=[e[0].slice(0,2)];for(let i=1;i<e.length;i++){const [x,y,cx,cy]=e[i],[a,b]=o[o.length-1];const n=cx===undefined?24:24;for(let k=1;k<=n;k++){const t=k/n;o.push(cx===undefined?[mix(a,x,t),mix(b,y,t)]:[(1-t)*(1-t)*a+2*t*(1-t)*cx+t*t*x,(1-t)*(1-t)*b+2*t*(1-t)*cy+t*t*y])}}
const L=[0];for(let i=1;i<o.length;i++)L.push(L[i-1]+Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));const T=L[L.length-1],r=[];let j=0;for(let k=0;k<K;k++){const d=T*k/(K-1);while(j<L.length-2&&L[j+1]<d)j++;const t=(d-L[j])/(L[j+1]-L[j]||1);r.push([mix(o[j][0],o[j+1][0],t),mix(o[j][1],o[j+1][1],t)])}return r};
ST.forEach(s=>s.E=s.e.map(flat));
const VS=`#version 300 es
precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 b;uniform sampler2D M;uniform vec2 Z,C;uniform float s,L,I;uniform vec4 H;
out float vS,vU,vE,vA;flat out float vI;out vec2 vP;
void main(){int id=int(b.w);vec4 m=texelFetch(M,ivec2(id,0),0),q=texelFetch(M,ivec2(id,1),0);float side=float(gl_VertexID&1)*2.-1.,E=m.x,t=b.y;vec2 d=q.xy,n=vec2(d.y,-d.x);
vec2 rest=C+s*(a.xy-500.),free=C+n*m.y+d*mix(-L,L,t)*q.w,P=mix(free,rest,E),N=normalize(mix(n,a.zw,E));
P+=N*sin(3.14159*E)*(fract(m.z*7.)-.5)*90.;
P+=N*sin(3.14159*t)*m.w;                                                   // a plucked string
float r=length(P-H.xy),k=exp(-H.z*2.6)*smoothstep(H.z*1500.+60.,H.z*1500.-120.,r)*step(0.,H.z);P+=(P-H.xy)/max(r,1.)*sin(r*.045-H.z*22.)*9.*k;   // the shock of the drop
float hw=mix(1.15+q.z*.5,b.x*s*1.06,E);vS=side*1.25;P+=N*side*(hw*1.25);
vU=mix(mix(-L,L,t)*q.w/s*.24+(m.z-.5)*900.,b.z+(m.z-.5)*7.,E);vE=E;vI=b.w;vP=P;vA=smoothstep(0.,.05,min(1.,I*1.6)*1.7-m.z*.7-t);
gl_Position=vec4(P.x/Z.x*2.-1.,1.-P.y/Z.y*2.,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in float vS,vU,vE,vA;flat in float vI;in vec2 vP;uniform sampler2D A,M;uniform vec2 Z,C,G;uniform float T,s;uniform vec4 H,Q;out vec4 o;
void main(){vec4 w=texelFetch(M,ivec2(int(vI),2),0),q=texelFetch(M,ivec2(int(vI),1),0);float S=abs(vS),fw=fwidth(vS);float al=(1.-smoothstep(1.-fw,1.+fw*.3,S))*vA;if(al<.004)discard;
float u=vU/w.z,dv=w.w;vec3 c=texture(A,vec2(u,w.x)).rgb*.5+texture(A,vec2(u,w.x-dv)).rgb*.25+texture(A,vec2(u,w.x+dv)).rgb*.25;c=c*c;c=mix(max(c,vec3(.055,.026,.012)),c,vE);                                        // no thread is quite black while it hangs loose
float px=vU*s,h=sqrt(max(0.,1.-S*S*.86)),bump=.5+.5*sin(px*w.y+vI*3.14159),tw=.94+.10*sin(px*1.9+vS*2.6);
float shade=mix(.34,1.06,h)*tw*mix(1.,mix(.62,1.14,bump),vE);
float far=length((vP-G)/vec2(Z.x*.62,Z.y*.95)),lit=mix(.24,1.5,exp(-far*far*1.5));
float dep=mix(.30+.75*q.z,1.,vE);
float au=smoothstep(.16,.42,c.r-c.b)*smoothstep(.45,.75,c.r);
float ph=dot(vP-C,vec2(.86,.5))/s*.0032-T,sw=pow(.5+.5*cos(ph*6.2832),14.);
vec3 k=c*shade*lit*dep*1.32;k+=(au*vec3(1.,.72,.30)*1.5+c*.5)*sw*h*h*lit*vE*(.55+.45*bump);
float r=length(vP-H.xy),ring=exp(-pow((r-H.z*1150.)/70.,2.))*exp(-H.z*1.7)*step(0.,H.z);k+=(c*1.8+vec3(.32,.20,.07))*ring*h;
vec2 z=(vP-Q.xy)/Q.zw;float quiet=mix(1.,.05,(1.-vE)*smoothstep(1.45,.72,length(z)));k*=quiet*mix(.55,1.,vE);                     // the net goes dark behind the headline
o=vec4(sqrt(k)*al,al);}`;
const sh=(t,x)=>{const q=g.createShader(t);g.shaderSource(q,x);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(q));return q};
const U={};let vb,ib,tM,tA,bad=false;
function gl(){   // everything the graphics card holds, built again if the phone takes the card away for a moment
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){bad=true;return}g.useProgram(P);
for(const n of['A','M','Z','C','s','L','I','H','T','G','Q'])U[n]=g.getUniformLocation(P,n);
vb=g.createBuffer();ib=g.createBuffer();tM=g.createTexture();tA=g.createTexture();
g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tM);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.uniform1i(U.M,1);g.uniform1i(U.A,0);
g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.clearColor(.0431,.0510,.0510,1)}
gl();if(bad)return;
let pitch=2.5,W=0,HH=0,dpr=1,C=[0,0],s=.6,L=1000,N=0,cnt=0,dat=null,th=[],ready=0,q=[0,0,1,1],cap=2;
function mesh(){ // threads of the whole letter for the present size
  pitch=W<600?1.8:dpr>1.4?2.2:2.9;th=[];const V=[],IX=[];let id=0;
  ST.forEach((S,b)=>{const d=D[S.f],nn=[d[1],-d[0]],wd=Math.hypot(...[0,1].map(k=>S.E[1][K-8][k]-S.E[0][K-8][k]))*(b<3?.98:1),n=Math.max(7,Math.round(wd*s/pitch));
    for(let hf=0;hf<2;hf++)for(let i=0;i<n;i++){const f=(i+.5)/n,R=[];for(let k=0;k<K;k++)R.push([mix(S.E[0][k][0],S.E[1][k][0],f),mix(S.E[0][k][1],S.E[1][k][1],f)]);
      let u=(R[K-1][0]-500)*d[0]+(R[K-1][1]-500)*d[1];const us=[];for(let k=K-1;k>=0;k--){if(k<K-1)u-=Math.hypot(R[k+1][0]-R[k][0],R[k+1][1]-R[k][1]);us[k]=u}
      const base=V.length/8;for(let k=0;k<K;k++){const a=R[Math.max(0,k-1)],c=R[Math.min(K-1,k+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,sg=hf?-1:1,x=hf?1000-R[k][0]:R[k][0],y=hf?1000-R[k][1]:R[k][1],nx=(c[1]-a[1])/l*sg,ny=-(c[0]-a[0])/l*sg;
        const w=Math.abs((S.E[1][k][0]-S.E[0][k][0])*(c[1]-a[1])/l-(S.E[1][k][1]-S.E[0][k][1])*(c[0]-a[0])/l)/n/2,v=[x,y,nx,ny,w,k/(K-1),us[k],id];V.push(...v,...v);if(k<K-1){const o=base+k*2;IX.push(o,o+1,o+2,o+1,o+3,o+2)}}
      const m=R[K-10],v0=((m[0]-500)*nn[0]+(m[1]-500)*nn[1])*(hf?-1:1);
      th.push({id,b,hf,f,i,n,d:hf?[-d[0],-d[1]]:d,fam:S.f,v:v0,r:rnd(id*3.1+b+1.7),z:rnd(id*7.7+3.3),a:0,w:0,o:(1-Math.abs(2*f-1))*.88+rnd(id*5.3+9.1)*.12,row:(S.row+f*S.h)/200,dv:S.h/n/3/200,len:S.len,lo:R[0],hi:R[K-1]});id++}});
  N=id;cnt=IX.length;
  g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,32,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,32,16);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(IX),g.STATIC_DRAW)}
// place of every loose thread in the net: even spacing over the whole screen, order kept
function spread(){dat=new Float32Array(TW*3*4);for(const fam of[0,1]){const t=th.filter(x=>x.fam===fam).sort((a,b)=>a.v-b.v),d=D[fam],span=(W*Math.abs(d[1])+HH*Math.abs(d[0]))*.54;t.forEach((x,i)=>x.vf=((i+.5)/t.length*2-1)*span+(x.z-.5)*span/t.length*1.1)}
  th.forEach(x=>{const o=x.id*4;x.vfs=x.vf*(x.hf?-1:1);dat.set([x.d[0],x.d[1],x.z,1],TW*4+o);dat.set([x.row,Math.PI/pitch*.62,x.len,x.dv],TW*8+o)})}
let key='';function fit(){const r=stage.getBoundingClientRect(),b=box.getBoundingClientRect();if(!r.width||!b.width)return;W=r.width;HH=r.height;dpr=Math.min(cap,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(HH*dpr);
  s=b.height/1000;C=[b.left-r.left+b.width*542/1084,b.top-r.top+b.height/2];L=Math.hypot(W,HH)*.62;const h=sec.querySelector('.co0h').getBoundingClientRect();const qw=Math.min(h.width,W*(W<600?1:.44));q=[h.left-r.left+qw/2,h.top-r.top+h.height/2,qw*.80,h.height*(W<600?.7:.86)];const k=[W,s,dpr>1.4].join();if(k!==key){key=k;mesh()}spread();draw()}
const BASE=.6;let sx=0,p=0,pc=0,I=0,T=.12,shock=[0,0,-1,0],run=0,last=0,seen=true,av=16,fr=0,down=false,gx=.36,gy=.3,gt=[.36,.3];
function draw(){if(!ready||!N)return;const b0=BASE*ease(I),pe=b0+(1-b0)*pc;sx=W>900?W*.185*(1-ease(cl(pc/.5))):0;for(const x of th){const e=ease(cl((pe-.05-.60*x.o)/.24)),o=x.id*4;x.e=e;dat[o]=e;dat[o+1]=x.vfs;dat[o+2]=x.r;dat[o+3]=x.a?x.a*Math.sin(x.w*46):0}
  g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tM);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,TW,3,0,g.RGBA,g.FLOAT,dat);
  g.viewport(0,0,cv.width,cv.height);g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(U.Z,W,HH);g.uniform2f(U.C,C[0]+sx,C[1]);g.uniform1f(U.s,s);g.uniform1f(U.L,L);g.uniform1f(U.I,I);g.uniform4f(U.H,...shock);g.uniform1f(U.T,T);g.uniform2f(U.G,W*gx,HH*gy);g.uniform4f(U.Q,...q);
  g.drawElements(g.TRIANGLES,cnt,g.UNSIGNED_SHORT,0)}
const hit=(x,y)=>{shock=[x,y,0,0]};
function state(){sec.classList.toggle('mid',pc>.16);sec.classList.toggle('end',pc>(W<600?.33:.52));const d=pc>.88;if(d!==down){down=d;sec.classList.toggle('drop',d);if(d)setTimeout(()=>{if(down){hit(C[0],C[1]);go()}},330)}}
function tick(n){run=requestAnimationFrame(tick);const dt=n-last,busy=Math.abs(p-pc)>.0004||I<1||shock[2]>=0||th.some(x=>x.a);if(dt<(busy?0:31))return;if(!busy){cancelAnimationFrame(run);run=0;draw();return}last=n;const s1=Math.min(dt,60)/1000;   // nothing to do, the cloth lies still

  if(dt<400){av+=(dt-av)*.06;if(++fr>30&&av>44&&cap>1){cap=Math.max(1,cap-.5);fr=0;av=20;fit()}}
  pc+=(p-pc)*(1-Math.exp(-s1*9));if(Math.abs(p-pc)<.0004)pc=p;I=Math.min(1,I+s1*.55);T+=s1*.085;gx+=(gt[0]-gx)*.05;gy+=(gt[1]-gy)*.05;
  if(shock[2]>=0){shock[2]+=s1;if(shock[2]>2)shock[2]=-1}for(const x of th)if(x.a){x.w+=s1;x.a*=Math.exp(-s1*3.4);if(x.a<.12)x.a=0}state();draw()}
const go=()=>{const on=seen&&ready&&!document.hidden&&!calm.matches;if(on&&!run){last=performance.now();run=requestAnimationFrame(tick)}else if(!on&&run){cancelAnimationFrame(run);run=0}};
const scr=()=>{const r=sec.getBoundingClientRect(),h=r.height-HH;p=Math.max(p,h>40?cl((stage.getBoundingClientRect().top-r.top)/(h*.88)):1);go()}   // woven once, it stays woven;
function still(){p=pc=1;I=1;sec.classList.add('mid','end','drop');draw()}
// pluck: a thread sounds when the finger crosses it
let lp=null;const V2=(x,y)=>[(x-C[0])/s,(y-C[1])/s];
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return;const a=V2(x,y);if(lp){const m=[(a[0]+lp[0])/2,(a[1]+lp[1])/2],up=m[1]<0;for(const t of th){if(t.hf===(up?1:0))continue;const dn=D[t.fam],n=[dn[1],-dn[0]],v=a[0]*n[0]+a[1]*n[1]-t.v,o=lp[0]*n[0]+lp[1]*n[1]-t.v;if(v*o<=0&&v!==o){const c=t.hf?-1:1,X=500+m[0]*c,Y=500+m[1]*c;if(Y>-20&&Y<Math.max(t.hi[1],t.lo[1])+8&&Math.abs((X-500)*n[0]+(Y-500)*n[1]-t.v*c)<30&&(t.fam?X>480:X<560)){t.a=Math.min(9,3.5+Math.hypot(a[0]-lp[0],a[1]-lp[1])*.12);t.w=0}}}}lp=a},{passive:true});
stage.addEventListener('pointerleave',()=>{lp=null;gt=[.36,.3]});
stage.addEventListener('click',e=>{if(pc<.8||calm.matches||e.target.closest('a,button'))return;const r=stage.getBoundingClientRect();hit(e.clientX-r.left,e.clientY-r.top);go()});
const im=new Image(),dye=()=>{g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tA);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR)};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=0;sec.classList.add('flat');go()});cv.addEventListener('webglcontextrestored',()=>{gl();if(bad)return;dye();key='';ready=1;sec.classList.remove('flat');fit();go()});
im.onload=()=>{dye();stage.prepend(cv);sec.classList.add('live');ready=1;fit();scr();pc=p;state();if(calm.matches){sec.classList.remove('live');sec.classList.add('calm');fit();still()}
  addEventListener('scroll',scr,{passive:true});new ResizeObserver(()=>{fit();scr();if(calm.matches)still()}).observe(stage);new IntersectionObserver(E=>{seen=E[0].isIntersecting;go()}).observe(stage);document.addEventListener('visibilitychange',go);calm.addEventListener('change',()=>location.reload());go()};
im.src=(document.body.dataset.r||'')+'a/co/bands.png';
sec.weave=v=>{p=pc=v;I=1;state();draw()};   // for stills
})();

// the rest of the page: the runner of the history, copy buttons, the coin
(()=>{const $=(q,r=document)=>r.querySelector(q),A=(q,r=document)=>[...r.querySelectorAll(q)],col=$('.col'),cor=$('.cor'),L=A('.col>li:not(.cor)');
if(col&&!matchMedia('(prefers-reduced-motion:reduce)').matches){col.classList.add('on');let t=0;const f=()=>{t=0;const r=col.getBoundingClientRect();if(r.bottom<-200&&cor.d)return;const y=Math.max(0,Math.min(r.height,innerHeight*.72-r.top));cor.d=1;cor.style.setProperty('--p',Math.round(y/2)*2+'px');for(const l of L)if(y>l.offsetTop+24)l.classList.add('lit')};const q=()=>{t=t||requestAnimationFrame(f)};addEventListener('scroll',q,{passive:true});addEventListener('resize',q);f()}
const T=$('.cotm');if(T&&!matchMedia('(prefers-reduced-motion:reduce)').matches){T.classList.add('roll');const R=[...T.children];let t=0;const f=()=>{t=0;const r=T.getBoundingClientRect();if(r.bottom<-300||r.top>innerHeight+200)return;for(const l of R){if(l.done)continue;const y=l.getBoundingClientRect().top,k=Math.max(0,Math.min(1,(innerHeight*.9-y)/(innerHeight*.42)));l.style.setProperty('--r',k.toFixed(3));l.classList.toggle('full',k>.62);l.done=k>=1}};const q=()=>{t=t||requestAnimationFrame(f)};addEventListener('scroll',q,{passive:true});addEventListener('resize',q);f()}
const put=async x=>{try{await navigator.clipboard.writeText(x)}catch(e){const a=document.createElement('textarea');a.value=x;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();document.execCommand('copy');a.remove()}};
A('.cosi dl>div').forEach(d=>d.addEventListener('click',e=>{if(!e.target.closest('a,button')&&!String(getSelection()))$('[data-cp]',d).click()}));
A('[data-cp]').forEach(b=>{if(b.closest('.cpb')){let t=0;b.addEventListener('click',async()=>{await put(b.dataset.cp);b.classList.add('ok');clearTimeout(t);t=setTimeout(()=>b.classList.remove('ok'),1600)});return}const was=b.textContent;let t=0;b.addEventListener('click',async()=>{await put(b.dataset.cp);b.textContent='Скопировано';b.classList.add('ok');clearTimeout(t);t=setTimeout(()=>{b.textContent=was;b.classList.remove('ok')},1600)})});
const c=$('#coin');if(c){let n=0;c.addEventListener('click',()=>{n++;c.firstElementChild.style.transform=`rotateY(${n*180}deg)`;c.setAttribute('aria-pressed',n%2?'true':'false')})}
})();
