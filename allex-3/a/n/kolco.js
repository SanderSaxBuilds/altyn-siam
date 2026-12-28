/* Кольцо с вибрацией: sand on a plate that hums under the finger, and two drops that shiver when they meet. WebGL2, runs only while on screen */
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s);
const mk=cv=>cv&&(cv.addEventListener('webglcontextlost',()=>flat(cv)),0)||cv&&cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});
/* no WebGL on the phone: the same picture as a plain drawing, a tap still changes the pattern */
const flat=o=>{if(o.dataset.fl)return;o.dataset.fl=1;const c=document.createElement('canvas');c.id=o.id;c.setAttribute('aria-label',o.getAttribute('aria-label')||'');o.replaceWith(c);const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d'),W=c.width,H=c.height,m=Math.min(W,H)*.46;
if(o.id==='drops'){[[-.52,'#FF8A3A','#E8480A'],[.52,'#5B7DFF','#12207A']].forEach(([k,a,b])=>{const X=W/2+k*m,Y=H*.54,R=m*.5,g=x.createRadialGradient(X-R*.35,Y-R*.4,R*.1,X,Y,R);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,7);x.fill()});return}
let k=0;const T=[[4,3],[6,2],[0,4],[8,2],[3,4],[5,3]],go=()=>{const[n,q]=T[k++%T.length];x.clearRect(0,0,W,H);const X=W/2,Y=H/2,f=.62;x.fillStyle='#0E1C5E';x.beginPath();x.ellipse(X,Y+m*.07,m,m*f,0,0,7);x.fill();x.fillStyle='#07103A';x.beginPath();x.ellipse(X,Y,m,m*f,0,0,7);x.fill();x.fillStyle='#FF8A3A';for(let i=0;i<60000;i++){const a=Math.random()*6.2832,s=Math.sqrt(Math.random())*.97,v=Math.cos(n*a)*Math.sin(q*Math.PI*s);if(Math.abs(v)<.05)x.fillRect(X+Math.cos(a)*s*m,Y+Math.sin(a)*s*m*f,1.6*d,1.6*d)}};go();c.addEventListener('pointerdown',go)};
const P=(gl,v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}};
const fit=(cv,gl,m)=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,r.width<700?2:m),w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);return[w,h,d]};
const loop=(el,f)=>{let on=0,t0=0;const go=t=>{if(!on)return;const dt=Math.min((t-t0)/1000,.05);t0=t;f(t/1000,dt);requestAnimationFrame(go)};new IntersectionObserver(E=>{const v=E[0].isIntersecting;if(v&&!on){on=1;t0=performance.now();if(still){on=0;f(1,.016)}else requestAnimationFrame(go)}else if(!v)on=0},{rootMargin:'60px'}).observe(el)};
/* ---------- the plate */
{const cv=$('#plate'),gl=mk(cv);if(gl){
const N=innerWidth<700?9000:17000,G=192,x=new Float32Array(N),y=new Float32Array(N),z=new Float32Array(N),vz=new Float32Array(N),out=new Float32Array(N*4);
for(let i=0;i<N;i++){const a=Math.random()*6.2832,r=Math.sqrt(Math.random())*.97;x[i]=Math.cos(a)*r;y[i]=Math.sin(a)*r}
/* round plate: Bessel waves, sand gathers where the plate stands still */
const J=(n,v)=>{let s=0;for(let i=0;i<64;i++){const t=(i+.5)/64*Math.PI;s+=Math.cos(n*t-v*Math.sin(t))}return s/64};
const M=[[4,11.06],[0,14.93],[6,13.59],[3,16.22],[8,16.04],[5,18.98],[2,17.96],[10,18.43],[7,21.64]],F=new Float32Array(G*G);let gx=new Float32Array(G*G),gy=new Float32Array(G*G),mi=-1;
const mode=i=>{i%=M.length;if(i===mi)return;mi=i;const[n,k]=M[i],T=new Float32Array(260);let mx=0;for(let j=0;j<260;j++){T[j]=J(n,k*j/256);if(j>10)mx=Math.max(mx,Math.abs(T[j]))}
 for(let b=0;b<G;b++)for(let a=0;a<G;a++){const X=(a+.5)/G*2-1,Y=(b+.5)/G*2-1,r=Math.min(Math.hypot(X,Y),1),q=r*256,l=q|0,v=(T[l]+(T[l+1]-T[l])*(q-l))/mx*Math.cos(n*Math.atan2(Y,X));F[b*G+a]=v*v}
 for(let b=0;b<G;b++)for(let a=0;a<G;a++){const c=(p,q)=>F[Math.max(0,Math.min(G-1,q))*G+Math.max(0,Math.min(G-1,p))];gx[b*G+a]=(c(a+1,b)-c(a-1,b))*G/4;gy[b*G+a]=(c(a,b+1)-c(a,b-1))*G/4}};mode(0);
const bg=P(gl,`in vec2 q;out vec2 v;void main(){v=q;gl_Position=vec4(q,0.,1.);}`,`in vec2 v;out vec4 o;uniform vec2 R;uniform float T,E,Y0,SC;uniform vec4 W[6];
void main(){vec2 s=v*R/min(R.x,R.y);s=(s-vec2(0.,Y0))/SC;float c=.60,d=3.4;/* back onto the tilted plate */float zz=s.y/(c-s.y*.8/d);float k=d/(d+zz*.8);vec2 p=vec2(s.x/k,zz);float r=length(p);float aa=2.2/(min(R.x,R.y)*SC*.5);
float a=smoothstep(1.+aa,1.-aa,r);vec2 e=vec2(s.x,s.y+.075);float zz2=e.y/(c-e.y*.8/d),k2=d/(d+zz2*.8);float r2=length(vec2(e.x/k2,zz2));float side=smoothstep(1.+aa,1.-aa,r2);
float w=0.;for(int i=0;i<6;i++){float l=length(p-W[i].xy),t=W[i].z;w+=W[i].w*sin((l-t*1.5)*30.)*exp(-abs(l-t*1.5)*7.)*exp(-t*2.4);}
float an=atan(p.y,p.x);float br=.5+.5*sin(r*420.);vec3 col=mix(vec3(.012,.030,.115),vec3(.035,.085,.30),pow(.5+.5*cos(an*2.+1.1+w*1.4),3.)*(.55+.45*r))+br*.006;
col+=vec3(.10,.24,.85)*pow(.5+.5*cos(an*2.+1.1+w*2.),14.)*.42*(.3+r);col+=vec3(.9,.45,.2)*pow(.5+.5*cos(an-2.3+w),40.)*.35*r;col+=vec3(.25,.5,1.)*w*.35;
col+=vec3(.55,.75,1.)*smoothstep(.975,.992,r)*(.35+.65*pow(.5+.5*cos(an-1.9),3.));
vec3 sd=mix(vec3(.02,.04,.12),vec3(.30,.45,.9),pow(.5+.5*cos(s.x*3.2+.9),6.));vec3 cc=mix(sd*.55,col,a);float al=max(a,side);
vec2 g=vec2(s.x,s.y+.22);float sh=exp(-dot(g*vec2(.95,1.9),g*vec2(.95,1.9))*2.2)*.55*(1.-al);o=vec4(cc*al,al+sh);}`);
const pt=P(gl,`in vec4 q;uniform vec2 R;uniform float Y0,SC,D;out float h,l;void main(){float c=.60,d=3.4;float k=d/(d+q.y*.8);vec2 s=vec2(q.x*k,q.y*c*k+q.z*.8*k);vec2 v=(s*SC+vec2(0.,Y0))*min(R.x,R.y)/R;gl_Position=vec4(v,0.,1.);gl_PointSize=max(1.4*D,q.w*k*SC*min(R.x,R.y)*.0052);h=q.z;l=q.w;}`,
`in float h,l;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);float a=smoothstep(1.,.55,r);vec3 n=vec3(p.x,-p.y,sqrt(max(1.-r,0.)));float d=max(dot(n,normalize(vec3(-.5,.7,.5))),0.);vec3 c=mix(vec3(1.,.30,.06),vec3(1.,.62,.28),l-.6)*(.45+.95*d)+vec3(1.,.9,.7)*smoothstep(.02,.16,h)*.35;o=vec4(c*a,a);}`);
const bq=gl.createBuffer(),A=gl.createVertexArray();gl.bindVertexArray(A);gl.bindBuffer(gl.ARRAY_BUFFER,bq);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);let L=gl.getAttribLocation(bg.p,'q');gl.enableVertexAttribArray(L);gl.vertexAttribPointer(L,2,gl.FLOAT,false,0,0);
const bp=gl.createBuffer(),B=gl.createVertexArray();gl.bindVertexArray(B);gl.bindBuffer(gl.ARRAY_BUFFER,bp);gl.bufferData(gl.ARRAY_BUFFER,out.byteLength,gl.DYNAMIC_DRAW);L=gl.getAttribLocation(pt.p,'q');gl.enableVertexAttribArray(L);gl.vertexAttribPointer(L,4,gl.FLOAT,false,0,0);
for(let i=0;i<N;i++)out[i*4+3]=.6+Math.random();
const W=[...Array(6)].map(()=>[0,0,9,0]);let E=0,wi=0,geo=[1,1,0,1],mine=0,T=[],last=0,play=[],now=0,ord=0;
const say=$('#say'),again=$('#again');
const beat=(px,py,s,m)=>{E=Math.min(1.25,E*.4+s);W[wi++%6]=[px,py,0,s];if(m!==undefined)mode(m);for(let i=0;i<N;i++){const dx=x[i]-px,dy=y[i]-py,d2=dx*dx+dy*dy;if(d2<.09){const g=(1-d2/.09)*.05*s,l=Math.sqrt(d2)+.01;x[i]+=dx/l*g*Math.random();y[i]+=dy/l*g*Math.random();vz[i]+=g*22*Math.random()}}};
const geom=()=>{const[w,h]=[cv.width,cv.height],m=Math.min(w,h),wide=w/h>1.05;geo=[w,h,wide?.02:.04,wide?1.02:Math.min(.93*w/m,1.3)]};
const spot=e=>{const r=cv.getBoundingClientRect(),m=Math.min(geo[0],geo[1]);let sx=((e.clientX-r.left)/r.width*2-1)*geo[0]/m,sy=(1-(e.clientY-r.top)/r.height*2)*geo[1]/m;sx/=geo[3];sy=(sy-geo[2])/geo[3];const Z=sy/(.60-sy*.8/3.4),k=3.4/(3.4+Z*.8);return[sx/k,Z]};
const stop=()=>{play.forEach(clearTimeout);play=[]};
const run=()=>{stop();if(T.length<2)return;const l=T[T.length-1].t,gap=Math.max(l/(T.length-1),.28),len=l+gap;for(let j=0;j<4;j++)T.forEach((o,i)=>play.push(setTimeout(()=>{beat(o.x,o.y,1,o.m);if(navigator.vibrate)try{navigator.vibrate(45)}catch(e){}},(o.t+j*len)*1000)));say.textContent='Это ваш ритм. Дай ей настучать ответ';again.hidden=false};
let wait=0;const tap=(px,py)=>{stop();const n=performance.now()/1000;if(!T.length||n-last>1.6)T=[];const dt=T.length?n-last:.6;last=n;mine=n;const m=Math.max(0,Math.min(M.length-1,Math.round((.75-dt)*11)+(ord++%2)));T.push({t:T.length?T[T.length-1].t+dt:0,x:px,y:py,m:m});beat(px,py,1,m);if(navigator.vibrate)try{navigator.vibrate(45)}catch(e){}say.textContent=T.length<3?'Ещё пару раз':'Есть ритм. Отпусти, и пластина его повторит';clearTimeout(wait);if(T.length>2)wait=setTimeout(run,1300)};
cv.addEventListener('pointerdown',e=>{const p=spot(e);if(Math.hypot(...p)<1.08)tap(...p)});cv.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();tap(Math.random()*.8-.4,Math.random()*.8-.4)}});again.addEventListener('click',run);
let nb=0,bk=0;const step=(dt)=>{E*=Math.exp(-dt*1.55);for(const w of W)w[2]+=dt;const q=Math.min(E,1),s=Math.sqrt(dt)*.30*q,g=dt*.16*q;for(let i=0;i<N;i++){let X=x[i],Y=y[i];const c=Math.min(G-1,Math.max(0,((Y+1)*.5*G)|0))*G+Math.min(G-1,Math.max(0,((X+1)*.5*G)|0)),f=F[c];if(q>.01){const a=s*f;X+=(Math.random()-.5)*a*2-gx[c]*g;Y+=(Math.random()-.5)*a*2-gy[c]*g;if(z[i]<=0&&Math.random()<f*q*dt*26)vz[i]=(.35+Math.random()*.75)*Math.sqrt(f)*q}
 const r=X*X+Y*Y;if(r>.955){const k=.977/Math.sqrt(r);X*=k;Y*=k}x[i]=X;y[i]=Y;if(z[i]>0||vz[i]>0){vz[i]-=5.2*dt;z[i]+=vz[i]*dt;if(z[i]<0){z[i]=0;vz[i]=0}}}};
const draw=t=>{const[w,h,d]=fit(cv,gl,1.5);geom();for(let i=0;i<N;i++){const j=i*4;out[j]=x[i];out[j+1]=y[i];out[j+2]=z[i]}gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 for(const p of[bg,pt]){gl.useProgram(p.p);gl.uniform2f(p.u.R,w,h);gl.uniform1f(p.u.Y0,geo[2]);gl.uniform1f(p.u.SC,geo[3]);if(p.u.D)gl.uniform1f(p.u.D,d);if(p===bg){gl.uniform4fv(p.u.W,W.flat());gl.bindVertexArray(A);gl.drawArrays(gl.TRIANGLES,0,3)}else{gl.bindVertexArray(B);gl.bindBuffer(gl.ARRAY_BUFFER,bp);gl.bufferSubData(gl.ARRAY_BUFFER,0,out);gl.drawArrays(gl.POINTS,0,N)}}};
for(let i=0;i<150;i++){E=1;step(.03)}E=0;
loop(cv,(t,dt)=>{if(!still){if(performance.now()/1000-mine>9&&!play.length||!mine){nb-=dt;if(nb<0){beat(0,0,bk%2?.7:1,bk%8===0?(mi+1)%M.length:undefined);nb=bk++%2?1.5:.32}}else if(performance.now()/1000-mine>14)play=[];step(dt)}draw(t)});
}else if(cv)flat(cv)}
/* ---------- two drops */
{const cv=$('#drops'),gl=mk(cv);if(gl){
const p=P(gl,`in vec2 q;void main(){gl_Position=vec4(q,0.,1.);}`,`out vec4 o;uniform vec2 R,A,B;uniform float T,S,Q;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
vec2 fl(vec2 p){float r=.36*Q;vec2 a=p-A,b=p-B;float ta=atan(a.y,a.x),tb=atan(b.y,b.x);float w=S*.028*Q;float da=length(a)-r-w*(sin(ta*7.+T*41.)+.6*sin(ta*11.-T*53.))-.010*sin(ta*3.+T*1.3);float db=length(b)-r*.94-w*(sin(tb*8.-T*44.)+.6*sin(tb*13.+T*49.))-.010*sin(tb*3.-T*1.1);float d=sm(da,db,.34*Q);float k=smoothstep(-.17,.17,(da-db)*1.0+.02*sin(p.y*9.+T*2.));return vec2(d,k);}
vec3 env(vec3 r){vec3 c=mix(vec3(.30,.36,.62),vec3(.93,.96,1.),smoothstep(-.6,.8,r.y));c+=vec3(1.6)*smoothstep(.10,.0,abs(r.x+.42)-.16)*smoothstep(.12,.0,abs(r.y-.50)-.20);c+=vec3(.9)*smoothstep(.10,.0,abs(r.x-.62)-.05)*smoothstep(.1,.0,abs(r.y-.05)-.42);return c;}
void main(){vec2 p=(gl_FragCoord.xy*2.-R)/min(R.x,R.y);vec2 f=fl(p);float d=f.x,r=.36*Q;float px=2./min(R.x,R.y);
vec2 s=p-vec2(.05,-.10)*Q;float ds=fl(s).x;float sh=.34*smoothstep(.16*Q,-.10*Q,ds);vec3 sc=mix(vec3(.55,.16,.02),vec3(.03,.07,.28),fl(s).y);
float a=smoothstep(px,-px,d);if(a<=0.){o=vec4(sc*sh,sh);return;}
float e=.006;vec2 g=vec2(fl(p+vec2(e,0)).x-d,fl(p+vec2(0,e)).x-d)/e;float t=clamp(-d/r,0.,1.);float ny=sqrt(max(1.-(1.-t)*(1.-t),0.));vec3 n=normalize(vec3(g*(1.-t)*1.05,ny+.05));vec3 v=vec3(0,0,1),rf=reflect(-v,n);float fr=.05+.95*pow(1.-n.z,4.);
vec3 or=mix(vec3(1.,.20,.02),vec3(1.,.52,.16),t),bl=mix(vec3(.05,.09,.42),vec3(.13,.24,.86),t);vec3 c=mix(or,bl,f.y);
float li=max(dot(n,normalize(vec3(-.5,.7,.6))),0.);vec3 q=c*(.50+.62*li);q+=c*pow(max(dot(n,normalize(vec3(.6,-.75,.25))),0.),2.)*1.5;/* light gathered at the far edge */
float m=f.y*(1.-f.y)*4.;q+=vec3(1.,.72,.55)*m*(.16+.30*S)*t;q=mix(q,env(rf),fr*.75);q+=env(rf)*env(rf)*.045;q=pow(clamp(q,0.,1.),vec3(.88));o=vec4(q*a+sc*sh*(1.-a),a+sh*(1.-a));}`);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const L=gl.getAttribLocation(p.p,'q');gl.enableVertexAttribArray(L);gl.vertexAttribPointer(L,2,gl.FLOAT,false,0,0);gl.useProgram(p.p);
const D=[{x:-.7,y:0,u:0,w:0},{x:.7,y:0,u:0,w:0}];let grab=-1,gx=0,gy=0,used=-99,vib=0;const at=e=>{const r=cv.getBoundingClientRect(),m=Math.min(r.width,r.height);return[((e.clientX-r.left)*2-r.width)/m,(r.height-(e.clientY-r.top)*2)/m]};
cv.addEventListener('pointerdown',e=>{[gx,gy]=at(e);const q=D.map(d=>Math.hypot(d.x-gx,d.y-gy));grab=q[0]<q[1]?0:1;if(Math.min(...q)>.7)grab=-1;else cv.setPointerCapture(e.pointerId);used=performance.now()/1000});
cv.addEventListener('pointermove',e=>{if(grab>=0){[gx,gy]=at(e);used=performance.now()/1000}});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{grab=-1});
let S=0;const u=p.u;loop(cv,(t,dt)=>{const[w,h]=fit(cv,gl,1.5),as=w/h,Q=as>1?1.0:.98,ww=Math.min(as>1?as:1,1.7),idle=performance.now()/1000-used>3.5,ph=t*.5,far=(as>1?.92:.60)*Q,near=.31*Q,q=still?.62:.5+.5*Math.cos(ph),dd=near+(far-near)*Math.pow(q,1.4);
 D.forEach((d,i)=>{const s=i?1:-1;let tx=s*dd,ty=Math.sin(t*.7+i*2.6)*.05*Q+(as>1?-.16:s*-.12-.06);let k=5;if(grab===i){tx=gx;ty=gy;k=60}else if(!idle){tx=d.x;ty=d.y;const o=D[1-i],l=Math.hypot(o.x-d.x,o.y-d.y);if(l<.95*Q){tx=d.x+(o.x-d.x)*.5*(1-.55*Q/Math.max(l,.55*Q));ty=d.y+(o.y-d.y)*.5*(1-.55*Q/Math.max(l,.55*Q));k=10}}
  d.u+=((tx-d.x)*k-d.u*(k>50?14:4.5))*dt;d.w+=((ty-d.y)*k-d.w*(k>50?14:4.5))*dt;d.x+=d.u*dt;d.y+=d.w*dt;if(still){d.x=tx;d.y=ty}d.x=Math.max(-as*1.0,Math.min(as*1.0,d.x));d.y=Math.max(-1,Math.min(1,d.y))});
 const l=Math.hypot(D[0].x-D[1].x,D[0].y-D[1].y),c=Math.max(0,Math.min(1,(1.02*Q-l)/(.55*Q)));S+=(c*c*(.62+.38*Math.sin(t*9.)*Math.sin(t*3.1))-S)*Math.min(1,dt*9);if(grab>=0&&S>.35&&t-vib>.12&&navigator.vibrate){vib=t;try{navigator.vibrate(Math.round(20+60*S))}catch(e){}}
 gl.uniform2f(u.R,w,h);gl.uniform2f(u.A,D[0].x,D[0].y);gl.uniform2f(u.B,D[1].x,D[1].y);gl.uniform1f(u.T,t%600);gl.uniform1f(u.S,still?0:S);gl.uniform1f(u.Q,Q);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)});
}else if(cv)flat(cv)}
})();
