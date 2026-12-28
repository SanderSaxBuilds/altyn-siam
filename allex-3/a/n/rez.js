/* Шипастая резина: the relief as a big drum you turn by hand. Every spike is on its own spring. One WebGL2 canvas, drawn only while it is on screen */
(()=>{
document.querySelectorAll('[data-cmp] .side').forEach(d=>{d.querySelectorAll('img').forEach(i=>i.dataset.c=(/zc-(\w+)/.exec(i.className)||[])[1]);const b=d.querySelector('button[data-c="'+d.dataset.c+'"]');if(b)b.click()});
/* casting: tick the boxes, the WhatsApp message carries the list */
{const s=document.querySelector('[data-cast]');if(s){const B=[...s.querySelectorAll('[data-cs]')],a=s.querySelector('.ask'),go=()=>{const on=B.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.textContent),n=on.length;s.querySelectorAll('[data-lt]').forEach(i=>i.classList.toggle('on',B.find(b=>b.dataset.cs===i.dataset.lt).getAttribute('aria-pressed')==='true'));
a.textContent=n===6?'Заказать все шесть':n?'Заказать '+on.join(', '):'Спросить в WhatsApp';a.href=a.dataset.h+'?text='+encodeURIComponent(n?'Здравствуйте. Хочу заказать Шипастую резину: '+on.join(', ')+'.':'Здравствуйте. Помогите выбрать Шипастую резину.')};B.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');go()}));go()}}
const box=document.querySelector('.z-dr');if(!box)return;const cv=box.querySelector('canvas'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const root=document.querySelector('#obzor'),gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'});
/* which box is on stage: the scene behind takes its pack from here */
const setFx=v=>{document.querySelectorAll('.z-h [data-fx]').forEach(i=>i.removeAttribute('data-fx'));const i=document.querySelector('.z-h [data-sp="'+v+'"] img');if(i)i.setAttribute('data-fx','')};
cv.addEventListener('webglcontextlost',()=>box.classList.add('off'));let cur='';const both=v=>{if(v===cur)return;cur=v;setFx(v);document.querySelectorAll('[data-sb="'+v+'"]').forEach(b=>{if(b.getAttribute('aria-pressed')!=='true')b.click()});document.documentElement.style.setProperty('--z',C[v].ui);load(v)};
const RED=[.80,.025,.035],GRN=[.20,.62,.03],YEL=[.80,.62,.02],VIO=[.28,.04,.60];
/* belts: [y from, y to, height, colour]; bumps: rows of cones (t 0) or balls (t 1) */
const row=(y,n,o,h,r,c,t,x)=>{const a=[];for(let i=0;i<n;i++)a.push({a:(i+o)/n*6.2832,y:y,h,r,c,t:t||0,tt:0,ty:0,...(x||{})});return a};
const C={
xz:{ui:'#FFE13A',body:[.80,.74,.62],belts:[[-1.02,-.58,.05,RED],[-.22,.22,.05,RED],[.58,1.02,.05,RED]],b:[...row(-.8,13,0,.36,.125,RED),...row(0,13,.5,.36,.125,RED),...row(.8,13,0,.36,.125,RED)]},
x7:{ui:'#FF4A6E',body:[.80,.88,.86],belts:[[-.46,.46,.05,GRN]],b:(()=>{const o=[];row(0,10,0,.36,.20,GRN,1).forEach(b=>{o.push(b);for(let k=0;k<11;k++){const q=k<8?k/8*6.2832:(k-8)/3*6.2832+.4,l=k<8?1.25:.42;o.push({...b,h:.20,r:.042,t:0,tt:Math.cos(q)*l,ty:Math.sin(q)*l,lift:.165,up:.16})}});return o})()},
x5:{ui:'#3E9BFF',body:[.86,.87,.88],belts:[[-.66,.66,.06,RED]],b:[...row(-.33,12,0,.34,.13,RED),...row(.33,12,.5,.34,.13,RED)]},
x2:{ui:'#2CF09A',body:[.92,.84,.46],belts:[[-1.0,-.52,.06,RED]],b:[...row(-.76,13,0,.34,.13,RED),...[0,1,2,3,4].flatMap(k=>[0,1,2,3,4].map(i=>({a:k/5*6.2832+.2,y:-.27+i*.30,h:.40,r:.115,c:YEL,t:0,tt:0,ty:.30,up:-.05}))),...[0,1,2,3,4].flatMap(k=>[...Array(19)].map((_,i)=>({a:k/5*6.2832+.2,y:-.40+i*.078,h:.07,r:.088,c:YEL,t:1,tt:0,ty:0,up:-.06})))]},
x8:{ui:'#FF9A3A',body:[.80,.58,.32],belts:[[-.72,-.20,.06,RED]],b:[...row(-.46,13,0,.36,.13,RED),...row(.50,6,.2,.30,.20,VIO,1,{up:-.09}),...[0,1,2,3,4,5].flatMap(k=>[0,1,2,3,4].map(i=>({a:(k+.2)/6*6.2832,y:.50,h:.40,r:.030,c:VIO,t:0,tt:(i-2)*.36,ty:.45-(i%2)*.55,lift:.17,up:.07})))]},
x3:{ui:'#DCE8FF',body:[.84,.93,.89],belts:[[-1.05,1.05,.05,GRN]],b:[...row(-.70,10,0,.34,.215,GRN,1),...row(0,10,.5,.34,.215,GRN,1),...row(.70,10,0,.34,.215,GRN,1)]}};
if(!gl){box.classList.add('off');addEventListener('DOMContentLoaded',()=>0);document.querySelectorAll('[data-sb]').forEach(b=>b.addEventListener('click',()=>{setFx(b.dataset.sb)}));return}
const HD=`#version 300 es
precision highp float;
uniform mat4 M;uniform float SP,TM;uniform vec3 EY,UI;
const float RD=1.0;
vec3 cyl(float a,float y,float r){return vec3(sin(a)*r,y,cos(a)*r);}
`;
const LIT=`
vec3 env(vec3 r){float az=atan(r.x,r.z),el=r.y;vec3 c=vec3(.018,.02,.03)+vec3(.05,.055,.07)*smoothstep(-.4,1.,el);
c+=vec3(1.,.96,.9)*2.6*(smoothstep(.20,.03,abs(az+1.02))+.35*smoothstep(.55,.1,abs(az+1.02)))*smoothstep(1.,.55,abs(el));
c+=UI*2.1*(smoothstep(.30,.05,abs(az-1.30))+.4*smoothstep(.8,.1,abs(az-1.30)))*smoothstep(1.,.4,abs(el));
c+=vec3(.2,.55,1.)*1.1*smoothstep(.22,.03,abs(az+2.1));
c+=vec3(1.,.95,.88)*.9*smoothstep(.55,.95,el);return c;}
vec3 dif(vec3 n){return vec3(.10,.10,.13)+vec3(1.,.95,.88)*.95*max(dot(n,normalize(vec3(-.75,.35,.62))),0.)+UI*.55*max(dot(n,normalize(vec3(.95,.1,.15))),0.)+vec3(1.)*.30*max(n.y,0.)+vec3(.25)*max(n.z,0.);}
vec3 fin(vec3 c){c*=1.12;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
`;
const P=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u,a:n=>gl.getAttribLocation(p,n)}};
/* drum: metal between the belts, rubber on them */
const body=P(HD+`in vec2 q;uniform vec4 BL[4];uniform vec3 BC[4];out vec3 wp,wn;out float yy,aa;
float rad(float y){float r=RD;for(int i=0;i<4;i++){vec4 b=BL[i];if(b.w>0.)r+=b.z*b.w*smoothstep(b.x-.012,b.x+.03,y)*smoothstep(b.y+.012,b.y-.03,y);}return r;}
void main(){float a=q.x,y=q.y,r=rad(y),d=(rad(y+.006)-rad(y-.006))/.012;vec3 p=cyl(a,y,r);wp=p;wn=normalize(vec3(sin(a),-d,cos(a)));yy=y;aa=a-SP;gl_Position=M*vec4(p,1.);}`,
HD+LIT+`in vec3 wp,wn;in float yy,aa;uniform vec4 BL[4];uniform vec3 BC[4];uniform vec3 BO;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 n=normalize(wn),v=normalize(EY-wp);float m=0.,sh=1.;vec3 bc=vec3(0);for(int i=0;i<4;i++){vec4 b=BL[i];if(b.w<=0.)continue;float k=smoothstep(b.x-.004,b.x+.004,yy)*smoothstep(b.y+.004,b.y-.004,yy)*step(.02,b.w);m=max(m,k);bc=mix(bc,BC[i],k);float e=min(abs(yy-b.x),abs(yy-b.y));sh*=mix(1.,.45+.55*smoothstep(0.,.11,e),b.w*(1.-k));}
float g=(h(vec2(floor(yy*520.),3.))-.5)*.6+(h(vec2(floor(yy*170.),9.))-.5)*.5;vec3 r=reflect(-v,normalize(n+vec3(g*.05,g*.16,0.)));float f=pow(1.-max(dot(n,v),0.),5.);
vec3 met=BO*(env(r)*.85+env(normalize(r+vec3(.25,0,0)))*.25+env(normalize(r-vec3(.25,0,0)))*.25)*(.72+.28*f)+BO*dif(n)*.10;met*=sh*mix(.22,1.,smoothstep(.0,.62,dot(n,v)))*(1.+g*.16);met+=BO*UI*.35*pow(1.-max(dot(n,v),0.),3.)*smoothstep(-.2,.6,n.x);
vec3 rub=bc*dif(n)*1.05+env(reflect(-v,n))*(.035+.5*f);o=vec4(fin(mix(met,rub,m)),1.);}`);
const bump=P(HD+`in vec2 q;in vec4 i0;in vec4 i1;in vec4 i2;in vec3 i3;out vec3 wp,wn,cl;out float hh;
vec3 loc(float a,float v){float H=i0.z*i3.z,W=i0.w*(.55+.45*i3.z);float r,h;if(i1.w<.5){h=v*H;r=W*(pow(1.-v,1.12)*.72+.42*exp(-v*9.)+.075*sqrt(max(1.-v*v,0.))*step(.05,W));if(v>.985)r=0.;}else{float p=3.14159*(.10+.90*v);h=W*(.80-cos(p)*1.0)+.0;h=max(h,0.);r=W*sin(p)+W*.35*exp(-v*14.);if(v>.985)r=0.;}
vec3 ax=vec3(i2.x,i2.y,1.);ax/=length(ax);float k=h/max(H,.02);vec2 b=i3.xy*k*k*H*1.25;
vec3 s=vec3(cos(a)*r,sin(a)*r,i2.w)+ax*(h+i2.z)+vec3(b,-dot(b,b)*.6/max(H,.05));return s;}
vec3 wo(vec3 s){float th=i0.x+SP;vec3 n=vec3(sin(th),0,cos(th)),t=vec3(cos(th),0,-sin(th));vec3 p=n*(RD+.045)+vec3(0,i0.y,0)+t*s.x+vec3(0,s.y,0)+n*s.z;p-=n*(s.x*s.x*.5/RD)*step(s.z,.05);return p;}
void main(){float a=q.x,v=q.y,e=.02;vec3 p=wo(loc(a,v)),pa=wo(loc(a+e,min(v,.95))),pb=wo(loc(a,min(v,.95)+e)),p0=wo(loc(a,min(v,.95)));vec3 n=cross(pa-p0,pb-p0);wn=normalize(n+1e-7);wp=p;cl=i1.rgb;hh=v;gl_Position=M*vec4(p,1.);}`,
HD+LIT+`in vec3 wp,wn,cl;in float hh;uniform float BK;out vec4 o;void main(){vec3 n=normalize(wn),v=normalize(EY-wp);if(dot(n,v)<0.)n=-n;float f=pow(1.-max(dot(n,v),0.),4.);float ao=mix(.38,1.,smoothstep(0.,.42,hh));
vec3 r=reflect(-v,n);vec3 tr=cl*(UI*.5+vec3(.5))*pow(max(dot(-v,normalize(vec3(.9,.2,.2)))*.5+.5,0.),2.)*smoothstep(.2,1.,hh)*.55;
vec3 c=cl*dif(n)*1.12*ao+tr*ao+env(r)*(.05+.55*f)*ao;o=vec4(fin(c),1.);}`);
/* soft dark ring where a bump sits on the drum */
const foot=P(HD+`in vec2 q;in vec4 i0;in vec4 i1;in vec4 i2;in vec3 i3;out vec2 u;out float al;void main(){u=q;float w=i0.w*2.5*i3.z;float th=i0.x+SP+q.x*w;al=i2.z>.01?0.:i3.z;gl_Position=M*vec4(cyl(th,i0.y+q.y*w-.02,RD+.062),1.);}`,
`#version 300 es
precision highp float;in vec2 u;in float al;out vec4 o;void main(){float d=length(u);o=vec4(0.,0.,0.,al*.62*smoothstep(1.,.28,d));}`);
const buf=(d,t)=>{const b=gl.createBuffer();gl.bindBuffer(t||gl.ARRAY_BUFFER,b);gl.bufferData(t||gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
const grid=(nx,ny,f)=>{const v=[],x=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(...f(i/nx,j/ny));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;x.push(a,a+1,b,b,a+1,b+1)}return{v:new Float32Array(v),x:new Uint16Array(x)}};
const G1=grid(90,420,(u,v)=>[(u-.5)*3.6,(v-.5)*9]),G2=grid(20,14,(u,v)=>[u*6.28318,v]),G3=grid(6,6,(u,v)=>[u*2-1,v*2-1]);
const MX=160,dyn=gl.createBuffer(),sta=gl.createBuffer();const S0=new Float32Array(MX*12),D0=new Float32Array(MX*3);
const vao=(pr,g,inst)=>{const a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,buf(g.v));let l=pr.a('q');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);buf(g.x,gl.ELEMENT_ARRAY_BUFFER);
 if(inst){gl.bindBuffer(gl.ARRAY_BUFFER,sta);['i0','i1','i2'].forEach((n,k)=>{l=pr.a(n);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,48,k*16);gl.vertexAttribDivisor(l,1)});gl.bindBuffer(gl.ARRAY_BUFFER,dyn);l=pr.a('i3');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,12,0);gl.vertexAttribDivisor(l,1)}gl.bindVertexArray(null);return a};
gl.bindBuffer(gl.ARRAY_BUFFER,sta);gl.bufferData(gl.ARRAY_BUFFER,S0.byteLength,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,dyn);gl.bufferData(gl.ARRAY_BUFFER,D0.byteLength,gl.DYNAMIC_DRAW);
const A1=vao(body,G1),A2=vao(bump,G2,1),A3=vao(foot,G3,1);
let B=[],BL=new Float32Array(16),BC=new Float32Array(12),BO=[1,1,1],UI=[1,.2,.2],spin=.3,vs=.16,nx=null,tsw=0,bw=0;
const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
const put=v=>{const c=C[v];B=c.b.map((b,i)=>({...b,x:0,z:0,vx:0,vz:0,s:0,vs:0,d:(b.y+1.2)*.13+((b.a*7)%1)*.12}));BL.fill(0);c.belts.forEach((b,i)=>{BL.set([b[0],b[1],b[2],0],i*4);BC.set(b[3],i*3)});BO=c.body;UI=hex(c.ui);B.forEach((b,i)=>S0.set([b.a,b.y,b.h,b.r,...b.c,b.t,b.tt,b.ty,b.lift||0,b.up||0],i*12));gl.bindBuffer(gl.ARRAY_BUFFER,sta);gl.bufferSubData(gl.ARRAY_BUFFER,0,S0);tsw=0;bw=0;if(still){B.forEach(b=>b.s=1);bw=1}};
const load=v=>{if(!B.length||still)put(v);else nx=v;if(still)requestAnimationFrame(()=>frame(0,1))};
/* camera */
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o};
let W=0,H=0,cam={};const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,r.width<700?2:1.5),w=Math.round(r.width*d),h=Math.round(r.height*d);if(w!==W||h!==H){W=cv.width=w;H=cv.height=h}
 const as=W/H,wide=as>1.05,F=2.6,D=wide?4.25:Math.max(4.4,F*1.62/as),ox=wide?.31:0,oy=0;cam={as,F,D,ox,oy};const n=.5,f=12,p=new Float32Array([F/as,0,0,0, 0,F,0,0, -ox,-oy,-(f+n)/(f-n),-1, 0,0,-2*f*n/(f-n),0]);const v=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,-D,1]);cam.m=mul(p,v)};
/* finger to the surface */
const hitp=(cx,cy)=>{const r=cv.getBoundingClientRect(),x=((cx-r.left)/r.width*2-1-cam.ox)*cam.as/cam.F,y=(1-(cy-r.top)/r.height*2-cam.oy)/cam.F,D=cam.D,a=x*x+1,b=-D*2,c=D*D-1.25*1.25,q=b*b-4*a*c;if(q<0)return null;const t=(-b-Math.sqrt(q))/(2*a);return{x:x*t,y:y*t,a:Math.atan2(x*t,D-t)}};
let f0=null,dn=0,touched=0;const mv=e=>{const p=hitp(e.clientX,e.clientY),n=performance.now();if(!p){f0=null;return}if(f0){const dt=Math.max(n-f0.n,8)/1000,da=p.a-f0.a,dy=p.y-f0.y;p.va=Math.max(-7,Math.min(7,da/dt));p.vy=Math.max(-7,Math.min(7,dy/dt));if(dn){spin+=da;vs=p.va*.8}}else p.va=p.vy=0;p.n=n;f0=p;touched=1};
cv.addEventListener('pointerdown',e=>{dn=1;f0=null;mv(e);box.classList.add('did')});cv.addEventListener('pointermove',mv);addEventListener('pointerup',()=>{dn=0});cv.addEventListener('pointerleave',()=>{f0=null});cv.addEventListener('pointercancel',()=>{dn=0;f0=null});
let on=0,t0=0;const wrap=a=>{a%=6.28318;return a>3.14159?a-6.28318:a<-3.14159?a+6.28318:a};
const frame=(t,once)=>{if(!on&&!once)return;const dt=Math.min((t-t0)/1000||.016,.04);t0=t;size();if(!W||!H){requestAnimationFrame(frame);return}
 if(!still){vs+=((dn?0:.16)-vs)*dt*(dn?6:1.3);if(!dn)spin+=vs*dt;tsw+=dt}
 if(nx){let q=0;B.forEach(b=>{b.s+=(0-b.s)*Math.min(1,dt*13);q=Math.max(q,b.s)});bw+=(0-bw)*Math.min(1,dt*13);if(q<.03){put(nx);nx=null}}
 else if(!still){bw+=(1-bw)*Math.min(1,dt*8);for(const b of B){if(tsw>b.d){b.vs+=((1-b.s)*210-b.vs*15)*dt;b.s+=b.vs*dt}}}
 const n=performance.now(),F=f0&&n-f0.n<140?f0:null,st=2;
 if(!still)for(let k=0;k<st;k++){const h=dt/st;for(const b of B){let ax=-b.x*150-b.vx*8,az=-b.z*150-b.vz*8;ax+=-vs*2.2+Math.sin(t*.0011+b.a*2.+b.y*3.)*3.2;
  if(F){const da=wrap(b.a+spin-F.a),dy=b.y-F.y,d2=da*da+dy*dy;if(d2<.22){const g=Math.exp(-d2*16);ax+=(da*300+F.va*34)*g;az+=(dy*300+F.vy*34)*g}}
  b.vx+=ax*h;b.vz+=az*h;b.x+=b.vx*h;b.z+=b.vz*h;const l=Math.hypot(b.x,b.z);if(l>1.15){b.x*=1.15/l;b.z*=1.15/l}}}
 B.forEach((b,i)=>{D0[i*3]=b.x;D0[i*3+1]=b.z;D0[i*3+2]=Math.max(b.s,.001)});gl.bindBuffer(gl.ARRAY_BUFFER,dyn);gl.bufferSubData(gl.ARRAY_BUFFER,0,D0);
 for(let i=0;i<4;i++)BL[i*4+3]=BL[i*4+2]?bw:0;
 gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 const com=p=>{gl.useProgram(p.p);const u=p.u;gl.uniformMatrix4fv(u.M,false,cam.m);if(u.SP)gl.uniform1f(u.SP,spin);if(u.EY)gl.uniform3f(u.EY,0,0,cam.D);if(u.UI)gl.uniform3fv(u.UI,UI);if(u.BL)gl.uniform4fv(u.BL,BL);if(u.BC)gl.uniform3fv(u.BC,BC);if(u.BO)gl.uniform3fv(u.BO,BO)};
 com(body);gl.bindVertexArray(A1);gl.drawElements(gl.TRIANGLES,G1.x.length,gl.UNSIGNED_SHORT,0);
 com(foot);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.depthMask(false);gl.bindVertexArray(A3);gl.drawElementsInstanced(gl.TRIANGLES,G3.x.length,gl.UNSIGNED_SHORT,0,B.length);gl.depthMask(true);gl.disable(gl.BLEND);
 com(bump);gl.bindVertexArray(A2);gl.drawElementsInstanced(gl.TRIANGLES,G2.x.length,gl.UNSIGNED_SHORT,0,B.length);
 if(!once)requestAnimationFrame(frame)};
new IntersectionObserver(E=>{const v=E[0].isIntersecting;if(v&&!on){on=1;t0=performance.now();if(still){on=0;frame(0,1)}else requestAnimationFrame(frame)}else if(!v)on=0},{rootMargin:'80px'}).observe(box);
if(still)addEventListener('resize',()=>frame(0,1));
document.querySelectorAll('[data-sb]').forEach(b=>b.addEventListener('click',()=>both(b.dataset.sb)));
const go=()=>both(root.dataset.v||'xz');go();document.readyState==='complete'?go():addEventListener('load',go);
})();
