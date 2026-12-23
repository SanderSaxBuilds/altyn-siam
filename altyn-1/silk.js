// Moving silk. One WebGL canvas for the whole site, it draws only the block that is on screen, every other block keeps its last frame.
// <div data-silk="KEY"> is a block. Elements with data-l="KEY" inside it are lights; their floor height is padding-bottom / .36, as in .st. Keys: m mango, j jade, r red, s saffron, c jade shot with mango, h mango shot with jade, a night, red and mango
(()=>{const H=[...document.querySelectorAll('[data-silk]')];if(!H.length)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),gl=document.createElement('canvas'),g=gl.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'}),still=()=>document.documentElement.classList.remove('moves');if(!g)return still();
const N=8,hex=c=>[1,3,5].map(i=>(parseInt(c.substr(i,2),16)/255)**2.2);
// valley, cloth, ridge
const C={m:['#FF7A12','#FFB822','#FFE58A'],j:['#00563E','#0B8F63','#7FE0A6'],r:['#A80F1C','#D4202B','#FF8A1F'],n:['#00241B','#00573F','#00674B'],s:['#D4202B','#FF8A1F','#FFC22E'],c:['#00563E','#0B8F63','#FFC22E'],h:['#0B8F63','#FFB822','#FFE58A'],a:['#05130E','#D4202B','#FFC22E']};for(const k in C)C[k]=C[k].map(hex);
const FS=`precision highp float;uniform vec2 Z;uniform float T,K,M;uniform vec4 R[${N}];uniform vec3 A[${N}],B[${N}],D[${N}];uniform vec2 S[${N}];uniform vec3 b0,b1,b2;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fold(float a){a=.5+.5*sin(a);return a*a*(1.6-.6*a);}
float cloth(vec2 p){float t=T;
vec2 q=p+vec2(ns(p*vec2(1.1,.7)+vec2(t*.13,-t*.09)),ns(p*vec2(.9,.8)+vec2(-t*.09,t*.12)+9.))*.95;
float w=ns(q*vec2(1.3,.55)+vec2(t*.07,3.));
float a=fold(q.x*10.5+q.y*3.2+w*6.2-t*.7);
float b=fold(q.x*4.6-q.y*1.9+w*3.4+t*.45+1.7);
float c=fold(q.x*21.+q.y*4.4+w*12.-t*1.);
return a*.55+b*.34+c*.2*(.3+a);}
vec3 dye(vec3 d,vec3 a,vec3 b,float v,float sp){vec3 k=vec3(.0004,.0058,.0036);
vec3 c=mix(mix(k,d,.16),d,smoothstep(.04,.4,v));c=mix(c,a,smoothstep(.3,.72,v));return mix(c,b,clamp(smoothstep(.74,1.12,v)*.5+sp,0.,1.));}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/Z;vec2 u=vec2(p.x*M,p.y);float fl=0.,sum=0.;vec3 fc=vec3(0.);vec2 s=p;
for(int i=0;i<${N};i++){if(R[i].z<=R[i].x)continue;if(p.x>=R[i].x&&p.x<R[i].z&&p.y>R[i].w&&p.y<R[i].w+S[i].y){fl=(p.y-R[i].w)/S[i].y;fc=D[i];s.y=R[i].w-(p.y-R[i].w)*1.6;}}
vec2 q=vec2(s.x*M,s.y)*K;float e=.03,h=cloth(q),hx=cloth(q+vec2(e,0.))-h,hy=cloth(q+vec2(0.,e))-h;
vec3 n=normalize(vec3(-hx/e*.3,-hy/e*.3,1.));float df=dot(n,normalize(vec3(-.55,-.5,.62)));float v=clamp(df*.66+h*.6+.0,0.,1.25);
float sp=pow(max(dot(n,normalize(vec3(-.42,-.36,1.))),0.),26.)*smoothstep(.45,.95,h)*.7;
vec3 c=vec3(0.);
for(int i=0;i<${N};i++){if(R[i].z<=R[i].x)continue;vec4 r=R[i];vec2 z=(s-r.xy)/(r.zw-r.xy);if(z.x<0.||z.x>=1.||z.y<0.||z.y>1.001)continue;
float g=S[i].x,l=1.-smoothstep(.25,1.35,length((z-vec2(.5,.62))*vec2(1.7,1.25)))*(.62-.3*g);c=dye(D[i],A[i],B[i],v*(.8+.3*g)*mix(.8,1.,l),sp*(.5+g))*mix(.74,1.,l)*(.86+.34*g);sum=1.;}
if(sum<.5)c=dye(b0,b1,b2,v,sp*.3);
if(fl>0.)c=mix(fc*.84,c,mix(.45,.1,fl))+vec3(.0004,.003,.002);
c=pow(c,vec3(1./2.2));c+=(h1(gl_FragCoord.xy+fract(T))-.5)/200.;gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return still();g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const at=g.getAttribLocation(P,'a');g.enableVertexAttribArray(at);g.vertexAttribPointer(at,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(P,n),u={};for(const n of['Z','T','K','M','b0','b1','b2'])u[n]=U(n);for(const n of['R','A','B','D','S'])u[n]=U(n+'[0]');
const V=H.map(el=>{const cv=document.createElement('canvas');cv.className='slk';cv.setAttribute('aria-hidden','true');el.prepend(cv);
const v={el,cv,x:cv.getContext('2d'),L:[...el.querySelectorAll('[data-l]')].map(e=>({e,c:C[e.dataset.l]||C.j,s:.55,to:.55})),b:C[el.dataset.silk]||C.j,top:!!el.closest('dialog,#mega'),a:0};
v.L.forEach(l=>{const t=l.e.closest('a')||l.e,on=x=>{l.to=x;if(!run)frame(v)};if(t.matches('a')){for(const n of['pointerenter','focus'])t.addEventListener(n,()=>on(1.25));for(const n of['pointerleave','blur'])t.addEventListener(n,()=>on(.55))}});
v.fit=()=>{const r=el.getBoundingClientRect();if(!r.width)return;v.w=r.width;v.h=r.height;const k=Math.min(240/r.width,Math.sqrt(46000/(r.width*r.height)));v.pw=Math.max(40,Math.round(r.width*k));v.ph=Math.max(40,Math.round(r.height*k));cv.width=v.pw*2;cv.height=v.ph*2;v.x.imageSmoothingQuality='high';
v.R=new Float32Array(4*N);v.L.forEach((l,i)=>{const b=l.e.getBoundingClientRect(),f=l.f=parseFloat(getComputedStyle(l.e).paddingBottom)/.36;v.R.set([(b.left-r.left)/r.width,(b.top-r.top-1)/r.height,(b.right-r.left)/r.width,(b.bottom-r.top-f)/r.height],i*4)});draw(v)};return v});
let t=+(location.hash.match(/silk=([\d.]+)/)||[,14])[1],run=0,cur=null,last=0;
function draw(v){if(!v.R)return;const w=v.pw,h=v.ph;if(gl.width!==w||gl.height!==h){gl.width=w;gl.height=h}g.viewport(0,0,w,h);
g.uniform2f(u.Z,w,h);g.uniform1f(u.T,t);g.uniform1f(u.M,v.w/v.h);g.uniform1f(u.K,v.h/(v.w<700?250:360));g.uniform3fv(u.b0,v.b[0]);g.uniform3fv(u.b1,v.b[1]);g.uniform3fv(u.b2,v.b[2]);
const A=new Float32Array(3*N),B=new Float32Array(3*N),D=new Float32Array(3*N),S=new Float32Array(2*N);v.L.forEach((l,i)=>{D.set(l.c[0],i*3);A.set(l.c[1],i*3);B.set(l.c[2],i*3);S.set([l.s,(l.f+9)/v.h],i*2)});
g.uniform4fv(u.R,v.R);g.uniform3fv(u.A,A);g.uniform3fv(u.B,B);g.uniform3fv(u.D,D);g.uniform2fv(u.S,S);g.drawArrays(g.TRIANGLES,0,3);v.x.drawImage(gl,0,0,w*2,h*2)}
const frame=v=>{v.L.forEach(l=>l.s=l.to);draw(v)};
function tick(n){if(!run)return;run=requestAnimationFrame(tick);const d=n-last;if(d<37)return;last=n;t+=Math.min(d,120)/1000;cur.L.forEach(l=>l.s+=(l.to-l.s)*.16);draw(cur)}
const pick=()=>{let b=null;V.forEach(v=>{if(v.a>0&&(!b||v.top>b.top||v.top===b.top&&v.a>b.a))b=v});cur=b;const go=b&&!calm.matches&&!document.hidden;if(go&&!run){last=0;run=requestAnimationFrame(tick)}else if(!go&&run){cancelAnimationFrame(run);run=0}};
const io=new IntersectionObserver(E=>{E.forEach(e=>{V.find(v=>v.el===e.target).a=e.isIntersecting?e.intersectionRect.width*e.intersectionRect.height:0});pick()},{threshold:[0,.1,.25,.5,.75,1]});
const ro=new ResizeObserver(E=>E.forEach(e=>V.find(v=>v.el===e.target).fit()));V.forEach(v=>{io.observe(v.el);ro.observe(v.el)});
document.addEventListener('visibilitychange',pick);calm.addEventListener('change',pick)})();
