// One wide moving cloth. A single WebGL canvas for the whole site draws only the block that is on screen, every other block keeps its last frame.
// <div data-silk> is a block, the cloth is one picture over all of it. Every row of .st inside stands on one shared floor from edge to edge, the floor height is padding-bottom / .36, as in .st
(()=>{const H=[...document.querySelectorAll('[data-silk]')];if(!H.length)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),gl=document.createElement('canvas'),g=gl.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'}),still=()=>document.documentElement.classList.remove('moves');if(!g)return still();
const N=8;
const FS=`precision highp float;uniform vec2 Z;uniform float T;uniform vec2 K;uniform vec3 R[${N}];
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fold(float a){a=.5+.5*sin(a);return a*a*(1.7-.7*a);}
// long folds that run from one edge to the other and slope down slowly, the small ones ride on them
float cloth(vec2 p){float t=T;
float w=ns(p*vec2(.62,.8)+vec2(t*.035,-t*.02)),z=ns(p*vec2(1.25,1.5)+vec2(-t*.03,t*.04)+7.);
float s=p.y*10.5-p.x*2.9+w*7.6;
float a=fold(s-t*.22);
float b=fold(s*1.9+z*3.6+p.x*.9+t*.16+1.3);
float c=fold(s*3.7+z*5.+w*3.-t*.2);
return a*.62+b*.3*(.35+a)+c*.15*(.2+a);}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/Z,s=p;float fl=-1.,up=.45;
for(int i=0;i<${N};i++){vec3 r=R[i];if(r.z<=r.x||p.y<r.x||p.y>=r.z)continue;up=(p.y-r.x)/(r.y-r.x);if(p.y>r.y){fl=(p.y-r.y)/(r.z-r.y);s.y=r.y-(p.y-r.y)*1.7;up=(s.y-r.x)/(r.y-r.x);}}
vec2 q=s*K;float e=.02,h=cloth(q),hx=cloth(q+vec2(e,0.))-h,hy=cloth(q+vec2(0.,e))-h;
vec3 n=normalize(vec3(-hx/e*.2,-hy/e*.2,1.));float d=dot(n,normalize(vec3(-.18,-.72,.66)));
float v=clamp(d*.72+h*.42-.08,0.,1.2),sp=pow(max(dot(n,normalize(vec3(-.12,-.44,1.))),0.),22.)*smoothstep(.35,.95,h);
vec3 k=vec3(.0008,.0075,.0048),m=vec3(.0035,.072,.044),l=vec3(.028,.255,.158);
vec3 c=mix(k,m,smoothstep(.1,.55,v));c=mix(c,l,smoothstep(.55,1.12,v)*.72);c+=vec3(.12,.4,.27)*sp*.13;
c*=mix(1.22,.5,smoothstep(0.,1.,up));
if(fl>=0.){float x=abs(p.x-.5)*2.;vec3 f=mix(vec3(.0045,.047,.031),vec3(.0014,.013,.009),fl)*(1.15-.35*x*x);c=f+c*mix(.42,.05,sqrt(fl));}
c=pow(c,vec3(1./2.2));c+=(h1(gl_FragCoord.xy+fract(T))-.5)/160.;gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return still();g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const at=g.getAttribLocation(P,'a');g.enableVertexAttribArray(at);g.vertexAttribPointer(at,2,g.FLOAT,false,0,0);
const u={};for(const n of['Z','T','K'])u[n]=g.getUniformLocation(P,n);u.R=g.getUniformLocation(P,'R[0]');
const V=H.map(el=>{const cv=document.createElement('canvas');cv.className='slk';cv.setAttribute('aria-hidden','true');el.prepend(cv);
const v={el,cv,x:cv.getContext('2d'),top:!!el.closest('dialog,#mega'),a:0};
v.fit=()=>{const r=el.getBoundingClientRect();if(!r.width)return;v.w=r.width;v.h=r.height;const k=Math.min(520/r.width,Math.sqrt(62000/(r.width*r.height)));v.pw=Math.max(40,Math.round(r.width*k));v.ph=Math.max(40,Math.round(r.height*k));cv.width=v.pw*2;cv.height=v.ph*2;v.x.imageSmoothingQuality='high';
v.R=new Float32Array(3*N);const Y=new Map;el.querySelectorAll('.st').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width)return;const y=Math.round(b.bottom-r.top),f=parseFloat(getComputedStyle(e).paddingBottom)/.36,o=Y.get(y);Y.set(y,[Math.min(o?o[0]:1e9,b.top-r.top),b.bottom-r.top-f,b.bottom-r.top+1])});[...Y.values()].slice(0,N).forEach((o,i)=>v.R.set(o.map(n=>n/r.height),i*3));draw(v)};return v});
let t=+(location.hash.match(/silk=([\d.]+)/)||[,20])[1],run=0,cur=null,last=0;
function draw(v){if(!v.R)return;const w=v.pw,h=v.ph,k=v.w<700?300:400;if(gl.width!==w||gl.height!==h){gl.width=w;gl.height=h}g.viewport(0,0,w,h);
g.uniform2f(u.Z,w,h);g.uniform1f(u.T,t);g.uniform2f(u.K,v.w/k,v.h/k);g.uniform3fv(u.R,v.R);g.drawArrays(g.TRIANGLES,0,3);v.x.drawImage(gl,0,0,w*2,h*2)}
function tick(n){if(!run)return;run=requestAnimationFrame(tick);const d=n-last;if(d<37)return;last=n;t+=Math.min(d,120)/1000;draw(cur)}
const pick=()=>{let b=null;V.forEach(v=>{if(v.a>0&&(!b||v.top>b.top||v.top===b.top&&v.a>b.a))b=v});cur=b;const go=b&&!calm.matches&&!document.hidden;if(go&&!run){last=0;run=requestAnimationFrame(tick)}else if(!go&&run){cancelAnimationFrame(run);run=0}};
const io=new IntersectionObserver(E=>{E.forEach(e=>{V.find(v=>v.el===e.target).a=e.isIntersecting?e.intersectionRect.width*e.intersectionRect.height:0});pick()},{threshold:[0,.1,.25,.5,.75,1]});
const ro=new ResizeObserver(E=>E.forEach(e=>V.find(v=>v.el===e.target).fit()));V.forEach(v=>{io.observe(v.el);ro.observe(v.el)});
document.addEventListener('visibilitychange',pick);calm.addEventListener('change',pick)})();
