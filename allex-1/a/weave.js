// The brand carpet woven in light. One WebGL canvas for the whole site draws only the block on screen, the others keep their last frame.
// <section data-w="black" data-at="78,52" data-r="1"> colour, centre of the diamonds in percent, size. data-to=".sel" puts the centre behind that element. el.hit() sends a shock through the threads.
(()=>{const H=[...document.querySelectorAll('[data-w]')];if(!H.length)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),gl=document.createElement('canvas'),g=gl.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;
const FS=`precision highp float;uniform vec2 Z,D,C;uniform float T,S,Q,I;uniform vec3 k,m,b,l;
float h1(float n){return fract(sin(mod(n,1013.)*12.9898)*43758.5453);}
void main(){vec2 p=vec2(gl_FragCoord.x,Z.y-gl_FragCoord.y)/Z*D;
float th=floor(p.x/2.),j=h1(th)-.5,j2=h1(floor(th/5.)+71.)-.5,j3=h1(floor(th/17.)+9.)-.5;
vec2 q=p-C;q.y+=j*15.+j2*13.+j3*9.;                                   // every thread is dyed a little higher or lower, that is the ikat edge
float d=(abs(q.x)/.80+abs(q.y))/Q,far=length((p-C)/vec2(max(C.x,D.x-C.x),D.y*.9));
float wob=T*.018,n=d*3.1-wob,c=fract(n),i=floor(n);
vec3 col=k;float gold=0.;
if(c<.30)col=m;else if(c<.36)col=k;else if(c<.52)col=b;else if(c<.545){col=l;gold=1.;}else if(c<.60)col=k;else if(c<.80)col=mix(k,m,.6);
float ring=fract(T*.075)*3.4-.3,w=exp(-pow((d-ring)*3.2,2.))*smoothstep(3.1,1.6,ring);                 // light that travels outwards from the pack
float sh=S<0.?0.:exp(-pow((d-S*2.9)*4.,2.))*exp(-S*1.7)*2.6;
vec2 sp=(p-C-vec2(sin(T*.21)*D.x*.10,-D.y*.12+cos(T*.17)*D.y*.06))/vec2(D.x*.46,D.y*.62);float L=exp(-dot(sp,sp)*1.5);
float fade=smoothstep(1.25,.25,far);
float amt=clamp((.20+.80*L+w*.55+sh)*fade,0.,1.6);
vec3 o=mix(k,col,min(amt,1.));o+=l*(w*.10+sh*.34)*(gold*1.6+.35)*fade;
o*=mix(1.,.93+.14*h1(th+3.),I);
o=mix(o*mix(.86,1.12,L),o,1.-I);
o+=(h1(p.x*3.1+p.y*7.7+fract(T))-.5)/170.;gl_FragColor=vec4(o,1.);}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return;g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const at=g.getAttribLocation(P,'a');g.enableVertexAttribArray(at);g.vertexAttribPointer(at,2,g.FLOAT,false,0,0);
const u={};for(const n of['Z','D','C','T','S','Q','I','k','m','b','l'])u[n]=g.getUniformLocation(P,n);
const X=s=>s.match(/../g).map(h=>parseInt(h,16)/255);
//        ground   band     broad    fine gold
const W={black:['0B0D0D','1E170C','33260F','8A6829'],wine:['3A0911','540F1B','6B1724','B07A35'],emerald:['05271D','0A3C2D','0F5440','AF8A3D'],bronze:['1A1209','2E210F','4A3517','B28A3E'],ivory:['F3EAD7','EDE1C8','E7D7B6','D9BE83'],gold:['DDB360','E5BF71','EBCB86','FAE7B8']};
for(const n in W)W[n]=W[n].map(X);
const V=H.map(el=>{const cv=document.createElement('canvas');cv.className='wv';cv.setAttribute('aria-hidden','true');el.prepend(cv);const v={el,cv,x:cv.getContext('2d'),a:0,s:-1,c:W[el.dataset.w]||W.black,top:!!el.closest('dialog')};
v.fit=()=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;v.w=r.width;v.h=r.height;const kx=Math.min(.5,900/r.width),ky=Math.min(.34,Math.max(.12,150000/(r.width*kx)/r.height));v.pw=Math.max(40,Math.round(r.width*kx));v.ph=Math.max(40,Math.round(r.height*ky));cv.width=v.pw;cv.height=v.ph;
let c=(el.dataset.at||'50,50').split(',').map(n=>n/100),t=el.dataset.to&&el.querySelector(el.dataset.to);if(t){const b=t.getBoundingClientRect();if(b.width)c=[(b.left+b.width/2-r.left)/r.width,(b.top+b.height*.5-r.top)/r.height]}
v.C=[c[0]*r.width,c[1]*r.height];v.q=(+el.dataset.r||1)*Math.max(300,Math.min(620,r.height*.72));draw(v)};
el.hit=()=>{if(!calm.matches)v.s=0};return v});
let t=+(location.hash.match(/w=([\d.]+)/)||[,8])[1],run=0,cur=null,last=0;
function draw(v){if(!v.C)return;const w=v.pw,h=v.ph;if(gl.width!==w||gl.height!==h){gl.width=w;gl.height=h}g.viewport(0,0,w,h);
g.uniform2f(u.Z,w,h);g.uniform2f(u.D,v.w,v.h);g.uniform2f(u.C,v.C[0],v.C[1]);g.uniform1f(u.T,t);g.uniform1f(u.S,v.s);g.uniform1f(u.Q,v.q);g.uniform1f(u.I,1);g.uniform3fv(u.k,v.c[0]);g.uniform3fv(u.m,v.c[1]);g.uniform3fv(u.b,v.c[2]);g.uniform3fv(u.l,v.c[3]);g.drawArrays(g.TRIANGLES,0,3);v.x.drawImage(gl,0,0)}
function tick(n){if(!run)return;run=requestAnimationFrame(tick);const d=n-last,q=cur.s>=0?15:37;if(d<q)return;last=n;const s=Math.min(d,120)/1000;t+=s;if(cur.s>=0){cur.s+=s;if(cur.s>2.6)cur.s=-1}draw(cur)}
const pick=()=>{let b=null;V.forEach(v=>{if(v.a>0&&(!b||v.top>b.top||v.top===b.top&&v.a>b.a))b=v});cur=b;const go=b&&!calm.matches&&!document.hidden;if(go&&!run){last=0;run=requestAnimationFrame(tick)}else if(!go&&run){cancelAnimationFrame(run);run=0}};
const io=new IntersectionObserver(E=>{E.forEach(e=>{V.find(v=>v.el===e.target).a=e.isIntersecting?e.intersectionRect.width*e.intersectionRect.height:0});pick()},{threshold:[0,.1,.25,.5,.75,1]});
const ro=new ResizeObserver(E=>E.forEach(e=>V.find(v=>v.el===e.target).fit()));V.forEach(v=>{io.observe(v.el);ro.observe(v.el)});
document.addEventListener('visibilitychange',pick);calm.addEventListener('change',pick)})();
